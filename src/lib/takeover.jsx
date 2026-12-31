import { useEffect } from 'react';

/* A pre-built page is on screen before React is. React then takes it over in
   steps — the frame, the page, the home page's lower half — and each step
   compares its own markup with what is there. Anything that rewrites text on
   the page directly (the count-ups, edits saved in the admin panel) has to wait
   until the last step is done, or React finds text it did not write, throws the
   section away and draws it again.

   On a page React draws itself there is nothing to wait for, and whenTakenOver
   runs its function at once. */
let prebuilt = false;
const pending = new Set();
const waiting = new Set();

/** Called by main.jsx just before hydrating. */
export function beginTakeover(steps) {
  prebuilt = true;
  steps.forEach((s) => pending.add(s));
}

/** True while the first, pre-built page is still being taken over. */
export const isTakingOver = () => prebuilt && pending.size > 0;

/** Runs `fn` once the page is React's. Returns a function that cancels it. */
export function whenTakenOver(fn) {
  if (!isTakingOver()) { fn(); return () => {}; }
  waiting.add(fn);
  return () => waiting.delete(fn);
}

/** Last child of a <Suspense>: reports that everything in it is mounted. */
export function StepDone({ name }) {
  useEffect(() => {
    if (!pending.delete(name) || pending.size > 0) return;
    const ready = [...waiting];
    waiting.clear();
    ready.forEach((fn) => fn());
  }, [name]);
  return null;
}
