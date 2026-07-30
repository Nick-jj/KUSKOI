// client.js — public customer menu (full-page, mobile-first)
const useMemo = React.useMemo;
const OKEY = 'kuzkoi_orders_v1';

function PriceTag({ value, was, lang, big }) {
  return e('span', { className: 'price' + (big ? ' price-big' : '') },
    was != null && e('em', { className: 'price-was' }, money(was)),
    money(value)
  );
}

// ── Promo rail ───────────────────────────────────────────────
function PromoRail({ promos, lang, onOpen, mounted }) {
  const live = promos.filter(p => p.active);
  if (!live.length) return null;
  return e('section', { className: 'promo-sec reveal' + (mounted ? ' show' : '') },
    e('div', { className: 'sec-kicker' }, e('span', { className: 'kicker-dot' }), tx(lang, 'promosKicker')),
    e('h2', { className: 'promo-h2' }, tx(lang, 'promosTitle')),
    e('div', { className: 'promo-rail' },
      live.map(p => e('button', { key: p.id, className: 'promo-card', onClick: () => onOpen({ ...p, name: p.title }) },
        e('div', { className: 'promo-photo', style: { backgroundImage: `url("${p.photo}")` } },
          e('span', { className: 'promo-badge' }, p.badge[lang])
        ),
        e('div', { className: 'promo-body' },
          e('div', { className: 'promo-title' }, p.title[lang]),
          e('div', { className: 'promo-desc' }, p.desc[lang]),
          e('div', { className: 'promo-foot' },
            e('span', { className: 'promo-days' }, e(Icon, { name: 'clock', size: 13, color: 'rgba(244,241,236,0.5)', stroke: 2 }), p.days[lang]),
            e(PriceTag, { value: p.price, was: p.was, lang })
          )
        )
      ))
    )
  );
}

// ── Cards ────────────────────────────────────────────────────
function BigCard({ item, lang, onOpen }) {
  return e('button', { className: 'big-card', onClick: () => onOpen(item) },
    e(Dish, { photo: item.photo, name: item.name[lang], className: 'big-card-photo', round: 0 }),
    e('span', { className: 'big-card-tag' }, e(Icon, { name: 'star', size: 12, color: '#fff', stroke: 2.2 }), lang === 'es' ? 'Recomendado' : "Chef's pick"),
    e('div', { className: 'big-card-grad' }),
    e('div', { className: 'big-card-text' },
      e('div', { className: 'big-card-row' },
        e('h3', { className: 'big-card-name' }, item.name[lang]),
        e(PriceTag, { value: item.price, lang, big: true })
      ),
      e('p', { className: 'big-card-desc' }, item.desc[lang])
    )
  );
}

function RowCard({ item, lang, onOpen }) {
  return e('button', { className: 'row-card', onClick: () => onOpen(item) },
    e(Dish, { photo: item.photo, name: item.name[lang], className: 'row-card-photo', round: 12 }),
    e('div', { className: 'row-card-text' },
      e('h3', { className: 'row-card-name' },
        item.name[lang],
        item.addon && e('span', { className: 'addon-pill' }, tx(lang, 'add'))
      ),
      e('p', { className: 'row-card-desc' }, item.desc[lang]),
      e(PriceTag, { value: item.price, lang })
    )
  );
}

// ── Drink / dessert list ─────────────────────────────────────
const GROUP_EN = {
  'Café': 'Coffee', 'Bebidas': 'Soft Drinks', 'Bebidas Alcohólicas': 'Alcoholic Drinks',
  'Postres': 'Desserts', 'Combo Postres': 'Dessert Combos',
};
const groupLabel = (g, lang) => (lang === 'en' && GROUP_EN[g]) ? GROUP_EN[g] : g;

function LineList({ items, lang, cart, onAdd, onQty }) {
  const groups = [];
  items.forEach(it => {
    let g = groups.find(x => x.name === it.group);
    if (!g) { g = { name: it.group, rows: [] }; groups.push(g); }
    g.rows.push(it);
  });
  return e('div', { className: 'line-groups' },
    groups.map(g => e('div', { className: 'line-group', key: g.name },
      e('div', { className: 'line-group-h' }, groupLabel(g.name, lang)),
      e('div', { className: 'line-rows' },
        g.rows.map(r => {
          const qty = cart ? (cart.find(c => c.id === r.id) || {}).qty || 0 : 0;
          return e('div', { className: 'line-row' + (onAdd ? ' line-row-cart' : ''), key: r.id },
            e('span', { className: 'line-name' }, r.name[lang]),
            e('span', { className: 'line-lead' }),
            e('span', { className: 'line-price' }, money(r.price)),
            onAdd && (qty > 0
              ? e('div', { className: 'line-qty-ctrl' },
                  e('button', { className: 'lqb', onClick: () => onQty(r.id, -1) }, '−'),
                  e('span', { className: 'lqn' }, qty),
                  e('button', { className: 'lqb', onClick: () => onQty(r.id, +1) }, '+')
                )
              : e('button', { className: 'lqb lqb-add', onClick: () => onAdd(r) }, '+')
            )
          );
        })
      )
    ))
  );
}

// ── Sides block (under Fuertes) ──────────────────────────────
function SidesBlock({ sides, lang }) {
  return e('div', { className: 'sides-block' },
    e('div', { className: 'sides-h' }, e(Icon, { name: 'plus', size: 14, color: 'var(--red)', stroke: 2.4 }), tx(lang, 'sides')),
    e('div', { className: 'sides-grid' },
      sides.map(s => e('div', { className: 'sides-row', key: s.id },
        e('span', null, s.name[lang]),
        e('span', { className: 'sides-price' }, money(s.price))
      ))
    )
  );
}

