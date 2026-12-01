/* ==========================================================================
   Intro curtain: the Transpower mark revealed through a glass tile.
   ==========================================================================
   A droplet of glass lands, spreads into a rounded tile, bends the mark into
   colour around its rim while a band of light crosses the face, then lets go
   and leaves the bare mark. One WebGL2 pass, no dependencies.

   Plain script in public/ on purpose: the curtain (index.html) has to run
   before the app bundle has arrived, so this cannot live inside it. The inline
   script in index.html injects this file only when the curtain is actually
   going to play, WebGL2 exists and the visitor has not asked for reduced
   motion; in every other case the CSS rings + turning mark are shown instead.

   Handshake with index.html:
     html.tp-glass            set there before first paint; hides the CSS mark.
     window.__tpGlass.start() called here on the first drawn frame, with how
                              long the curtain must stay down for the reveal.
     window.__tpGlass.fail()  called here if anything goes wrong; the CSS mark
                              comes back.

   Shader and spring timeline adapted from zanwei/glass-icon-reveal (MIT),
   https://github.com/zanwei/glass-icon-reveal: cut down to the dark look,
   output changed to premultiplied alpha so the curtain's grid and glow show
   around the tile, halo tinted to the brand orange.
   ========================================================================== */
(function () {
  'use strict';

  var hook = window.__tpGlass;
  var root = document.documentElement;
  if (!hook || !/\btp-glass\b/.test(root.className)) return;

  /* ── Look ──────────────────────────────────────────────────────────────── */
  var LOGO = '/favicon.png';
  var CANVAS_PX = 340;          // room round the tile for halo, ripple and the swell on release
  var P = {
    tileSize: 180,              // CSS px
    logoScale: 0.72,            // mark half size relative to the tile's
    finalScale: 1,
    background: [0.035, 0.055, 0.090],   // #090e17, the curtain
    plateColor: [0.050, 0.078, 0.125],   // the tile behind the mark, a shade above it
    haloColor: [0.95, 0.52, 0.33],       // brand orange, lifted
    opticalDepth: 0.75, dispersion: 0.9, colorBleed: 0.45,
    doubleBevel: 1, bevelWidth: 0.22, corner: 5,
    cornerPull: 1.4, cornerWidth: 1.2, cornerFocus: 0.4, edgeSmear: 1.2,
    bulge: 1, specular: 1, halo: 1, ripple: 0.5,
    response: 0.42, startSize: 0.2, startZoom: 2.1,
    glide: 1.5,                 // seconds the mark takes to slide out of the droplet's magnification
    present: 1.75,              // seconds the mark stays in glass
    drift: 0.05, swell: 0.5, focus: 1, sheen: 1, lightTurn: 0.9
  };
  var TAIL = 1.1;               // from the glass letting go to everything at rest
  var END = P.present + TAIL;
  var HOLD_MS = Math.round(END * 1000) - 250;   // the curtain starts leaving as the mark settles

  /* ── Mark → colour texture + signed distance field ─────────────────────── */
  var TEX = 512;                // texture size
  var BOX = 0.75;               // share of it the mark fills; the rest is room for the field

  /* Cropped to its visible pixels and centred, so padding in the file does not
     shrink or shift the mark. */
  function fitToTexture(img) {
    var sw = img.naturalWidth || TEX, sh = img.naturalHeight || TEX;
    var tmp = document.createElement('canvas');
    tmp.width = tmp.height = TEX;
    var tc = tmp.getContext('2d', { willReadFrequently: true });
    var s0 = Math.min(TEX / sw, TEX / sh);
    var dx0 = (TEX - sw * s0) / 2, dy0 = (TEX - sh * s0) / 2;
    tc.drawImage(img, dx0, dy0, sw * s0, sh * s0);
    var d = tc.getImageData(0, 0, TEX, TEX).data;
    var x0 = TEX, y0 = TEX, x1 = -1, y1 = -1;
    for (var y = 0; y < TEX; y++) {
      for (var x = 0; x < TEX; x++) {
        if (d[(y * TEX + x) * 4 + 3] > 8) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
      }
    }
    if (x1 < 0) throw new Error('splash-glass: the mark is empty');
    var bw = x1 - x0 + 1, bh = y1 - y0 + 1;
    var s = (TEX * BOX) / Math.max(bw, bh);
    var out = document.createElement('canvas');
    out.width = out.height = TEX;
    var oc = out.getContext('2d', { willReadFrequently: true });
    oc.imageSmoothingQuality = 'high';
    oc.drawImage(img, TEX / 2 - (x0 + bw / 2 - dx0) * s, TEX / 2 - (y0 + bh / 2 - dy0) * s, sw * s0 * s, sh * s0 * s);
    return out;
  }

  /* Exact Euclidean distance transform, one axis at a time (Felzenszwalb). */
  function edt1d(grid, offset, stride, f, v, z, INF) {
    var q, k, s, r;
    v[0] = 0; z[0] = -INF; z[1] = INF; f[0] = grid[offset];
    for (q = 1, k = 0, s = 0; q < TEX; q++) {
      f[q] = grid[offset + q * stride];
      var q2 = q * q;
      do {
        r = v[k];
        s = (f[q] - f[r] + q2 - r * r) / (q - r) / 2;
      } while (s <= z[k] && --k > -1);
      k++;
      v[k] = q; z[k] = s; z[k + 1] = INF;
    }
    for (q = 0, k = 0; q < TEX; q++) {
      while (z[k + 1] < q) k++;
      r = v[k];
      grid[offset + q * stride] = f[r] + (q - r) * (q - r);
    }
  }

  /* Signed distance from alpha: + outside, − inside, in texture units. */
  function buildSdf(canvas) {
    var n = TEX * TEX, INF = 1e20, i;
    var alpha = canvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, TEX, TEX).data;
    var outer = new Float64Array(n), inner = new Float64Array(n);
    for (i = 0; i < n; i++) {
      var a = alpha[i * 4 + 3] / 255;
      if (a >= 1) { outer[i] = 0; inner[i] = INF; }
      else if (a <= 0) { outer[i] = INF; inner[i] = 0; }
      else {
        var dd = 0.5 - a;
        outer[i] = dd > 0 ? dd * dd : 0;
        inner[i] = dd < 0 ? dd * dd : 0;
      }
    }
    var f = new Float64Array(TEX), z = new Float64Array(TEX + 1), v = new Uint16Array(TEX);
    [outer, inner].forEach(function (grid) {
      var x, y;
      for (x = 0; x < TEX; x++) edt1d(grid, x, TEX, f, v, z, INF);
      for (y = 0; y < TEX; y++) edt1d(grid, y * TEX, 1, f, v, z, INF);
    });
    var sdf = new Float32Array(n);
    for (i = 0; i < n; i++) sdf[i] = (Math.sqrt(outer[i]) - Math.sqrt(inner[i])) / TEX;
    return sdf;
  }

  /* ── Shader ────────────────────────────────────────────────────────────── */
  var VERT = '#version 300 es\nin vec2 aPos;\nvoid main(){gl_Position=vec4(aPos,0.0,1.0);}';

  var FRAG = [
    '#version 300 es',
    'precision highp float;',
    'out vec4 outColor;',
    'uniform vec2 uCenter;',       // device px
    'uniform float uTile;',        // tile size, device px
    'uniform sampler2D uSdf;',     // signed distance, texture units, + outside
    'uniform sampler2D uCol;',     // premultiplied colour, mipmapped
    'uniform float uTexSize, uBoxFrac;',
    'uniform float uPlateScale;',  // glass size relative to the tile
    'uniform float uShapeN;',      // superellipse exponent: 2 = circle
    'uniform float uCornerN;',     // its final value, used by the ghost
    'uniform float uOptics;',      // 1 = full refraction, 0 = flat
    'uniform float uPlateAlpha;',  // 1 = glass shown, 0 = bare mark
    'uniform float uLogoHalf;',    // mark half size in plate units (zoom included)
    'uniform float uBold, uBlur, uFrost, uDome, uDrop, uRim, uHalo, uGhost, uRipR, uRipA, uBare;',
    'uniform float uReach, uCornerPull, uStreak, uWiden, uSlab, uEtaSpread;',
    'uniform float uFocus, uFocusK, uFocusSplit, uRimLine, uCornerOn, uDissolve;',
    'uniform float uGlow, uFaceDisp, uVivid, uDisp, uDouble, uBevelW, uSpec;',
    'uniform float uSheen, uSweep, uLightAng;',
    'uniform vec3 uBg, uPlateCol, uHaloCol;',
    'float px;',                   // one device pixel in plate units

    'vec2 rot(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}',

    // The mark at q, in its own colours. aa: footprint of one screen pixel there.
    'vec4 logoAt(vec2 q,float blur,float aa){',
    '  float L=uLogoHalf;',
    '  float k=0.5*uBoxFrac/L;',
    '  vec2 uv=vec2(0.5+q.x*k,0.5-q.y*k);',
    '  float d=texture(uSdf,uv).r/k;',
    '  float w=0.75*aa+blur;',
    '  float a=1.0-smoothstep(-w,w,d-uBold*L);',
    '  float lod=log2(max(1.0,w*k*uTexSize));',
    '  vec4 c0=textureLod(uCol,uv,lod);',
    '  vec4 c1=textureLod(uCol,uv,lod+3.0);',
    '  vec4 c2=textureLod(uCol,uv,7.0);',
    '  vec3 c=c2.rgb/max(c2.a,1e-4);',
    '  c=mix(c,c1.rgb/max(c1.a,1e-4),smoothstep(0.0,0.06,c1.a));',
    '  c=mix(c,c0.rgb/max(c0.a,1e-4),smoothstep(0.02,0.3,c0.a));',
    '  return vec4(c,a);',
    '}',

    // Superellipse field. Signed distance in plate units, − inside; g = 1 on the rim.
    'float shape(vec2 p,float scale,float n,out vec2 nOut,out float g,out vec2 dg){',
    '  vec2 pp=p/scale;',
    '  vec2 a=max(abs(pp),vec2(1e-6));',
    '  g=pow(pow(a.x,n)+pow(a.y,n),1.0/n);',
    '  dg=sign(pp)*pow(a,vec2(n-1.0))*pow(max(g,1e-6),1.0-n);',
    '  float dgl=max(length(dg),1e-6);',
    '  nOut=dg/dgl;',
    '  return (g-1.0)/dgl*scale;',
    '}',

    'float contourRadius(vec2 p,float scale,float n){',
    '  vec2 a=max(abs(p/scale),vec2(1e-4));',
    '  vec2 a1=pow(a,vec2(n-1.0));',
    '  vec2 a2=pow(a,vec2(n-2.0));',
    '  float k=(n-1.0)*(a2.x*a1.y*a1.y+a2.y*a1.x*a1.x)/pow(max(dot(a1,a1),1e-30),1.5);',
    '  return scale/max(k,1e-3);',
    '}',

    // Where the glass looks, x of the way across its rounded edge: a slab above the
    // mark whose edge bends a straight-down sight line inward by Snell's law.
    'vec2 refractSample(float x,float bwF,float eta,float R,vec2 dirOut,vec2 p,float dome,float offMul){',
    '  float u=clamp(1.0-x,0.0,0.995);',
    '  float th=asin(u),thr=asin(u/eta);',
    '  float z=uSlab+bwF*sqrt(1.0-u*u);',
    '  float off=offMul*z*tan(th-thr);',
    '  off=off/(1.0+off/(6.0*R));',
    '  return p-(dirOut*off+p*dome)*uOptics;',
    '}',

    'float bump(float x,float c,float w){float d=(x-c)/w;return exp(-0.5*d*d);}',
    // Visible spectrum, red (0) to violet (1).
    'vec3 spectrum(float x){return vec3(bump(x,0.34,0.2)+0.08*bump(x,0.93,0.05),bump(x,0.58,0.1),bump(x,0.8,0.11));}',
    'float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}',
    'float lum(vec3 c){return dot(c,vec3(0.2126,0.7152,0.0722));}',

    'void main(){',
    '  px=2.0/uTile;',
    '  vec2 p=(gl_FragCoord.xy-uCenter)*px;',

    '  vec4 lg=logoAt(p,uBlur,px);',
    '  vec4 plain=vec4(lg.rgb,1.0)*(lg.a*uBare);',

    '  vec2 nOut,dg;float g;',
    '  float sd=shape(p,uPlateScale,uShapeN,nOut,g,dg);',
    '  float s=-sd;',
    '  float bw=max(uBevelW,0.004)*uPlateScale;',
    '  float x=clamp(s/bw,0.0,1.0);',
    '  float R=contourRadius(p,uPlateScale,uShapeN);',
    '  vec2 pq=p*p;',
    '  float diag=4.0*pq.x*pq.y/max((pq.x+pq.y)*(pq.x+pq.y),1e-6);',
    '  float dome=uDome*(1.0-min(g*g,1.0));',
    '  vec2 dirOut=normalize(mix(nOut,p/max(length(p),1e-4),0.2));',
    // Rounded corners curve both ways, so they pull content in from deeper than the sides,
    // and every sight line round one meets at a focus a little way in along the diagonal.
    '  float cornerW=smoothstep(0.1,0.9,4.0*nOut.x*nOut.x*nOut.y*nOut.y);',
    '  float cornerness=max(cornerW,smoothstep(0.15,0.75,diag));',
    '  float offMul=1.0+0.4*max(uCornerPull-1.0,0.0)*cornerness*uCornerOn;',
    '  vec2 focus=sign(p)*(pow(0.5,1.0/uShapeN)-uFocus*0.70710678)*uPlateScale;',
    '  float focusW=cornerness*uOptics*uCornerOn;',
    '  float bwF=max(uReach,0.004)*(1.0+uWiden*cornerness*uCornerOn);',
    '  float xf=clamp(s/bwF,0.0,1.0);',
    // Footprint of one pixel after refraction; derivatives need uniform control flow.
    '  vec2 qc=refractSample(xf,bwF,1.5,R,dirOut,p,dome,offMul);',
    '  float foot=max(max(length(dFdx(qc)),length(dFdy(qc))),0.25*px);',

    // Round the glass: anticipation ghost, landing ripple and halo. Kept as light
    // added to whatever the page shows there, so the canvas stays see-through.
    '  vec3 bg=uBg;',
    '  if(uGhost>0.001){',
    '    vec2 gn,gdg;float gg;',
    '    float gsd=shape(p,1.0,uCornerN,gn,gg,gdg);',
    '    bg=mix(bg,uBg+vec3(0.06),uGhost*0.12*(1.0-smoothstep(-0.16,0.14,gsd)));',
    '  }',
    '  float outside=max(sd,0.0);',
    '  if(uRipA>0.001){',
    '    float rx=(sd-(uRipR-1.0)*uPlateScale)/0.022;',
    '    bg+=uRipA*exp(-rx*rx)*0.03*(0.55+0.45*dot(nOut,normalize(vec2(-0.5,0.8))));',
    '  }',
    '  bg=mix(bg,uHaloCol,clamp(uHalo*(0.30*exp(-outside/(0.025*uPlateScale))+0.07*exp(-outside/(0.12*uPlateScale))),0.0,1.0)*step(0.0,sd));',
    '  vec4 col=vec4(max(bg-uBg,vec3(0.0)),0.0);',

    '  float soft=px+uBlur*0.8+0.06*uDissolve*uPlateScale;',
    '  if(sd<soft){',
    // Lighting surface: a superellipse quarter, flat toward the face, steep at the rim,
    // with a second lower step just inside it that draws the faint inner line.
    '    float y1=1.0-x;',
    '    const float K=2.6;',
    '    float base1=max(1.0-pow(y1,K),1e-4);',
    '    float db=min(pow(y1,K-1.0)*pow(base1,1.0/K-1.0),25.0);',
    '    float w2=bw*0.22;',
    '    float t2=clamp((s-bw*0.62)/w2,-1.0,1.0);',
    '    float dd=uDouble*bw*0.08*cos(t2*1.5707963)*1.5707963/w2*step(abs(t2),0.999);',
    '    vec2 grad=-(db+dd)*nOut-uDome*2.0*g*dg*step(g,1.0);',

    '    vec3 back=uPlateCol;',
    '    float rblur=uBlur+0.05*length(qc-p)+min(uGlow*uOptics*(1.0-xf)*foot/px,0.04);',

    // Each wavelength refracts by its own index, so what the edge draws in fans into
    // colour while the face stays crisp. Round a corner the samples also smear along the rim.
    '    float streak=0.35*uStreak*bw*mix(0.15,1.0,cornerW)*pow(1.0-xf,1.5)*uOptics;',
    '    vec2 tangent=vec2(-nOut.y,nOut.x);',
    '    vec3 acc=vec3(0.0),wsum=vec3(0.0);',
    '    for(int i=0;i<20;i++){',
    '      float lam=(float(i)+0.5)/20.0;',
    '      float c=uDisp*(1.0-2.0*lam);',
    '      vec2 along=tangent*(streak*2.0*(fract(float(i)*0.618034+0.31)-0.5));',
    '      float cf=c*(lam>0.5?1.0:0.5);',
    '      vec2 sp=refractSample(xf,bwF,1.5+uEtaSpread*c,R,dirOut,p+along,dome,offMul);',
    '      vec2 focusL=focus-sign(p)*(0.70710678*uFocusSplit*c*uPlateScale);',
    '      float wFocus=pow(1.0-xf,uFocusK)*smoothstep(0.0,uRimLine*(1.0+0.6*c),xf);',
    '      sp=mix(sp,mix(p+along,focusL,wFocus),focusW);',
    '      float faceOnly=smoothstep(0.7,1.0,xf)*uOptics;',
    '      sp*=1.0+uFaceDisp*cf*faceOnly;',
    '      vec4 l=logoAt(sp,rblur+0.12*streak+uFaceDisp*0.5*max(c,0.0)*faceOnly,foot);',
    '      vec3 w=spectrum(lam);',
    '      acc+=mix(back,l.rgb,l.a)*w;',
    '      wsum+=w;',
    '    }',
    '    vec3 trans=acc/wsum;',
    '    float tl=lum(trans);',
    '    trans=clamp(tl+(trans-tl)*(1.0+uVivid*uOptics),0.0,1.0);',
    // A young droplet is milky; the haze only ever lightens.
    '    trans=mix(trans,back+vec3(0.06),uFrost*0.45*(1.0-smoothstep(0.25,0.75,lum(trans))));',

    // A cool rim light that grows toward the steep edge, and a small key highlight.
    '    float lit=uSpec*pow(1.0-uDissolve,1.5);',
    '    vec3 rimCol=vec3(0.80,0.87,0.97);',
    '    vec3 Nl=normalize(vec3(-grad,1.0));',
    '    float fres=pow(1.0-Nl.z,1.5);',
    '    float side=dot(nOut,rot(normalize(vec2(-0.62,0.78)),uLightAng));',
    '    vec3 rim=rimCol*fres*(0.35+0.65*max(side,-side*0.8))*uRim*0.65;',
    '    vec3 Hv=normalize(normalize(vec3(-0.45,0.6,0.66))+vec3(0.0,0.0,1.0));',
    '    float spc=pow(max(dot(Nl,Hv),0.0),140.0)*0.8*smoothstep(0.0,0.25,y1);',
    '    vec3 glass=trans*(1.0-0.25*fres)+(rim+vec3(spc))*lit;',
    '    glass=mix(glass,rimCol,uDrop*0.4*uSpec*(1.0-smoothstep(0.0,0.1*uPlateScale,s)));',

    // While the glass holds the mark a soft band of light crosses the face.
    '    float sweepD=dot(p/uPlateScale,normalize(vec2(0.8,0.6)))-uSweep;',
    '    float sheen=uSheen*pow(1.0-uDissolve,1.5)*exp(-sweepD*sweepD/0.03)*(0.55+0.45*(1.0-x));',
    '    glass=mix(glass,vec3(1.0),sheen*0.22);',

    '    col=mix(col,vec4(glass,1.0),clamp(0.5-sd/soft,0.0,1.0));',
    '  }',

    '  vec4 o=mix(plain,col,uPlateAlpha);',
    '  o.rgb+=(hash(gl_FragCoord.xy)-0.5)/255.0*o.a;',
    '  outColor=o;',
    '}'
  ].join('\n');

  /* ── Renderer ──────────────────────────────────────────────────────────── */
  function createRenderer(canvas) {
    var gl = canvas.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: true });
    if (!gl) return null;
    function compile(type, src) {
      var sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) || 'shader');
      return sh;
    }
    var prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || 'program');
    gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    var U = {};
    var count = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < count; i++) {
      var info = gl.getActiveUniform(prog, i);
      U[info.name] = gl.getUniformLocation(prog, info.name);
    }
    gl.uniform1i(U.uSdf, 0);
    gl.uniform1i(U.uCol, 1);
    gl.uniform1f(U.uTexSize, TEX);
    gl.uniform1f(U.uBoxFrac, BOX);

    function params(filter) {
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }

    return {
      setLogo: function (logoCanvas, sdf) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, TEX, TEX, 0, gl.RED, gl.FLOAT, sdf);
        params(gl.LINEAR);

        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, logoCanvas);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        gl.generateMipmap(gl.TEXTURE_2D);
        params(gl.LINEAR_MIPMAP_LINEAR);
      },
      render: function (frame, w, h, tilePx) {
        gl.viewport(0, 0, w, h);
        gl.uniform2f(U.uCenter, w / 2, h / 2);
        gl.uniform1f(U.uTile, tilePx);
        for (var k in frame) {
          var v = frame[k];
          if (!U[k]) continue;
          if (typeof v === 'number') gl.uniform1f(U[k], v);
          else gl.uniform3fv(U[k], v);
        }
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
      dispose: function () {
        var ext = gl.getExtension('WEBGL_lose_context');
        if (ext) ext.loseContext();
      }
    };
  }

  /* ── Spring timeline ───────────────────────────────────────────────────── */
  function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function mix(a, b, t) { return a + (b - a) * t; }
  function smooth(a, b, x) { var t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); }
  function smoother(a, b, x) { var t = clamp01((x - a) / (b - a)); return t * t * t * (t * (t * 6 - 15) + 10); }

  /* Critically damped spring released at t = 0, from 0 toward 1; `response` is
     the period of the undamped spring in seconds. */
  function spring(t, response) {
    if (t <= 0) return 0;
    var w = (2 * Math.PI) / response;
    return 1 - Math.exp(-w * t) * (1 + w * t);
  }
  function timeToReach(level, response) {
    var lo = 0, hi = 3;
    for (var i = 0; i < 40; i++) {
      var mid = (lo + hi) / 2;
      if (spring(mid, response) < level) lo = mid; else hi = mid;
    }
    return hi;
  }
  var T_LAND = timeToReach(0.85, P.response) - 0.01;    // the droplet lands: the ripple leaves
  var T_SPREAD = timeToReach(0.92, P.response) - 0.01;  // and spreads into the tile

  /* All motion lives here; the shader only sees the resulting numbers. */
  function frameAt(T) {
    var tx = P.present;
    var grow = spring(T + 0.01, P.response);
    var morph = spring(T - T_SPREAD, 0.4);
    var drop = 1 - smooth(0.05, 1, morph);
    var appear = smooth(0, 0.08, T);
    var drift = P.drift * spring(T - 0.3, 2.2);
    /* A quarter of the zoom goes with the landing droplet; the rest glides, so
       the mark lingers big against the rim, where the glass bends it most. */
    var zoomIn = 0.25 * spring(T, 0.7) + 0.75 * smoother(0, P.glide, T);
    var settle = spring(T - 0.5, 2.4);
    var exit = spring(T - tx, 0.95);
    var release = spring(T - tx - 0.05, 0.65);
    var view = (1 + (P.startZoom - 1) * (1 - zoomIn)) * (1 - 0.045 * settle) * mix(1, P.finalScale, exit);
    var bandW = mix(P.bevelWidth, Math.max(P.bevelWidth, 0.4), drop);
    var plateScale = mix(P.startSize, 1, grow) * (1 + drift) * (1 + 0.14 * release);
    return {
      uPlateScale: plateScale,
      uShapeN: mix(2, P.corner, morph),
      uCornerN: P.corner,
      uOptics: 1 - smooth(0.55, 1, release),
      uPlateAlpha: appear * (1 - smooth(0.45, 1, release)),
      uLogoHalf: P.logoScale * view,
      uSheen: P.sheen,
      uSweep: mix(-1.6, 1.6, smoother(0.6, tx - 0.1, T)),
      uLightAng: P.lightTurn * smoother(0.4, tx + 0.4, T),
      uBold: P.swell * 0.03 * (1 - zoomIn),
      uBlur: P.focus * 0.05 * (1 - smooth(0.3, 0.95, grow)),
      uFrost: P.focus * (1 - smooth(0.5, 0.95, grow)),
      uDome: 0.15 * P.bulge * (1 - smooth(0.4, 0.95, grow)),
      uDrop: drop,
      uRim: 1 + 0.8 * drop,
      uHalo: P.halo * (0.5 + 0.5 * drop),
      uGhost: smooth(0, 0.03, T) * (1 - smooth(0.04, 0.08, T)),
      uRipR: 1 + 0.9 * Math.max(0, T - T_LAND),
      uRipA: P.ripple * smooth(T_LAND, T_LAND + 0.06, T) * Math.exp(-Math.max(0, T - T_LAND) / 0.6),
      uBare: smooth(tx - 0.25, tx, T),
      uReach: bandW * plateScale,
      uCornerPull: P.cornerPull,
      uStreak: P.edgeSmear,
      uWiden: P.cornerWidth,
      uSlab: 0.3 * P.opticalDepth,
      uEtaSpread: 0.06,
      uFocus: P.cornerFocus,
      uFocusK: 1,
      uFocusSplit: 0.056 * P.colorBleed,
      uRimLine: 0.09,
      uCornerOn: smooth(0.35, 1, morph),
      uGlow: 0.012 * P.colorBleed,
      uFaceDisp: 0.012 * P.dispersion,
      uVivid: 0.85,
      uDissolve: release,
      uDisp: P.dispersion,
      uDouble: P.doubleBevel,
      uBevelW: bandW * (1 - release),
      uSpec: P.specular,
      uBg: P.background,
      uPlateCol: P.plateColor,
      uHaloCol: P.haloColor
    };
  }

  /* ── Run ───────────────────────────────────────────────────────────────── */
  function run(mark) {
    var canvas = document.createElement('canvas');
    canvas.className = 'tpl-glass';
    canvas.setAttribute('aria-hidden', 'true');
    mark.appendChild(canvas);

    var renderer = null;
    var raf = 0;
    var over = false;

    function stop(failed) {
      if (over) return;
      over = true;
      if (raf) cancelAnimationFrame(raf);
      if (failed) {
        if (renderer) renderer.dispose();
        if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
        hook.fail();
      }
    }

    try {
      renderer = createRenderer(canvas);
    } catch (err) {
      if (window.console) console.error(err);
    }
    if (!renderer) { stop(true); return; }
    /* A lost context never comes back in the few seconds this is on screen. */
    canvas.addEventListener('webglcontextlost', function () { stop(true); });

    var img = new Image();
    img.onerror = function () { stop(true); };
    img.onload = function () {
      /* index.html gave up waiting and the CSS mark is already showing. */
      if (over || !/\btp-glass\b/.test(root.className)) { stop(true); return; }
      try {
        var tex = fitToTexture(img);
        renderer.setLogo(tex, buildSdf(tex));
      } catch (err) {
        if (window.console) console.error(err);
        stop(true);
        return;
      }

      var startedAt = 0;
      function tick(now) {
        raf = 0;
        if (over || !canvas.isConnected) { over = true; return; }
        if (!startedAt) {
          /* A background tab gets no frames; by the time it does, index.html
             may have fallen back to the CSS mark. */
          if (!/\btp-glass\b/.test(root.className)) { stop(true); return; }
          startedAt = now;
          hook.start(HOLD_MS);
        }
        var T = Math.min(END, (now - startedAt) / 1000);
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var cw = canvas.clientWidth || CANVAS_PX;
        var ch = canvas.clientHeight || CANVAS_PX;
        var w = Math.max(1, Math.round(cw * dpr));
        var h = Math.max(1, Math.round(ch * dpr));
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
        var tile = Math.min(P.tileSize, Math.min(cw, ch) / 1.75);
        renderer.render(frameAt(T), w, h, tile * dpr);
        /* The last frame, the bare mark, stays on the canvas until the curtain
           takes it away. */
        if (T < END) raf = requestAnimationFrame(tick);
      }
      raf = requestAnimationFrame(tick);
    };
    img.src = LOGO;
  }

  function boot() {
    var mark = document.querySelector('#tp-loader .tpl-mark');
    if (mark) run(mark); else hook.fail();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
