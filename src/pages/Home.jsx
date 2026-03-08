import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Award, Globe, Users, ChevronRight, Play, Star, CheckCircle, TrendingUp, Building2, HeartHandshake, GraduationCap } from 'lucide-react';
import JobsSection from '../components/JobsSection';
import './Home.css';

const stats = [
  { value: '24+', label: 'Years Experience', icon: Award },
  { value: '5K+', label: 'Workers Placed', icon: Users },
  { value: '15+', label: 'Countries', icon: Globe },
  { value: '98%', label: 'Success Rate', icon: TrendingUp },
];

const services = [
  {
    icon: Users,
    title: 'Manpower Recruitment',
    color: '#1a56db',
    desc: 'Connecting skilled Pakistani workers with reputable employers worldwide across all industries.'
  },
  {
    icon: HeartHandshake,
    title: 'HR Consultancy',
    color: '#0ea5e9',
    desc: 'Expert human resource consulting to optimize your workforce management and hiring strategy.'
  },
  {
    icon: Building2,
    title: 'Executive Search',
    color: '#8b5cf6',
    desc: 'Specialized headhunting services for senior management and C-suite positions globally.'
  },
  {
    icon: GraduationCap,
    title: 'Technical Training',
    color: '#10b981',
    desc: 'NAVTTC-certified technical training programs to enhance skills and boost employability.'
  },
  {
    icon: Shield,
    title: 'Contractual Staffing',
    color: '#f59e0b',
    desc: 'Flexible staffing solutions for short-term and long-term project requirements.'
  },
  {
    icon: Globe,
    title: 'Work Integration',
    color: '#ef4444',
    desc: 'Seamless onboarding support to help workers integrate into their new environments abroad.'
  },
];

const destinations = [
  { country: 'Saudi Arabia', flag: '🇸🇦', jobs: '150+' },
  { country: 'UAE', flag: '🇦🇪', jobs: '90+' },
  { country: 'Qatar', flag: '🇶🇦', jobs: '60+' },
  { country: 'Kuwait', flag: '🇰🇼', jobs: '45+' },
  { country: 'Bahrain', flag: '🇧🇭', jobs: '30+' },
  { country: 'Oman', flag: '🇴🇲', jobs: '25+' },
];

const testimonials = [
  {
    name: 'Muhammad Asif',
    role: 'Electrician, Saudi Arabia',
    text: 'Gondal Manpower helped me get placed in a reputable company in Riyadh. The process was smooth and transparent from day one.',
    rating: 5,
  },
  {
    name: 'Tariq Mahmood',
    role: 'Plumber, UAE',
    text: 'I am extremely satisfied with their services. They handled all the documentation and visa processing professionally.',
    rating: 5,
  },
  {
    name: 'Muhammad Faisal',
    role: 'Civil Engineer, Qatar',
    text: 'The team was very supportive throughout. Got a great salary package thanks to their expert negotiation.',
    rating: 5,
  },
];

