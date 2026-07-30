// kuzkoi-ui.jsx — shared primitives for client + admin
const { useState, useEffect, useRef } = React;

// ── Icons ────────────────────────────────────────────────────
function Icon({ name, size = 20, color = 'currentColor', stroke = 2 }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: color, strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    pencil: <><path d="M4 20h4L19 9l-4-4L4 16v4z" /><path d="M14 6l4 4" /></>,
    trash: <><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" /></>,
    close: <><path d="M6 6l12 12M18 6L6 18" /></>,
    chevR: <><path d="M9 6l6 6-6 6" /></>,
    chevL: <><path d="M15 6l-6 6 6 6" /></>,
    chevD: <><path d="M6 9l6 6 6-6" /></>,
    check: <><path d="M5 12l5 5L20 6" /></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9.5" r="1.5" /><path d="M21 16l-5-5L5 20" /></>,
    eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
    eyeOff: <><path d="M3 3l18 18M10.6 10.6a3 3 0 004.2 4.2M9.9 5.2A9.5 9.5 0 0112 5c6 0 10 7 10 7a17 17 0 01-3 3.6M6.1 6.5A17 17 0 002 12s4 7 10 7a9 9 0 003.4-.7" /></>,
    tag: <><path d="M3 11l8-8 9 9-8 8-9-9z" /><circle cx="8" cy="8" r="1.4" fill={color} stroke="none" /></>,
    spark: <><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    back: <><path d="M11 5l-7 7 7 7M4 12h16" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.6 1.6 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.6 1.6 0 00-2.7.7 1.6 1.6 0 01-3.2 0 1.6 1.6 0 00-2.7-.7l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.6 1.6 0 00-.7-2.7 1.6 1.6 0 010-3.2 1.6 1.6 0 00.7-2.7l-.1-.1a2 2 0 112.8-2.8l.1.1a1.6 1.6 0 002.7-.7 1.6 1.6 0 013.2 0 1.6 1.6 0 002.7.7l.1-.1a2 2 0 112.8 2.8l-.1.1a1.6 1.6 0 00.7 2.7 1.6 1.6 0 010 3.2 1.6 1.6 0 00-1 .9z" /></>,
    arrowL: <><path d="M19 12H5M11 18l-6-6 6-6" /></>,
    star: <><path d="M12 3l2.6 6.3L21 10l-5 4.3L17.5 21 12 17.3 6.5 21 8 14.3 3 10l6.4-.7L12 3z" /></>,
    lock: <><rect x="4.5" y="10.5" width="15" height="10" rx="2.2" /><path d="M8 10.5V7a4 4 0 018 0v3.5" /></>,
    logout: <><path d="M15 4h3a2 2 0 012 2v12a2 2 0 01-2 2h-3M10 17l-5-5 5-5M5 12h12" /></>,
  };
  return <svg {...p} style={{ display: 'block', flexShrink: 0 }}>{paths[name] || null}</svg>;
}

// ── Branded photo / placeholder ──────────────────────────────
function Dish({ photo, name, className = '', style = {}, round = 14 }) {
  if (photo) {
    return <div className={'dish-photo ' + className} style={{ backgroundImage: `url("${photo}")`, borderRadius: round, ...style }} />;
  }
  return (
    <div className={'dish-ph ' + className} style={{ borderRadius: round, ...style }}>
      <div className="dish-ph-stripes" />
      <div className="dish-ph-inner">
        <Icon name="image" size={18} color="rgba(225,29,36,0.9)" stroke={1.6} />
        <span className="dish-ph-label">foto · {name}</span>
      </div>
    </div>
  );
}

// ── Toggle switch ────────────────────────────────────────────
function Switch({ on, onChange }) {
  return (
    <button type="button" className={'kz-switch' + (on ? ' on' : '')} onClick={() => onChange(!on)} aria-pressed={on}>
      <span className="kz-switch-knob" />
    </button>
  );
}

// ── Segmented control ────────────────────────────────────────
function Segmented({ options, value, onChange, small }) {
  return (
    <div className={'kz-seg' + (small ? ' sm' : '')}>
      {options.map(o => (
        <button key={o.value} type="button" className={'kz-seg-btn' + (value === o.value ? ' active' : '')} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

// ── Bottom sheet ─────────────────────────────────────────────
function Sheet({ open, onClose, children, maxH = '92%', label }) {
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    let t;
    if (open) { setMounted(true); t = setTimeout(() => setShown(true), 20); }
    else { setShown(false); t = setTimeout(() => setMounted(false), 320); }
    return () => clearTimeout(t);
  }, [open]);
  if (!mounted) return null;
  return (
    <div className={'kz-sheet-wrap' + (shown ? ' show' : '')} aria-label={label}>
      <div className="kz-sheet-scrim" onClick={onClose} />
      <div className="kz-sheet" style={{ maxHeight: maxH }}>
        <div className="kz-sheet-grab" onClick={onClose} />
        {children}
      </div>
    </div>
  );
}

// ── Centered dialog (admin confirm/form) ─────────────────────
function Dialog({ open, onClose, children, label }) {
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    let t;
    if (open) { setMounted(true); t = setTimeout(() => setShown(true), 20); }
    else { setShown(false); t = setTimeout(() => setMounted(false), 260); }
    return () => clearTimeout(t);
  }, [open]);
  if (!mounted) return null;
  return (
    <div className={'kz-dialog-wrap' + (shown ? ' show' : '')} aria-label={label}>
      <div className="kz-dialog-scrim" onClick={onClose} />
      <div className="kz-dialog">{children}</div>
    </div>
  );
}

// ── Form fields ──────────────────────────────────────────────
function Field({ label, hint, children }) {
  return (
    <label className="kz-field">
      <span className="kz-field-label">{label}{hint && <em className="kz-field-hint">{hint}</em>}</span>
      {children}
    </label>
  );
}
function TextInput(props) { return <input className="kz-input" {...props} />; }
function TextArea(props) { return <textarea className="kz-input kz-textarea" {...props} />; }

// ── Toast ────────────────────────────────────────────────────
function useToast() {
  const [toast, setToast] = useState(null);
  const show = (msg) => { setToast(msg); };
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2200); return () => clearTimeout(t); }, [toast]);
  const node = toast ? <div className="kz-toast"><Icon name="check" size={16} color="#fff" /> {toast}</div> : null;
  return [node, show];
}

Object.assign(window, { Icon, Dish, Switch, Segmented, Sheet, Dialog, Field, TextInput, TextArea, useToast });
