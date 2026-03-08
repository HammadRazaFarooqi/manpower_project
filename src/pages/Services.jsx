import { Users, HeartHandshake, Building2, GraduationCap, Shield, Globe, Search, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import JobsSection from '../components/JobsSection';
import './About.css';
import './Services.css';

const services = [
  { icon: Users, title: 'Manpower Recruitment', color: '#1a56db', desc: 'We specialize in recruiting skilled, semi-skilled, and unskilled workers for international placements across diverse industries including construction, oil & gas, hospitality, healthcare, and more.', features: ['Blue-collar & white-collar recruitment', 'Bulk recruitment for projects', 'Pre-departure orientation', 'Documentation support'] },
  { icon: HeartHandshake, title: 'HR Consultancy', color: '#0ea5e9', desc: 'Our expert HR consultants work with organizations to design, optimize, and implement effective human resource strategies that drive business growth.',  features: ['Workforce planning', 'HR policies & procedures', 'Performance management', 'Compliance advisory'] },
  { icon: Building2, title: 'Executive Search', color: '#8b5cf6', desc: 'We identify and recruit top-tier executive talent for senior leadership roles. Our network spans across industries and geographies.',  features: ['C-Suite placement', 'Head of department roles', 'Confidential searches', 'Reference verification'] },
  { icon: GraduationCap, title: 'Technical Training', color: '#10b981', desc: 'NAVTTC-certified training programs to upskill workers and prepare them for international quality standards.',  features: ['NAVTTC certified courses', 'Skill assessment tests', 'Job-readiness programs', 'Trade certifications'] },
  { icon: Shield, title: 'Contractual Staffing', color: '#f59e0b', desc: 'We provide flexible staffing solutions for businesses requiring short-term, seasonal, or project-based workers.',  features: ['Temporary staffing', 'Contract-to-hire', 'Payroll management', 'Compliance handling'] },
  { icon: Globe, title: 'Work Integration', color: '#ef4444', desc: 'We make the transition seamless for workers moving abroad by providing cultural orientation, language support, and post-placement care.',  features: ['Cultural orientation', 'Language preparation', 'Emergency support', 'Post-placement follow-up'] },
];

export default function Services() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="section-tag"><Shield size={13}/> Our Services</div>
          <h1 className="section-title" style={{ color: '#fff', marginTop: 8 }}>
            End-to-End <span style={{ color: '#93c5fd' }}>Manpower Solutions</span>
          </h1>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.75)' }}>
            Comprehensive HR services tailored to your recruitment and workforce needs.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-detail-grid">
            {services.map(s => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="service-detail-card card">
                  <div className="sdc-header" style={{ '--svc-color': s.color }}>
                    <div className="sdc-icon-wrap">
                      <Icon size={28}/>
                    </div>
                    <h3>{s.title}</h3>
                  </div>
                  <p className="sdc-desc">{s.desc}</p>
                  <ul className="sdc-features">
                    {s.features.map(f => (
                      <li key={f}><ChevronRight size={14}/>{f}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <JobsSection />
    </main>
  );
}
