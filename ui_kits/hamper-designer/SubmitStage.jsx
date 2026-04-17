// Submit stage — inquiry form + order summary sidebar.
function SubmitStage({ selectedIds, message, total, form, onFormChange, onBack, onSubmit }) {
  const items = Array.from(selectedIds).map(id => ITEMS_BY_ID[id]).filter(Boolean);
  const size = sizeLabel(selectedIds.size);

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit();
  }

  return (
    <div className="submit-grid">
      <div>
        <button className="back-link" onClick={onBack} type="button">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          Back to your hamper
        </button>
        <div className="submit-head">
          <h1>Almost there.</h1>
          <p>Tell us where it's going and we'll be in touch within the day to confirm. No payment taken yet — this is an inquiry.</p>
        </div>
        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" required value={form.name} onChange={e => onFormChange('name', e.target.value)} placeholder="Eleanor Whitfield" />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" required value={form.email} onChange={e => onFormChange('email', e.target.value)} placeholder="you@example.com" />
          </div>
          <div className="field">
            <label htmlFor="phone">Phone</label>
            <input id="phone" type="tel" value={form.phone} onChange={e => onFormChange('phone', e.target.value)} placeholder="07…" />
          </div>
          <div className="field">
            <label htmlFor="date">Preferred delivery date</label>
            <input id="date" type="date" value={form.date} onChange={e => onFormChange('date', e.target.value)} />
          </div>
          <div className="field full">
            <label htmlFor="addr">Delivery address</label>
            <input id="addr" required value={form.address} onChange={e => onFormChange('address', e.target.value)} placeholder="House, street, city, postcode" />
          </div>
          <label className="checkbox-row full" htmlFor="local">
            <input id="local" type="checkbox" checked={form.local} onChange={e => onFormChange('local', e.target.checked)} />
            <span className="cb-label">
              <strong>I'd like free hand delivery in Liverpool.</strong><br />
              One of us will drop it off personally — weekdays or Saturday mornings.
            </span>
          </label>
          <div className="full" style={{ display: 'flex', gap: 12, marginTop: 4 }}>
            <button type="submit" className="btn btn-primary">Send my hamper inquiry</button>
          </div>
        </form>
      </div>

      <aside className="order-summary">
        <div className="order-summary-head">
          <div className="eyebrow">HAMPER SUMMARY</div>
          <h3>{size.label} hamper</h3>
        </div>
        <div className="order-list">
          {items.map(it => (
            <div className="order-row" key={it.id}>
              <span className="item">
                <span className="emoji">{it.emoji}</span>
                <span>{it.name}</span>
              </span>
              <span className="item-price">{formatPrice(it.price)}</span>
            </div>
          ))}
        </div>
        <div className="order-total">
          <span className="label">{selectedIds.size} {selectedIds.size === 1 ? 'item' : 'items'} · total</span>
          <span className="value">{formatPrice(total)}</span>
        </div>
        {message && (
          <div className="order-note">
            <strong>Your note: </strong>"{message}"
          </div>
        )}
      </aside>
    </div>
  );
}

Object.assign(window, { SubmitStage });