// ── Dish Card (grid design) ──────────────────────────────────
function DishCard({ item, lang, qty, onAdd, onQty, fav, onToggleFav, delay }) {
  return e('div', { className: 'dish-card', style: delay ? { animationDelay: delay + 'ms' } : {} },
    e('div', { className: 'dish-card-circle-wrap' },
      item.photo
        ? e('div', { className: 'dish-card-circle', style: { backgroundImage: `url("${item.photo}")` } })
        : e('div', { className: 'dish-card-circle dish-ph' },
            e('div', { className: 'dish-ph-stripes' }),
            e('div', { className: 'dish-ph-inner' },
              e(Icon, { name: 'image', size: 24, color: 'rgba(225,29,36,.6)', stroke: 1.5 })
            )
          ),
      e('button', { className: 'dish-card-fav' + (fav ? ' active' : ''), onClick: (ev) => { ev.stopPropagation(); onToggleFav(item.id); } },
        e('span', { className: 'fav-icon' }, fav ? '♥' : '♡')
      )
    ),
    e('div', { className: 'dish-card-body' },
      e('div', { className: 'dish-card-name' }, item.name[lang]),
      item.desc && item.desc[lang] && e('p', { className: 'dish-card-desc' }, item.desc[lang]),
      e('div', { className: 'dish-card-footer' },
        e('div', { className: 'dish-card-price' }, money(item.price)),
        qty > 0
          ? e('div', { className: 'dish-card-qty' },
              e('button', { className: 'dcqb', onClick: () => onQty(item.id, -1) }, '−'),
              e('span', { className: 'dcqn' }, qty),
              e('button', { className: 'dcqb', onClick: () => onQty(item.id, +1) }, '+')
            )
          : e('button', { className: 'dish-card-add', onClick: () => onAdd(item) }, '+')
      )
    )
  );
}

// ── Category Page (grid + list, with in-page search) ─────────
function CategoryPage({ cat, items, lang, cart, onAdd, onQty, mounted, setShowCart, favs, onToggleFav }) {
  const shown = items;

  const cartBar = cart.length > 0 && e('div', { className: 'list-cart-bar' },
    e('button', { className: 'list-cart-btn', onClick: () => setShowCart(true) },
      e(Icon, { name: 'ticket', size: 18, color: '#fff' }),
      lang === 'es' ? 'Ver mi orden' : 'View order',
      e('span', { className: 'list-cart-badge' }, cart.reduce((s, c) => s + c.qty, 0))
    )
  );

  if (cat.layout === 'list') {
    return e('div', { className: 'sections' },
      e('section', { className: 'cat-sec reveal' + (mounted ? ' show' : '') },
        e('div', { className: 'cat-head' },
          e('h2', { className: 'cat-title' }, cat.name[lang]),
          e('span', { className: 'cat-count' }, items.length)
        ),
        e(LineList, { items: shown, lang, cart, onAdd, onQty })
      ),
      e('footer', { className: 'client-foot' },
        e('div', { className: 'foot-mark' }, 'KUZKOI'),
        e('div', { className: 'foot-line' }, tx(lang, 'footer'))
      ),
      cartBar
    );
  }

  return e('div', { className: 'cat-grid-page reveal' + (mounted ? ' show' : '') },
    shown.length === 0
      ? e('div', { className: 'empty', style: { margin: '60px auto' } },
          e(Icon, { name: 'search', size: 28, color: 'rgba(244,241,236,0.2)' }),
          e('div', { className: 'empty-h' }, lang === 'es' ? 'Sin resultados' : 'No results')
        )
      : e('div', { className: 'dish-grid' },
          shown.map((item, i) => {
            const qty = (cart.find(c => c.id === item.id) || {}).qty || 0;
            return e(DishCard, { key: item.id, item, lang, qty, onAdd, onQty, fav: favs.includes(item.id), onToggleFav, delay: i * 55 });
          })
        ),
    e('footer', { className: 'client-foot' },
      e('div', { className: 'foot-mark' }, 'KUZKOI'),
      e('div', { className: 'foot-line' }, tx(lang, 'footer'))
    ),
    cartBar
  );
}

// ── Category Slider Page (kept for reference, no longer used) ─
function CategorySliderPage({ items, lang, cart, onAdd, onQty, onGoCart }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const it = items[Math.min(activeIdx, items.length - 1)];
  if (!it) return null;
  const inCart = cart.find(c => c.id === it.id);
  const qty = inCart ? inCart.qty : 0;

  return e('div', { className: 'csp' },
    e('div', {
      key: 'bg-' + it.id,
      className: 'csp-bg',
      style: it.photo ? { backgroundImage: `url("${it.photo}")` } : {},
    }),

    e('div', { className: 'csp-scroll' },

      e('div', { className: 'csp-hero' },
        it.photo
          ? e('div', { key: 'hi-' + it.id, className: 'csp-hero-img', style: { backgroundImage: `url("${it.photo}")` } })
          : e('div', { key: 'hi-' + it.id, className: 'csp-hero-img dish-ph' },
              e('div', { className: 'dish-ph-stripes' }),
              e('div', { className: 'dish-ph-inner' },
                e(Icon, { name: 'image', size: 28, color: 'rgba(225,29,36,.8)', stroke: 1.5 }),
                e('span', { className: 'dish-ph-label' }, it.name[lang])
              )
            )
      ),

      e('div', { className: 'csp-slider' },
        items.map((dish, i) =>
          e('button', {
            key: dish.id,
            className: 'csp-thumb' + (i === activeIdx ? ' active' : ''),
            onClick: () => setActiveIdx(i),
            'aria-label': dish.name[lang],
          },
            dish.photo
              ? e('div', { className: 'csp-thumb-img', style: { backgroundImage: `url("${dish.photo}")` } })
              : e('div', { className: 'csp-thumb-img dish-ph' }, e('div', { className: 'dish-ph-stripes' }))
          )
        )
      ),

      e('div', { key: 'info-' + it.id, className: 'csp-info' },
        e('div', { className: 'csp-name-row' },
          e('h2', { className: 'csp-name' }, it.name[lang]),
          e('div', { className: 'csp-price' }, money(it.price))
        ),
        it.desc && it.desc[lang] && e('p', { className: 'csp-desc' }, it.desc[lang])
      ),

      e('div', { className: 'csp-qty-row' },
        e('span', { className: 'csp-qty-label' }, lang === 'es' ? 'Cantidad' : 'Quantity'),
        e('div', { className: 'csp-qty-ctrl' },
          e('button', {
            className: 'csp-qb', onClick: () => qty > 0 && onQty(it.id, -1),
            style: qty === 0 ? { opacity: .32, pointerEvents: 'none' } : {},
          }, '-'),
          e('span', { className: 'csp-qn' }, qty),
          e('button', { className: 'csp-qb', onClick: () => qty > 0 ? onQty(it.id, +1) : onAdd(it) }, '+')
        )
      )
    ),

    e('div', { className: 'csp-actions' },
      e('button', { className: 'csp-btn-pedir', onClick: () => onAdd(it) },
        lang === 'es' ? 'Pedir orden' : 'Add to order'
      ),
      e('button', { className: 'csp-btn-cart', onClick: onGoCart },
        lang === 'es' ? 'Ir a su orden' : 'View order',
        qty > 0 && e('span', { className: 'csp-cart-badge' }, qty)
      )
    )
  );
}

