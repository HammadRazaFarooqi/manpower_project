import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, Lock, Unlock, X, Save, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { getCountries, addCountry, updateCountry, deleteCountry } from '../../utils/db';
import './AdminPages.css';

export default function ManageCountries() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [flag, setFlag] = useState('');
  const [editItem, setEditItem] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    getCountries().then(setItems).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleAdd = async () => {
    if (!name.trim()) { toast.error('Country name required'); return; }
    setSaving(true);
    try { await addCountry(name.trim(), flag.trim()); toast.success('Added!'); setName(''); setFlag(''); load(); }
    catch { toast.error('Failed.'); }
    finally { setSaving(false); }
  };

  const handleEdit = async () => {
    if (!editItem.name.trim()) return;
    try { await updateCountry(editItem.id, { name: editItem.name, flag: editItem.flag }); toast.success('Updated!'); setEditItem(null); load(); }
    catch { toast.error('Failed.'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this country?')) return;
    try { await deleteCountry(id); toast.success('Deleted.'); load(); }
    catch { toast.error('Failed.'); }
  };

  const handleToggle = async (item) => {
    try { await updateCountry(item.id, { active: !item.active }); toast.success(item.active ? 'Locked.' : 'Unlocked.'); load(); }
    catch { toast.error('Failed.'); }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Manage Countries</h1>
          <p className="admin-page-sub">{items.length} countries configured</p>
        </div>
      </div>
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 24, border: '1px solid rgba(0,0,0,0.05)', display: 'flex', gap: 12 }}>
        <input className="form-control" placeholder="Flag emoji e.g. 🇸🇦" value={flag} onChange={e => setFlag(e.target.value)} style={{ width: 120, flexShrink: 0 }} id="country-flag-input"/>
        <input className="form-control" placeholder="Country name e.g. Saudi Arabia" value={name} onChange={e => setName(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAdd()} style={{ flex: 1 }} id="country-name-input"/>
        <button className="btn btn-primary" onClick={handleAdd} disabled={saving} id="add-country-btn">
          {saving ? <Loader2 size={14} className="spinner"/> : <Plus size={14}/>} Add Country
        </button>
      </div>
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 24, border: '1px solid rgba(0,0,0,0.05)' }}>
        {loading ? <div style={{ textAlign: 'center', padding: 40, color: 'var(--mid)' }}>Loading...</div> : (
          <div className="items-grid">
            {items.map(item => (
              <div key={item.id} className="item-card">
                <span style={{ fontSize: 24 }}>{item.flag}</span>
                <div className="item-card-name">{item.name}</div>
                <span className={`badge ${item.active !== false ? 'badge-green' : 'badge-red'}`}>{item.active !== false ? 'Active' : 'Locked'}</span>
                <div className="item-actions">
                  <button className="icon-btn icon-btn-blue" onClick={() => setEditItem({ ...item })}><Edit2 size={13}/></button>
                  <button className="icon-btn icon-btn-amber" onClick={() => handleToggle(item)}>{item.active !== false ? <Lock size={13}/> : <Unlock size={13}/>}</button>
                  <button className="icon-btn icon-btn-red" onClick={() => handleDelete(item.id)}><Trash2 size={13}/></button>
                </div>
              </div>
            ))}
            {items.length === 0 && <p style={{ color: 'var(--mid)', gridColumn: '1/-1' }}>No countries yet.</p>}
          </div>
        )}
      </div>
      {editItem && (
        <div className="modal-overlay" onClick={() => setEditItem(null)}>
          <div className="modal" style={{ maxWidth: 400 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Edit Country</h2>
              <button className="modal-close" onClick={() => setEditItem(null)}><X size={18}/></button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Flag</label>
                  <input className="form-control" value={editItem.flag} onChange={e => setEditItem(it => ({ ...it, flag: e.target.value }))}/>
                </div>
                <div className="form-group">
                  <label className="form-label">Country Name</label>
                  <input className="form-control" value={editItem.name} onChange={e => setEditItem(it => ({ ...it, name: e.target.value }))}/>
                </div>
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
