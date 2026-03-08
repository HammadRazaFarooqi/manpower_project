import { Award, Users, Globe, Shield, GraduationCap, CheckCircle, TrendingUp, HeartHandshake } from 'lucide-react';
import JobsSection from '../components/JobsSection';
import './About.css';

const team = [
  { name: 'Haji Muhammad Gondal', role: 'Founder & CEO', initials: 'HG' },
  { name: 'Muhammad Usman', role: 'Operations Manager', initials: 'MU' },
  { name: 'Sana Ahmed', role: 'HR Consultant', initials: 'SA' },
  { name: 'Ali Hassan', role: 'Overseas Relations', initials: 'AH' },
];

export default function About() {
  return (
    <main>
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="section-tag"><Users size={13}/> About Us</div>
          <h1 className="section-title" style={{ color: '#fff', marginTop: 8 }}>
            Pakistan's Most <span style={{ color: '#93c5fd' }}>Trusted Manpower Bureau</span>
          </h1>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.75)' }}>
            Since 2000, we have been connecting skilled Pakistanis with world-class employers globally.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section">
        <div className="container">
          <div className="about-mission-grid">
            <div>
              <div className="section-tag"><Shield size={13}/> Our Mission</div>
              <h2 className="section-title">Building Bridges Between <span>Talent & Opportunity</span></h2>
              <p className="section-subtitle" style={{ marginBottom: 24 }}>
                Gondal Manpower Bureau was established with a singular vision: to empower Pakistani workers with dignified, well-paying employment opportunities abroad.
              </p>
              <p style={{ color: 'var(--mid)', fontSize: '15px', lineHeight: 1.75, marginBottom: 24 }}>
                Registered with the Government of Pakistan, NAVTTC, and Saudi Takamol, we operate with the highest standards of transparency and care. Every worker who comes through our doors is treated like family.
              </p>
              <div className="about-values">
                {['Transparency & Integrity', 'Worker-First Approach', 'Quality Placements', 'Lifelong Support'].map(v => (
                  <div key={v} className="about-value-item">
                    <CheckCircle size={18} />
                    <span>{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="about-stats-panel">
              {[
                { icon: Award, val: '24+', label: 'Years in Business' },
                { icon: Users, val: '5,000+', label: 'Workers Placed' },
                { icon: Globe, val: '15+', label: 'Countries Served' },
                { icon: TrendingUp, val: '98%', label: 'Success Rate' },
              ].map(s => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="about-stat">
                    <div className="about-stat-icon"><Icon size={22}/></div>
                    <div className="about-stat-val">{s.val}</div>
                    <div className="about-stat-label">{s.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section" style={{ background: 'var(--lighter)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <div className="section-tag"><HeartHandshake size={13}/> Our Team</div>
            <h2 className="section-title">Meet Our <span>Expert Team</span></h2>
            <p className="section-subtitle">A dedicated team of professionals committed to your success.</p>
          </div>
          <div className="grid-4">
            {team.map(m => (
              <div key={m.name} className="team-card card">
                <div className="team-avatar">{m.initials}</div>
                <div className="team-name">{m.name}</div>
                <div className="team-role">{m.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <div className="section-tag"><GraduationCap size={13}/> Accreditations</div>
            <h2 className="section-title">Government <span>Authorized</span></h2>
          </div>
          <div className="certs-grid">
            {['Government of Pakistan', 'NAVTTC Certified', 'Saudi Takamol', 'Overseas Employment Promoters'].map(c => (
              <div key={c} className="cert-card">
                <div className="cert-icon"><Shield size={28}/></div>
                <div className="cert-name">{c}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <JobsSection />
    </main>
  );
}