// ── Cart screen ──────────────────────────────────────────────
function CartScreen({ open, cart, mesa, lang, onClose, onQty, onSubmit, onEditOrder, sentOrders }) {
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);
  const [note, setNote] = useState('');
  const [editing, setEditing] = useState(false);
  const [editItems, setEditItems] = useState(null);
  const [confirmCancel, setConfirmCancel] = useState(false);

  useEffect(() => {
    let t;
    if (open) { setMounted(true); t = setTimeout(() => setShown(true), 20); }
    else {
      setShown(false);
      t = setTimeout(() => { setMounted(false); setEditing(false); setEditItems(null); setConfirmCancel(false); }, 400);
    }
    return () => clearTimeout(t);
  }, [open]);

  if (!mounted) return null;
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const totalQty = cart.reduce((s, c) => s + c.qty, 0);
  const handleSubmit = () => { onSubmit(note, mesa); setNote(''); };
  const hasSent = sentOrders && sentOrders.length > 0;

  const startEdit = (order) => {
    setEditItems(order.items.map(i => ({ ...i })));
    setEditing(true);
    setConfirmCancel(false);
  };
  const cancelOrder = (order) => {
    setEditItems(order.items.map(i => ({ ...i })));
    setEditing(true);
    setConfirmCancel(true);
  };
  const cancelEdit = () => { setEditing(false); setEditItems(null); setConfirmCancel(false); };
  const changeEdit = (id, delta) => {
    setEditItems(prev => prev.map(c => c.id === id ? { ...c, qty: c.qty + delta } : c).filter(c => c.qty > 0));
  };
  const saveEdit = () => {
    if (editItems.length === 0) { setConfirmCancel(true); return; }
    onEditOrder(editItems);
    setEditing(false);
    setEditItems(null);
  };
  const confirmCancelOrder = () => {
    onEditOrder([]);
    setEditing(false);
    setEditItems(null);
    setConfirmCancel(false);
  };

  const editTotal = editItems ? editItems.reduce((s, c) => s + c.price * c.qty, 0) : 0;

  return e('div', { className: 'detail-screen cart-screen' + (shown ? ' show' : '') },
    e('div', { className: 'cart-header' },
      e('button', { className: 'cart-back', onClick: editing ? cancelEdit : onClose },
        e(Icon, { name: 'back', size: 20, color: 'var(--text)', stroke: 2.2 })
      ),
      e('div', { className: 'cart-header-text' },
        e('span', { className: 'cart-title' },
          editing ? (lang === 'es' ? 'Editando pedido' : 'Editing order') : tx(lang, 'myOrder')
        ),
        mesa && e('span', { className: 'cart-mesa' }, tx(lang, 'tableLabel') + ' ' + mesa)
      ),
      !editing && e('span', { className: 'cart-qty-badge' }, totalQty, ' ', totalQty === 1 ? tx(lang, 'items1') : tx(lang, 'itemsN'))
    ),
    e('div', { className: 'detail-scroll' },

      /* ── MODO EDICIÓN ── */
      editing && editItems && e(F, null,
        confirmCancel
          ? e('div', { className: 'cart-cancel-confirm' },
              e('div', { className: 'cart-cancel-icon' }, '🗑'),
              e('p', { className: 'cart-cancel-msg' },
                lang === 'es'
                  ? '¿Seguro que deseas cancelar todo el pedido?'
                  : 'Are you sure you want to cancel the entire order?'
              ),
              e('div', { className: 'cart-cancel-btns' },
                e('button', { className: 'cart-add-more-btn', onClick: () => setConfirmCancel(false) },
                  lang === 'es' ? 'No, volver' : 'No, go back'
                ),
                e('button', { className: 'cart-submit-btn cart-cancel-btn', onClick: confirmCancelOrder },
                  e(Icon, { name: 'trash', size: 16, color: '#fff', stroke: 2.2 }),
                  lang === 'es' ? 'Cancelar pedido' : 'Cancel order'
                )
              )
            )
          : e(F, null,
              e('div', { className: 'cart-edit-hint' },
                lang === 'es'
                  ? 'Ajusta las cantidades o elimina platos de tu pedido.'
                  : 'Adjust quantities or remove dishes from your order.'
              ),
              editItems.length === 0
                ? e('div', { className: 'cart-edit-empty' },
                    lang === 'es' ? 'Sin platos — se cancelará el pedido.' : 'No dishes — order will be cancelled.'
                  )
                : e('ul', { className: 'cart-list' },
                    editItems.map(c => e('li', { key: c.id, className: 'cart-row' },
                      e('div', { className: 'cart-row-info' },
                        e('span', { className: 'cart-row-name' }, c.name[lang] || c.name.es),
                        e('span', { className: 'cart-row-price' }, money(c.price * c.qty))
                      ),
                      e('div', { className: 'cart-qty-ctrl' },
                        e('button', { className: 'cqb', onClick: () => changeEdit(c.id, -1) }, '−'),
                        e('span', { className: 'cqn' }, c.qty),
                        e('button', { className: 'cqb', onClick: () => changeEdit(c.id, +1) }, '+'),
                        e('button', { className: 'cqb cqb-del', onClick: () => changeEdit(c.id, -c.qty),
                          title: lang === 'es' ? 'Eliminar' : 'Remove' },
                          e(Icon, { name: 'trash', size: 13, color: 'var(--red)', stroke: 2 })
                        )
                      )
                    ))
                  ),
              e('div', { className: 'cart-foot' },
                e('div', { className: 'cart-total-row' },
                  e('span', null, tx(lang, 'totalLabel')),
                  e('strong', { className: 'cart-total-val' }, money(editTotal))
                ),
                e('div', { className: 'cart-foot-btns' },
                  e('button', { className: 'cart-add-more-btn', onClick: cancelEdit },
                    lang === 'es' ? 'Cancelar' : 'Cancel'
                  ),
                  e('button', { className: 'cart-submit-btn', onClick: saveEdit },
                    e(Icon, { name: 'check', size: 18, color: '#fff', stroke: 2.5 }),
                    editItems.length === 0
                      ? (lang === 'es' ? 'Cancelar pedido' : 'Cancel order')
                      : (lang === 'es' ? 'Guardar cambios' : 'Save changes')
                  )
                )
              )
            )
      ),

      /* ── VISTA NORMAL ── */
      !editing && e(F, null,
        hasSent && e('div', { className: 'cart-sent-wrap' },
          e('div', { className: 'cart-sent-label' },
            e(Icon, { name: 'clock', size: 13, color: 'var(--red)', stroke: 2.2 }),
            lang === 'es' ? 'En preparación' : 'Being prepared'
          ),
          sentOrders.map((order, oi) =>
            e('div', { key: oi, className: 'cart-sent-order' },
              e('div', { className: 'cart-sent-meta' },
                e('span', { className: 'cart-sent-mesa' }, lang === 'es' ? 'Mesa ' : 'Table ', order.mesa),
                e('div', { className: 'cart-sent-times' },
                  order.updatedAt && e('span', { className: 'cart-sent-updated' },
                    lang === 'es' ? 'Actualizado ' : 'Updated ',
                    order.updatedAt.toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' })
                  ),
                  e('span', { className: 'cart-sent-time' },
                    (order.updatedAt ? (lang === 'es' ? 'Pedido ' : 'Ordered ') : '') +
                    order.at.toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' })
                  )
                )
              ),
              e('ul', { className: 'cart-sent-list' },
                order.items.map(item =>
                  e('li', { key: item.id, className: 'cart-sent-row' },
                    e('span', { className: 'cart-sent-qty' }, item.qty + 'x'),
                    e('span', { className: 'cart-sent-name' }, item.name[lang] || item.name.es),
                    e('span', { className: 'cart-sent-price' }, money(item.price * item.qty))
                  )
                )
              ),
              order.note && e('p', { className: 'cart-sent-note' }, order.note),
              e('div', { className: 'cart-sent-foot' },
                e('div', { className: 'cart-sent-total' },
                  e('span', null, tx(lang, 'totalLabel')),
                  e('strong', null, money(order.items.reduce((s, c) => s + c.price * c.qty, 0)))
                ),
                e('div', { className: 'cart-sent-actions' },
                  e('button', { className: 'cart-edit-btn', onClick: () => startEdit(order),
                    title: lang === 'es' ? 'Editar pedido' : 'Edit order' },
                    e(Icon, { name: 'pencil', size: 14, color: 'var(--red)', stroke: 2 })
                  ),
                  e('button', { className: 'cart-cancel-order-btn', onClick: () => cancelOrder(order),
                    title: lang === 'es' ? 'Cancelar orden' : 'Cancel order' },
                    e(Icon, { name: 'trash', size: 14, color: 'var(--red)', stroke: 2 })
                  )
                )
              )
            )
          )
        ),

        cart.length === 0 && !hasSent
          ? e('div', { className: 'cart-empty' },
              e('div', { className: 'cart-empty-h' }, tx(lang, 'emptyCart')),
              e('div', { className: 'cart-empty-s' }, tx(lang, 'emptyCartSub'))
            )
          : cart.length > 0 && e(F, null,
              hasSent && e('div', { className: 'cart-pending-label' },
                lang === 'es' ? 'Agregar al pedido' : 'Add to order'
              ),
              e('ul', { className: 'cart-list' },
                cart.map(c => e('li', { key: c.id, className: 'cart-row' },
                  e('div', { className: 'cart-row-info' },
                    e('span', { className: 'cart-row-name' }, c.name[lang] || c.name.es),
                    e('span', { className: 'cart-row-price' }, money(c.price * c.qty))
                  ),
                  e('div', { className: 'cart-qty-ctrl' },
                    e('button', { className: 'cqb', onClick: () => onQty(c.id, -1) }, '−'),
                    e('span', { className: 'cqn' }, c.qty),
                    e('button', { className: 'cqb', onClick: () => onQty(c.id, +1) }, '+'),
                    e('button', { className: 'cqb cqb-del', onClick: () => onQty(c.id, -c.qty),
                      title: lang === 'es' ? 'Eliminar' : 'Remove' },
                      e(Icon, { name: 'trash', size: 13, color: 'var(--red)', stroke: 2 })
                    )
                  )
                ))
              ),
              e('div', { className: 'cart-note-wrap' },
                e('label', { className: 'cart-note-label' }, tx(lang, 'orderNote')),
                e('textarea', { className: 'cart-note-input',
                  placeholder: tx(lang, 'orderNotePh'),
                  value: note, onChange: ev => setNote(ev.target.value), rows: 3 })
              ),
              e('div', { className: 'cart-foot' },
                e('div', { className: 'cart-total-row' },
                  e('span', null, tx(lang, 'totalLabel')),
                  e('strong', { className: 'cart-total-val' }, money(total))
                ),
                e('div', { className: 'cart-foot-btns' },
                  e('button', { className: 'cart-add-more-btn', onClick: onClose },
                    e(Icon, { name: 'plus', size: 16, color: 'var(--red)', stroke: 2.4 }),
                    lang === 'es' ? 'Añadir más' : 'Add more'
                  ),
                  e('button', { className: 'cart-submit-btn', onClick: handleSubmit },
                    e(Icon, { name: 'check', size: 18, color: '#fff', stroke: 2.5 }),
                    hasSent
                      ? (lang === 'es' ? 'Agregar al pedido' : 'Add to order')
                      : (lang === 'es' ? 'Enviar pedido' : 'Send order')
                  )
                )
              )
            )
      )
    )
  );
}

