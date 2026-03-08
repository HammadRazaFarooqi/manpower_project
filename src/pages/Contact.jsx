import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import JobsSection from '../components/JobsSection';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="section-tag"><Mail size={13}/> Contact Us</div>
          <h1 className="section-title" style={{ color: '#fff', marginTop: 8 }}>
            Get In <span style={{ color: '#93c5fd' }}>Touch With Us</span>
          </h1>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.75)' }}>
            Have questions? We'd love to hear from you. Reach out to our team today.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Info Panel */}
            <div className="contact-info">
              <h3>Contact Information</h3>
              <p>Fill up the form and our team will get back to you within 24 hours.</p>
              <div className="contact-details">
                {[
                  { icon: Phone, label: 'Phone', val: '+92 51 4842977', href: 'tel:+925148429771' },
                  { icon: Mail, label: 'Email', val: 'info@gondalmb.com', href: 'mailto:info@gondalmb.com' },
                  { icon: MapPin, label: 'Address', val: 'Office No. 1, Main Road, Islamabad, Pakistan' },
                  { icon: Clock, label: 'Hours', val: 'Mon–Sat: 9:00 AM – 6:00 PM' },
                ].map(item => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="contact-detail-item">
                      <div className="contact-detail-icon"><Icon size={18}/></div>
                      <div>
                        <div className="contact-detail-label">{item.label}</div>
                        {item.href
                          ? <a href={item.href} className="contact-detail-val">{item.val}</a>
                          : <div className="contact-detail-val">{item.val}</div>
                        }
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Form */}
            <div className="contact-form-card card">
              {sent ? (
                <div className="contact-success">
                  <div className="success-icon-wrap"><CheckCircle size={48}/></div>
                  <h3>Message Sent!</h3>
                  <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                  <button className="btn btn-primary" onClick={() => setSent(false)}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 className="form-section-title">Send a Message</h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Full Name <span className="required">*</span></label>
                      <input className="form-control" required value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} placeholder="Your full name" id="contact-name" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input type="email" className="form-control" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} placeholder="your@email.com" id="contact-email" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Phone <span className="required">*</span></label>
                      <input type="tel" className="form-control" required value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} placeholder="+92 3XX XXXXXXX" id="contact-phone" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Subject</label>
                      <input className="form-control" value={form.subject} onChange={e => setForm(f => ({...f, subject: e.target.value}))} placeholder="How can we help?" id="contact-subject" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message <span className="required">*</span></label>
                    <textarea rows={5} className="form-control" required value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))} placeholder="Tell us more about your inquiry..." id="contact-message" />
                  </div>
                  <button type="submit" className="btn btn-primary btn-full" id="contact-submit-btn">
                    <Send size={16}/> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <JobsSection />
    </main>
  );
}
