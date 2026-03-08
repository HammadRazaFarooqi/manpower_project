import { useState, useEffect } from 'react';
import { Save, Loader2, Link, FileText, CheckCircle, Smartphone } from 'lucide-react';
import toast from 'react-hot-toast';
import { getSettings, updateSettings } from '../../utils/db';
import './AdminPages.css';

export default function Settings() {
  const [form, setForm] = useState({
    siteName: 'Gondal Manpower Bureau',
    contactEmail: 'info@gondalmb.com',
    primaryPhone: '+92 51 4842977',
    secondaryPhone: '',
    address: 'Office No. 1, Main Road, Islamabad, Pakistan',
    maintenanceMode: false,
    navttcReg: 'Yes',
    privacyPolicy: '',
    termsConditions: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getSettings().then(s => {
      if (s) setForm(prev => ({ ...prev, ...s }));
    }).finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateSettings(form);
      toast.success('Settings updated successfully!');
    } catch {
      toast.error('Failed to update settings.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div style={{ padding: 40, textAlign: 'center' }}>Loading...</div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Site Settings</h1>
          <p className="admin-page-sub">Manage global configuration for your bureau frontend.</p>
        </div>
        <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 size={16} className="spinner"/> : <Save size={16}/>} Save Changes
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1.5fr) 1fr', gap: 24, alignItems: 'start' }}>
        
        {/* Main Settings Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* General Information */}
          <div className="admin-table-card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--dark)', marginBottom: 20 }}>
              <div style={{ display: 'inline-flex', padding: 8, background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: 'var(--radius-sm)', marginRight: 10 }}>
                <CheckCircle size={16}/>
              </div>
              General Information
            </h3>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Site Name</label>
                <input className="form-control" value={form.siteName} onChange={e => setForm(f => ({...f, siteName: e.target.value}))}/>
              </div>
              <div className="form-group">
                <label className="form-label">Contact Email</label>
                <input className="form-control" type="email" value={form.contactEmail} onChange={e => setForm(f => ({...f, contactEmail: e.target.value}))}/>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Primary Phone</label>
                <input className="form-control" value={form.primaryPhone} onChange={e => setForm(f => ({...f, primaryPhone: e.target.value}))}/>
              </div>
              <div className="form-group">
                <label className="form-label">Secondary Phone (Optional)</label>
                <input className="form-control" value={form.secondaryPhone} onChange={e => setForm(f => ({...f, secondaryPhone: e.target.value}))}/>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Office Address</label>
              <input className="form-control" value={form.address} onChange={e => setForm(f => ({...f, address: e.target.value}))}/>
            </div>
          </div>

          {/* Legal Documents */}
          <div className="admin-table-card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--dark)', marginBottom: 20 }}>
              <div style={{ display: 'inline-flex', padding: 8, background: '#fef3c7', color: '#d97706', borderRadius: 'var(--radius-sm)', marginRight: 10 }}>
                <FileText size={16}/>
              </div>
              Legal Content
            </h3>
            <div className="form-group">
              <label className="form-label">Privacy Policy</label>
              <p style={{ fontSize: 12, color: 'var(--mid)', marginBottom: 8 }}>Supports raw text. Will display on /privacy-policy page.</p>
              <textarea rows={6} className="form-control" value={form.privacyPolicy} onChange={e => setForm(f => ({...f, privacyPolicy: e.target.value}))} placeholder="Paste privacy policy here..."/>
            </div>
            <div className="form-group">
              <label className="form-label">Terms & Conditions</label>
              <p style={{ fontSize: 12, color: 'var(--mid)', marginBottom: 8 }}>Supports raw text. Will display on /terms-conditions page.</p>
              <textarea rows={6} className="form-control" value={form.termsConditions} onChange={e => setForm(f => ({...f, termsConditions: e.target.value}))} placeholder="Paste terms and conditions here..."/>
            </div>
          </div>
        </div>

        {/* Sidebar Configuration */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* System Config */}
          <div className="admin-table-card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--dark)', marginBottom: 20 }}>
              <div style={{ display: 'inline-flex', padding: 8, background: '#e0e7ff', color: '#4f46e5', borderRadius: 'var(--radius-sm)', marginRight: 10 }}>
                <Smartphone size={16}/>
              </div>
              System Config
            </h3>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0', borderBottom: '1px solid #f1f5f9' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>Maintenance Mode</div>
                <div style={{ fontSize: 12, color: 'var(--mid)' }}>Shows a temporary message on frontend</div>
              </div>
              <label style={{ position: 'relative', display: 'inline-block', width: 44, height: 24 }}>
                <input 
                  type="checkbox" 
                  checked={form.maintenanceMode} 
                  onChange={e => setForm(f => ({...f, maintenanceMode: e.target.checked}))} 
                  style={{ opacity: 0, width: 0, height: 0 }}
                />
                <span style={{ 
                  position: 'absolute', cursor: 'pointer', inset: 0, borderRadius: 24, transition: '0.4s',
                  background: form.maintenanceMode ? 'var(--primary)' : '#cbd5e1' 
                }}>
                  <span style={{ 
                    position: 'absolute', content: '""', height: 18, width: 18, left: 3, bottom: 3, 
                    backgroundColor: 'white', borderRadius: '50%', transition: '0.4s',
                    transform: form.maintenanceMode ? 'translateX(20px)' : 'translateX(0)'
                  }}/>
                </span>
              </label>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>NAVTTC Registration</div>
                <div style={{ fontSize: 12, color: 'var(--mid)' }}>Show badge on website</div>
              </div>
              <select className="form-control" style={{ width: 100 }} value={form.navttcReg} onChange={e => setForm(f => ({...f, navttcReg: e.target.value}))}>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
