// admin.js — owner dashboard (desktop), login gate, and app root
const DKEY = 'kuzkoi_menu_v2';
const OKEY = 'kuzkoi_orders_v1';
const AUTHKEY = 'kuzkoi_admin_auth';
const ADMIN_PASS = 'kuzkoi2026';   // clave de demostración — cámbiala en producción

const GALLERY = [
  { src: 'assets/photos/causa-acevichada.jpg', label: 'Causa Acevichada' },
  { src: 'assets/photos/ceviche-peruano.jpg', label: 'Ceviche Peruano' },
  { src: 'assets/photos/ceviche-aji-amarillo.jpg', label: 'Ceviche Ají Amarillo' },
  { src: 'assets/photos/ceviche-aji-rocoto.jpg', label: 'Ceviche Ají Rocoto' },
  { src: 'assets/photos/desayuno-americano.jpg', label: 'Desayuno Americano' },
  { src: 'assets/photos/desayuno-andino.jpg', label: 'Desayuno Andino' },
  { src: 'assets/photos/tostada-peruana.jpg', label: 'Tostada Peruana' },
  { src: 'assets/photos/tostada-pollo.jpg', label: 'Tostada de Pollo' },
  { src: 'assets/photos/arroz-chaufa.jpg', label: 'Arroz / Chaufa' },
];

// ── Photo picker ─────────────────────────────────────────────
function PhotoPicker({ value, onChange }) {
  return e('div', { className: 'dpicker' },
    e('button', { type: 'button', className: 'dpick none' + (!value ? ' sel' : ''), onClick: () => onChange(null) },
      e(Icon, { name: 'image', size: 20, color: 'rgba(245,241,235,0.5)' }),
      e('span', null, 'Sin foto')
    ),
    GALLERY.map(g => e('button', {
      type: 'button', key: g.src,
      className: 'dpick' + (value === g.src ? ' sel' : ''),
      onClick: () => onChange(g.src),
      style: { backgroundImage: `url("${g.src}")` },
      title: g.label,
    }, value === g.src && e('span', { className: 'dpick-check' }, e(Icon, { name: 'check', size: 15, color: '#fff', stroke: 3 }))))
  );
}

// ── Item editor (in dialog) ──────────────────────────────────
function ItemForm({ draft, categories, onChange, onSave, onDelete, onClose }) {
  const cat = categories.find(c => c.id === draft.cat) || categories[0];
  const isList = cat.layout === 'list';
  const set = (patch) => onChange({ ...draft, ...patch });
  const setN = (k, v) => set({ name: { ...draft.name, [k]: v } });
  const setD = (k, v) => set({ desc: { ...draft.desc, [k]: v } });
  const valid = draft.name.es.trim() && draft.price !== '' && !isNaN(parseFloat(draft.price));

  return e('div', { className: 'dform' },
    e('div', { className: 'dform-head' },
      e('div', null,
        e('div', { className: 'dform-title' }, draft.id ? 'Editar producto' : 'Nuevo producto'),
        e('div', { className: 'dform-sub' }, 'Los cambios se publican al instante en la carta.')
      ),
      e('button', { className: 'x-btn', onClick: onClose }, e(Icon, { name: 'close', size: 18, color: 'var(--muted)' }))
    ),
    e('div', { className: 'dform-body' },
      e('div', { className: 'dform-grid' },
        e('div', { className: 'dcol-main' },
          e('div', { className: 'frow' },
            e(Field, { label: 'Categoría' },
              e('div', { className: 'dselect' },
                e('select', { className: 'kz-input', value: draft.cat, onChange: ev => set({ cat: ev.target.value }) },
                  categories.map(c => e('option', { key: c.id, value: c.id }, c.name.es))
                ),
                e(Icon, { name: 'chevD', size: 16, color: 'rgba(245,241,235,0.5)' })
              )
            ),
            e(Field, { label: 'Precio', hint: 'USD' },
              e('div', { className: 'price-input' },
                e('span', null, '$'),
                e(TextInput, { type: 'number', step: '0.25', value: draft.price, onChange: ev => set({ price: ev.target.value }), placeholder: '0.00' })
              )
            )
          ),
          e('div', { className: 'frow' },
            e(Field, { label: 'Nombre', hint: 'ES' }, e(TextInput, { value: draft.name.es, onChange: ev => setN('es', ev.target.value), placeholder: 'Ceviche Peruano' })),
            e(Field, { label: 'Name', hint: 'EN' }, e(TextInput, { value: draft.name.en, onChange: ev => setN('en', ev.target.value), placeholder: 'Peruvian Ceviche' }))
          ),
          isList
            ? e(Field, { label: 'Grupo', hint: 'Café · Bebidas · Postres…' }, e(TextInput, { value: draft.group || '', onChange: ev => set({ group: ev.target.value }), placeholder: 'Café' }))
            : e('div', { className: 'frow' },
                e(Field, { label: 'Descripción', hint: 'ES' }, e(TextArea, { rows: 4, value: draft.desc.es, onChange: ev => setD('es', ev.target.value), placeholder: 'Ingredientes y preparación…' })),
                e(Field, { label: 'Description', hint: 'EN' }, e(TextArea, { rows: 4, value: draft.desc.en, onChange: ev => setD('en', ev.target.value), placeholder: 'Ingredients & prep…' }))
              ),
          e('div', { className: 'dtoggles' },
            e('div', { className: 'dtoggle' + (draft.available ? ' on' : ''), onClick: () => set({ available: !draft.available }) },
              e('span', { className: 'dtoggle-sw' }, e(Switch, { on: draft.available, onChange: () => {} })),
              e('div', null, e('div', { className: 'dt-l' }, 'Disponible'), e('div', { className: 'dt-s' }, 'Visible en la carta'))
            ),
            !isList && e('div', { className: 'dtoggle' + (draft.featured ? ' on' : ''), onClick: () => set({ featured: !draft.featured }) },
              e('span', { className: 'dtoggle-sw' }, e(Switch, { on: !!draft.featured, onChange: () => {} })),
              e('div', null, e('div', { className: 'dt-l' }, 'Recomendado'), e('div', { className: 'dt-s' }, 'Tarjeta grande con foto'))
            )
          )
        ),
        !isList && e('div', { className: 'dcol-side' },
          e(Field, { label: 'Foto del plato' }, e(PhotoPicker, { value: draft.photo, onChange: v => set({ photo: v }) })),
          e('div', { className: 'dprev' },
            e('div', { className: 'dprev-label' }, 'Vista previa'),
            e(Dish, { photo: draft.photo, name: draft.name.es || 'Plato', className: 'dprev-photo', round: 12 }),
            e('div', { className: 'dprev-name' }, draft.name.es || 'Nombre del plato'),
            e('div', { className: 'dprev-price' }, draft.price ? money(parseFloat(draft.price) || 0) : '$0.00')
          )
        )
      )
    ),
    e('div', { className: 'dform-foot' },
      draft.id ? e('button', { className: 'dlink-danger', onClick: onDelete }, e(Icon, { name: 'trash', size: 16, color: 'var(--red)' }), 'Eliminar') : e('span'),
      e('div', { className: 'dform-actions' },
        e('button', { className: 'dbtn ghost', onClick: onClose }, 'Cancelar'),
        e('button', { className: 'dbtn primary', disabled: !valid, onClick: onSave }, draft.id ? 'Guardar cambios' : 'Crear producto')
      )
    )
  );
}

