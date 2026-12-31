import { createContext, useContext } from 'react';

/* Data a pre-built page was written with (the latest articles, one article).
   The browser starts from the same data, so what a visitor sees first is what
   the HTML already says; the page then asks the API for anything newer. */
export const InitialData = createContext(null);

export const useInitialData = (key) => useContext(InitialData)?.[key] ?? null;

export const DATA_ELEMENT_ID = 'tp-data';

export function readInitialData() {
  const el = document.getElementById(DATA_ELEMENT_ID);
  if (!el) return null;
  try { return JSON.parse(el.textContent); } catch { return null; }
}
