import { lazy, useState } from 'react';

/* React.lazy, plus a preload() that makes the page render straight away.

   A lazy component always pauses for a moment the first time, even when its
   file has already arrived. On a pre-built page that pause would blank out HTML
   the visitor is already reading. After preload(), there is nothing to wait
   for. */
export function lazyPage(load) {
  let Loaded = null;
  const Lazy = lazy(load);

  function Page(props) {
    /* Chosen once: switching between the two later would remount the page. */
    const [Component] = useState(() => Loaded || Lazy);
    return <Component {...props} />;
  }
  Page.preload = () => load().then((m) => { Loaded = m.default; });
  return Page;
}