// ── Promo editor ─────────────────────────────────────────────
function PromoForm({ draft, onChange, onSave, onDelete, onClose }) {
  const set = (patch) => onChange({ ...draft, ...patch });
  const setT = (k, v) => set({ title: { ...draft.title, [k]: v } });
  const setD = (k, v) => set({ desc: { ...draft.desc, [k]: v } });
  const setB = (k, v) => set({ badge: { ...draft.badge, [k]: v } });
  const setDay = (k, v) => set({ days: { ...draft.days, [k]: v } });
  const valid = draft.title.es.trim();

  return e('div', { className: 'dform' },
    e('div', { className: 'dform-head' },
      e('div', null,
        e('div', { className: 'dform-title' }, draft.id ? 'Editar promoción' : 'Nueva promoción'),
        e('div', { className: 'dform-sub' }, 'Aparecen en el carrusel "Promociones de la semana".')
      ),
      e('button', { className: 'x-btn', onClick: onClose }, e(Icon, { name: 'close', size: 18, color: 'var(--muted)' }))
    ),
    e('div', { className: 'dform-body' },
      e('div', { className: 'dform-grid' },
        e('div', { className: 'dcol-main' },
          e('div', { className: 'frow' },
            e(Field, { label: 'Título', hint: 'ES' }, e(TextInput, { value: draft.title.es, onChange: ev => setT('es', ev.target.value), placeholder: 'Martes de Ceviche' })),
            e(Field, { label: 'Title', hint: 'EN' }, e(TextInput, { value: draft.title.en, onChange: ev => setT('en', ev.target.value), placeholder: 'Ceviche Tuesday' }))
          ),
          e('div', { className: 'frow' },
            e(Field, { label: 'Descripción', hint: 'ES' }, e(TextArea, { rows: 3, value: draft.desc.es, onChange: ev => setD('es', ev.target.value) })),
            e(Field, { label: 'Description', hint: 'EN' }, e(TextArea, { rows: 3, value: draft.desc.en, onChange: ev => setD('en', ev.target.value) }))
          ),
          e('div', { className: 'frow four' },
            e(Field, { label: 'Etiqueta', hint: 'ES' }, e(TextInput, { value: draft.badge.es, onChange: ev => setB('es', ev.target.value), placeholder: '2x1' })),
            e(Field, { label: 'Badge', hint: 'EN' }, e(TextInput, { value: draft.badge.en, onChange: ev => setB('en', ev.target.value), placeholder: '2x1' })),
            e(Field, { label: 'Precio', hint: 'USD' }, e('div', { className: 'price-input' }, e('span', null, '$'), e(TextInput, { type: 'number', step: '0.25', value: draft.price, onChange: ev => set({ price: ev.target.value }) }))),
            e(Field, { label: 'Antes', hint: 'opc.' }, e('div', { className: 'price-input' }, e('span', null, '$'), e(TextInput, { type: 'number', step: '0.25', value: draft.was ?? '', onChange: ev => set({ was: ev.target.value === '' ? null : ev.target.value }) })))
          ),
          e('div', { className: 'frow' },
            e(Field, { label: 'Vigencia', hint: 'ES' }, e(TextInput, { value: draft.days.es, onChange: ev => setDay('es', ev.target.value), placeholder: 'Martes' })),
            e(Field, { label: 'When', hint: 'EN' }, e(TextInput, { value: draft.days.en, onChange: ev => setDay('en', ev.target.value), placeholder: 'Tuesdays' }))
          ),
          e('div', { className: 'dtoggle wide' + (draft.active ? ' on' : ''), onClick: () => set({ active: !draft.active }) },
            e('span', { className: 'dtoggle-sw' }, e(Switch, { on: draft.active, onChange: () => {} })),
            e('div', null, e('div', { className: 'dt-l' }, 'Promoción activa'), e('div', { className: 'dt-s' }, 'Visible en la carta del cliente'))
          )
        ),
        e('div', { className: 'dcol-side' },
          e(Field, { label: 'Foto' }, e(PhotoPicker, { value: draft.photo, onChange: v => set({ photo: v }) })),
          e('div', { className: 'dprev' },
            e('div', { className: 'dprev-label' }, 'Vista previa'),
            e('div', { className: 'dprev-photo promo', style: { backgroundImage: draft.photo ? `url("${draft.photo}")` : 'none' } },
              e('span', { className: 'dprev-badge' }, draft.badge.es || 'Promo')
            ),
            e('div', { className: 'dprev-name' }, draft.title.es || 'Título de la promo'),
            e('div', { className: 'dprev-price' },
              draft.price ? money(parseFloat(draft.price) || 0) : '$0.00',
              draft.was ? e('em', { className: 'dprev-was' }, money(parseFloat(draft.was) || 0)) : null
            )
          )
        )
      )
    ),
    e('div', { className: 'dform-foot' },
      draft.id ? e('button', { className: 'dlink-danger', onClick: onDelete }, e(Icon, { name: 'trash', size: 16, color: 'var(--red)' }), 'Eliminar') : e('span'),
      e('div', { className: 'dform-actions' },
        e('button', { className: 'dbtn ghost', onClick: onClose }, 'Cancelar'),
        e('button', { className: 'dbtn primary', disabled: !valid, onClick: onSave }, draft.id ? 'Guardar cambios' : 'Crear promoción')
      )
    )
  );
}

