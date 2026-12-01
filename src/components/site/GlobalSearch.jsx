import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, Package, FileText, MapPin, Newspaper } from 'lucide-react';
import { publicApi } from '../../api/client';
import { scrollToHash } from '../../utils/scroll';
import { searchSite, BROWSE_TYPES, POPULAR_SEARCHES } from '../../data/searchIndex';

/* ==========================================================================
   Global search — one search box, mounted two ways:

     <HomeSearch />     the bar at the top of the home page
     <SearchOverlay />  a dialog over any page, opened from the header's search
                        button, with "/" or with Ctrl/Cmd+K

   Products, pages and cities are matched in the browser against
   data/searchIndex.js, so those results are instant. Blog articles live in the
   database, so they are fetched from the API a beat behind the typing and
   added as their own group.
   ========================================================================== */

/* SiteHeader fires this rather than importing anything from here, which keeps
   the header free of search code. */
export const OPEN_SEARCH_EVENT = 'tp:search-open';

const GROUP_ICON = { Products: Package, Pages: FileText, Locations: MapPin, Articles: Newspaper };

const ARTICLE_DEBOUNCE_MS = 260;
const ARTICLE_LIMIT = 4;

/* ─── Article lookup ─────────────────────────────────────────────────────── */
function useArticleResults(query) {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setArticles([]);
      return undefined;
    }

    /* Only a flag: a reply that lands after the visitor has typed on is for a
       query that is no longer on screen, and is dropped. */
    const controller = new AbortController();
    const timer = setTimeout(() => {
      publicApi
        .listPosts({ q, page: 1, limit: ARTICLE_LIMIT })
        .then((res) => {
          if (controller.signal.aborted) return;
          setArticles(
            (res?.posts || []).map((post) => ({
              group: 'Articles',
              title: post.title,
              sub: post.excerpt || 'Blog article',
              to: `/blog/${post.slug}`,
            }))
          );
        })
        /* The API being unreachable must not break search — the three local
           groups are still correct without it. */
        .catch(() => { if (!controller.signal.aborted) setArticles([]); });
    }, ARTICLE_DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return articles;
}

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* Wraps the typed words in <mark> wherever they appear in a title. */
function Highlight({ text, query }) {
  const words = query.trim().split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return text;

  const pattern = new RegExp(`(${words.map(escapeRegExp).join('|')})`, 'ig');
  /* split() with a capture group puts every match at an odd index. */
  return text.split(pattern).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

/* ─── The search box ─────────────────────────────────────────────────────── */
function SearchBox({ variant, autoFocus = false, onNavigated, onClose }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const listId = useId();
  const inputRef = useRef(null);
  const rootRef = useRef(null);

  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(variant === 'dialog');
  const [active, setActive] = useState(-1);

  const isDialog = variant === 'dialog';
  const trimmed = query.trim();

  const localGroups = useMemo(() => searchSite(query), [query]);
  const articles = useArticleResults(query);

  /* With nothing typed, the panel offers the product types to browse. */
  const groups = useMemo(() => {
    if (!trimmed) return [{ group: 'Browse by product type', icon: 'Products', items: BROWSE_TYPES }];
    const all = [...localGroups];
    if (articles.length) all.push({ group: 'Articles', items: articles });
    return all;
  }, [trimmed, localGroups, articles]);

  /* One flat list is what the arrow keys walk; `at` maps back from a grouped
     position to its place in that list. */
  const flat = useMemo(() => groups.flatMap((g) => g.items), [groups]);
  const offsets = useMemo(() => {
    let n = 0;
    return groups.map((g) => { const start = n; n += g.items.length; return start; });
  }, [groups]);

  /* The first result is pre-selected while typing, so Enter does the obvious
     thing. Nothing is pre-selected in the browse list — Enter on an empty box
     should not send the visitor anywhere. */
  useEffect(() => {
    setActive(trimmed && flat.length ? 0 : -1);
  }, [trimmed, flat.length]);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  /* Keep the keyboard selection in view inside the scrolling list. */
  useEffect(() => {
    if (active < 0) return;
    document.getElementById(`${listId}-opt-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [active, listId]);

  /* The home-page bar closes when focus or a click lands outside it. */
  useEffect(() => {
    if (isDialog || !open) return undefined;
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isDialog, open]);

  const go = useCallback((item) => {
    setOpen(isDialog);
    setQuery('');
    inputRef.current?.blur();
    onNavigated?.();

    /* A section of the home page: scroll there directly when already on it,
       exactly as the header's own section links do. */
    if (item.to.startsWith('/#')) {
      const hash = item.to.slice(2);
      if (pathname === '/') {
        scrollToHash(hash, { smooth: true });
        navigate(item.to, { replace: true });
      } else {
        navigate(item.to);
      }
      return;
    }
    navigate(item.to);
  }, [isDialog, navigate, onNavigated, pathname]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!flat.length) return;
      e.preventDefault();
      setOpen(true);
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActive((i) => (i + step + flat.length) % flat.length);
    } else if (e.key === 'Enter') {
      if (active >= 0 && flat[active]) {
        e.preventDefault();
        go(flat[active]);
      }
    } else if (e.key === 'Escape') {
      /* First press clears what was typed, the next one closes. */
      if (query) {
        e.preventDefault();
        e.stopPropagation();
        setQuery('');
      } else if (isDialog) {
        onClose?.();
      } else {
        setOpen(false);
        inputRef.current?.blur();
      }
    }
  };

  const showPanel = isDialog || open;
  const activeId = active >= 0 ? `${listId}-opt-${active}` : undefined;

  /* Tabbing out of the home-page bar closes it, the same as clicking away. */
  const onBlur = (e) => {
    if (!isDialog && !rootRef.current?.contains(e.relatedTarget)) setOpen(false);
  };

  return (
    <div className="gs" ref={rootRef} onBlur={onBlur}>
      <div className="gs-field">
        <Search className="gs-field-icon" size={20} aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          className="gs-input"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="Search motors, switchgear, gear boxes, FRP gratings, cable trays…"
          aria-label="Search products, pages and locations"
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={activeId}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck="false"
          enterKeyHint="search"
        />
        {query && (
          <button
            type="button"
            className="gs-clear"
            aria-label="Clear search"
            onClick={() => { setQuery(''); inputRef.current?.focus(); }}
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
        {!query && !isDialog && <kbd className="gs-kbd" aria-hidden="true">/</kbd>}
        {isDialog && (
          <button type="button" className="gs-close" aria-label="Close search" onClick={onClose}>
            <X size={18} aria-hidden="true" />
          </button>
        )}
      </div>

      {showPanel && (
        <div className="gs-panel">
          <div className="gs-results" id={listId} role="listbox" aria-label="Search results">
            {flat.length === 0 ? (
              <p className="gs-empty" role="status">
                No matches for <strong>“{trimmed}”</strong>. Try a product name, a brand or a
                city — or <a href="/#quote" onClick={(e) => { e.preventDefault(); go({ to: '/#quote' }); }}>ask us for a quote</a> and
                we will find it for you.
              </p>
            ) : (
              groups.map((g, gi) => {
                const Icon = GROUP_ICON[g.icon || g.group] || FileText;
                return (
                  <div className="gs-group" key={g.group} role="group" aria-label={g.group}>
                    <div className="gs-group-title" aria-hidden="true">{g.group}</div>
                    <ul className="gs-list" role="presentation">
                      {g.items.map((item, ii) => {
                        const at = offsets[gi] + ii;
                        return (
                          <li
                            key={item.to + item.title}
                            id={`${listId}-opt-${at}`}
                            role="option"
                            aria-selected={at === active}
                            className={`gs-option${at === active ? ' is-active' : ''}`}
                            onMouseEnter={() => setActive(at)}
                            /* mousedown, not click: by the time a click fires
                               the input has blurred and closed the panel. */
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => go(item)}
                          >
                            <span className="gs-option-icon" aria-hidden="true"><Icon size={18} /></span>
                            <span className="gs-option-text">
                              <span className="gs-option-title"><Highlight text={item.title} query={query} /></span>
                              <span className="gs-option-sub">{item.sub}</span>
                            </span>
                            <ArrowRight className="gs-option-go" size={16} aria-hidden="true" />
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })
            )}
          </div>

          <div className="gs-hints" aria-hidden="true">
            <span><kbd className="gs-kbd">↑</kbd><kbd className="gs-kbd">↓</kbd> to move</span>
            <span><kbd className="gs-kbd">Enter</kbd> to open</span>
            <span><kbd className="gs-kbd">Esc</kbd> to {isDialog ? 'close' : 'clear'}</span>
          </div>
        </div>
      )}

      {/* Shortcuts to the commonest lookups. Hidden once the panel is open on
          the home page — it would sit underneath the results. */}
      {(isDialog ? !trimmed : !open) && (
        <div className="gs-popular">
          <span className="gs-popular-label">Popular</span>
          {POPULAR_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              className="gs-chip"
              onClick={() => { setQuery(term); setOpen(true); inputRef.current?.focus(); }}
            >
              {term}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Home page bar ──────────────────────────────────────────────────────── */
export function HomeSearch() {
  return (
    <section className="home-search" aria-label="Site search">
      <div className="container">
        <div className="home-search-inner">
          <SearchBox variant="inline" />
        </div>
      </div>
    </section>
  );
}

/* ─── Overlay ────────────────────────────────────────────────────────────── */
const isTypingTarget = (el) =>
  !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

export function SearchOverlay() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const dialogRef = useRef(null);
  const returnFocusTo = useRef(null);

  const close = useCallback(() => setOpen(false), []);

  /* Opened by the header button's event, by "/" and by Ctrl/Cmd+K. "/" is left
     alone while the visitor is typing in a form — it is a character there. */
  useEffect(() => {
    const show = () => {
      returnFocusTo.current = document.activeElement;
      setOpen(true);
    };
    const onKeyDown = (e) => {
      const cmdK = (e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'k';
      const slash = e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !isTypingTarget(e.target);
      if (!cmdK && !slash) return;
      e.preventDefault();
      show();
    };
    window.addEventListener(OPEN_SEARCH_EVENT, show);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener(OPEN_SEARCH_EVENT, show);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  /* Any navigation closes it — including the browser's back button. */
  useEffect(() => { setOpen(false); }, [pathname]);

  /* While open: lock the page behind it, keep Tab inside it, and hand focus
     back to whatever opened it afterwards. */
  useEffect(() => {
    if (!open) return undefined;

    /* Locked on <html>, not <body>: global.css gives <html> its own overflow-x,
       so the viewport takes its scrolling from <html> and a lock on <body> is
       never propagated to it. The padding stands in for the scrollbar that
       disappears, so the page behind does not jump sideways. */
    const root = document.documentElement;
    const previous = { overflow: root.style.overflow, paddingRight: root.style.paddingRight };
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = 'hidden';
    if (scrollbar > 0) root.style.paddingRight = `${scrollbar}px`;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') { setOpen(false); return; }
      if (e.key !== 'Tab') return;
      const focusable = dialogRef.current?.querySelectorAll('input, button, a[href]');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      root.style.overflow = previous.overflow;
      root.style.paddingRight = previous.paddingRight;
      const el = returnFocusTo.current;
      if (el && typeof el.focus === 'function' && document.contains(el)) el.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="gs-overlay"
      onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      <div className="gs-dialog" ref={dialogRef} role="dialog" aria-modal="true" aria-label="Search the site">
        <SearchBox variant="dialog" autoFocus onNavigated={close} onClose={close} />
      </div>
    </div>
  );
}

export default HomeSearch;