// ── Active order bar ─────────────────────────────────────────
function ActiveOrderBar({ sentOrders, lang, onOpen }) {
  const totalQty = sentOrders.reduce((s, o) => s + o.items.reduce((x, i) => x + i.qty, 0), 0);
  const totalAmt = sentOrders.reduce((s, o) => s + o.items.reduce((x, i) => x + i.price * i.qty, 0), 0);
  return e('div', { className: 'active-order-bar', onClick: onOpen, role: 'button', tabIndex: 0 },
    e('div', { className: 'aob-left' },
      e('span', { className: 'aob-dot' }),
      e('div', { className: 'aob-info' },
        e('span', { className: 'aob-label' }, lang === 'es' ? 'En preparación' : 'Being prepared'),
        e('span', { className: 'aob-sub' },
          totalQty, lang === 'es' ? (totalQty === 1 ? ' plato' : ' platos') : (totalQty === 1 ? ' item' : ' items'),
          '  ·  ', money(totalAmt)
        )
      )
    ),
    e('span', { className: 'aob-cta' }, lang === 'es' ? 'Añadir más' : 'Add more')
  );
}

// ── Favorites sheet ──────────────────────────────────────────
function FavsSheet({ open, allItems, favs, lang, cart, onAdd, onQty, onToggleFav, onClose }) {
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    let t;
    if (open) { setMounted(true); t = setTimeout(() => setShown(true), 20); }
    else { setShown(false); t = setTimeout(() => setMounted(false), 400); }
    return () => clearTimeout(t);
  }, [open]);
  if (!mounted) return null;
  const favItems = allItems.filter(i => favs.includes(i.id));
  return e('div', { className: 'detail-screen favs-sheet' + (shown ? ' show' : '') },
    e('div', { className: 'cart-header' },
      e('button', { className: 'cart-back', onClick: onClose },
        e(Icon, { name: 'back', size: 20, color: 'var(--text)', stroke: 2.2 })
      ),
      e('div', { className: 'cart-header-text' },
        e('span', { className: 'cart-title' }, lang === 'es' ? 'Mis favoritos' : 'My favorites')
      ),
      favItems.length > 0 && e('span', { className: 'cart-qty-badge' }, favItems.length)
    ),
    e('div', { className: 'detail-scroll' },
      favItems.length === 0
        ? e('div', { className: 'cart-empty' },
            e('span', { style: { fontSize: '40px', opacity: .3 } }, '♡'),
            e('div', { className: 'cart-empty-h' }, lang === 'es' ? 'Sin favoritos aún' : 'No favorites yet'),
            e('div', { className: 'cart-empty-s' }, lang === 'es' ? 'Toca el ♡ en cualquier plato para guardarlo aquí.' : 'Tap ♡ on any dish to save it here.')
          )
        : e('div', { className: 'dish-grid', style: { padding: '16px 14px 100px' } },
            favItems.map((item, i) => {
              const qty = (cart.find(c => c.id === item.id) || {}).qty || 0;
              return e(DishCard, { key: item.id, item, lang, qty, onAdd, onQty, fav: true, onToggleFav, delay: i * 55 });
            })
          )
    )
  );
}

