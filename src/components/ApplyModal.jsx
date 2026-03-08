import { useState, useRef } from 'react';
import { X, Upload, User, FileText, Briefcase, Phone, AlertCircle, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { submitApplication } from '../utils/db';
import { uploadApplicantPhoto } from '../utils/storage';
import './ApplyModal.css';

const STEPS = [
  { id: 1, label: 'Personal Info', icon: User },
  { id: 2, label: 'Education', icon: FileText },
  { id: 3, label: 'Experience', icon: Briefcase },
  { id: 4, label: 'Contact', icon: Phone },
];

const initialForm = {
  // Personal
  fullName: '', fatherName: '', motherName: '', cnic: '', cnicExpiry: '',
  passportNumber: '', passportIssue: '', passportExpiry: '',
  age: '', gender: '', country: '', city: '', address: '', postalCode: '',
  // Education
  education: '',
  // Experience
  experienceDetails: '', companyName: '', designation: '', fromDate: '', toDate: '',
  // Contact
  phone1: '', phone2: '', email: '',
  photoFile: null, photoPreview: null,
};

export default function ApplyModal({ job, onClose }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef();

  const update = (field, val) => {
    setForm(f => ({ ...f, [field]: val }));
    if (errors[field]) setErrors(e => { const n = {...e}; delete n[field]; return n; });
  };

  const validateStep = () => {
    const errs = {};
    if (step === 1) {
      if (!form.fullName.trim()) errs.fullName = 'Full name is required';
      if (!form.fatherName.trim()) errs.fatherName = "Father's name is required";
      if (!form.cnic.trim()) errs.cnic = 'CNIC is required';
      else if (!/^\d{5}-\d{7}-\d$/.test(form.cnic) && !/^\d{13}$/.test(form.cnic.replace(/-/g,'')))
        errs.cnic = 'Invalid CNIC format (e.g. 12345-1234567-1)';
      if (!form.age || form.age < 15 || form.age > 60) errs.age = 'Valid age (15-60) is required';
      if (!form.gender) errs.gender = 'Gender is required';
      if (!form.country.trim()) errs.country = 'Country is required';
      if (!form.address.trim()) errs.address = 'Address is required';
    }
    if (step === 3) {
      if (!form.experienceDetails.trim()) errs.experienceDetails = 'Please describe your experience';
    }
    if (step === 4) {
      if (!form.phone1.trim()) errs.phone1 = 'Primary phone is required';
      if (!form.phone2.trim()) errs.phone2 = 'Secondary phone is required';
      if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email format';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const next = () => { if (validateStep()) setStep(s => Math.min(s + 1, 4)); };
  const prev = () => setStep(s => Math.max(s - 1, 1));

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast.error('Image must be under 5MB'); return; }
    const reader = new FileReader();
    reader.onload = (ev) => update('photoPreview', ev.target.result);
    reader.readAsDataURL(file);
    update('photoFile', file);
  };

  const handleSubmit = async () => {
    if (!validateStep()) return;
    setSubmitting(true);
    try {
      let photoUrl = null;
      const tempId = `${Date.now()}_${Math.random().toString(36).slice(2)}`;
      if (form.photoFile) {
        try { photoUrl = await uploadApplicantPhoto(form.photoFile, tempId); }
        catch { /* photo upload optional */ }
      }
      const { photoFile, photoPreview, ...rest } = form;
      await submitApplication({
        ...rest,
        photoUrl,
        jobId: job.id,
        jobTitle: job.title,
        jobCountry: job.country,
      });
      setSubmitted(true);
    } catch (err) {
      if (err.message === 'CNIC_DUPLICATE') {
        toast.error('An application with this CNIC already exists for this job.');
        setStep(1);
        setErrors({ cnic: 'This CNIC has already applied for this job' });
      } else {
        toast.error('Submission failed. Please try again.');
        console.error(err);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const Field = ({ label, field, type = 'text', required, placeholder, ...props }) => (
    <div className="form-group">
      <label className="form-label">{label}{required && <span className="required">*</span>}</label>
      <input
        type={type}
        className={`form-control ${errors[field] ? 'error' : ''}`}
        value={form[field]}
        onChange={e => update(field, e.target.value)}
        placeholder={placeholder || `Enter ${label.toLowerCase()}`}
        {...props}
      />
      {errors[field] && <span className="field-error"><AlertCircle size={12}/>{errors[field]}</span>}
    </div>
  );

  const Select = ({ label, field, required, children }) => (
    <div className="form-group">
      <label className="form-label">{label}{required && <span className="required">*</span>}</label>
      <select
        className={`form-control ${errors[field] ? 'error' : ''}`}
        value={form[field]}
        onChange={e => update(field, e.target.value)}
      >
        {children}
      </select>
      {errors[field] && <span className="field-error"><AlertCircle size={12}/>{errors[field]}</span>}
    </div>
  );

  const Textarea = ({ label, field, required, placeholder, note }) => (
    <div className="form-group">
      <label className="form-label">{label}{required && <span className="required">*</span>}</label>
      <textarea
        rows={4}
        className={`form-control ${errors[field] ? 'error' : ''}`}
        value={form[field]}
        onChange={e => update(field, e.target.value)}
        placeholder={placeholder || `Enter ${label.toLowerCase()}`}
      />
      {note && <span className="field-note"><AlertCircle size={12}/>{note}</span>}
      {errors[field] && <span className="field-error"><AlertCircle size={12}/>{errors[field]}</span>}
    </div>
  );

  if (submitted) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal apply-modal" onClick={e => e.stopPropagation()}>
          <div className="apply-success">
            <div className="success-icon-wrap">
              <CheckCircle2 size={56} />
            </div>
            <h2>Application Submitted!</h2>
            <p>Your application for <strong>{job.title}</strong> has been received. We will review your application and contact you shortly.</p>
            <button className="btn btn-primary" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal apply-modal" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header apply-modal-header">
          <div className="apply-header-content">
            <h2 className="apply-modal-title">Apply for Position</h2>
            <p className="apply-modal-subtitle">{job.title} {job.country ? `— ${job.country}` : ''}</p>
          </div>
          <button className="modal-close" onClick={onClose} id="apply-modal-close"><X size={18}/></button>
          {/* Progress */}
          <div className="apply-steps">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.id} className={`apply-step ${step === s.id ? 'active' : ''} ${step > s.id ? 'done' : ''}`}>
                  <div className="apply-step-circle">
                    {step > s.id ? <CheckCircle2 size={14}/> : <Icon size={14}/>}
                  </div>
                  <span className="apply-step-label">{s.label}</span>
                  {i < STEPS.length - 1 && <div className="apply-step-line"/>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="modal-body apply-modal-body">
          {/* Step 1 */}
          {step === 1 && (
            <div className="apply-section">
              <div className="apply-section-title">
                <User size={16}/> Personal Information
              </div>
              <div className="form-row">
                <Field label="Full Name" field="fullName" required />
                <Field label="Father's Name" field="fatherName" required />
              </div>
              <div className="form-row">
                <Field label="Mother's Name" field="motherName" />
                <Field label="CNIC" field="cnic" required placeholder="12345-1234567-1" />
              </div>
              <div className="form-row">
                <Field label="CNIC Expiry Date" field="cnicExpiry" type="date" />
                <Field label="Passport Number" field="passportNumber" />
              </div>
              <div className="form-row">
                <Field label="Passport Issue Date" field="passportIssue" type="date" />
                <Field label="Passport Expiry Date" field="passportExpiry" type="date" />
              </div>
              <div className="form-row">
                <Field label="Age" field="age" type="number" required min={15} max={60} />
                <Select label="Gender" field="gender" required>
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </Select>
              </div>
              <div className="form-row">
                <Field label="Country" field="country" required />
                <Field label="City" field="city" />
              </div>
              <div className="form-row">
                <Field label="Address" field="address" required />
                <Field label="Postal Code" field="postalCode" />
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="apply-section">
              <div className="apply-section-title">
                <FileText size={16}/> Education Details
              </div>
              <Textarea
                label="Education"
                field="education"
                placeholder="e.g. Matric (Science) – 2010, FA – 2012, BA – 2014..."
              />
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="apply-section">
              <div className="apply-section-title">
                <Briefcase size={16}/> Work Experience
              </div>
              <div className="exp-note">
                <AlertCircle size={16}/>
                <span>Please clearly mention company name, designation, and duration (From–To).</span>
              </div>
              <Textarea
                label="Experience Details"
                field="experienceDetails"
                required
                placeholder="Describe your overall work experience..."
              />
              <div className="form-row">
                <Field label="Company Name" field="companyName" placeholder="Your previous/current company" />
                <Field label="Designation" field="designation" placeholder="Your job title/role" />
              </div>
              <div className="form-row">
                <Field label="From Date" field="fromDate" type="date" />
                <Field label="To Date" field="toDate" type="date" />
              </div>
            </div>
          )}

          {/* Step 4 */}
          {step === 4 && (
            <div className="apply-section">
              <div className="apply-section-title">
                <Phone size={16}/> Contact Information
              </div>
              {/* Photo Upload */}
              <div className="form-group">
                <label className="form-label">Profile Picture</label>
                <div
                  className="photo-upload"
                  onClick={() => fileRef.current?.click()}
                  id="photo-upload-area"
                >
                  {form.photoPreview ? (
                    <img src={form.photoPreview} alt="Preview" className="photo-preview" />
                  ) : (
                    <>
                      <Upload size={28} />
                      <span>Click to upload photo</span>
                      <small>JPG, PNG up to 5MB</small>
                    </>
                  )}
                </div>
                <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} style={{ display: 'none' }} />
              </div>
              <div className="form-row">
                <Field label="Primary Phone" field="phone1" type="tel" required placeholder="+92 3XX XXXXXXX" />
                <Field label="Secondary Phone" field="phone2" type="tel" required placeholder="+92 3XX XXXXXXX" />
              </div>
              <Field label="Email Address" field="email" type="email" placeholder="your@email.com" />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="modal-footer apply-modal-footer">
          <button className="btn btn-outline" onClick={prev} disabled={step === 1} id="apply-prev-btn">
            <ChevronLeft size={16}/> Previous
          </button>
          <div className="step-counter">Step {step} of {STEPS.length}</div>
          {step < 4 ? (
            <button className="btn btn-primary" onClick={next} id="apply-next-btn">
              Next <ChevronRight size={16}/>
            </button>
          ) : (
            <button
              className="btn btn-primary"
              onClick={handleSubmit}
              disabled={submitting}
              id="apply-submit-btn"
            >
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