// ── Mesas / QR ───────────────────────────────────────────────
function QRBlock({ url, size }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || !url || typeof QRCode === 'undefined') return;
    ref.current.innerHTML = '';
    new QRCode(ref.current, { text: url, width: size, height: size, colorDark: '#0C0B0B', colorLight: '#ffffff' });
  }, [url, size]);
  return e('div', { ref, className: 'qr-block' });
}

const SITE_URL_KEY = 'kuzkoi_site_url';

function MesasPanel({ numMesas, onSetNum }) {
  const autoUrl = window.location.origin + window.location.pathname.replace(/admin\.html.*$/, 'index.html');
  const [siteUrl, setSiteUrlState] = useState(() => {
    try { return localStorage.getItem(SITE_URL_KEY) || autoUrl; } catch { return autoUrl; }
  });
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(siteUrl);
  const [selected, setSelected] = useState(null);

  const saveUrl = () => {
    const clean = draft.trim().replace(/\/+$/, '');
    setSiteUrlState(clean);
    try { localStorage.setItem(SITE_URL_KEY, clean); } catch {}
    setEditing(false);
  };

  const baseUrl = siteUrl.replace(/index\.html$/, '') + 'index.html';
  const tables = Array.from({ length: numMesas }, (_, i) => i + 1);
  const isLocal = siteUrl.startsWith('file:') || siteUrl.includes('localhost') || siteUrl.includes('127.0.0.1');

  return e('div', { className: 'mesas-panel' },
    e('div', { className: 'mesas-config-bar' },
      e('div', { style: { flex: 1 } },
        e('div', { className: 'mesas-config-title' }, 'Mesas activas'),
        e('div', { className: 'mesas-config-sub' }, 'Imprime o muestra el QR de cada mesa. El cliente escanea y el pedido queda asignado automáticamente.')
      ),
      e('label', { className: 'mesas-num-wrap' },
        e('span', null, 'Número de mesas:'),
        e('input', { type: 'number', className: 'mesas-num-input kz-input', min: 1, max: 50,
          value: numMesas, onChange: ev => onSetNum(Math.max(1, parseInt(ev.target.value) || 1)) })
      )
    ),

    e('div', { className: 'mesas-url-bar' },
      e('div', { className: 'mesas-url-label' }, '🌐 URL pública del menú'),
      isLocal && e('div', { className: 'mesas-url-warn' },
        '⚠️ Estás usando una URL local — los QR no funcionarán en teléfonos. Ingresa la URL de GitHub Pages.'
      ),
      editing
        ? e('div', { className: 'mesas-url-edit' },
            e('input', { className: 'kz-input', value: draft,
              onChange: ev => setDraft(ev.target.value),
              placeholder: 'https://tu-usuario.github.io/kuskoi',
              onKeyDown: ev => { if (ev.key === 'Enter') saveUrl(); } }),
            e('button', { className: 'dbtn primary sm', onClick: saveUrl }, 'Guardar'),
            e('button', { className: 'dbtn ghost sm', onClick: () => setEditing(false) }, 'Cancelar')
          )
        : e('div', { className: 'mesas-url-row' },
            e('code', { className: 'mesas-url-val' }, siteUrl),
            e('button', { className: 'dbtn ghost sm', onClick: () => { setDraft(siteUrl); setEditing(true); } },
              e(Icon, { name: 'pencil', size: 13, color: 'var(--text)' }), 'Cambiar'
            )
          )
    ),

    e('div', { className: 'mesas-grid' },
      tables.map(n => {
        const url = baseUrl + '?mesa=' + n;
        return e('div', { key: n, className: 'mesa-card' + (selected === n ? ' sel' : ''), onClick: () => setSelected(n === selected ? null : n) },
          e('div', { className: 'mesa-card-num' }, 'Mesa ' + n),
          e(QRBlock, { url, size: 150 }),
          e('div', { className: 'mesa-card-url' }, '?mesa=' + n),
          e('div', { className: 'mesa-card-actions' },
            e('a', { className: 'dbtn ghost sm', href: url, target: '_blank', rel: 'noopener' },
              e(Icon, { name: 'eye', size: 14, color: 'var(--text)' }), 'Ver menú'
            ),
            e('button', { className: 'dbtn ghost sm', onClick: (ev) => { ev.stopPropagation(); window.print(); } },
              e(Icon, { name: 'image', size: 14, color: 'var(--text)' }), 'Imprimir'
            )
          )
        );
      })
    )
  );
}

