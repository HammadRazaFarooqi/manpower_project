import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin, ExternalLink } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-wave">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#0f172a"/>
        </svg>
      </div>

      <div className="footer-body">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="footer-logo-icon">
                  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="40" height="40" rx="10" fill="url(#footerGrad)"/>
                    <path d="M8 28L20 12L32 28" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="20" cy="18" r="4" fill="white" opacity="0.9"/>
                    <defs>
                      <linearGradient id="footerGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#1a56db"/>
                        <stop offset="1" stopColor="#0ea5e9"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <div>
                  <div className="footer-logo-name">Gondal Manpower Bureau</div>
                  <div className="footer-logo-reg">NAVTTC & Saudi Takamol Registered</div>
                </div>
              </div>
              <p className="footer-desc">
                Pakistan's premier HR consultancy providing world-class recruitment, manpower solutions, and technical training since 2000. Connecting talent with opportunity across the globe.
              </p>
              <div className="footer-socials">
                <a href="#" className="social-icon" aria-label="Facebook"><Facebook size={18}/></a>
                <a href="#" className="social-icon" aria-label="Instagram"><Instagram size={18}/></a>
                <a href="#" className="social-icon" aria-label="LinkedIn"><Linkedin size={18}/></a>
                <a href="#" className="social-icon" aria-label="YouTube"><Youtube size={18}/></a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-col">
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-links">
                {[
                  { to: '/', label: 'Home' },
                  { to: '/about', label: 'About Us' },
                  { to: '/services', label: 'Our Services' },
                  { to: '/jobs', label: 'Browse Jobs' },
                  { to: '/contact', label: 'Contact Us' },
                ].map(l => (
                  <li key={l.to}>
                    <Link to={l.to} className="footer-link">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="footer-col">
              <h4 className="footer-heading">Our Services</h4>
              <ul className="footer-links">
                {[
                  'Manpower Recruitment',
                  'HR Consultancy',
                  'Executive Search',
                  'Contractual Staffing',
                  'Technical Training',
                  'Work Integration',
                ].map(s => (
                  <li key={s}><span className="footer-link footer-service">{s}</span></li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="footer-col">
              <h4 className="footer-heading">Contact Info</h4>
              <div className="footer-contact">
                <div className="footer-contact-item">
                  <MapPin size={16} className="footer-contact-icon" />
                  <span>Office No. 1, Main Rd, Islamabad, Pakistan</span>
                </div>
                <div className="footer-contact-item">
                  <Phone size={16} className="footer-contact-icon" />
                  <a href="tel:+925148429771">+92 51 4842977</a>
                </div>
                <div className="footer-contact-item">
                  <Mail size={16} className="footer-contact-icon" />
                  <a href="mailto:info@gondalmb.com">info@gondalmb.com</a>
                </div>
              </div>
              <div className="footer-badges">
                <div className="footer-badge">NAVTTC</div>
                <div className="footer-badge">Saudi Takamol</div>
                <div className="footer-badge">Govt. Registered</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p>© {new Date().getFullYear()} Gondal Manpower Bureau. All rights reserved.</p>
            <div className="footer-bottom-links">
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms">Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
