import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, ChevronDown, Globe } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/jobs', label: 'Jobs' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
      <div className="topbar">
        <div className="container">
          <div className="topbar-inner">
            <div className="topbar-info">
              <a href="tel:+925148429771" className="topbar-item">
                <Phone size={13} strokeWidth={2.5} />
                <span>+92 51 4842977</span>
              </a>
              <a href="mailto:info@gondalmb.com" className="topbar-item">
                <Mail size={13} strokeWidth={2.5} />
                <span>info@gondalmb.com</span>
              </a>
            </div>
            <div className="topbar-right">
              <Globe size={13} strokeWidth={2.5} />
              <span>NAVTTC & Saudi Takamol Registered</span>
            </div>
          </div>
        </div>
      </div>

      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`} id="navbar">
        <div className="container">
          <div className="navbar-inner">
            <Link to="/" className="navbar-logo">
              <div className="logo-icon">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="40" height="40" rx="10" fill="url(#logoGrad)"/>
                  <path d="M8 28L20 12L32 28" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="20" cy="18" r="4" fill="white" opacity="0.9"/>
                  <defs>
                    <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#1a56db"/>
                      <stop offset="1" stopColor="#0ea5e9"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="logo-text">
                <span className="logo-main">Gondal</span>
                <span className="logo-sub">Manpower Bureau</span>
              </div>
            </Link>

            <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
              {navLinks.map(link => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  {link.label}
                </NavLink>
              ))}
              <Link to="/admin" className="btn btn-primary btn-sm nav-cta">
                Admin Panel
              </Link>
            </div>

            <button
              className="navbar-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              id="navbar-toggle-btn"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