// ── Orders ───────────────────────────────────────────────────
const STATUS_NEXT = { pending: 'prep', prep: 'done' };
const STATUS_LABEL = { pending: '→ Preparando', prep: '→ Listo' };
const STATUS_COL = { pending: 'Pendiente', prep: 'En preparación', done: 'Listo ✓' };
const STATUS_CLS  = { pending: 'ocol-pending', prep: 'ocol-prep', done: 'ocol-done' };
const ESTADO_A_STATUS = { pendiente: 'pending', en_proceso: 'prep', listo: 'done' };
const STATUS_A_ESTADO = { pending: 'pendiente', prep: 'en_proceso', done: 'listo' };
const mapRow = (row) => ({
  id: row.id,
  mesa: row.mesa || 'S/N',
  items: row.items || [],
  note: row.nota || '',
  total: (row.items || []).reduce((s, it) => s + (it.price || 0) * (it.qty || 1), 0),
  status: ESTADO_A_STATUS[row.estado] || 'pending',
  time: new Date(row.created_at).toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' }),
  timestamp: new Date(row.created_at).getTime(),
});

function OrderCard({ order, onStatus, onDelete }) {
  const next = STATUS_NEXT[order.status];
  return e('div', { className: 'ocard ocard-' + order.status },
    e('div', { className: 'ocard-head' },
      e('span', { className: 'ocard-mesa' }, 'Mesa ' + order.mesa),
      e('span', { className: 'ocard-time' }, order.time)
    ),
    e('ul', { className: 'ocard-items' },
      order.items.map((it, i) => e('li', { key: i },
        e('span', { className: 'ocard-item-qty' }, it.qty + '×'),
        e('span', { className: 'ocard-item-name' }, it.name.es || it.name),
        e('span', { className: 'ocard-item-price' }, money(it.price * it.qty))
      ))
    ),
    order.note && e('div', { className: 'ocard-note' }, '📝 ' + order.note),
    e('div', { className: 'ocard-total' }, 'Total: ', e('strong', null, money(order.total))),
    e('div', { className: 'ocard-actions' },
      next && e('button', { className: 'dbtn primary sm', onClick: () => onStatus(order.id, next) }, STATUS_LABEL[order.status]),
      e('button', { className: 'dbtn ghost sm ocard-del-btn', title: 'Eliminar orden', onClick: () => onDelete(order.id) },
        e(Icon, { name: 'trash', size: 14, color: 'var(--red)' })
      )
    )
  );
}

function OrderCol({ status, orders, onStatus, onDelete }) {
  return e('div', { className: 'ocol ' + STATUS_CLS[status] },
    e('div', { className: 'ocol-head' },
      e('span', { className: 'ocol-title' }, STATUS_COL[status]),
      e('span', { className: 'ocol-count' }, orders.length)
    ),
    orders.length === 0
      ? e('div', { className: 'ocol-empty' }, 'Sin pedidos')
      : orders.map(o => e(OrderCard, { key: o.id, order: o, onStatus, onDelete }))
  );
}

function mergeSameMesa(orders) {
  const map = new Map();
  orders.forEach(o => {
    if (!map.has(o.mesa)) {
      map.set(o.mesa, { ...o, ids: [o.id], items: o.items.map(c => ({ ...c })) });
    } else {
      const g = map.get(o.mesa);
      g.ids.push(o.id);
      o.items.forEach(c => {
        const ex = g.items.find(m => m.id === c.id);
        if (ex) { ex.qty += c.qty; } else { g.items.push({ ...c }); }
      });
      g.note = [g.note, o.note].filter(Boolean).join(' / ');
      g.total = g.items.reduce((s, it) => s + (it.price || 0) * (it.qty || 1), 0);
    }
  });
  return [...map.values()];
}

function OrdersPanel({ orders, onStatus, onDelete }) {
  const byStatus = (s) => mergeSameMesa(orders.filter(o => o.status === s));
  return e('div', { className: 'orders-panel' },
    e('div', { className: 'orders-cols' },
      e(OrderCol, { status: 'pending', orders: byStatus('pending'), onStatus, onDelete }),
      e(OrderCol, { status: 'prep',    orders: byStatus('prep'),    onStatus, onDelete }),
      e(OrderCol, { status: 'done',    orders: byStatus('done'),    onStatus, onDelete })
    )
  );
}

