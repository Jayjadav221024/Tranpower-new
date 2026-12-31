import { createContext, useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { applyHead, buildHead } from '../../lib/head';

/* Set only while the site is being pre-built: the build hands in an object and
   reads the page's head back out of it. In the browser it stays null. */
export const HeadCollector = createContext(null);

/**
 * One per page. Sets the title, description, canonical address, sharing cards
 * and structured data.
 *
 * `canonical` defaults to the page's own address, so every page points at
 * itself without having to say so.
 */
export default function SEO({ title, description, canonical, image, type, noindex, jsonLd }) {
  const { pathname } = useLocation();
  const collector = useContext(HeadCollector);
  const head = buildHead({ title, description, path: canonical || pathname, image, type, noindex, jsonLd });

  if (collector) collector.head = head;

  /* Compared by value: the head object is new on every render. */
  const signature = JSON.stringify(head);
  useEffect(() => { applyHead(JSON.parse(signature)); }, [signature]);

  return null;
}
