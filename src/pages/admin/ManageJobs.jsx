import { useState, useEffect, useRef } from 'react';
import { Plus, Edit2, Trash2, Eye, EyeOff, Search, Upload, X, Loader2, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { getJobs, addJob, updateJob, deleteJob } from '../../utils/db';
import { getTrades, getCountries, getCities } from '../../utils/db';
import { uploadJobImage } from '../../utils/storage';
import './AdminPages.css';

const EMPTY_JOB = {
  title: '', description: '', age: '', salary: '', country: '', city: '',
  experience: '', gender: '', trade: '', image: '', active: true,
};

export default function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [trades, setTrades] = useState([]);
  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editJob, setEditJob] = useState(null);
  const [form, setForm] = useState(EMPTY_JOB);
  const [saving, setSaving] = useState(false);
  const [imgFile, setImgFile] = useState(null);
  const [imgPreview, setImgPreview] = useState('');
  const imgRef = useRef();

  const load = () => {
    setLoading(true);
    Promise.all([getJobs(), getTrades(), getCountries(), getCities()])
      .then(([j, t, c, ci]) => {
        setJobs(j);
        setTrades(t.filter(x => x.active !== false));
        setCountries(c.filter(x => x.active !== false));
        setCities(ci.filter(x => x.active !== false));
      })
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const openAdd = () => {
    setEditJob(null);
    setForm(EMPTY_JOB);
    setImgFile(null);
    setImgPreview('');
    setShowForm(true);
  };

  const openEdit = (job) => {
    setEditJob(job);
    setForm({ ...EMPTY_JOB, ...job });
    setImgPreview(job.image || '');
    setImgFile(null);
    setShowForm(true);
  };

  const handleImgChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setImgFile(f);
    const reader = new FileReader();
    reader.onload = (ev) => setImgPreview(ev.target.result);
    reader.readAsDataURL(f);
  };

  const handleSave = async () => {
    if (!form.title.trim()) { toast.error('Job title is required'); return; }
    setSaving(true);
    try {
      let imageUrl = form.image || '';
      if (imgFile) {
        const tmpId = editJob?.id || `new_${Date.now()}`;
        imageUrl = await uploadJobImage(imgFile, tmpId);
      }
      if (editJob) {
        await updateJob(editJob.id, { ...form, image: imageUrl });
        toast.success('Job updated!');
      } else {
        await addJob({ ...form, image: imageUrl });
        toast.success('Job added!');
      }
      setShowForm(false);
      load();
    } catch (e) {
      toast.error('Failed to save job.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this job?')) return;
    try {
      await deleteJob(id);
      toast.success('Job deleted.');
      load();
    } catch { toast.error('Failed to delete.'); }
  };

  const handleToggle = async (job) => {
    try {
      await updateJob(job.id, { active: !job.active });
      toast.success(`Job ${!job.active ? 'activated' : 'deactivated'}.`);
      load();
    } catch { toast.error('Failed.'); }
  };

  const filtered = jobs.filter(j =>
    j.title?.toLowerCase().includes(search.toLowerCase()) ||
    j.country?.toLowerCase().includes(search.toLowerCase())
  );

  const filtCities = cities.filter(c => !form.country || c.countryId === countries.find(co => co.name === form.country)?.id);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Manage Jobs</h1>
          <p className="admin-page-sub">{jobs.length} jobs total</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd} id="add-job-btn">
          <Plus size={16}/> Add Job
        </button>
      </div>

      {/* Search */}
      <div className="admin-search-bar">
        <Search size={16}/>
        <input
          placeholder="Search jobs..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="admin-search-input"
          id="admin-jobs-search"
        />
      </div>

      {/* Table */}
      <div className="admin-table-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Job</th>
                <th>Trade</th>
                <th>Country</th>
                <th>Salary</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="table-center"><Loader2 size={24} className="spinner"/></td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={6} className="table-center">No jobs found.</td></tr>
              ) : filtered.map(job => (
                <tr key={job.id}>
                  <td>
                    <div className="job-row-title">
                      {job.image && <img src={job.image} alt="" className="job-row-img"/>}
                      <div>
                        <div className="fw-600">{job.title}</div>
                        <div className="text-muted sm">{job.city}</div>
                      </div>
                    </div>
                  </td>
                  <td>{job.trade || '—'}</td>
                  <td>{job.country || '—'}</td>
                  <td>{job.salary || '—'}</td>
                  <td>
                    <span className={`badge ${job.active !== false ? 'badge-green' : 'badge-grey'}`}>
                      {job.active !== false ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div className="action-btns">
                      <button className="icon-btn icon-btn-blue" onClick={() => openEdit(job)} title="Edit"><Edit2 size={14}/></button>
                      <button className="icon-btn icon-btn-amber" onClick={() => handleToggle(job)} title="Toggle">
                        {job.active !== false ? <EyeOff size={14}/> : <Eye size={14}/>}
                      </button>
                      <button className="icon-btn icon-btn-red" onClick={() => handleDelete(job.id)} title="Delete"><Trash2 size={14}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal admin-form-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{editJob ? 'Edit Job' : 'Add New Job'}</h2>
              <button className="modal-close" onClick={() => setShowForm(false)}><X size={18}/></button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Job Title <span className="required">*</span></label>
                  <input className="form-control" value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))} placeholder="e.g. Electrician" id="job-title-input"/>
                </div>
                <div className="form-group">
                  <label className="form-label">Trade</label>
                  <select className="form-control" value={form.trade} onChange={e => setForm(f => ({...f, trade: e.target.value}))} id="job-trade-select">
                    <option value="">Select Trade</option>
                    {trades.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea rows={3} className="form-control" value={form.description} onChange={e => setForm(f => ({...f, description: e.target.value}))} placeholder="Job description..." id="job-desc-input"/>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Country</label>
                  <select className="form-control" value={form.country} onChange={e => setForm(f => ({...f, country: e.target.value, city: ''}))}>
                    <option value="">Select Country</option>
                    {countries.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">City</label>
                  <select className="form-control" value={form.city} onChange={e => setForm(f => ({...f, city: e.target.value}))}>
                    <option value="">Select City</option>
                    {filtCities.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Salary</label>
                  <input className="form-control" value={form.salary} onChange={e => setForm(f => ({...f, salary: e.target.value}))} placeholder="e.g. SAR 1500/month" id="job-salary-input"/>
                </div>
                <div className="form-group">
                  <label className="form-label">Age Requirement</label>
                  <input className="form-control" value={form.age} onChange={e => setForm(f => ({...f, age: e.target.value}))} placeholder="e.g. 22-40" id="job-age-input"/>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Experience</label>
                  <input className="form-control" value={form.experience} onChange={e => setForm(f => ({...f, experience: e.target.value}))} placeholder="e.g. 2+ years" id="job-exp-input"/>
                </div>
                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <select className="form-control" value={form.gender} onChange={e => setForm(f => ({...f, gender: e.target.value}))}>
                    <option value="">Any</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Any</option>
                  </select>
                </div>
              </div>
              {/* Image Upload */}
              <div className="form-group">
                <label className="form-label">Job Image</label>
                <div className="admin-img-upload" onClick={() => imgRef.current?.click()}>
                  {imgPreview ? (
                    <img src={imgPreview} alt="preview" style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8 }}/>
                  ) : (
                    <><Upload size={24}/><span>Click to upload</span></>
                  )}
                </div>
                <input ref={imgRef} type="file" accept="image/*" onChange={handleImgChange} style={{ display: 'none' }}/>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave} disabled={saving} id="save-job-btn">
                {saving ? <><Loader2 size={14} className="spinner"/> Saving...</> : <><Save size={14}/> Save Job</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