// ── Dashboard ────────────────────────────────────────────────
function AdminDesktop({ data, m, onLogout }) {
  const [view, setView] = useState('menu');
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [draft, setDraft] = useState(null);
  const [pDraft, setPDraft] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [toastNode, toast] = useToast();

  // ── Mesas state ───────────────────────────────────────────
  const [numMesas, setNumMesas] = useState(() => {
    try { return parseInt(localStorage.getItem('kuzkoi_mesas') || '6'); } catch { return 6; }
  });
  useEffect(() => {
    try { localStorage.setItem('kuzkoi_mesas', String(numMesas)); } catch {}
  }, [numMesas]);

  // ── Orders state — tiempo real con Supabase ───────────────
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    // Cargar pedidos existentes al abrir el panel
    kzSupabase.from('pedidos').select('*').order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (data) setOrders(data.map(mapRow));
        if (error) console.error('Error cargando pedidos:', error.message);
      });
    // Escuchar nuevos pedidos y cambios en tiempo real
    const channel = kzSupabase.channel('pedidos-rt')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'pedidos' },
        (payload) => setOrders(prev => [mapRow(payload.new), ...prev]))
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'pedidos' },
        (payload) => setOrders(prev => prev.map(o => o.id === payload.new.id ? mapRow(payload.new) : o)))
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'pedidos' },
        (payload) => setOrders(prev => prev.filter(o => o.id !== payload.old.id)))
      .subscribe();
    return () => kzSupabase.removeChannel(channel);
  }, []);
  const setOrderStatus = async (id, status) => {
    const estado = STATUS_A_ESTADO[status];
    const target = orders.find(o => o.id === id);
    const group = target ? orders.filter(o => o.mesa === target.mesa && o.status === target.status) : [{ id }];
    setOrders(prev => prev.map(o => group.some(g => g.id === o.id) ? { ...o, status } : o));
    for (const o of group) {
      await kzSupabase.from('pedidos').update({ estado }).eq('id', o.id);
    }
  };
  const deleteOrder = async (id) => {
    const target = orders.find(o => o.id === id);
    const group = target ? orders.filter(o => o.mesa === target.mesa && o.status === target.status) : [{ id }];
    setOrders(prev => prev.filter(o => !group.some(g => g.id === o.id)));
    for (const o of group) {
      await kzSupabase.from('pedidos').delete().eq('id', o.id);
    }
  };
  const pendingCount = new Set(orders.filter(o => o.status === 'pending').map(o => o.mesa)).size;

  const activePromos = data.promos.filter(p => p.active).length;
  const hidden = data.items.filter(i => !i.available).length;
  const withPhoto = data.items.filter(i => i.photo).length;

  const newItem = (catId) => setDraft({
    cat: catId || data.categories[0].id, name: { es: '', en: '' }, desc: { es: '', en: '' },
    price: '', photo: null, available: true, featured: false, layout: 'card',
  });
  const editItem = (it) => setDraft({ ...it, price: String(it.price), desc: it.desc || { es: '', en: '' } });
  const saveItem = () => {
    const cat = data.categories.find(c => c.id === draft.cat);
    const clean = { ...draft, price: parseFloat(draft.price) || 0, layout: cat.layout === 'list' ? 'line' : 'card' };
    m.saveItem(clean); const edit = !!draft.id; setDraft(null); toast(edit ? 'Producto actualizado' : 'Producto creado');
  };
  const newPromo = () => setPDraft({
    title: { es: '', en: '' }, desc: { es: '', en: '' }, badge: { es: 'Promo', en: 'Promo' },
    price: '', was: null, days: { es: '', en: '' }, photo: null, active: true,
  });
  const editPromo = (p) => setPDraft({ ...p, price: String(p.price ?? ''), was: p.was != null ? String(p.was) : null });
  const savePromo = () => {
    const clean = { ...pDraft, price: parseFloat(pDraft.price) || 0, was: pDraft.was != null && pDraft.was !== '' ? parseFloat(pDraft.was) : null };
    m.savePromo(clean); const edit = !!pDraft.id; setPDraft(null); toast(edit ? 'Promo actualizada' : 'Promo creada');
  };
  const doConfirm = () => {
    if (confirm.kind === 'item') { m.removeItem(confirm.id); setDraft(null); toast('Producto eliminado'); }
    else { m.removePromo(confirm.id); setPDraft(null); toast('Promo eliminada'); }
    setConfirm(null);
  };

  const q = query.trim().toLowerCase();
  const matchItem = (it) => !q || it.name.es.toLowerCase().includes(q) || it.name.en.toLowerCase().includes(q) || (it.desc && it.desc.es && it.desc.es.toLowerCase().includes(q));
  const shownCats = data.categories.filter(c => catFilter === 'all' || c.id === catFilter);

  return e('div', { className: 'dash' },
    // SIDEBAR
    e('aside', { className: 'side' },
      e('div', { className: 'side-brand' },
        e('div', { className: 'side-mark' }, 'KUZKOI'),
        e('div', { className: 'side-mark-sub' }, 'Panel del restaurante')
      ),
      e('nav', { className: 'side-nav' },
        e('button', { className: 'snav' + (view === 'menu' ? ' active' : ''), onClick: () => setView('menu') },
          e(Icon, { name: 'menu', size: 18 }), 'Menú', e('span', { className: 'snav-count' }, data.items.length)
        ),
        e('button', { className: 'snav' + (view === 'promos' ? ' active' : ''), onClick: () => setView('promos') },
          e(Icon, { name: 'spark', size: 18 }), 'Promociones', e('span', { className: 'snav-count' }, data.promos.length)
        ),
        e('button', { className: 'snav' + (view === 'orders' ? ' active' : ''), onClick: () => setView('orders') },
          e(Icon, { name: 'ticket', size: 18 }), 'Pedidos',
          pendingCount > 0
            ? e('span', { className: 'snav-count snav-alert' }, pendingCount)
            : e('span', { className: 'snav-count' }, orders.length)
        ),
      ),
      e('div', { className: 'side-foot' },
        e('a', { className: 'side-link', href: 'index.html', target: '_blank', rel: 'noopener' },
          e('span', { className: 'side-link-ic' }, e(Icon, { name: 'eye', size: 16, color: 'var(--text)' })),
          e('span', null, e('span', { className: 'side-link-t' }, 'Ver carta del cliente'), e('span', { className: 'side-link-s' }, 'Se abre en otra pestaña'))
        ),
        onLogout && e('button', { className: 'snav logout', onClick: onLogout },
          e(Icon, { name: 'logout', size: 18 }), 'Cerrar sesión'
        ),
        e('div', { className: 'side-loc' }, e('span', { className: 'loc-dot' }), 'Ambato, Ecuador')
      )
    ),

    // MAIN
    e('main', { className: 'main' },
      e('header', { className: 'mhead' },
        e('div', null,
          e('h1', { className: 'mtitle' }, view === 'menu' ? 'Menú' : view === 'orders' ? 'Pedidos en tiempo real' : 'Promociones'),
          e('p', { className: 'msub' }, view === 'menu' ? 'Gestiona los productos, precios y disponibilidad de la carta.' : view === 'orders' ? 'Los pedidos de los clientes llegan aquí automáticamente.' : 'Crea y publica las promociones de la semana.')
        ),
        e('div', { className: 'mhead-actions' },
          e('a', { className: 'dbtn ghost lg', href: 'index.html', target: '_blank', rel: 'noopener' },
            e(Icon, { name: 'eye', size: 17, color: 'var(--text)' }), 'Ver carta del cliente'
          ),
          view === 'menu' && e('label', { className: 'dsearch' },
            e(Icon, { name: 'search', size: 17, color: 'var(--faint)' }),
            e('input', { value: query, onChange: ev => setQuery(ev.target.value), placeholder: 'Buscar producto…' }),
            query && e('button', { onClick: () => setQuery('') }, e(Icon, { name: 'close', size: 14, color: 'var(--faint)' }))
          ),
          view !== 'orders' && e('button', { className: 'dbtn primary lg', onClick: () => view === 'menu' ? newItem() : newPromo() },
            e(Icon, { name: 'plus', size: 18, color: '#fff', stroke: 2.4 }), view === 'menu' ? 'Nuevo producto' : 'Nueva promoción'
          )
        )
      ),

      e('div', { className: 'dstats' },
        e('div', { className: 'dstat' }, e('div', { className: 'dstat-n' }, data.items.length), e('div', { className: 'dstat-l' }, 'Productos')),
        e('div', { className: 'dstat' }, e('div', { className: 'dstat-n' }, data.categories.length), e('div', { className: 'dstat-l' }, 'Categorías')),
        e('div', { className: 'dstat' }, e('div', { className: 'dstat-n' }, activePromos), e('div', { className: 'dstat-l' }, 'Promos activas')),
        e('div', { className: 'dstat' }, e('div', { className: 'dstat-n' }, hidden), e('div', { className: 'dstat-l' }, 'Ocultos')),
        e('div', { className: 'dstat' }, e('div', { className: 'dstat-n' }, withPhoto, e('em', null, '/' + data.items.length)), e('div', { className: 'dstat-l' }, 'Con foto'))
      ),

      view === 'menu'
        ? e(F, null,
            e('div', { className: 'catfilter' },
              e('button', { className: 'cfb' + (catFilter === 'all' ? ' active' : ''), onClick: () => setCatFilter('all') }, 'Todas'),
              data.categories.map(c => e('button', { key: c.id, className: 'cfb' + (catFilter === c.id ? ' active' : ''), onClick: () => setCatFilter(c.id) }, c.name.es))
            ),
            shownCats.map(c => {
              const items = data.items.filter(i => i.cat === c.id && matchItem(i));
              if (q && !items.length) return null;
              const isList = c.layout === 'list';
              return e('section', { className: 'panel', key: c.id },
                e('div', { className: 'panel-head' },
                  e('div', { className: 'panel-title' }, c.name.es, e('span', { className: 'panel-count' }, items.length)),
                  e('button', { className: 'dbtn ghost sm', onClick: () => newItem(c.id) }, e(Icon, { name: 'plus', size: 15, color: 'var(--text)', stroke: 2.4 }), 'Añadir')
                ),
                items.length === 0
                  ? e('div', { className: 'panel-empty' }, 'Sin productos en esta categoría.')
                  : e('table', { className: 'dtable' },
                      e('thead', null,
                        e('tr', null,
                          e('th', { className: 'c-prod' }, 'Producto'),
                          e('th', { className: 'c-desc' }, isList ? 'Grupo' : 'Descripción'),
                          e('th', { className: 'c-price' }, 'Precio'),
                          e('th', { className: 'c-av' }, 'Disponible'),
                          e('th', { className: 'c-act' })
                        )
                      ),
                      e('tbody', null,
                        items.map(it => e('tr', { key: it.id, className: it.available ? '' : 'row-off' },
                          e('td', { className: 'c-prod' },
                            e('div', { className: 'prodcell' },
                              !isList && e(Dish, { photo: it.photo, name: it.name.es, className: 'prodthumb', round: 9 }),
                              e('div', { className: 'prodnames' },
                                e('div', { className: 'prodname' }, it.name.es, it.featured && e('span', { className: 'feat-chip' }, e(Icon, { name: 'star', size: 10, color: '#fff', stroke: 2.4 }), 'Top')),
                                e('div', { className: 'prodname-en' }, it.name.en)
                              )
                            )
                          ),
                          e('td', { className: 'c-desc' }, e('span', { className: 'desccell' }, isList ? (it.group || '—') : (it.desc?.es || '—'))),
                          e('td', { className: 'c-price' }, e('span', { className: 'pricecell' }, money(it.price))),
                          e('td', { className: 'c-av' }, e(Switch, { on: it.available, onChange: v => m.patchItem(it.id, { available: v }) })),
                          e('td', { className: 'c-act' },
                            e('div', { className: 'actcell' },
                              e('button', { className: 'act-btn', title: 'Editar', onClick: () => editItem(it) }, e(Icon, { name: 'pencil', size: 16, color: 'var(--text)' })),
                              e('button', { className: 'act-btn danger', title: 'Eliminar', onClick: () => setConfirm({ kind: 'item', id: it.id, label: it.name.es }) }, e(Icon, { name: 'trash', size: 16, color: 'var(--red)' }))
                            )
                          )
                        ))
                      )
                    )
              );
            })
          )
        : view === 'orders'
        ? e(OrdersPanel, { orders, onStatus: setOrderStatus, onDelete: deleteOrder })
        : e('div', { className: 'promo-grid' },
            data.promos.map(p => e('div', { className: 'dpromo' + (p.active ? '' : ' off'), key: p.id },
              e('div', { className: 'dpromo-photo', style: { backgroundImage: p.photo ? `url("${p.photo}")` : 'none' } },
                e('span', { className: 'dpromo-badge' }, p.badge.es),
                e('span', { className: 'dpromo-state' + (p.active ? ' on' : '') }, p.active ? 'Activa' : 'Oculta')
              ),
              e('div', { className: 'dpromo-body' },
                e('div', { className: 'dpromo-name' }, p.title.es),
                e('div', { className: 'dpromo-desc' }, p.desc.es),
                e('div', { className: 'dpromo-meta' },
                  e('span', { className: 'dpromo-days' }, e(Icon, { name: 'clock', size: 13, color: 'var(--muted)' }), p.days.es),
                  e('span', { className: 'dpromo-price' }, money(p.price), p.was ? e('em', { className: 'dprev-was' }, money(p.was)) : null)
                )
              ),
              e('div', { className: 'dpromo-foot' },
                e('label', { className: 'dpromo-switch' }, e(Switch, { on: p.active, onChange: v => m.patchPromo(p.id, { active: v }) }), e('span', null, p.active ? 'Publicada' : 'Borrador')),
                e('div', { className: 'actcell' },
                  e('button', { className: 'act-btn', onClick: () => editPromo(p) }, e(Icon, { name: 'pencil', size: 16, color: 'var(--text)' })),
                  e('button', { className: 'act-btn danger', onClick: () => setConfirm({ kind: 'promo', id: p.id, label: p.title.es }) }, e(Icon, { name: 'trash', size: 16, color: 'var(--red)' }))
                )
              )
            )),
            e('button', { className: 'dpromo-add', onClick: newPromo }, e(Icon, { name: 'plus', size: 26, color: 'var(--red)', stroke: 2 }), e('span', null, 'Nueva promoción'))
          ),
      e('div', { className: 'main-foot' }, 'KUZKOI · Panel del restaurante — los cambios se publican en vivo en la carta del cliente.')
    ),

    // DIALOGS
    e(Dialog, { open: !!draft, onClose: () => setDraft(null), label: 'editor producto' },
      draft && e(ItemForm, { draft, categories: data.categories, onChange: setDraft, onSave: saveItem, onDelete: () => setConfirm({ kind: 'item', id: draft.id, label: draft.name.es }), onClose: () => setDraft(null) })
    ),
    e(Dialog, { open: !!pDraft, onClose: () => setPDraft(null), label: 'editor promo' },
      pDraft && e(PromoForm, { draft: pDraft, onChange: setPDraft, onSave: savePromo, onDelete: () => setConfirm({ kind: 'promo', id: pDraft.id, label: pDraft.title.es }), onClose: () => setPDraft(null) })
    ),
    e(Dialog, { open: !!confirm, onClose: () => setConfirm(null), label: 'confirmar' },
      confirm && e('div', { className: 'confirm' },
        e('div', { className: 'confirm-icon' }, e(Icon, { name: 'trash', size: 22, color: 'var(--red)' })),
        e('div', { className: 'confirm-h' }, `¿Eliminar "${confirm.label}"?`),
        e('div', { className: 'confirm-s' }, 'Esta acción no se puede deshacer.'),
        e('div', { className: 'confirm-actions' },
          e('button', { className: 'dbtn ghost wide', onClick: () => setConfirm(null) }, 'Cancelar'),
          e('button', { className: 'dbtn danger-solid wide', onClick: doConfirm }, 'Eliminar')
        )
      )
    ),
    toastNode
  );
}

