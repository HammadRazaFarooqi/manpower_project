import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, FileText, Tags, Globe, TrendingUp, Clock, ArrowRight, Users, CheckCircle, AlertCircle } from 'lucide-react';
import { getJobs, getApplications, getTrades, getCountries } from '../../utils/db';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ jobs: 0, applications: 0, trades: 0, countries: 0, pending: 0 });
  const [recentApps, setRecentApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getJobs(), getApplications(), getTrades(), getCountries()])
      .then(([jobs, apps, trades, countries]) => {
        setStats({
          jobs: jobs.length,
          applications: apps.length,
          trades: trades.length,
          countries: countries.length,
          pending: apps.filter(a => a.status === 'pending').length,
        });
        setRecentApps(apps.slice(0, 8));
      })
      .finally(() => setLoading(false));
  }, []);

  const statCards = [
    { icon: Briefcase, label: 'Total Jobs', val: stats.jobs, color: '#1a56db', link: '/admin/jobs' },
    { icon: FileText, label: 'Applications', val: stats.applications, color: '#10b981', link: '/admin/applications' },
    { icon: AlertCircle, label: 'Pending Review', val: stats.pending, color: '#f59e0b', link: '/admin/applications' },
    { icon: Globe, label: 'Countries', val: stats.countries, color: '#8b5cf6', link: '/admin/countries' },
  ];

  return (
    <div className="admin-dashboard">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Dashboard</h1>
          <p className="admin-page-sub">Welcome back! Here's an overview of your bureau.</p>
        </div>
      </div>

      {/* Stat cards */}
      <div className="dashboard-stats">
        {statCards.map(card => {
          const Icon = card.icon;
          return (
            <Link to={card.link} key={card.label} className="dashboard-stat-card" style={{ '--card-color': card.color }}>
              <div className="dsc-icon"><Icon size={22}/></div>
              <div className="dsc-val">{loading ? '—' : card.val}</div>
              <div className="dsc-label">{card.label}</div>
              <ArrowRight size={14} className="dsc-arrow"/>
            </Link>
          );
        })}
      </div>

      {/* Recent Applications */}
      <div className="dashboard-main-grid">
        <div className="dashboard-panel">
          <div className="panel-header">
            <h3>Recent Applications</h3>
            <Link to="/admin/applications" className="panel-view-all">View All <ArrowRight size={14}/></Link>
          </div>
          <div className="applications-table">
            <div className="table-head">
              <span>Applicant</span>
              <span>Job</span>
              <span>Country</span>
              <span>Status</span>
              <span>Date</span>
            </div>
            {loading ? (
              <div className="table-loading">Loading...</div>
            ) : recentApps.length === 0 ? (
              <div className="table-empty">No applications yet.</div>
            ) : recentApps.map(app => (
              <div key={app.id} className="table-row">
                <span className="app-name">
                  <div className="app-avatar">{app.fullName?.charAt(0) || 'A'}</div>
                  {app.fullName}
                </span>
                <span className="app-job">{app.jobTitle}</span>
                <span>{app.country}</span>
                <span>
                  <span className={`badge ${app.status === 'pending' ? 'badge-amber' : app.status === 'approved' ? 'badge-green' : 'badge-red'}`}>
                    {app.status}
                  </span>
                </span>
                <span className="app-date">
                  {app.createdAt ? new Date(app.createdAt).toLocaleDateString('en-PK', { month: 'short', day: 'numeric' }) : '—'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dashboard-panel">
          <div className="panel-header"><h3>Quick Actions</h3></div>
          <div className="quick-actions">
            {[
              { to: '/admin/jobs', icon: Briefcase, label: 'Add New Job', color: '#1a56db' },
              { to: '/admin/csv-import', icon: TrendingUp, label: 'Import Jobs (CSV)', color: '#10b981' },
              { to: '/admin/trades', icon: Tags, label: 'Manage Trades', color: '#8b5cf6' },
              { to: '/admin/countries', icon: Globe, label: 'Manage Countries', color: '#f59e0b' },
              { to: '/admin/applications', icon: FileText, label: 'Review Applications', color: '#ef4444' },
              { to: '/admin/settings', icon: Users, label: 'Site Settings', color: '#6b7280' },
            ].map(a => {
              const Icon = a.icon;
              return (
                <Link key={a.to} to={a.to} className="quick-action-btn" style={{ '--qa-color': a.color }}>
                  <Icon size={18}/>
                  {a.label}
                  <ArrowRight size={14} className="qa-arrow"/>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