export default function Home() {
  return (
    <main>
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-bg-shapes">
          <div className="hero-shape hero-shape-1"/>
          <div className="hero-shape hero-shape-2"/>
          <div className="hero-shape hero-shape-3"/>
        </div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <div className="hero-tag">
                <span className="hero-tag-dot"/>
                Pakistan's #1 Manpower Bureau
              </div>
              <h1 className="hero-title">
                Your Gateway to<br/>
                <span className="hero-highlight">Global Careers</span>
              </h1>
              <p className="hero-subtitle">
                Connecting skilled Pakistani professionals with world-class employers across the Middle East, Europe, and beyond. Trusted by 5,000+ workers since 2000.
              </p>
              <div className="hero-actions">
                <Link to="/jobs" className="btn btn-white btn-lg" id="hero-browse-jobs-btn">
                  Browse Jobs <ArrowRight size={18}/>
                </Link>
                <Link to="/contact" className="btn btn-lg hero-contact-btn" id="hero-contact-btn">
                  Contact Us
                </Link>
              </div>
              <div className="hero-trust">
                <div className="hero-trust-item">
                  <CheckCircle size={16}/>
                  <span>NAVTTC Registered</span>
                </div>
                <div className="hero-trust-item">
                  <CheckCircle size={16}/>
                  <span>Saudi Takamol Certified</span>
                </div>
                <div className="hero-trust-item">
                  <CheckCircle size={16}/>
                  <span>Govt. Authorized</span>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-card-stack">
                <div className="hero-stat-card hsc-1">
                  <TrendingUp size={20}/>
                  <div>
                    <strong>5,000+</strong>
                    <span>Workers Placed</span>
                  </div>
                </div>
                <div className="hero-stat-card hsc-2">
                  <Globe size={20}/>
                  <div>
                    <strong>15+</strong>
                    <span>Countries</span>
                  </div>
                </div>
                <div className="hero-stat-card hsc-3">
                  <Award size={20}/>
                  <div>
                    <strong>24+ Years</strong>
                    <span>Experience</span>
                  </div>
                </div>
                <div className="hero-main-card">
                  <div className="hero-main-card-inner">
                    <div className="hero-main-icon">
                      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="40" height="40" rx="10" fill="url(#hlogoGrad)"/>
                        <path d="M8 28L20 12L32 28" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        <circle cx="20" cy="18" r="4" fill="white" opacity="0.9"/>
                        <defs>
                          <linearGradient id="hlogoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#1a56db"/><stop offset="1" stopColor="#0ea5e9"/>
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                    <p>Gondal Manpower Bureau</p>
                    <span>Premier HR & Recruitment</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,40 C480,80 960,0 1440,40 L1440,80 L0,80 Z" fill="#f8fafc"/>
          </svg>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="stats-section section-sm">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div className="stat-card" key={s.label}>
                  <div className="stat-icon"><Icon size={24}/></div>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="section services-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <div className="section-tag"><Shield size={13}/> What We Offer</div>
            <h2 className="section-title">Comprehensive <span>HR Solutions</span></h2>
            <p className="section-subtitle">From recruitment to training, we offer end-to-end solutions for your manpower needs.</p>
          </div>
          <div className="services-grid grid-3">
            {services.map(s => {
              const Icon = s.icon;
              return (
                <div className="service-card card" key={s.title}>
                  <div className="service-icon-wrap" style={{ '--svc-color': s.color }}>
                    <Icon size={26}/>
                  </div>
                  <h3 className="service-title">{s.title}</h3>
                  <p className="service-desc">{s.desc}</p>
                  <Link to="/services" className="service-link">
                    Learn More <ChevronRight size={14}/>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== DESTINATIONS ===== */}
      <section className="section destinations-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <div className="section-tag"><Globe size={13}/> Destinations</div>
            <h2 className="section-title">Where We <span>Send Our Workers</span></h2>
            <p className="section-subtitle">We have strong partnerships with employers across the most sought-after destinations.</p>
          </div>
          <div className="destinations-grid">
            {destinations.map(d => (
              <div className="destination-card" key={d.country}>
                <div className="destination-flag">{d.flag}</div>
                <div className="destination-name">{d.country}</div>
                <div className="destination-jobs">{d.jobs} Jobs</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== JOBS SECTION ===== */}
      <JobsSection />

      {/* ===== WHY US ===== */}
      <section className="section whyus-section">
        <div className="container">
          <div className="whyus-grid">
            <div className="whyus-content">
              <div className="section-tag"><Award size={13}/> Why Choose Us</div>
              <h2 className="section-title">Pakistan's Most <span>Trusted Bureau</span></h2>
              <p className="section-subtitle">With over two decades of experience, we have built an unmatched reputation for reliability, integrity, and excellence in manpower services.</p>
              <div className="whyus-list">
                {[
                  'Government-authorized recruitment license',
                  'Registered with NAVTTC & Saudi Takamol',
                  'Transparent and honest processing',
                  'End-to-end support from visa to arrival',
                  'Strong global employer network',
                  'Dedicated post-placement support',
                ].map(item => (
                  <div className="whyus-item" key={item}>
                    <div className="whyus-check"><CheckCircle size={16}/></div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/about" className="btn btn-primary" id="whyus-learn-more-btn">
                Learn More About Us <ArrowRight size={16}/>
              </Link>
            </div>
            <div className="whyus-visual">
              <div className="whyus-cards">
                {[
                  { num: '01', title: 'Submit Application', desc: 'Fill in our simple online form with your details and experience.' },
                  { num: '02', title: 'Document Check', desc: 'Our team verifies your documents and eligibility quickly.' },
                  { num: '03', title: 'Job Matching', desc: 'We match you with the best-fitting job opportunities abroad.' },
                  { num: '04', title: 'Travel & Placement', desc: 'We handle visa, travel arrangements, and onboarding support.' },
                ].map(step => (
                  <div className="process-card" key={step.num}>
                    <div className="process-num">{step.num}</div>
                    <div className="process-info">
                      <h4>{step.title}</h4>
                      <p>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <div className="section-tag"><Star size={13}/> Testimonials</div>
            <h2 className="section-title">What Our <span>Workers Say</span></h2>
            <p className="section-subtitle">Real stories from the workers we have helped build better futures.</p>
          </div>
          <div className="testimonials-grid grid-3">
            {testimonials.map((t, i) => (
              <div className="testimonial-card card" key={i}>
                <div className="testimonial-stars">
                  {Array.from({length: t.rating}).map((_, si) => (
                    <Star key={si} size={14} fill="currentColor"/>
                  ))}
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-inner">
            <div className="cta-shapes">
              <div className="cta-shape-1"/>
              <div className="cta-shape-2"/>
            </div>
            <div className="cta-content">
              <h2>Ready to Start Your <span>International Career?</span></h2>
              <p>Join thousands of Pakistani professionals who have found their dream jobs abroad through Gondal Manpower Bureau.</p>
              <div className="cta-actions">
                <Link to="/jobs" className="btn btn-white btn-lg" id="cta-browse-jobs-btn">Browse Jobs</Link>
                <Link to="/contact" className="btn btn-lg cta-contact-btn" id="cta-contact-btn">Get in Touch</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
