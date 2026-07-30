// kuzkoi-client.jsx — public customer menu
const { useState: useStateC, useEffect: useEffectC, useRef: useRefC, useMemo: useMemoC } = React;

function PriceTag({ value, was, lang, big }) {
  return (
    <span className={'price' + (big ? ' price-big' : '')}>
      {was != null && <em className="price-was">{money(was)}</em>}
      {money(value)}
    </span>
  );
}

// ── Promo rail ───────────────────────────────────────────────
function PromoRail({ promos, lang, onOpen }) {
  const live = promos.filter(p => p.active);
  if (!live.length) return null;
  return (
    <section className="promo-sec">
      <div className="sec-kicker"><span className="kicker-dot" />{tx(lang, 'promosKicker')}</div>
      <h2 className="promo-h2">{tx(lang, 'promosTitle')}</h2>
      <div className="promo-rail">
        {live.map(p => (
          <button key={p.id} className="promo-card" onClick={() => onOpen(p)}>
            <div className="promo-photo" style={{ backgroundImage: `url("${p.photo}")` }}>
              <span className="promo-badge">{p.badge[lang]}</span>
            </div>
            <div className="promo-body">
              <div className="promo-title">{p.title[lang]}</div>
              <div className="promo-desc">{p.desc[lang]}</div>
              <div className="promo-foot">
                <span className="promo-days"><Icon name="clock" size={13} color="rgba(244,241,236,0.5)" stroke={2} />{p.days[lang]}</span>
                <PriceTag value={p.price} was={p.was} lang={lang} />
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

// ── Cards ────────────────────────────────────────────────────
function BigCard({ item, lang, onOpen }) {
  return (
    <button className="big-card" onClick={() => onOpen(item)}>
      <Dish photo={item.photo} name={item.name[lang]} className="big-card-photo" round={0} />
      <span className="big-card-tag"><Icon name="star" size={12} color="#fff" stroke={2.2} />{lang === 'es' ? 'Recomendado' : 'Chef’s pick'}</span>
      <div className="big-card-grad" />
      <div className="big-card-text">
        <div className="big-card-row">
          <h3 className="big-card-name">{item.name[lang]}</h3>
          <PriceTag value={item.price} lang={lang} big />
        </div>
        <p className="big-card-desc">{item.desc[lang]}</p>
      </div>
    </button>
  );
}

function RowCard({ item, lang, onOpen }) {
  return (
    <button className="row-card" onClick={() => onOpen(item)}>
      <div className="row-card-text">
        <div className="row-card-head">
          <h3 className="row-card-name">{item.name[lang]}{item.addon && <span className="addon-pill">{tx(lang, 'add')}</span>}</h3>
        </div>
        <p className="row-card-desc">{item.desc[lang]}</p>
        <PriceTag value={item.price} lang={lang} />
      </div>
      <Dish photo={item.photo} name={item.name[lang]} className="row-card-photo" />
    </button>
  );
}

// ── Drink / dessert list ─────────────────────────────────────
const GROUP_EN = {
  'Café': 'Coffee', 'Bebidas': 'Soft Drinks', 'Bebidas Alcohólicas': 'Alcoholic Drinks',
  'Postres': 'Desserts', 'Combo Postres': 'Dessert Combos',
};
const groupLabel = (g, lang) => (lang === 'en' && GROUP_EN[g]) ? GROUP_EN[g] : g;

function LineList({ items, lang }) {
  const groups = [];
  items.forEach(it => {
    let g = groups.find(x => x.name === it.group);
    if (!g) { g = { name: it.group, rows: [] }; groups.push(g); }
    g.rows.push(it);
  });
  return (
    <div className="line-groups">
      {groups.map(g => (
        <div className="line-group" key={g.name}>
          <div className="line-group-h">{groupLabel(g.name, lang)}</div>
          <div className="line-rows">
            {g.rows.map(r => (
              <div className="line-row" key={r.id}>
                <span className="line-name">{r.name[lang]}</span>
                <span className="line-lead" />
                <span className="line-price">{money(r.price)}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Sides block (under Fuertes) ──────────────────────────────
function SidesBlock({ sides, lang }) {
  return (
    <div className="sides-block">
      <div className="sides-h"><Icon name="plus" size={14} color="var(--red)" stroke={2.4} />{tx(lang, 'sides')}</div>
      <div className="sides-grid">
        {sides.map(s => (
          <div className="sides-row" key={s.id}>
            <span>{s.name[lang]}</span>
            <span className="sides-price">{money(s.price)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Detail sheet ─────────────────────────────────────────────
function DetailSheet({ item, lang, onClose }) {
  const open = !!item;
  return (
    <Sheet open={open} onClose={onClose} label="detalle">
      {item && (
        <div className="detail">
          <Dish photo={item.photo} name={item.name[lang]} className="detail-photo" round={0} />
          <div className="detail-body">
            <div className="detail-head">
              <h2 className="detail-name">{item.name[lang]}</h2>
              <PriceTag value={item.price} was={item.was} lang={lang} big />
            </div>
            <p className="detail-desc">{item.desc[lang]}</p>
            {item.badge && <div className="detail-promo"><span className="promo-badge solid">{item.badge[lang]}</span>{item.days && <span className="promo-days"><Icon name="clock" size={13} color="rgba(244,241,236,0.55)" />{item.days[lang]}</span>}</div>}
            <div className="detail-foot">{lang === 'es' ? 'Pídelo a tu mesero' : 'Ask your waiter'}</div>
          </div>
        </div>
      )}
    </Sheet>
  );
}

// ── Client app ───────────────────────────────────────────────
function ClientApp({ data, lang, setLang }) {
  const scrollRef = useRefC(null);
  const heroRef = useRefC(null);
  const secRefs = useRefC({});
  const [stuck, setStuck] = useStateC(false);
  const [active, setActive] = useStateC(data.categories[0].id);
  const [query, setQuery] = useStateC('');
  const [detail, setDetail] = useStateC(null);
  const clickScroll = useRefC(false);

  const cats = data.categories;
  const visibleItems = useMemoC(() => data.items.filter(i => i.available), [data.items]);

  const onScroll = () => {
    const sc = scrollRef.current; if (!sc) return;
    setStuck(sc.scrollTop > 56);
    if (clickScroll.current) return;
    const probe = sc.scrollTop + 150;
    let cur = cats[0].id;
    for (const c of cats) {
      const el = secRefs.current[c.id];
      if (el && el.offsetTop <= probe) cur = c.id;
    }
    setActive(cur);
  };

  const goCat = (id) => {
    const sc = scrollRef.current; const el = secRefs.current[id];
    if (!sc || !el) return;
    setActive(id);
    clickScroll.current = true;
    sc.scrollTo({ top: el.offsetTop - 138, behavior: 'smooth' });
    setTimeout(() => { clickScroll.current = false; }, 650);
  };

  const filtered = useMemoC(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return visibleItems.filter(i =>
      i.name[lang].toLowerCase().includes(q) ||
      (i.desc && i.desc[lang] && i.desc[lang].toLowerCase().includes(q)) ||
      (i.group && i.group.toLowerCase().includes(q)));
  }, [query, visibleItems, lang]);

  const langSeg = (
    <Segmented small value={lang} onChange={setLang}
      options={[{ value: 'es', label: 'ES' }, { value: 'en', label: 'EN' }]} />
  );

  return (
    <div className="client-shell">
    <div className="client" ref={scrollRef} onScroll={onScroll}>
      {/* PERSISTENT TOP BAR */}
      <div className="topbar">
        <div className="topbar-row">
          <div className="brand">
            <span className="wordmark">KUZKOI</span>
            <span className="brand-tag"><span className="loc-dot" />{tx(lang, 'tagline')}</span>
          </div>
          {langSeg}
        </div>
      </div>

      {/* INTRO / SEARCH (scrolls away) */}
      <div className="intro" ref={heroRef}>
        <label className="search">
          <Icon name="search" size={18} color="rgba(245,241,235,0.5)" />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder={tx(lang, 'searchPlaceholder')} />
          {query && <button className="search-x" onClick={() => setQuery('')}><Icon name="close" size={15} color="rgba(245,241,235,0.6)" /></button>}
        </label>
      </div>

      {/* STICKY CHIP BAR */}
      <div className={'chipbar' + (stuck ? ' stuck' : '')}>
        <div className="chips">
          {cats.map(c => (
            <button key={c.id} className={'chip' + (active === c.id && !query ? ' active' : '')} onClick={() => goCat(c.id)}>
              {c.name[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      {query ? (
        <div className="results">
          {filtered.length === 0 ? (
            <div className="empty">
              <Icon name="search" size={28} color="rgba(244,241,236,0.3)" />
              <div className="empty-h">{tx(lang, 'noResults')}</div>
              <div className="empty-s">{tx(lang, 'noResultsSub')}</div>
            </div>
          ) : (
            <>
              <div className="results-count">{filtered.length} {lang === 'es' ? 'resultados' : 'results'}</div>
              {filtered.map(it => it.layout === 'line'
                ? <div className="line-row solo" key={it.id}><span className="line-name">{it.name[lang]}</span><span className="line-lead" /><span className="line-price">{money(it.price)}</span></div>
                : <RowCard key={it.id} item={it} lang={lang} onOpen={setDetail} />)}
            </>
          )}
        </div>
      ) : (
        <div className="sections">
          {!data.promos.every(p => !p.active) && <PromoRail promos={data.promos} lang={lang} onOpen={setDetail} />}
          {cats.map(c => {
            const items = visibleItems.filter(i => i.cat === c.id);
            if (!items.length) return null;
            return (
              <section className="cat-sec" key={c.id} ref={el => secRefs.current[c.id] = el}>
                <div className="cat-head">
                  <h2 className="cat-title">{c.name[lang]}</h2>
                  <span className="cat-count">{items.length}</span>
                </div>
                {c.layout === 'list' ? (
                  <LineList items={items} lang={lang} />
                ) : (
                  <div className="cards">
                    {items.map(it => it.featured
                      ? <BigCard key={it.id} item={it} lang={lang} onOpen={setDetail} />
                      : <RowCard key={it.id} item={it} lang={lang} onOpen={setDetail} />)}
                    {c.id === 'fuertes' && <SidesBlock sides={data.sides} lang={lang} />}
                  </div>
                )}
              </section>
            );
          })}
          <footer className="client-foot">
            <div className="foot-mark">KUZKOI</div>
            <div className="foot-line">{tx(lang, 'footer')}</div>
          </footer>
        </div>
      )}
    </div>

      <DetailSheet item={detail} lang={lang} onClose={() => setDetail(null)} />
    </div>
  );
}

window.ClientApp = ClientApp;