// ── Bottom navigation bar ─────────────────────────────────────
function BottomNav({ onHome, onCart, onFavs, cartCount, favsOpen }) {
  return e('div', { className: 'bottom-nav' },
    e('button', { className: 'bnav-btn', onClick: onHome },
      e('div', { className: 'bnav-home-circle' },
        e(Icon, { name: 'home', size: 21, color: 'rgba(255,255,255,.88)', stroke: 2.4 })
      )
    ),
    e('button', { className: 'bnav-btn bnav-pill-cart', onClick: onCart },
      e(Icon, { name: 'ticket', size: 23, color: 'rgba(255,255,255,.82)', stroke: 2.4 }),
      cartCount > 0 && e('span', { className: 'bnav-badge' }, cartCount)
    ),
    e('button', { className: 'bnav-btn bnav-fav-btn' + (favsOpen ? ' active' : ''), onClick: onFavs },
      e('span', { className: 'bnav-heart' }, favsOpen ? '♥' : '♡')
    )
  );
}

// ── Detail full-screen ───────────────────────────────────────
function DetailSheet({ item, lang, onClose, cart, onAdd, onQty }) {
  const open = !!item;
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);
  const saved = useRef(item);
  if (item) saved.current = item;
  useEffect(() => {
    let t;
    if (open) { setMounted(true); t = setTimeout(() => setShown(true), 20); }
    else { setShown(false); t = setTimeout(() => setMounted(false), 400); }
    return () => clearTimeout(t);
  }, [open]);
  if (!mounted) return null;
  const it = saved.current;
  const displayName = it.name ? it.name[lang] : it.title ? it.title[lang] : '';
  const inCart = cart && cart.find(c => c.id === it.id);
  return e('div', { className: 'detail-screen' + (shown ? ' show' : '') },
    e('button', { className: 'detail-screen-back', onClick: onClose },
      e(Icon, { name: 'back', size: 20, color: '#fff', stroke: 2.2 })
    ),
    e('div', { className: 'detail-scroll' },
      e(Dish, { photo: it.photo, name: displayName, className: 'detail-photo', round: 0 }),
      e('div', { className: 'detail-body' },
        e('h2', { className: 'detail-name' }, displayName),
        e(PriceTag, { value: it.price, was: it.was, lang, big: true }),
        e('p', { className: 'detail-desc' }, it.desc[lang]),
        it.badge && e('div', { className: 'detail-promo' },
          e('span', { className: 'promo-badge solid' }, it.badge[lang]),
          it.days && e('span', { className: 'promo-days' }, e(Icon, { name: 'clock', size: 13, color: 'rgba(244,241,236,0.55)' }), it.days[lang])
        ),
        e('div', { className: 'detail-cart-row' },
          inCart
            ? e('div', { className: 'detail-incart' },
                e('button', { className: 'cqb lg', onClick: () => onQty(it.id, -1) }, '−'),
                e('span', { className: 'cqn lg' }, inCart.qty),
                e('button', { className: 'cqb lg', onClick: () => onQty(it.id, +1) }, '+'),
                e('span', { className: 'detail-incart-label' }, tx(lang, 'inOrder'))
              )
            : e('button', { className: 'detail-add-btn', onClick: () => onAdd(it) },
                e(Icon, { name: 'plus', size: 17, color: '#fff', stroke: 2.4 }),
                tx(lang, 'addToOrder')
              )
        ),
        e('div', { className: 'detail-foot' }, lang === 'es' ? 'Pídelo a tu mesero' : 'Ask your waiter')
      )
    )
  );
}

// ── Home screen (circle + vertical nav layout) ───────────────
const CAT_ICON = {
  entradas: 'plus', ceviches: 'drop', trilogias: 'grid',
  desayunos: 'sun', arroces: 'globe', fuertes: 'star',
  bebidas: 'drop', postres: 'tag',
};

const HOME_ITEMS = [
  { id: 'home',    icon: 'home',  label: { es: 'Inicio',  en: 'Home'     } },
  { id: 'menu',    icon: 'menu',  label: { es: 'Menú',    en: 'Menu'     } },
  { id: 'bebidas', icon: 'drop',  label: { es: 'Bebidas', en: 'Drinks'   } },
  { id: 'postres', icon: 'tag',   label: { es: 'Postres', en: 'Desserts' } },
];

const MENU_ITEMS = [
  { id: '__home',    icon: 'home',  label: { es: 'Menú',      en: 'Menu'      } },
  { id: 'entradas',  icon: 'fork',   label: { es: 'Entradas',  en: 'Starters'  } },
  { id: 'desayunos', icon: 'coffee', label: { es: 'Desayunos', en: 'Breakfast' } },
  { id: 'fuertes',   icon: 'star',   label: { es: 'Fuertes',   en: 'Mains'     } },
  { id: 'trilogias', icon: 'trio',   label: { es: 'Trilogías', en: 'Trilogies' } },
  { id: 'arroces',   icon: 'bowl',   label: { es: 'Arroces',   en: 'Rice'      } },
  { id: 'ceviches',  icon: 'drop',   label: { es: 'Ceviches',  en: 'Ceviches'  } },
  { id: 'bebidas',   icon: 'cup',   label: { es: 'Bebidas',   en: 'Drinks'    } },
];

