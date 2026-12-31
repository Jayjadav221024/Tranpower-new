import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { publicApi, assetUrl } from '../api/client';
import SEO from '../components/common/SEO';
import { useInitialData } from '../lib/initialData';
import { SITE_ORIGIN, SITE_NAME, absoluteUrl } from '../config/site';
import BlogCard from '../components/blog/BlogCard';
import { toDisplayHtml, withLazyMedia, decodeHtmlEntities } from '../utils/contentHtml';
import { formatDate, readingTime } from '../utils/format';
import '../styles/blog.css';

const LOADING = { status: 'loading', post: null, related: [] };

export default function PostPage() {
  const { slug } = useParams();
  /* The article, when this page was pre-built with it. */
  const initial = useInitialData('post');
  const prebuilt = initial?.slug === slug ? initial : null;
  const [state, setState] = useState(prebuilt
    ? { status: 'ready', post: prebuilt.post, related: prebuilt.related }
    : LOADING);

  useEffect(() => {
    if (slug === 'mccb-vs-acb-siemens-switchgear') {
      window.location.replace('/blog/mccb-vs-acb-switchgear-right-for-your-facility');
      return undefined;
    }

    if (slug && slug.startsWith('https-www-transpower-net-in-')) {
      const clean = slug.replace(/^https-www-transpower-net-in-/, '');
      window.location.replace(`/blog/${clean}`);
      return undefined;
    }

    let alive = true;
    setState(prebuilt ? { status: 'ready', post: prebuilt.post, related: prebuilt.related } : LOADING);

    publicApi
      .getPost(slug)
      .then(({ post, related }) => alive && setState({ status: 'ready', post, related }))
      .catch((ex) => {
        /* Only "no such article" takes a pre-built one off the screen. */
        if (alive && !(prebuilt && ex.status !== 404)) setState({ status: 'error', post: null, related: [] });
      });

    return () => { alive = false; };
  }, [slug]);

  if (state.status === 'loading') {
    return (
      <article className="post-page">
        <div className="container"><div className="blog-loading">Loading article…</div></div>
      </article>
    );
  }

  if (state.status === 'error') {
    return (
      <article className="post-page">
        <SEO title="Article Not Found" description="This article does not exist." noindex />
        <div className="container">
          <div className="blog-empty">
            <p><strong>Article not found.</strong></p>
            <p>It may have been unpublished, or the link is out of date.</p>
            <p><Link to="/blog">Back to the blog</Link></p>
          </div>
        </div>
      </article>
    );
  }

  const { post, related } = state;
  const decodedTitle = decodeHtmlEntities(post.title);
  const authorName = post.authorName || (typeof post.author === 'object' ? post.author?.name : post.author) || 'Kajal Zakhariya';

  const cover = assetUrl(post.coverImage) || '/assets/images/hero_frp_grating.webp';
  const description = decodeHtmlEntities(post.metaDescription || post.excerpt);
  const path = `/blog/${post.slug.replace(/^https-www-transpower-net-in-/, '')}`;
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: decodedTitle,
    description,
    image: cover.startsWith('http') ? cover : `${SITE_ORIGIN}${cover}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: { '@type': 'Person', name: authorName },
    publisher: { '@type': 'Organization', name: SITE_NAME, logo: { '@type': 'ImageObject', url: `${SITE_ORIGIN}/favicon.png` } },
    mainEntityOfPage: absoluteUrl(path),
  };

  return (
    <>
      <SEO
        title={decodeHtmlEntities(post.metaTitle) || decodedTitle}
        description={description}
        canonical={path}
        image={cover}
        type="article"
        jsonLd={articleLd}
      />
      <article className="post-page">
        <div className="container">
          <Link className="post-back" to="/blog">← All articles</Link>

          <header className="post-header">
            {post.tags && post.tags.length > 0 && (
              <div className="blog-card-tags">
                {post.tags.map((tag) => (
                  <Link className="blog-card-tag" key={tag} to={`/blog?tag=${encodeURIComponent(tag)}`}>
                    {decodeHtmlEntities(tag)}
                  </Link>
                ))}
              </div>
            )}

            <h1>{decodedTitle}</h1>

            <div className="post-meta">
              <span>By {authorName}</span>
              <span className="post-meta-divider">·</span>
              <span>{formatDate(post.publishedAt, { long: true })}</span>
              <span className="post-meta-divider">·</span>
              <span>{readingTime(post.content)} min read</span>
            </div>
          </header>

          <div className="post-cover">
            <img 
              src={post.coverImage ? assetUrl(post.coverImage) : '/assets/images/hero_frp_grating.webp'} 
              alt={post.coverAlt ? decodeHtmlEntities(post.coverAlt) : decodedTitle} 
              width="800" 
              height="450" 
              decoding="async" 
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/assets/images/hero_frp_grating.webp';
              }}
            />
          </div>

          {/* Content is authored by the site admin in the panel, so its HTML is
              rendered as-is — see the trust note in the README. Only the upload
              paths are touched, so inline images resolve against the API host
              rather than this one. */}
          <div className="post-body" dangerouslySetInnerHTML={{ __html: withLazyMedia(toDisplayHtml(post.content)) }} />

          <div className="post-cta">
            <h3>NEED A SPEC FOR YOUR SITE?</h3>
            <p>Our group engineers size FRP gratings, cable trays, gearboxes and switchgear panels to your load and environment.</p>
            <a href="/#quote" className="btn btn-primary"><span>Request a B2B Quote</span></a>
          </div>
        </div>
      </article>

      {related && related.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="section-title">More <span className="text-orange">Articles</span></h2>
            <div className="blog-grid">
              {related.map((r) => <BlogCard key={r.id || r._id} post={r} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
