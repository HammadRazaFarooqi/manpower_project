import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, Lock, Unlock, Loader2, X, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { getTrades, addTrade, updateTrade, deleteTrade } from '../../utils/db';
import './AdminPages.css';

export default function ManageTrades() {
  const [trades, setTrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [editItem, setEditItem] = useState(null);
  const [editName, setEditName] = useState('');
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    getTrades().then(setTrades).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleAdd = async () => {
    if (!name.trim()) { toast.error('Trade name required'); return; }
    setSaving(true);
    try { await addTrade(name.trim()); toast.success('Trade added!'); setName(''); load(); }
    catch { toast.error('Failed.'); }
    finally { setSaving(false); }
  };

  const handleEdit = async () => {
    if (!editName.trim()) return;
    try { await updateTrade(editItem.id, { name: editName.trim() }); toast.success('Updated!'); setEditItem(null); load(); }
    catch { toast.error('Failed.'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this trade?')) return;
    try { await deleteTrade(id); toast.success('Deleted.'); load(); }
    catch { toast.error('Failed.'); }
  };

  const handleToggle = async (t) => {
    try { await updateTrade(t.id, { active: !t.active }); toast.success(t.active ? 'Locked.' : 'Unlocked.'); load(); }
    catch { toast.error('Failed.'); }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Manage Trades</h1>
          <p className="admin-page-sub">{trades.length} trades configured</p>
        </div>
      </div>
      {/* Add Form */}
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 24, border: '1px solid rgba(0,0,0,0.05)', display: 'flex', gap: 12 }}>
        <input className="form-control" placeholder="Trade name e.g. Electrician, Plumber..." value={name} onChange={e => setName(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAdd()} id="add-trade-input" style={{ flex: 1 }} />
        <button className="btn btn-primary" onClick={handleAdd} disabled={saving} id="add-trade-btn">
          {saving ? <Loader2 size={14} className="spinner"/> : <Plus size={14}/>} Add Trade
        </button>
      </div>
      {/* Items */}
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 24, border: '1px solid rgba(0,0,0,0.05)' }}>
        {loading ? <div style={{ textAlign: 'center', color: 'var(--mid)', padding: 40 }}>Loading...</div> : (
          <div className="items-grid">
            {trades.map(t => (
              <div key={t.id} className="item-card">
                <div className="item-card-name">{t.name}</div>
                <span className={`badge ${t.active !== false ? 'badge-green' : 'badge-red'}`}>{t.active !== false ? 'Active' : 'Locked'}</span>
                <div className="item-actions">
                  <button className="icon-btn icon-btn-blue" onClick={() => { setEditItem(t); setEditName(t.name); }} title="Edit"><Edit2 size={13}/></button>
                  <button className="icon-btn icon-btn-amber" onClick={() => handleToggle(t)} title="Toggle">{t.active !== false ? <Lock size={13}/> : <Unlock size={13}/>}</button>
                  <button className="icon-btn icon-btn-red" onClick={() => handleDelete(t.id)} title="Delete"><Trash2 size={13}/></button>
                </div>
              </div>
            ))}
            {trades.length === 0 && <p style={{ color: 'var(--mid)', gridColumn: '1/-1' }}>No trades yet.</p>}
          </div>
        )}
      </div>
      {/* Edit Modal */}
      {editItem && (
        <div className="modal-overlay" onClick={() => setEditItem(null)}>
          <div className="modal" style={{ maxWidth: 400 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Edit Trade</h2>
              <button className="modal-close" onClick={() => setEditItem(null)}><X size={18}/></button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Trade Name</label>
                <input className="form-control" value={editName} onChange={e => setEditName(e.target.value)} id="edit-trade-input"/>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setEditItem(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleEdit}><Save size={14}/> Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
