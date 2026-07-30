// kuzkoi-admin-desktop.jsx — owner dashboard, desktop layout
const { useState: useSA, useEffect: useEA, useMemo: useMA, useRef: useRA } = React;

const ADKEY = 'kuzkoi_menu_v2';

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
  return (
    <div className="dpicker">
      <button type="button" className={'dpick none' + (!value ? ' sel' : '')} onClick={() => onChange(null)}>
        <Icon name="image" size={20} color="rgba(245,241,235,0.5)" />
        <span>Sin foto</span>
      </button>
      {GALLERY.map(g => (
        <button type="button" key={g.src} className={'dpick' + (value === g.src ? ' sel' : '')}
          onClick={() => onChange(g.src)} style={{ backgroundImage: `url("${g.src}")` }} title={g.label}>
          {value === g.src && <span className="dpick-check"><Icon name="check" size={15} color="#fff" stroke={3} /></span>}
        </button>
      ))}
    </div>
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
  return (
    <div className="dform">
      <div className="dform-head">
        <div>
          <div className="dform-title">{draft.id ? 'Editar producto' : 'Nuevo producto'}</div>
          <div className="dform-sub">Los cambios se publican al instante en la carta.</div>
        </div>
        <button className="x-btn" onClick={onClose}><Icon name="close" size={18} color="var(--muted)" /></button>
      </div>
      <div className="dform-body">
        <div className="dform-grid">
          <div className="dcol-main">
            <div className="frow">
              <Field label="Categoría">
                <div className="dselect">
                  <select className="kz-input" value={draft.cat} onChange={e => set({ cat: e.target.value })}>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name.es}</option>)}
                  </select>
                  <Icon name="chevD" size={16} color="rgba(245,241,235,0.5)" />
                </div>
              </Field>
              <Field label="Precio" hint="USD">
                <div className="price-input"><span>$</span><TextInput type="number" step="0.25" value={draft.price} onChange={e => set({ price: e.target.value })} placeholder="0.00" /></div>
              </Field>
            </div>
            <div className="frow">
              <Field label="Nombre" hint="ES"><TextInput value={draft.name.es} onChange={e => setN('es', e.target.value)} placeholder="Ceviche Peruano" /></Field>
              <Field label="Name" hint="EN"><TextInput value={draft.name.en} onChange={e => setN('en', e.target.value)} placeholder="Peruvian Ceviche" /></Field>
            </div>
            {isList ? (
              <Field label="Grupo" hint="Café · Bebidas · Postres…"><TextInput value={draft.group || ''} onChange={e => set({ group: e.target.value })} placeholder="Café" /></Field>
            ) : (
              <div className="frow">
                <Field label="Descripción" hint="ES"><TextArea rows={4} value={draft.desc.es} onChange={e => setD('es', e.target.value)} placeholder="Ingredientes y preparación…" /></Field>
                <Field label="Description" hint="EN"><TextArea rows={4} value={draft.desc.en} onChange={e => setD('en', e.target.value)} placeholder="Ingredients & prep…" /></Field>
              </div>
            )}
            <div className="dtoggles">
              <div className={'dtoggle' + (draft.available ? ' on' : '')} onClick={() => set({ available: !draft.available })}>
                <span className="dtoggle-sw"><Switch on={draft.available} onChange={() => {}} /></span>
                <div><div className="dt-l">Disponible</div><div className="dt-s">Visible en la carta</div></div>
              </div>
              {!isList && (
                <div className={'dtoggle' + (draft.featured ? ' on' : '')} onClick={() => set({ featured: !draft.featured })}>
                  <span className="dtoggle-sw"><Switch on={!!draft.featured} onChange={() => {}} /></span>
                  <div><div className="dt-l">Recomendado</div><div className="dt-s">Tarjeta grande con foto</div></div>
                </div>
              )}
            </div>
          </div>
          {!isList && (
            <div className="dcol-side">
              <Field label="Foto del plato"><PhotoPicker value={draft.photo} onChange={v => set({ photo: v })} /></Field>
              <div className="dprev">
                <div className="dprev-label">Vista previa</div>
                <Dish photo={draft.photo} name={draft.name.es || 'Plato'} className="dprev-photo" round={12} />
                <div className="dprev-name">{draft.name.es || 'Nombre del plato'}</div>
                <div className="dprev-price">{draft.price ? money(parseFloat(draft.price) || 0) : '$0.00'}</div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="dform-foot">
        {draft.id ? <button className="dlink-danger" onClick={onDelete}><Icon name="trash" size={16} color="var(--red)" />Eliminar</button> : <span />}
        <div className="dform-actions">
          <button className="dbtn ghost" onClick={onClose}>Cancelar</button>
          <button className="dbtn primary" disabled={!valid} onClick={onSave}>{draft.id ? 'Guardar cambios' : 'Crear producto'}</button>
        </div>
      </div>
    </div>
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
  return (
    <div className="dform">
      <div className="dform-head">
        <div>
          <div className="dform-title">{draft.id ? 'Editar promoción' : 'Nueva promoción'}</div>
          <div className="dform-sub">Aparecen en el carrusel “Promociones de la semana”.</div>
        </div>
        <button className="x-btn" onClick={onClose}><Icon name="close" size={18} color="var(--muted)" /></button>
      </div>
      <div className="dform-body">
        <div className="dform-grid">
          <div className="dcol-main">
            <div className="frow">
              <Field label="Título" hint="ES"><TextInput value={draft.title.es} onChange={e => setT('es', e.target.value)} placeholder="Martes de Ceviche" /></Field>
              <Field label="Title" hint="EN"><TextInput value={draft.title.en} onChange={e => setT('en', e.target.value)} placeholder="Ceviche Tuesday" /></Field>
            </div>
            <div className="frow">
              <Field label="Descripción" hint="ES"><TextArea rows={3} value={draft.desc.es} onChange={e => setD('es', e.target.value)} /></Field>
              <Field label="Description" hint="EN"><TextArea rows={3} value={draft.desc.en} onChange={e => setD('en', e.target.value)} /></Field>
            </div>
            <div className="frow four">
              <Field label="Etiqueta" hint="ES"><TextInput value={draft.badge.es} onChange={e => setB('es', e.target.value)} placeholder="2x1" /></Field>
              <Field label="Badge" hint="EN"><TextInput value={draft.badge.en} onChange={e => setB('en', e.target.value)} placeholder="2x1" /></Field>
              <Field label="Precio" hint="USD"><div className="price-input"><span>$</span><TextInput type="number" step="0.25" value={draft.price} onChange={e => set({ price: e.target.value })} /></div></Field>
              <Field label="Antes" hint="opc."><div className="price-input"><span>$</span><TextInput type="number" step="0.25" value={draft.was ?? ''} onChange={e => set({ was: e.target.value === '' ? null : e.target.value })} /></div></Field>
            </div>
            <div className="frow">
              <Field label="Vigencia" hint="ES"><TextInput value={draft.days.es} onChange={e => setDay('es', e.target.value)} placeholder="Martes" /></Field>
              <Field label="When" hint="EN"><TextInput value={draft.days.en} onChange={e => setDay('en', e.target.value)} placeholder="Tuesdays" /></Field>
            </div>
            <div className={'dtoggle wide' + (draft.active ? ' on' : '')} onClick={() => set({ active: !draft.active })}>
              <span className="dtoggle-sw"><Switch on={draft.active} onChange={() => {}} /></span>
              <div><div className="dt-l">Promoción activa</div><div className="dt-s">Visible en la carta del cliente</div></div>
            </div>
          </div>
          <div className="dcol-side">
            <Field label="Foto"><PhotoPicker value={draft.photo} onChange={v => set({ photo: v })} /></Field>
            <div className="dprev">
              <div className="dprev-label">Vista previa</div>
              <div className="dprev-photo promo" style={{ backgroundImage: draft.photo ? `url("${draft.photo}")` : 'none' }}>
                <span className="dprev-badge">{draft.badge.es || 'Promo'}</span>
              </div>
              <div className="dprev-name">{draft.title.es || 'Título de la promo'}</div>
              <div className="dprev-price">{draft.price ? money(parseFloat(draft.price) || 0) : '$0.00'}{draft.was ? <em className="dprev-was">{money(parseFloat(draft.was) || 0)}</em> : null}</div>
            </div>
          </div>
        </div>
      </div>
      <div className="dform-foot">
        {draft.id ? <button className="dlink-danger" onClick={onDelete}><Icon name="trash" size={16} color="var(--red)" />Eliminar</button> : <span />}
        <div className="dform-actions">
          <button className="dbtn ghost" onClick={onClose}>Cancelar</button>
          <button className="dbtn primary" disabled={!valid} onClick={onSave}>{draft.id ? 'Guardar cambios' : 'Crear promoción'}</button>
        </div>
      </div>
    </div>
  );
}

// ── Dashboard ────────────────────────────────────────────────
function AdminDesktop({ data, m, onLogout }) {
  const [view, setView] = useSA('menu');
  const [query, setQuery] = useSA('');
  const [catFilter, setCatFilter] = useSA('all');
  const [draft, setDraft] = useSA(null);
  const [pDraft, setPDraft] = useSA(null);
  const [confirm, setConfirm] = useSA(null);
  const [toastNode, toast] = useToast();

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

  return (
    <div className="dash">
      {/* SIDEBAR */}
      <aside className="side">
        <div className="side-brand">
          <div className="side-mark">KUZKOI</div>
          <div className="side-mark-sub">Panel del restaurante</div>
        </div>
        <nav className="side-nav">
          <button className={'snav' + (view === 'menu' ? ' active' : '')} onClick={() => setView('menu')}>
            <Icon name="menu" size={18} />Menú<span className="snav-count">{data.items.length}</span>
          </button>
          <button className={'snav' + (view === 'promos' ? ' active' : '')} onClick={() => setView('promos')}>
            <Icon name="spark" size={18} />Promociones<span className="snav-count">{data.promos.length}</span>
          </button>
        </nav>
        <div className="side-foot">
          <a className="side-link" href="KUZKOI Menu.html" target="_blank" rel="noopener">
            <span className="side-link-ic"><Icon name="eye" size={16} color="var(--text)" /></span>
            <span><span className="side-link-t">Ver carta del cliente</span><span className="side-link-s">Se abre en otra pestaña</span></span>
          </a>
          {onLogout && (
            <button className="snav logout" onClick={onLogout}>
              <Icon name="logout" size={18} />Cerrar sesión
            </button>
          )}
          <div className="side-loc"><span className="loc-dot" />Ambato, Ecuador</div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main">
        <header className="mhead">
          <div>
            <h1 className="mtitle">{view === 'menu' ? 'Menú' : 'Promociones'}</h1>
            <p className="msub">{view === 'menu' ? 'Gestiona los productos, precios y disponibilidad de la carta.' : 'Crea y publica las promociones de la semana.'}</p>
          </div>
          <div className="mhead-actions">
            <a className="dbtn ghost lg" href="KUZKOI Menu.html" target="_blank" rel="noopener">
              <Icon name="eye" size={17} color="var(--text)" />Ver carta del cliente
            </a>
            {view === 'menu' && (
              <label className="dsearch">
                <Icon name="search" size={17} color="var(--faint)" />
                <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar producto…" />
                {query && <button onClick={() => setQuery('')}><Icon name="close" size={14} color="var(--faint)" /></button>}
              </label>
            )}
            <button className="dbtn primary lg" onClick={() => view === 'menu' ? newItem() : newPromo()}>
              <Icon name="plus" size={18} color="#fff" stroke={2.4} />{view === 'menu' ? 'Nuevo producto' : 'Nueva promoción'}
            </button>
          </div>
        </header>

        <div className="dstats">
          <div className="dstat"><div className="dstat-n">{data.items.length}</div><div className="dstat-l">Productos</div></div>
          <div className="dstat"><div className="dstat-n">{data.categories.length}</div><div className="dstat-l">Categorías</div></div>
          <div className="dstat"><div className="dstat-n">{activePromos}</div><div className="dstat-l">Promos activas</div></div>
          <div className="dstat"><div className="dstat-n">{hidden}</div><div className="dstat-l">Ocultos</div></div>
          <div className="dstat"><div className="dstat-n">{withPhoto}<em>/{data.items.length}</em></div><div className="dstat-l">Con foto</div></div>
        </div>

        {view === 'menu' ? (
          <>
            <div className="catfilter">
              <button className={'cfb' + (catFilter === 'all' ? ' active' : '')} onClick={() => setCatFilter('all')}>Todas</button>
              {data.categories.map(c => (
                <button key={c.id} className={'cfb' + (catFilter === c.id ? ' active' : '')} onClick={() => setCatFilter(c.id)}>{c.name.es}</button>
              ))}
            </div>

            {shownCats.map(c => {
              const items = data.items.filter(i => i.cat === c.id && matchItem(i));
              if (q && !items.length) return null;
              const isList = c.layout === 'list';
              return (
                <section className="panel" key={c.id}>
                  <div className="panel-head">
                    <div className="panel-title">{c.name.es}<span className="panel-count">{items.length}</span></div>
                    <button className="dbtn ghost sm" onClick={() => newItem(c.id)}><Icon name="plus" size={15} color="var(--text)" stroke={2.4} />Añadir</button>
                  </div>
                  {items.length === 0 ? (
                    <div className="panel-empty">Sin productos en esta categoría.</div>
                  ) : (
                    <table className="dtable">
                      <thead>
                        <tr>
                          <th className="c-prod">Producto</th>
                          <th className="c-desc">{isList ? 'Grupo' : 'Descripción'}</th>
                          <th className="c-price">Precio</th>
                          <th className="c-av">Disponible</th>
                          <th className="c-act"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {items.map(it => (
                          <tr key={it.id} className={it.available ? '' : 'row-off'}>
                            <td className="c-prod">
                              <div className="prodcell">
                                {!isList && <Dish photo={it.photo} name={it.name.es} className="prodthumb" round={9} />}
                                <div className="prodnames">
                                  <div className="prodname">{it.name.es}{it.featured && <span className="feat-chip"><Icon name="star" size={10} color="#fff" stroke={2.4} />Top</span>}</div>
                                  <div className="prodname-en">{it.name.en}</div>
                                </div>
                              </div>
                            </td>
                            <td className="c-desc"><span className="desccell">{isList ? (it.group || '—') : (it.desc?.es || '—')}</span></td>
                            <td className="c-price"><span className="pricecell">{money(it.price)}</span></td>
                            <td className="c-av"><Switch on={it.available} onChange={v => m.patchItem(it.id, { available: v })} /></td>
                            <td className="c-act">
                              <div className="actcell">
                                <button className="act-btn" title="Editar" onClick={() => editItem(it)}><Icon name="pencil" size={16} color="var(--text)" /></button>
                                <button className="act-btn danger" title="Eliminar" onClick={() => setConfirm({ kind: 'item', id: it.id, label: it.name.es })}><Icon name="trash" size={16} color="var(--red)" /></button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </section>
              );
            })}
          </>
        ) : (
          <div className="promo-grid">
            {data.promos.map(p => (
              <div className={'dpromo' + (p.active ? '' : ' off')} key={p.id}>
                <div className="dpromo-photo" style={{ backgroundImage: p.photo ? `url("${p.photo}")` : 'none' }}>
                  <span className="dpromo-badge">{p.badge.es}</span>
                  <span className={'dpromo-state' + (p.active ? ' on' : '')}>{p.active ? 'Activa' : 'Oculta'}</span>
                </div>
                <div className="dpromo-body">
                  <div className="dpromo-name">{p.title.es}</div>
                  <div className="dpromo-desc">{p.desc.es}</div>
                  <div className="dpromo-meta">
                    <span className="dpromo-days"><Icon name="clock" size={13} color="var(--muted)" />{p.days.es}</span>
                    <span className="dpromo-price">{money(p.price)}{p.was ? <em className="dprev-was">{money(p.was)}</em> : null}</span>
                  </div>
                </div>
                <div className="dpromo-foot">
                  <label className="dpromo-switch"><Switch on={p.active} onChange={v => m.patchPromo(p.id, { active: v })} /><span>{p.active ? 'Publicada' : 'Borrador'}</span></label>
                  <div className="actcell">
                    <button className="act-btn" onClick={() => editPromo(p)}><Icon name="pencil" size={16} color="var(--text)" /></button>
                    <button className="act-btn danger" onClick={() => setConfirm({ kind: 'promo', id: p.id, label: p.title.es })}><Icon name="trash" size={16} color="var(--red)" /></button>
                  </div>
                </div>
              </div>
            ))}
            <button className="dpromo-add" onClick={newPromo}><Icon name="plus" size={26} color="var(--red)" stroke={2} /><span>Nueva promoción</span></button>
          </div>
        )}
        <div className="main-foot">KUZKOI · Panel del restaurante — los cambios se publican en vivo en la carta del cliente.</div>
      </main>

      {/* DIALOGS */}
      <Dialog open={!!draft} onClose={() => setDraft(null)} label="editor producto">
        {draft && <ItemForm draft={draft} categories={data.categories} onChange={setDraft} onSave={saveItem} onDelete={() => setConfirm({ kind: 'item', id: draft.id, label: draft.name.es })} onClose={() => setDraft(null)} />}
      </Dialog>
      <Dialog open={!!pDraft} onClose={() => setPDraft(null)} label="editor promo">
        {pDraft && <PromoForm draft={pDraft} onChange={setPDraft} onSave={savePromo} onDelete={() => setConfirm({ kind: 'promo', id: pDraft.id, label: pDraft.title.es })} onClose={() => setPDraft(null)} />}
      </Dialog>
      <Dialog open={!!confirm} onClose={() => setConfirm(null)} label="confirmar">
        {confirm && (
          <div className="confirm">
            <div className="confirm-icon"><Icon name="trash" size={22} color="var(--red)" /></div>
            <div className="confirm-h">¿Eliminar “{confirm.label}”?</div>
            <div className="confirm-s">Esta acción no se puede deshacer.</div>
            <div className="confirm-actions">
              <button className="dbtn ghost wide" onClick={() => setConfirm(null)}>Cancelar</button>
              <button className="dbtn danger-solid wide" onClick={doConfirm}>Eliminar</button>
            </div>
          </div>
        )}
      </Dialog>
      {toastNode}
    </div>
  );
}

window.AdminDesktop = AdminDesktop;