const NAV_SIZES_4 = [72, 86, 68, 60];
const NAV_SIZES_6 = [52, 58, 68, 64, 64, 68, 58, 52];


function getHomeDate(lang) {
  const now = new Date();
  const dE = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
  const dN = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const mE = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
  const mN = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return {
    day: (lang === 'es' ? dE : dN)[now.getDay()],
    date: `${now.getDate()} ${(lang === 'es' ? mE : mN)[now.getMonth()]} ${now.getFullYear()}`,
  };
}

function HomeScreen({ view, lang, goCat, goHome, goMenu, goPromos, mounted, langSeg }) {
  const isMenu = view === 'menu';
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  // ── Vista MENÚ: círculo + categorías (sin cambios) ──────────
  if (isMenu) {
    const { day, date } = getHomeDate(lang);
    return e('div', { className: 'home-screen' },
      e('div', { className: 'home-bg' }),
      e('div', { className: 'home-overlay' }),
      e('div', { className: 'home-inner' },
        e('div', { className: 'home-body' },
          e('div', { className: 'kz-orbes kz-orbes-home', 'aria-hidden': 'true' },
            e('span', { className: 'kz-orbe a' }),
            e('span', { className: 'kz-orbe b' }),
            e('span', { className: 'kz-orbe c' }),
            e('span', { className: 'kz-orbe d' }),
          ),
          langSeg && e('div', { className: 'home-top-actions' }, langSeg),
          e('div', { className: 'home-circle-wrap' },
            e('div', { className: 'home-main-circle' + (mounted ? ' show' : '') + ' home-circle-sm' },
              e('div', { className: 'hc-name' }, 'KUZKOI'),
              e('div', { className: 'hc-sep' }),
              e('div', { className: 'hc-carta' }, lang === 'es' ? 'CARTA' : 'MENU')
            )
          ),
          e('nav', { className: 'home-nav-col home-nav-menu reveal' + (mounted ? ' show' : '') },
            MENU_ITEMS.map((item, i) =>
              e('button', { key: item.id, className: 'home-nav-item', onClick: () => item.id === '__home' ? goHome() : goCat(item.id) },
                e('span', { className: 'home-nav-circle', style: { width: NAV_SIZES_6[i] + 'px', height: NAV_SIZES_6[i] + 'px' } },
                  e(Icon, { name: item.icon, size: Math.round(NAV_SIZES_6[i] * 0.4), color: '#fff', stroke: 1.8 })
                ),
                e('span', { className: 'home-nav-label' }, item.label[lang])
              )
            )
          )
        )
      )
    );
  }

  // ── Vista HOME: diseño póster ────────────────────────────────
  const { day, date } = getHomeDate(lang);
  const timeStr = now.toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' });

  return e('div', { className: 'home-screen' },
    e('div', { className: 'home-bg' }),
    e('div', { className: 'home-overlay' }),
    e('div', { className: 'home-inner' },
      e('video', {
        className: 'hs-smoke-video',
        src: 'huno2.mp4',
        autoPlay: true,
        loop: true,
        muted: true,
        playsInline: true,
        'aria-hidden': 'true'
      }),
      e('div', { className: 'kz-orbes kz-orbes-home', 'aria-hidden': 'true' },
        e('span', { className: 'kz-orbe a' }),
        e('span', { className: 'kz-orbe b' }),
        e('span', { className: 'kz-orbe c' }),
        e('span', { className: 'kz-orbe d' }),
      ),
      e('div', { className: 'hs-wrap' + (mounted ? ' show' : '') },
        langSeg && e('div', { className: 'home-top-actions' }, langSeg),
        e('header', { className: 'hs-header' },
          e('div', { className: 'hs-title-row' },
            e('span', { className: 'hs-line' }),
            e('span', { className: 'hs-super' }, lang === 'es' ? 'BIENVENIDO' : 'WELCOME'),
            e('span', { className: 'hs-line' }),
          ),
          e('h1', { className: 'hs-title' }, 'KUZKOI'),
          e('div', { className: 'hs-title-rule' }),
          e('p', { className: 'hs-subtitle' },
            lang === 'es' ? 'COMIDA PERUANA' : 'PERUVIAN FOOD'
          )
        ),
        e('div', { className: 'hs-photo-area' },
          e('div', { className: 'hs-plate-wrap' },
            e('span', { className: 'hs-plate-glow' }),
            e('span', { className: 'hs-plate-ring' }),
            e('span', { className: 'hs-plate-ring hs-plate-ring-2' }),
            e('div', { className: 'hs-steam', 'aria-hidden': 'true' },
              e('span', { className: 'hs-steam-w hs-steam-1' }),
              e('span', { className: 'hs-steam-w hs-steam-2' }),
              e('span', { className: 'hs-steam-w hs-steam-3' }),
            ),
            e('div', { className: 'hs-sparks', 'aria-hidden': 'true' },
              e('span', { className: 'hs-spark s1' }),
              e('span', { className: 'hs-spark s2' }),
              e('span', { className: 'hs-spark s3' }),
              e('span', { className: 'hs-spark s4' }),
              e('span', { className: 'hs-spark s5' }),
            ),
            e('img', {
              className: 'hs-plate-img',
              src: 'assets/photos/ceviche-peruano.png',
              alt: '',
            })
          )
        ),
        e('div', { className: 'hs-divider' }),
        e('div', { className: 'hs-bottom' },
          e('div', { className: 'hs-col' },
            e('span', { className: 'hs-col-kicker' }, lang === 'es' ? 'Hoy' : 'Today'),
            e('strong', { className: 'hs-col-day' }, day),
            e('span', { className: 'hs-col-date' }, date),
            e('span', { className: 'hs-col-time' }, timeStr)
          ),
          e('button', { className: 'hs-badge', onClick: goMenu },
            e('span', { className: 'hs-badge-sup' }, lang === 'es' ? 'Restaurante' : 'Restaurant'),
            e('span', { className: 'hs-badge-name' }, lang === 'es' ? 'MENÚ' : 'MENU'),
            e('span', { className: 'hs-badge-sub' }, lang === 'es' ? 'Ver carta' : 'View menu')
          ),
          e('div', { className: 'hs-col hs-col-r' },
            e('span', { className: 'hs-col-kicker' }, lang === 'es' ? 'Sabores' : 'Flavors'),
            e('p', { className: 'hs-col-desc' },
              lang === 'es'
                ? 'Cocina peruana auténtica, fresca y con amor.'
                : 'Authentic Peruvian cuisine, fresh and made with love.'
            )
          )
        )
      )
    )
  );
}