// ── Login gate ───────────────────────────────────────────────
function loadData() {
  try { const raw = localStorage.getItem(DKEY); if (raw) return JSON.parse(raw); } catch (err) {}
  return JSON.parse(JSON.stringify(window.KUZKOI_SEED));
}

function isAuthed() {
  try { return localStorage.getItem(AUTHKEY) === '1' || sessionStorage.getItem(AUTHKEY) === '1'; } catch (err) { return false; }
}

function Login({ onOk }) {
  const [pass, setPass] = useState('');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [err, setErr] = useState(false);
  const inputRef = useRef(null);
  useEffect(() => { if (inputRef.current) inputRef.current.focus(); }, []);

  const submit = (ev) => {
    ev.preventDefault();
    if (pass === ADMIN_PASS) {
      try {
        if (remember) localStorage.setItem(AUTHKEY, '1');
        else sessionStorage.setItem(AUTHKEY, '1');
      } catch (err) {}
      onOk();
    } else {
      setErr(true);
      setTimeout(() => setErr(false), 600);
    }
  };

  return e('div', { className: 'login' },
    e('form', { className: 'login-card', onSubmit: submit },
      e('div', { className: 'login-mark' }, 'KUZKOI'),
      e('div', { className: 'login-badge' }, e(Icon, { name: 'settings', size: 14, color: 'var(--muted)' }), 'Panel del restaurante'),
      e('div', { className: 'login-h' }, 'Acceso del administrador'),
      e('div', { className: 'login-s' }, 'Ingresa la clave para gestionar la carta y las promociones.'),
      e('div', { className: 'login-field' },
        e('span', { className: 'lf-ic' }, e(Icon, { name: 'lock', size: 18, color: 'var(--faint)' })),
        e('input', {
          ref: inputRef,
          className: 'login-input' + (err ? ' err' : ''),
          type: show ? 'text' : 'password',
          value: pass,
          onChange: ev => setPass(ev.target.value),
          placeholder: 'Clave de acceso',
          autoComplete: 'current-password',
        }),
        e('button', { type: 'button', className: 'login-eye', onClick: () => setShow(s => !s), tabIndex: -1 },
          e(Icon, { name: show ? 'eyeOff' : 'eye', size: 18, color: 'var(--muted)' })
        )
      ),
      e('div', { className: 'login-err' }, err && e(F, null, e(Icon, { name: 'close', size: 13, color: 'var(--red)' }), 'Clave incorrecta. Intenta de nuevo.')),
      e('label', { className: 'login-remember', onClick: ev => ev.stopPropagation() },
        e('span', { className: 'dtoggle-sw', style: { display: 'flex', pointerEvents: 'none' } }, e(Switch, { on: remember, onChange: () => {} })),
        e('span', { onClick: () => setRemember(r => !r) }, 'Mantener la sesión iniciada')
      ),
      e('button', { type: 'submit', className: 'login-btn' }, 'Entrar al panel'),
      e('div', { className: 'login-hint' }, 'Demo · clave ', e('code', null, 'kuzkoi2026')),
      e('div', { className: 'login-loc' }, e('span', { className: 'loc-dot' }), 'Ambato, Ecuador')
    )
  );
}

