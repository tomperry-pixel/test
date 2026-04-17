// Confirmation stage — warm thank-you after submit.
function ConfirmStage({ selectedIds, message, total, form, onStartOver }) {
  const items = Array.from(selectedIds).map(id => ITEMS_BY_ID[id]).filter(Boolean);
  const size = sizeLabel(selectedIds.size);
  const firstName = (form.name || '').trim().split(/\s+/)[0] || 'friend';
  return (
    <div className="confirm-wrap">
      <div className="confirm-seal" aria-hidden>H</div>
      <h1>Thank you, <em>{firstName}</em>.</h1>
      <p className="lead">Your hamper inquiry is in. One of us will be in touch within the day to confirm the details and sort delivery.</p>

      <div className="confirm-summary">
        <h4>Your {size.label.toLowerCase()} hamper · {formatPrice(total)}</h4>
        <div className="items">
          {items.map((it, i) => (
            <React.Fragment key={it.id}>
              <span>{it.emoji} {it.name}</span>
              {i < items.length - 1 && <span style={{ color: 'var(--fg4)' }}> · </span>}
            </React.Fragment>
          ))}
        </div>
        {message && (
          <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 15, color: 'var(--fg2)', marginTop: 10, paddingTop: 10, borderTop: '1px dashed var(--border-strong)' }}>
            "{message}"
          </div>
        )}
        <div className="totals">
          <span>{selectedIds.size} {selectedIds.size === 1 ? 'item' : 'items'}{form.local ? ' · free Liverpool hand delivery' : ''}</span>
          <strong>{formatPrice(total)}</strong>
        </div>
      </div>

      <p className="confirm-footer">
        We'll reply to <strong>{form.email || 'your inbox'}</strong> within 24 hours.<br />
        Meanwhile, go do something lovely.
      </p>
      <button className="btn btn-ghost" style={{ marginTop: 18 }} onClick={onStartOver}>
        Start another hamper
      </button>
    </div>
  );
}

Object.assign(window, { ConfirmStage });
