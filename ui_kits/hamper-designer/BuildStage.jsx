// Build stage — pick items, enter personal message.
const { useMemo: useMemoBuild } = React;

function BuildStage({ selectedIds, onToggle, message, onMessageChange, total, onContinue }) {
  const size = sizeLabel(selectedIds.size);
  return (
    <div className="build-grid">
      <div>
        <div className="intro">
          <h1>Design your <em>hamper</em></h1>
          <p>Pick the things you love, add a note, and we'll wrap it all up in kraft paper and twine. Click any card to add or remove.</p>
        </div>
        {CATEGORIES.map(cat => (
          <Category key={cat.id} cat={cat} selectedIds={selectedIds} onToggle={onToggle} />
        ))}
      </div>

      <aside className="summary">
        <div className="summary-head">
          <div className="eyebrow">YOUR HAMPER</div>
          <h2>{size.label === 'Empty' ? 'A blank canvas' : `${size.label} hamper`}</h2>
          <span className="size-badge">
            {size.tone}
            <span className="count">· {selectedIds.size} {selectedIds.size === 1 ? 'item' : 'items'}</span>
          </span>
        </div>

        <BasketVisual selectedIds={selectedIds} />

        <div className="summary-body">
          <div className="msg-field">
            <label htmlFor="msg">Personalised message</label>
            <textarea
              id="msg"
              maxLength={140}
              placeholder="Happy birthday, Mum — thought you'd love these x"
              value={message}
              onChange={e => onMessageChange(e.target.value)}
            />
          </div>
          <div className="totals-row">
            <span className="label">Total</span>
            <span className="value">{formatPrice(total)}</span>
          </div>
          <button
            className="btn btn-primary"
            style={{ marginTop: 14 }}
            onClick={onContinue}
            disabled={selectedIds.size === 0}
          >
            Request this hamper
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
        </div>
      </aside>
    </div>
  );
}

Object.assign(window, { BuildStage });
