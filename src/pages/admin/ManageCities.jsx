import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, Lock, Unlock, X, Save, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { getCountries, getCities, addCity, updateCity, deleteCity } from '../../utils/db';
import './AdminPages.css';

export default function ManageCities() {
  const [items, setItems] = useState([]);
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [countryId, setCountryId] = useState('');
  const [editItem, setEditItem] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    Promise.all([getCities(), getCountries()])
      .then(([ci, co]) => {
        setItems(ci);
        setCountries(co);
      })
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleAdd = async () => {
    if (!name.trim()) { toast.error('City name required'); return; }
    if (!countryId) { toast.error('Please select a country'); return; }
    setSaving(true);
    try { await addCity(name.trim(), countryId); toast.success('Added!'); setName(''); load(); }
    catch { toast.error('Failed.'); }
    finally { setSaving(false); }
  };

  const handleEdit = async () => {
    if (!editItem.name.trim() || !editItem.countryId) return;
    try { await updateCity(editItem.id, { name: editItem.name, countryId: editItem.countryId }); toast.success('Updated!'); setEditItem(null); load(); }
    catch { toast.error('Failed.'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this city?')) return;
    try { await deleteCity(id); toast.success('Deleted.'); load(); }
    catch { toast.error('Failed.'); }
  };

  const handleToggle = async (item) => {
    try { await updateCity(item.id, { active: !item.active }); toast.success(item.active ? 'Locked.' : 'Unlocked.'); load(); }
    catch { toast.error('Failed.'); }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Manage Cities</h1>
          <p className="admin-page-sub">{items.length} cities configured</p>
        </div>
      </div>

      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 24, border: '1px solid rgba(0,0,0,0.05)', display: 'flex', gap: 12 }}>
        <select className="form-control" value={countryId} onChange={e => setCountryId(e.target.value)} style={{ width: 200, flexShrink: 0 }} id="city-country-select">
          <option value="">Select Country</option>
          {countries.map(c => <option key={c.id} value={c.id}>{c.flag} {c.name}</option>)}
        </select>
        <input className="form-control" placeholder="City name e.g. Riyadh, Dubai" value={name} onChange={e => setName(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAdd()} style={{ flex: 1 }} id="city-name-input"/>
        <button className="btn btn-primary" onClick={handleAdd} disabled={saving} id="add-city-btn">
          {saving ? <Loader2 size={14} className="spinner"/> : <Plus size={14}/>} Add City
        </button>
      </div>

      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 24, border: '1px solid rgba(0,0,0,0.05)' }}>
        {loading ? <div style={{ textAlign: 'center', padding: 40, color: 'var(--mid)' }}>Loading...</div> : (
          <div className="items-grid">
            {items.map(item => {
              const country = countries.find(c => c.id === item.countryId);
              return (
                <div key={item.id} className="item-card">
                  <div className="item-card-name">
                    {item.name}
                    <div style={{ fontSize: 11, color: 'var(--mid)', fontWeight: 500, marginTop: 2 }}>{country ? `${country.flag} ${country.name}` : 'Unknown Country'}</div>
                  </div>
                  <span className={`badge ${item.active !== false ? 'badge-green' : 'badge-red'}`}>{item.active !== false ? 'Active' : 'Locked'}</span>
                  <div className="item-actions">
                    <button className="icon-btn icon-btn-blue" onClick={() => setEditItem({ ...item })}><Edit2 size={13}/></button>
                    <button className="icon-btn icon-btn-amber" onClick={() => handleToggle(item)}>{item.active !== false ? <Lock size={13}/> : <Unlock size={13}/>}</button>
                    <button className="icon-btn icon-btn-red" onClick={() => handleDelete(item.id)}><Trash2 size={13}/></button>
                  </div>
                </div>
              );
            })}
            {items.length === 0 && <p style={{ color: 'var(--mid)', gridColumn: '1/-1' }}>No cities yet.</p>}
          </div>
        )}
      </div>

      {editItem && (
        <div className="modal-overlay" onClick={() => setEditItem(null)}>
          <div className="modal" style={{ maxWidth: 400 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Edit City</h2>
              <button className="modal-close" onClick={() => setEditItem(null)}><X size={18}/></button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Country</label>
                <select className="form-control" value={editItem.countryId} onChange={e => setEditItem(it => ({ ...it, countryId: e.target.value }))}>
                  {countries.map(c => <option key={c.id} value={c.id}>{c.flag} {c.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">City Name</label>
                <input className="form-control" value={editItem.name} onChange={e => setEditItem(it => ({ ...it, name: e.target.value }))}/>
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
