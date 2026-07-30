// ui.js — shared primitives for client + admin (no JSX, plain React.createElement)
const { useState, useEffect, useRef } = React;
const e = React.createElement;
const F = React.Fragment;

// ── Icons ────────────────────────────────────────────────────
function Icon({ name, size = 20, color = 'currentColor', stroke = 2 }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: color, strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    search: e(F, null, e('circle', { cx: 11, cy: 11, r: 7 }), e('path', { d: 'M21 21l-4-4' })),
    globe: e(F, null, e('circle', { cx: 12, cy: 12, r: 9 }), e('path', { d: 'M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18' })),
    plus: e(F, null, e('path', { d: 'M12 5v14M5 12h14' })),
    pencil: e(F, null, e('path', { d: 'M4 20h4L19 9l-4-4L4 16v4z' }), e('path', { d: 'M14 6l4 4' })),
    trash: e(F, null, e('path', { d: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13' })),
    close: e(F, null, e('path', { d: 'M6 6l12 12M18 6L6 18' })),
    chevR: e(F, null, e('path', { d: 'M9 6l6 6-6 6' })),
    chevL: e(F, null, e('path', { d: 'M15 6l-6 6 6 6' })),
    chevD: e(F, null, e('path', { d: 'M6 9l6 6 6-6' })),
    check: e(F, null, e('path', { d: 'M5 12l5 5L20 6' })),
    image: e(F, null, e('rect', { x: 3, y: 4, width: 18, height: 16, rx: 2 }), e('circle', { cx: 8.5, cy: 9.5, r: 1.5 }), e('path', { d: 'M21 16l-5-5L5 20' })),
    eye: e(F, null, e('path', { d: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z' }), e('circle', { cx: 12, cy: 12, r: 3 })),
    eyeOff: e(F, null, e('path', { d: 'M3 3l18 18M10.6 10.6a3 3 0 004.2 4.2M9.9 5.2A9.5 9.5 0 0112 5c6 0 10 7 10 7a17 17 0 01-3 3.6M6.1 6.5A17 17 0 002 12s4 7 10 7a9 9 0 003.4-.7' })),
    tag: e(F, null, e('path', { d: 'M3 11l8-8 9 9-8 8-9-9z' }), e('circle', { cx: 8, cy: 8, r: 1.4, fill: color, stroke: 'none' })),
    spark: e(F, null, e('path', { d: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z' })),
    clock: e(F, null, e('circle', { cx: 12, cy: 12, r: 9 }), e('path', { d: 'M12 7v5l3 2' })),
    back: e(F, null, e('path', { d: 'M11 5l-7 7 7 7M4 12h16' })),
    menu: e(F, null, e('path', { d: 'M4 7h16M4 12h16M4 17h16' })),
    grid: e(F, null, e('rect', { x: 3, y: 3, width: 7, height: 7, rx: 1.5 }), e('rect', { x: 14, y: 3, width: 7, height: 7, rx: 1.5 }), e('rect', { x: 3, y: 14, width: 7, height: 7, rx: 1.5 }), e('rect', { x: 14, y: 14, width: 7, height: 7, rx: 1.5 })),
    settings: e(F, null, e('circle', { cx: 12, cy: 12, r: 3 }), e('path', { d: 'M19.4 15a1.6 1.6 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.6 1.6 0 00-2.7.7 1.6 1.6 0 01-3.2 0 1.6 1.6 0 00-2.7-.7l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.6 1.6 0 00-.7-2.7 1.6 1.6 0 010-3.2 1.6 1.6 0 00.7-2.7l-.1-.1a2 2 0 112.8-2.8l.1.1a1.6 1.6 0 002.7-.7 1.6 1.6 0 013.2 0 1.6 1.6 0 002.7.7l.1-.1a2 2 0 112.8 2.8l-.1.1a1.6 1.6 0 00.7 2.7 1.6 1.6 0 010 3.2 1.6 1.6 0 00-1 .9z' })),
    arrowL: e(F, null, e('path', { d: 'M19 12H5M11 18l-6-6 6-6' })),
    star: e(F, null, e('path', { d: 'M12 3l2.6 6.3L21 10l-5 4.3L17.5 21 12 17.3 6.5 21 8 14.3 3 10l6.4-.7L12 3z' })),
    lock: e(F, null, e('rect', { x: 4.5, y: 10.5, width: 15, height: 10, rx: 2.2 }), e('path', { d: 'M8 10.5V7a4 4 0 018 0v3.5' })),
    logout: e(F, null, e('path', { d: 'M15 4h3a2 2 0 012 2v12a2 2 0 01-2 2h-3M10 17l-5-5 5-5M5 12h12' })),
    home: e(F, null, e('path', { d: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z' }), e('path', { d: 'M9 22V12h6v10' })),
    sun: e(F, null, e('circle', { cx: 12, cy: 12, r: 4 }), e('path', { d: 'M12 2v2M12 20v2M2 12h2M20 12h2M5.64 5.64l1.41 1.41M16.95 16.95l1.41 1.41M16.95 7.05l-1.41 1.41M5.64 18.36l1.41-1.41' })),
    drop: e('path', { d: 'M12 2.69l5.66 5.66a8 8 0 11-11.31 0z' }),
    cup: e(F, null, e('path', { d: 'M7 3h10l-2 16H9L7 3z' }), e('path', { d: 'M17 7h2a2 2 0 010 5h-2' }), e('path', { d: 'M8 8h8' })),
    ticket: e(F, null, e('path', { d: 'M2 9a3 3 0 000 6v2a2 2 0 002 2h16a2 2 0 002-2v-2a3 3 0 000-6V7a2 2 0 00-2-2H4a2 2 0 00-2 2v2z' }), e('path', { d: 'M9 12h6' })),
    fork:   e(F, null, e('path', { d: 'M8 3v5M11 3v5M14 3v5M8 8q3 4 6 0M11 12v9' })),
    coffee: e(F, null, e('path', { d: 'M5 9h14v6a5 5 0 01-5 5H10a5 5 0 01-5-5V9z' }), e('path', { d: 'M19 11h1a2 2 0 010 4h-1' }), e('path', { d: 'M9 7c0-1.2.8-2 .8-3.5M14 7c0-1.2.8-2 .8-3.5' })),
    trio:   e(F, null, e('circle', { cx:12, cy:5.5, r:3 }), e('circle', { cx:6, cy:16.5, r:3 }), e('circle', { cx:18, cy:16.5, r:3 })),
    bowl:   e(F, null, e('path', { d: 'M3 10h18M3 10c0 6 4 9 9 9s9-3 9-9' }), e('path', { d: 'M8 22h8' })),
  };
  return e('svg', { ...p, style: { display: 'block', flexShrink: 0 } }, paths[name] || null);
}

// ── Branded photo / placeholder ──────────────────────────────
function Dish({ photo, name, className = '', style = {}, round = 14 }) {
  if (photo) {
    return e('div', { className: 'dish-photo ' + className, style: { backgroundImage: `url("${photo}")`, borderRadius: round, ...style } });
  }
  return e('div', { className: 'dish-ph ' + className, style: { borderRadius: round, ...style } },
    e('div', { className: 'dish-ph-stripes' }),
    e('div', { className: 'dish-ph-inner' },
      e(Icon, { name: 'image', size: 18, color: 'rgba(225,29,36,0.9)', stroke: 1.6 }),
      e('span', { className: 'dish-ph-label' }, 'foto · ', name)
    )
  );
}

// ── Toggle switch ────────────────────────────────────────────
function Switch({ on, onChange }) {
  return e('button', { type: 'button', className: 'kz-switch' + (on ? ' on' : ''), onClick: () => onChange(!on), 'aria-pressed': on },
    e('span', { className: 'kz-switch-knob' })
  );
}

// ── Segmented control ────────────────────────────────────────
function Segmented({ options, value, onChange, small }) {
  return e('div', { className: 'kz-seg' + (small ? ' sm' : '') },
    options.map(o => e('button', {
      key: o.value, type: 'button',
      className: 'kz-seg-btn' + (value === o.value ? ' active' : ''),
      onClick: () => onChange(o.value),
    }, o.label))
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
  return e('div', { className: 'kz-sheet-wrap' + (shown ? ' show' : ''), 'aria-label': label },
    e('div', { className: 'kz-sheet-scrim', onClick: onClose }),
    e('div', { className: 'kz-sheet', style: { maxHeight: maxH } },
      e('div', { className: 'kz-sheet-grab', onClick: onClose }),
      children
    )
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
  return e('div', { className: 'kz-dialog-wrap' + (shown ? ' show' : ''), 'aria-label': label },
    e('div', { className: 'kz-dialog-scrim', onClick: onClose }),
    e('div', { className: 'kz-dialog' }, children)
  );
}

// ── Form fields ──────────────────────────────────────────────
function Field({ label, hint, children }) {
  return e('label', { className: 'kz-field' },
    e('span', { className: 'kz-field-label' }, label, hint && e('em', { className: 'kz-field-hint' }, hint)),
    children
  );
}
function TextInput(props) { return e('input', { className: 'kz-input', ...props }); }
function TextArea(props) { return e('textarea', { className: 'kz-input kz-textarea', ...props }); }

// ── Toast ────────────────────────────────────────────────────
function useToast() {
  const [toast, setToast] = useState(null);
  const show = (msg) => { setToast(msg); };
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2200); return () => clearTimeout(t); }, [toast]);
  const node = toast ? e('div', { className: 'kz-toast' }, e(Icon, { name: 'check', size: 16, color: '#fff' }), ' ' + toast) : null;
  return [node, show];
}

Object.assign(window, { Icon, Dish, Switch, Segmented, Sheet, Dialog, Field, TextInput, TextArea, useToast });