function AdminRoot() {
  const [authed, setAuthed] = useState(isAuthed);
  const [data, setData] = useState(loadData);
  useEffect(() => { try { localStorage.setItem(DKEY, JSON.stringify(data)); } catch (err) {} }, [data]);
  // pick up edits made elsewhere (e.g. the client tab) so both stay in sync
  useEffect(() => {
    const onStorage = (ev) => { if (ev.key === DKEY && ev.newValue) { try { setData(JSON.parse(ev.newValue)); } catch (err) {} } };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const logout = () => {
    try { localStorage.removeItem(AUTHKEY); sessionStorage.removeItem(AUTHKEY); } catch (err) {}
    setAuthed(false);
  };

  const m = {
    saveItem: (item) => setData(d => {
      const items = [...d.items];
      if (item.id) { const i = items.findIndex(x => x.id === item.id); if (i >= 0) items[i] = { ...item }; }
      else { items.push({ ...item, id: 'p' + Date.now() }); }
      return { ...d, items };
    }),
    removeItem: (id) => setData(d => ({ ...d, items: d.items.filter(x => x.id !== id) })),
    patchItem: (id, patch) => setData(d => ({ ...d, items: d.items.map(x => x.id === id ? { ...x, ...patch } : x) })),
    savePromo: (p) => setData(d => {
      const promos = [...d.promos];
      if (p.id) { const i = promos.findIndex(x => x.id === p.id); if (i >= 0) promos[i] = { ...p }; }
      else { promos.push({ ...p, id: 'promo' + Date.now() }); }
      return { ...d, promos };
    }),
    removePromo: (id) => setData(d => ({ ...d, promos: d.promos.filter(x => x.id !== id) })),
    patchPromo: (id, patch) => setData(d => ({ ...d, promos: d.promos.map(x => x.id === id ? { ...x, ...patch } : x) })),
  };

  if (!authed) return e(Login, { onOk: () => setAuthed(true) });
  return e(AdminDesktop, { data, m, onLogout: logout });
}

ReactDOM.createRoot(document.getElementById('root')).render(e(AdminRoot));
