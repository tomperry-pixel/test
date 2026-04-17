// Small components shared across stages. Exported to window.
const { useState } = React;

function Header({ step }) {
  return (
    <header className="site-header">
      <div className="brand">
        <img src="../../assets/logo-mark.svg" width="48" height="48" alt="" />
        <div>
          <div className="brand-name">Hamper &amp; Hatch</div>
          <div className="brand-tagline">Build your perfect gift, we'll do the rest.</div>
        </div>
      </div>
      <div className="stepper" aria-label="Progress">
        <div className={`step ${step === 'build' ? 'active' : 'done'}`}>
          <span className="dot">1</span><span>Build</span>
        </div>
        <div className="bar" />
        <div className={`step ${step === 'submit' ? 'active' : (step === 'done' ? 'done' : '')}`}>
          <span className="dot">2</span><span>Submit</span>
        </div>
      </div>
    </header>
  );
}

function ProductCard({ item, selected, onToggle }) {
  return (
    <button
      className={`product ${selected ? 'selected' : ''}`}
      onClick={onToggle}
      type="button"
      aria-pressed={selected}
    >
      <span className="check" aria-hidden>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
      </span>
      <span className="emoji" aria-hidden>{item.emoji}</span>
      <span className="name">{item.name}</span>
      <span className="price">{formatPrice(item.price)}</span>
    </button>
  );
}

function Category({ cat, selectedIds, onToggle }) {
  return (
    <section className="category">
      <div className="category-head">
        <h2 className="category-title">{cat.title}</h2>
        <span className="category-sub">{cat.sub}</span>
      </div>
      <div className="category-rule" />
      <div className="cards-row">
        {cat.items.map(it => (
          <ProductCard
            key={it.id}
            item={it}
            selected={selectedIds.has(it.id)}
            onToggle={() => onToggle(it.id)}
          />
        ))}
      </div>
    </section>
  );
}

function BasketVisual({ selectedIds }) {
  const items = Array.from(selectedIds).map(id => ITEMS_BY_ID[id]).filter(Boolean);
  return (
    <div className="basket-visual">
      {items.length === 0 && (
        <div className="basket-empty-msg">Start adding items — we'll start wrapping.</div>
      )}
      <svg className="basket-svg" viewBox="0 0 280 220" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        {/* handle */}
        <path d="M70 100 Q 70 30 140 30 Q 210 30 210 100" stroke="#2B2118" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M70 100 Q 70 36 140 36 Q 210 36 210 100" stroke="#4A3A2B" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.6" />
        {/* ribbon bow */}
        <g transform="translate(140, 54)">
          <path d="M0 0 C-14 -14 -28 -6 -26 6 C-24 16 -8 16 0 10 C8 16 24 16 26 6 C28 -6 14 -14 0 0 Z" fill="#C55A35" stroke="#9C4A2A" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="0" cy="6" r="4" fill="#9C4A2A" />
          <path d="M-4 10 L-10 24 M4 10 L10 24" stroke="#9C4A2A" strokeWidth="2" strokeLinecap="round" />
        </g>
        {/* basket body */}
        <path d="M36 108 L244 108 L222 210 L58 210 Z" fill="#D9A86A" stroke="#2B2118" strokeWidth="2.2" strokeLinejoin="round" />
        {/* rim */}
        <path d="M36 108 L244 108 L240 116 L40 116 Z" fill="#2B2118" opacity="0.15" />
        <ellipse cx="140" cy="108" rx="104" ry="4" fill="#F5EEE1" opacity="0.4" />
        {/* weave horizontal */}
        <g stroke="#2B2118" strokeWidth="1" opacity="0.35" fill="none">
          <path d="M40 122 L240 122" />
          <path d="M42 138 L238 138" />
          <path d="M46 154 L234 154" />
          <path d="M50 170 L230 170" />
          <path d="M54 186 L226 186" />
          <path d="M58 202 L222 202" />
        </g>
        {/* weave vertical */}
        <g stroke="#2B2118" strokeWidth="1" opacity="0.4" fill="none">
          <path d="M66 108 L72 210" />
          <path d="M100 108 L103 210" />
          <path d="M140 108 L140 210" />
          <path d="M180 108 L177 210" />
          <path d="M214 108 L208 210" />
        </g>
      </svg>
      <div className="basket-items" aria-hidden={items.length === 0}>
        {items.map(it => (
          <span key={it.id} className="basket-item">
            <span className="be" aria-hidden>{it.emoji}</span>
            <span>{it.name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { Header, ProductCard, Category, BasketVisual });
