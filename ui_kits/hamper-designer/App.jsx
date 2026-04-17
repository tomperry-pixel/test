// Root app
const { useState: useAppState, useMemo: useAppMemo, useEffect: useAppEffect } = React;

function App() {
  const [stage, setStage] = useAppState('build'); // build | submit | done
  const [selectedIds, setSelectedIds] = useAppState(() => new Set());
  const [message, setMessage] = useAppState('');
  const [form, setForm] = useAppState({
    name: '', email: '', phone: '', address: '', date: '', local: true
  });

  // Persist minimal state so refresh doesn't wipe progress
  useAppEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('hh:state') || 'null');
      if (saved) {
        if (Array.isArray(saved.selected)) setSelectedIds(new Set(saved.selected));
        if (typeof saved.message === 'string') setMessage(saved.message);
        if (saved.form) setForm(f => ({ ...f, ...saved.form }));
        if (saved.stage) setStage(saved.stage);
      }
    } catch (e) {}
  }, []);
  useAppEffect(() => {
    try {
      localStorage.setItem('hh:state', JSON.stringify({
        selected: Array.from(selectedIds),
        message, form, stage
      }));
    } catch (e) {}
  }, [selectedIds, message, form, stage]);

  const total = useAppMemo(() => {
    let t = 0;
    selectedIds.forEach(id => { if (ITEMS_BY_ID[id]) t += ITEMS_BY_ID[id].price; });
    return t;
  }, [selectedIds]);

  function toggleItem(id) {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }
  function updateForm(k, v) { setForm(prev => ({ ...prev, [k]: v })); }

  function goSubmit() {
    setStage('submit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function goBack() {
    setStage('build');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function doSubmit() {
    setStage('done');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function startOver() {
    setSelectedIds(new Set());
    setMessage('');
    setForm({ name: '', email: '', phone: '', address: '', date: '', local: true });
    setStage('build');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="page">
      <Header step={stage} />
      <div className="stage-wrap">
        <div className={`stage ${stage === 'build' ? 'active' : ''}`}>
          <BuildStage
            selectedIds={selectedIds}
            onToggle={toggleItem}
            message={message}
            onMessageChange={setMessage}
            total={total}
            onContinue={goSubmit}
          />
        </div>
        <div className={`stage ${stage === 'submit' ? 'active' : ''}`}>
          {stage === 'submit' && (
            <SubmitStage
              selectedIds={selectedIds}
              message={message}
              total={total}
              form={form}
              onFormChange={updateForm}
              onBack={goBack}
              onSubmit={doSubmit}
            />
          )}
        </div>
        <div className={`stage ${stage === 'done' ? 'active' : ''}`}>
          {stage === 'done' && (
            <ConfirmStage
              selectedIds={selectedIds}
              message={message}
              total={total}
              form={form}
              onStartOver={startOver}
            />
          )}
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