// ── Promo page ───────────────────────────────────────────────
function PromoPage({ data, lang, mounted, setDetail }) {
  const active = data.promos.filter(p => p.active);
  return e('div', { className: 'sections' },
    e('section', { className: 'cat-sec reveal' + (mounted ? ' show' : '') },
      e('div', { className: 'cat-head' },
        e('h2', { className: 'cat-title' }, tx(lang, 'promosTitle')),
        e('span', { className: 'cat-count' }, active.length)
      ),
      e('div', { className: 'cards' },
        active.map(p => e('button', {
          key: p.id, className: 'promo-card promo-card-full',
          onClick: () => setDetail({ ...p, name: p.title }),
        },
          e('div', { className: 'promo-photo', style: { backgroundImage: `url("${p.photo}")` } },
            e('span', { className: 'promo-badge' }, p.badge[lang])
          ),
          e('div', { className: 'promo-body' },
            e('div', { className: 'promo-title' }, p.title[lang]),
            e('div', { className: 'promo-desc' }, p.desc[lang]),
            e('div', { className: 'promo-foot' },
              e('span', { className: 'promo-days' }, e(Icon, { name: 'clock', size: 13, color: 'rgba(244,241,236,0.5)', stroke: 2 }), p.days[lang]),
              e(PriceTag, { value: p.price, was: p.was, lang })
            )
          )
        ))
      )
    ),
    e('footer', { className: 'client-foot' },
      e('div', { className: 'foot-mark' }, 'KUZKOI'),
      e('div', { className: 'foot-line' }, tx(lang, 'footer'))
    )
  );
}

