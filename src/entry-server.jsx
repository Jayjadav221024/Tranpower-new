import { StrictMode } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Writable } from 'node:stream';

import Root from './Root';
import { HeadCollector } from './components/common/SEO';
import { headToHtml, safeJson } from './lib/head';
import { DATA_ELEMENT_ID } from './lib/initialData';
import './styles/global.css';

export { routeSource } from './App';

/* Renders one address to HTML. Runs only at build time — scripts/prerender.mjs
   calls it once per page. */
export function render(url, data = null) {
  return new Promise((resolve, reject) => {
    const collector = {};
    const chunks = [];
    const errors = [];

    const sink = new Writable({
      write(chunk, _enc, done) { chunks.push(Buffer.from(chunk)); done(); },
      final(done) {
        done();
        if (errors.length) reject(errors[0]);
        else resolve({
          /* Joined first, decoded once: a chunk can end half way through a character. */
          html: Buffer.concat(chunks).toString('utf8'),
          head: collector.head,
          headHtml: collector.head ? headToHtml(collector.head) : '',
          dataHtml: data ? `<script type="application/json" id="${DATA_ELEMENT_ID}">${safeJson(data)}</script>` : '',
        });
      },
    });

    const stream = renderToPipeableStream(
      <StrictMode>
        <HeadCollector.Provider value={collector}>
          <StaticRouter location={url}>
            <Root data={data} />
          </StaticRouter>
        </HeadCollector.Provider>
      </StrictMode>,
      {
        /* Without this React moves large sections out of place and puts them
           back with a script — invisible to anything that does not run one. */
        progressiveChunkSize: Number.MAX_SAFE_INTEGER,
        onAllReady() { stream.pipe(sink); },
        onError(err) { errors.push(err); },
        onShellError: reject,
      },
    );
  });
}
