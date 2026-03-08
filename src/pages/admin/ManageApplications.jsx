import { useState, useEffect } from 'react';
import { Eye, Trash2, Search, X, CheckCircle, XCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import { getApplications, updateApplicationStatus, deleteApplication } from '../../utils/db';
import './AdminPages.css';

export default function ManageApplications() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [viewApp, setViewApp] = useState(null);

  const load = () => {
    setLoading(true);
    getApplications().then(setApps).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleStatus = async (id, status) => {
    try {
      await updateApplicationStatus(id, status);
      toast.success(`Application marked as ${status}`);
      load();
    } catch { toast.error('Failed.'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this application?')) return;
    try {
      await deleteApplication(id);
      toast.success('Application deleted.');
      setViewApp(null);
      load();
    } catch { toast.error('Failed to delete.'); }
  };

  const filtered = apps.filter(a => {
    const q = search.toLowerCase();
    const matchQ = !q || a.fullName?.toLowerCase().includes(q) || a.cnic?.includes(q) || a.jobTitle?.toLowerCase().includes(q);
    const matchS = !statusFilter || a.status === statusFilter;
    return matchQ && matchS;
  });

  const statusIcon = (s) => {
    if (s === 'approved') return <CheckCircle size={14}/>;
    if (s === 'rejected') return <XCircle size={14}/>;
    return <Clock size={14}/>;
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Applications</h1>
          <p className="admin-page-sub">{apps.length} total applications</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <div className="admin-search-bar" style={{ flex: 1 }}>
          <Search size={16}/>
          <input
            placeholder="Search by name, CNIC, job..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="admin-search-input"
            id="admin-apps-search"
          />
        </div>
        <select
          className="form-control"
          style={{ width: 160 }}
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          id="admin-apps-status-filter"
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="admin-table-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Applicant</th>
                <th>CNIC</th>
                <th>Job Applied</th>
                <th>Country</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} className="table-center">Loading...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={7} className="table-center">No applications found.</td></tr>
              ) : filtered.map(app => (
                <tr key={app.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      {app.photoUrl
                        ? <img src={app.photoUrl} alt="" style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover' }}/>
                        : <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#dbeafe', color: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, flexShrink: 0 }}>
                            {app.fullName?.charAt(0)}
                          </div>
                      }
                      <div>
                        <div className="fw-600">{app.fullName}</div>
                        <div className="text-muted sm">{app.phone1}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-muted">{app.cnic}</td>
                  <td>{app.jobTitle}</td>
                  <td>{app.country}</td>
                  <td>
                    <span className={`badge ${app.status === 'approved' ? 'badge-green' : app.status === 'rejected' ? 'badge-red' : 'badge-amber'}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      {statusIcon(app.status)} {app.status}
                    </span>
                  </td>
                  <td className="text-muted sm">
                    {app.createdAt ? new Date(app.createdAt).toLocaleDateString('en-PK', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                  </td>
                  <td>
                    <div className="action-btns">
                      <button className="icon-btn icon-btn-blue" onClick={() => setViewApp(app)} title="View"><Eye size={14}/></button>
                      {app.status !== 'approved' && <button className="icon-btn icon-btn-green" onClick={() => handleStatus(app.id, 'approved')} title="Approve"><CheckCircle size={14}/></button>}
                      {app.status !== 'rejected' && <button className="icon-btn icon-btn-amber" onClick={() => handleStatus(app.id, 'rejected')} title="Reject"><XCircle size={14}/></button>}
                      <button className="icon-btn icon-btn-red" onClick={() => handleDelete(app.id)} title="Delete"><Trash2 size={14}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Modal */}
      {viewApp && (
        <div className="modal-overlay" onClick={() => setViewApp(null)}>
          <div className="modal" style={{ maxWidth: 760 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Application Details</h2>
              <button className="modal-close" onClick={() => setViewApp(null)}><X size={18}/></button>
            </div>
            <div className="modal-body">
              {viewApp.photoUrl && <img src={viewApp.photoUrl} alt="" className="app-photo"/>}
              <div className="app-detail-grid">
                <div>
                  <div className="app-detail-section">
                    <div className="app-detail-section-title">Personal Information</div>
                    {[
                      ['Full Name', viewApp.fullName],
                      ["Father's Name", viewApp.fatherName],
                      ["Mother's Name", viewApp.motherName],
                      ['CNIC', viewApp.cnic],
                      ['CNIC Expiry', viewApp.cnicExpiry],
                      ['Passport No.', viewApp.passportNumber],
                      ['Passport Issue', viewApp.passportIssue],
                      ['Passport Expiry', viewApp.passportExpiry],
                      ['Age', viewApp.age],
                      ['Gender', viewApp.gender],
                    ].map(([l, v]) => v ? (
                      <div key={l} className="app-detail-row">
                        <span className="app-detail-label">{l}:</span>
                        <span className="app-detail-val">{v}</span>
                      </div>
                    ) : null)}
                  </div>
                  <div className="app-detail-section">
                    <div className="app-detail-section-title">Location & Address</div>
                    {[
                      ['Country', viewApp.country],
                      ['City', viewApp.city],
                      ['Address', viewApp.address],
                      ['Postal Code', viewApp.postalCode],
                    ].map(([l, v]) => v ? (
                      <div key={l} className="app-detail-row">
                        <span className="app-detail-label">{l}:</span>
                        <span className="app-detail-val">{v}</span>
                      </div>
                    ) : null)}
                  </div>
                </div>
                <div>
                  <div className="app-detail-section">
                    <div className="app-detail-section-title">Contact</div>
                    {[
                      ['Primary Phone', viewApp.phone1],
                      ['Secondary Phone', viewApp.phone2],
                      ['Email', viewApp.email],
                    ].map(([l, v]) => v ? (
                      <div key={l} className="app-detail-row">
                        <span className="app-detail-label">{l}:</span>
                        <span className="app-detail-val">{v}</span>
                      </div>
                    ) : null)}
                  </div>
                  <div className="app-detail-section">
                    <div className="app-detail-section-title">Education</div>
                    <div className="app-detail-val" style={{ lineHeight: 1.7, fontSize: 14, whiteSpace: 'pre-wrap' }}>{viewApp.education || '—'}</div>
                  </div>
                  <div className="app-detail-section">
                    <div className="app-detail-section-title">Work Experience</div>
                    {[
                      ['Company', viewApp.companyName],
                      ['Designation', viewApp.designation],
                      ['Duration', viewApp.fromDate && viewApp.toDate ? `${viewApp.fromDate} – ${viewApp.toDate}` : null],
                    ].map(([l, v]) => v ? (
                      <div key={l} className="app-detail-row">
                        <span className="app-detail-label">{l}:</span>
                        <span className="app-detail-val">{v}</span>
                      </div>
                    ) : null)}
                    <div className="app-detail-val" style={{ lineHeight: 1.7, fontSize: 14, whiteSpace: 'pre-wrap', marginTop: 8 }}>{viewApp.experienceDetails}</div>
                  </div>
                  <div className="app-detail-section">
                    <div className="app-detail-section-title">Applied For</div>
                    <div className="app-detail-row">
                      <span className="app-detail-label">Job:</span>
                      <span className="app-detail-val fw-600">{viewApp.jobTitle}</span>
                    </div>
                    <div className="app-detail-row">
                      <span className="app-detail-label">Country:</span>
                      <span className="app-detail-val">{viewApp.jobCountry}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setViewApp(null)}>Close</button>
              {viewApp.status !== 'approved' && (
                <button className="btn btn-primary" onClick={() => { handleStatus(viewApp.id, 'approved'); setViewApp(null); }}>
                  <CheckCircle size={14}/> Approve
                </button>
              )}
              {viewApp.status !== 'rejected' && (
                <button className="btn" style={{ background: '#fee2e2', color: '#dc2626' }} onClick={() => { handleStatus(viewApp.id, 'rejected'); setViewApp(null); }}>
                  <XCircle size={14}/> Reject
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