// ── Hash routing ─────────────────────────────────────────────
function parseRoute() {
  const h = window.location.hash;
  if (h === '#/promos') return { view: 'promo', cat: null };
  if (h === '#/menu') return { view: 'menu', cat: null };
  const m = h.match(/^#\/cat\/(.+)$/);
  return m ? { view: 'cat', cat: decodeURIComponent(m[1]) } : { view: 'home', cat: null };
}

// ── Client app ───────────────────────────────────────────────
function ClientApp({ data, lang, setLang }) {
  const [stuck, setStuck] = useState(false);
  const [route, setRoute] = useState(parseRoute);
  const [detail, setDetail] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [orderSent, setOrderSent] = useState(false);
  const SENT_KEY = 'kuzkoi_sent_v1';
  const [sentOrders, setSentOrders] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(SENT_KEY) || '{}');
      const list = stored[new URLSearchParams(window.location.search).get('mesa') || ''] || [];
      return list.map(o => ({ ...o, at: new Date(o.at), updatedAt: o.updatedAt ? new Date(o.updatedAt) : undefined }));
    } catch { return []; }
  });
  const [showFavs, setShowFavs] = useState(false);
  const [favs, setFavs] = useState(() => {
    try { return JSON.parse(localStorage.getItem('kuzkoi_favs') || '[]'); } catch { return []; }
  });
  const toggleFav = (id) => {
    setFavs(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      try { localStorage.setItem('kuzkoi_favs', JSON.stringify(next)); } catch {}
      return next;
    });
  };
  const mesa = useMemo(() => new URLSearchParams(window.location.search).get('mesa') || '', []);

  const cats = data.categories;
  const visibleItems = useMemo(() => data.items.filter(i => i.available), [data.items]);

  useEffect(() => {
    const onHash = () => setRoute(parseRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMounted(false);
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, [route.view, route.cat]);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 56);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(SENT_KEY) || '{}');
      stored[mesa || ''] = sentOrders;
      localStorage.setItem(SENT_KEY, JSON.stringify(stored));
    } catch {}
  }, [sentOrders, mesa]);

  const addToCart = (item) => {
    setCart(prev => {
      const ex = prev.find(c => c.id === item.id);
      if (ex) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { id: item.id, name: item.name, price: item.price, qty: 1 }];
    });
  };
  const changeQty = (id, delta) => {
    setCart(prev => prev.map(c => c.id === id ? { ...c, qty: c.qty + delta } : c).filter(c => c.qty > 0));
  };
  const submitOrder = async (note) => {
    const pedido = {
      mesa: mesa || 'S/N',
      items: cart.map(c => ({ id: c.id, name: c.name, price: c.price, qty: c.qty })),
      nota: note.trim(),
      estado: 'pendiente',
    };
    try {
      const { data: existing } = await kzSupabase
        .from('pedidos').select('id, items, nota')
        .eq('mesa', pedido.mesa).eq('estado', 'pendiente')
        .order('created_at', { ascending: false }).limit(1);
      if (existing && existing.length > 0) {
        const prev = existing[0];
        const merged = [...(prev.items || [])];
        pedido.items.forEach(c => {
          const ex = merged.find(m => m.id === c.id);
          if (ex) { ex.qty += c.qty; } else { merged.push(c); }
        });
        const combinedNota = [prev.nota, pedido.nota].filter(Boolean).join(' / ');
        const { error } = await kzSupabase.from('pedidos')
          .update({ items: merged, nota: combinedNota }).eq('id', prev.id);
        if (error) console.error('Error al actualizar pedido:', error.message);
      } else {
        const { error } = await kzSupabase.from('pedidos').insert(pedido);
        if (error) console.error('Error al enviar pedido:', error.message);
      }
    } catch (err) {
      console.error('Error de conexión:', err);
    }
    const mesaKey = mesa || 'S/N';
    setSentOrders(prev => {
      const idx = prev.findIndex(o => o.mesa === mesaKey);
      if (idx === -1) {
        return [...prev, { mesa: mesaKey, items: cart.map(c => ({ ...c })), at: new Date(), note: note.trim() }];
      }
      const updated = prev.map((o, i) => {
        if (i !== idx) return o;
        const merged = [...o.items];
        cart.forEach(c => {
          const ex = merged.find(m => m.id === c.id);
          if (ex) { ex.qty += c.qty; } else { merged.push({ ...c }); }
        });
        const combinedNote = [o.note, note.trim()].filter(Boolean).join(' / ');
        return { ...o, items: merged, note: combinedNote, updatedAt: new Date() };
      });
      return updated;
    });
    setCart([]);
    setShowCart(false);
    setOrderSent(true);
    setTimeout(() => setOrderSent(false), 3000);
  };

  const editSentOrder = async (editedItems) => {
    const mesaKey = mesa || 'S/N';
    try {
      const { data: existing } = await kzSupabase
        .from('pedidos').select('id')
        .eq('mesa', mesaKey).eq('estado', 'pendiente')
        .order('created_at', { ascending: false }).limit(1);
      if (existing && existing.length > 0) {
        if (editedItems.length === 0) {
          await kzSupabase.from('pedidos').delete().eq('id', existing[0].id);
          setSentOrders([]);
        } else {
          const { error } = await kzSupabase.from('pedidos')
            .update({ items: editedItems }).eq('id', existing[0].id);
          if (!error) {
            setSentOrders(prev => prev.map(o =>
              o.mesa === mesaKey ? { ...o, items: editedItems, updatedAt: new Date() } : o
            ));
          }
        }
      } else {
        if (editedItems.length > 0) {
          setSentOrders(prev => prev.map(o =>
            o.mesa === mesaKey ? { ...o, items: editedItems, updatedAt: new Date() } : o
          ));
        } else {
          setSentOrders([]);
        }
      }
    } catch (err) {
      console.error('Error al editar pedido:', err);
    }
  };

  const goHome = () => { window.location.hash = ''; };
  const goCat = (id) => { window.location.hash = '/cat/' + encodeURIComponent(id); };
  const goPromos = () => { window.location.hash = '/promos'; };
  const goMenu = () => { window.location.hash = '/menu'; };

  const currentCat = route.view === 'cat' ? (cats.find(c => c.id === route.cat) || null) : null;
  const isCatPage = !!currentCat;
  const isPromoPage = route.view === 'promo';
  const isMenuPage = route.view === 'menu';
  const isHomeFull = route.view === 'home' || route.view === 'menu';

  const langSeg = e(Segmented, {
    small: true, value: lang, onChange: setLang,
    options: [{ value: 'es', label: 'ES' }, { value: 'en', label: 'EN' }],
  });

  const topbarLeft = isCatPage
    ? null
    : (isPromoPage || isMenuPage)
    ? e('div', { className: 'topbar-back' },
        e('button', { className: 'back-btn', onClick: goHome },
          e(Icon, { name: 'back', size: 18, color: 'var(--text)', stroke: 2.2 })
        ),
        e('span', { className: 'topbar-cat-title' },
          isMenuPage ? (lang === 'es' ? 'Carta' : 'Menu') : tx(lang, 'promosTitle')
        )
      )
    : e('div', { className: 'brand' },
        e('span', { className: 'wordmark' }, 'KUZKOI'),
        e('span', { className: 'brand-tag' }, e('span', { className: 'loc-dot' }), tx(lang, 'tagline'))
      );

  return e('div', { className: 'client-shell' },
    e('div', { className: 'client' + (isHomeFull ? ' home-mode' : '') },
      // TOPBAR
      e('div', { className: 'topbar' + (isHomeFull ? ' topbar-glass' : '') },
        e('div', { className: 'topbar-row' },
          topbarLeft,
          e('div', { className: 'topbar-actions' },
            cart.length > 0 && e('button', {
              className: 'icon-btn cart-icon-btn',
              onClick: () => setShowCart(true),
              'aria-label': 'Carrito',
            },
              e(Icon, { name: 'ticket', size: 18, color: 'var(--text)' }),
              e('span', { className: 'cart-badge' }, cart.reduce((s, c) => s + c.qty, 0))
            ),
            langSeg
          )
        ),
        isCatPage && e('div', { className: 'topbar-cat-sub' },
          e('span', { className: 'topbar-cat-title-lg' }, currentCat.name[lang])
        )
      ),

      // CONTENT
      isPromoPage
        ? e(PromoPage, { data, lang, mounted, setDetail })
        : isCatPage
        ? e(CategoryPage, {
            key: currentCat.id,
            cat: currentCat,
            items: visibleItems.filter(i => i.cat === currentCat.id),
            lang, cart, onAdd: addToCart, onQty: changeQty,
            mounted, setShowCart, favs, onToggleFav: toggleFav,
          })
        : null
    ),

    // FULLSCREEN HOME / MENU sub-page (position:fixed, behind topbar)
    isHomeFull && e(HomeScreen, {
      view: route.view, lang, goCat, goHome, goMenu, goPromos, mounted, langSeg,
    }),

    isCatPage && sentOrders.length > 0 && e(ActiveOrderBar, {
      sentOrders, lang, onOpen: () => setShowCart(true),
    }),
    isCatPage && e(BottomNav, {
      onHome: goMenu,
      onCart: () => setShowCart(true),
      onFavs: () => setShowFavs(f => !f),
      cartCount: cart.reduce((s, c) => s + c.qty, 0),
      favsOpen: showFavs,
    }),

    e(DetailSheet, { item: detail, lang, onClose: () => setDetail(null), cart, onAdd: addToCart, onQty: changeQty }),
    e(CartScreen, { open: showCart, cart, mesa, lang, onClose: () => setShowCart(false), onQty: changeQty, onSubmit: submitOrder, onEditOrder: editSentOrder, sentOrders }),
    e(FavsSheet, { open: showFavs, allItems: visibleItems, favs, lang, cart, onAdd: addToCart, onQty: changeQty, onToggleFav: toggleFav, onClose: () => setShowFavs(false) }),
    orderSent && e('div', { className: 'order-sent-toast' },
      e(Icon, { name: 'check', size: 16, color: '#fff', stroke: 2.5 }),
      tx(lang, 'orderSent')
    )
  );
}

// ── Root: loads shared data, syncs with admin via localStorage ──
const CLIENT_DKEY = 'kuzkoi_menu_v2';
const CLIENT_LANGKEY = 'kuzkoi_lang';

function loadClientData() {
  try { const raw = localStorage.getItem(CLIENT_DKEY); if (raw) return JSON.parse(raw); } catch (err) {}
  return JSON.parse(JSON.stringify(window.KUZKOI_SEED));
}

function loadLang() {
  try { return localStorage.getItem(CLIENT_LANGKEY) || 'es'; } catch (err) { return 'es'; }
}

function ClientRoot() {
  const [data, setData] = useState(loadClientData);
  const [lang, setLangState] = useState(loadLang);

  useEffect(() => {
    const onStorage = (ev) => { if (ev.key === CLIENT_DKEY && ev.newValue) { try { setData(JSON.parse(ev.newValue)); } catch (err) {} } };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setLang = (l) => {
    setLangState(l);
    try { localStorage.setItem(CLIENT_LANGKEY, l); } catch (err) {}
  };

  return e(ClientApp, { data, lang, setLang });
}

window.ClientApp = ClientApp;
window.ClientRoot = ClientRoot;
