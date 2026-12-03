import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown } from 'lucide-react';
import '../../styles/select-menu.css';

const GAP = 6;
const MAX_HEIGHT = 280;

/* A styled replacement for <select>, for any form.

   The list is drawn in the enclosing <dialog> (or <body>), not beside the
   field, so a scrolling or clipped form cannot cut it off. Focus stays on the
   button throughout; the highlighted option is announced through
   aria-activedescendant (the ARIA "select-only combobox" pattern). */
export default function SelectMenu({ label, options, value, onChange, placeholder = '', required = false, disabled = false, className = '' }) {
  const id = useId();
  const buttonRef = useRef(null);
  const listRef = useRef(null);
  const typed = useRef({ text: '', at: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [place, setPlace] = useState(null);

  const selected = options.findIndex((o) => o.value === value);
  const optionId = (i) => `${id}-o${i}`;

  const show = (index = Math.max(selected, 0)) => { setActive(index); setOpen(true); };
  const hide = () => setOpen(false);
  const choose = (i) => { onChange(options[i].value); hide(); buttonRef.current?.focus({ preventScroll: true }); };

  /* Under the field, or above it when there is more room there. */
  useLayoutEffect(() => {
    if (!open) { setPlace(null); return undefined; }
    const r = buttonRef.current.getBoundingClientRect();
    const below = window.innerHeight - r.bottom - GAP - 8;
    const above = r.top - GAP - 8;
    const wanted = Math.min(MAX_HEIGHT, options.length * 46 + 12);
    const up = below < wanted && above > below;
    setPlace({
      up,
      style: {
        left: r.left,
        width: r.width,
        maxHeight: Math.min(MAX_HEIGHT, Math.max(up ? above : below, 120)),
        ...(up ? { bottom: window.innerHeight - r.top + GAP } : { top: r.bottom + GAP }),
      },
    });

    const outside = (e) => {
      if (!buttonRef.current?.contains(e.target) && !listRef.current?.contains(e.target)) setOpen(false);
    };
    const moved = (e) => { if (!listRef.current?.contains(e.target)) setOpen(false); };
    const resized = () => setOpen(false);
    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('scroll', moved, true);
    window.addEventListener('resize', resized);
    return () => {
      document.removeEventListener('pointerdown', outside, true);
      document.removeEventListener('scroll', moved, true);
      window.removeEventListener('resize', resized);
    };
  }, [open, options.length]);

  /* Keep the highlighted option in view, moving only the list itself. */
  useEffect(() => {
    const list = listRef.current;
    const item = list?.children[active];
    if (!place || !item) return;
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop - 6;
    else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight + 6;
    }
  }, [active, place]);

  function onKeyDown(e) {
    const last = options.length - 1;
    const { key } = e;
    if (key.length === 1 && key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const now = Date.now();
      const text = (now - typed.current.at < 700 ? typed.current.text : '') + key.toLowerCase();
      typed.current = { text, at: now };
      const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(text));
      if (hit >= 0) { if (open) setActive(hit); else show(hit); }
      return;
    }
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) { e.preventDefault(); show(); }
      return;
    }
    if (key === 'Tab') { hide(); return; }
    const move = { ArrowDown: Math.min(active + 1, last), ArrowUp: Math.max(active - 1, 0), Home: 0, End: last };
    if (key in move) { e.preventDefault(); setActive(move[key]); }
    else if (key === 'Enter' || key === ' ') { e.preventDefault(); choose(active); }
    /* preventDefault also stops Escape closing the dialog behind the list. */
    else if (key === 'Escape') { e.preventDefault(); e.stopPropagation(); hide(); }
  }

  const host = open ? (buttonRef.current?.closest('dialog') || document.body) : null;

  return (
    <div className={`sm ${className}`}>
      <span className="sm-label" id={`${id}-l`} onClick={() => buttonRef.current?.focus()}>{label}{required ? ' *' : ''}</span>
      <div className="sm-field">
        <button
          ref={buttonRef}
          type="button"
          role="combobox"
          disabled={disabled}
          className={`form-control sm-button${open ? ' is-open' : ''}${selected < 0 ? ' is-empty' : ''}`}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? `${id}-list` : undefined}
          aria-labelledby={`${id}-l ${id}-v`}
          aria-required={required}
          aria-activedescendant={open ? optionId(active) : undefined}
          onClick={() => (open ? hide() : show())}
          onKeyDown={onKeyDown}
        >
          <span id={`${id}-v`} className="sm-value">{selected < 0 ? placeholder : options[selected].label}</span>
          <ChevronDown size={18} aria-hidden="true" />
        </button>
        {/* Lets the browser's own "Please fill out this field" work. */}
        {required && (
          <input
            className="sm-required"
            required
            tabIndex={-1}
            aria-hidden="true"
            autoComplete="off"
            value={value}
            onChange={() => {}}
            onFocus={() => buttonRef.current?.focus()}
          />
        )}
      </div>

      {host && createPortal(
        <ul
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={`${id}-l`}
          className={`sm-list${place?.up ? ' is-up' : ''}`}
          style={place ? place.style : { visibility: 'hidden' }}
          onMouseDown={(e) => e.preventDefault()}
        >
          {options.map((o, i) => (
            <li
              key={o.value}
              id={optionId(i)}
              role="option"
              aria-selected={i === selected}
              className={`sm-option${i === active ? ' is-active' : ''}`}
              onMouseMove={() => { if (i !== active) setActive(i); }}
              onClick={() => choose(i)}
            >
              <span>{o.label}</span>
              {i === selected && <Check size={18} aria-hidden="true" />}
            </li>
          ))}
        </ul>,
        host,
      )}
    </div>
  );
}
