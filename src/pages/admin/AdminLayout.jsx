import { useState } from 'react';
import { Link, NavLink, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard, Briefcase, FileText, Tags, Globe, MapPin,
  Upload, Lock, Settings, LogOut, Menu, X, ChevronRight, Shield
} from 'lucide-react';
import toast from 'react-hot-toast';
import './AdminLayout.css';

const navItems = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/jobs', icon: Briefcase, label: 'Manage Jobs' },
  { to: '/admin/applications', icon: FileText, label: 'Applications' },
  { to: '/admin/trades', icon: Tags, label: 'Trades' },
  { to: '/admin/countries', icon: Globe, label: 'Countries' },
  { to: '/admin/cities', icon: MapPin, label: 'Cities' },
  { to: '/admin/csv-import', icon: Upload, label: 'CSV Import' },
  { to: '/admin/settings', icon: Settings, label: 'Settings' },
];

export default function AdminLayout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out');
    navigate('/admin');
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-header">
          <Link to="/admin/dashboard" className="admin-sidebar-brand">
            <div className="admin-sidebar-logo">
              <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="32" height="32" rx="8" fill="white" fillOpacity="0.15"/>
                <path d="M6 22L16 10L26 22" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="16" cy="14" r="3" fill="white" opacity="0.9"/>
              </svg>
            </div>
            <div className="admin-sidebar-brand-text">
              <div className="admin-sidebar-brand-name">Gondal MB</div>
              <div className="admin-sidebar-brand-sub">Admin Panel</div>
            </div>
          </Link>
        </div>

        <nav className="admin-nav">
          <div className="admin-nav-section-label">Main</div>
          {navItems.slice(0, 3).map(item => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={18}/>
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          <div className="admin-nav-section-label">Configuration</div>
          {navItems.slice(3, 7).map(item => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={18}/>
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          <div className="admin-nav-section-label">System</div>
          <NavLink
            to="/admin/settings"
            className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
            onClick={() => setSidebarOpen(false)}
          >
            <Settings size={18}/>
            <span>Settings</span>
          </NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-info">
            <div className="admin-user-avatar">
              {user?.email?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div className="admin-user-details">
              <div className="admin-user-name">Administrator</div>
              <div className="admin-user-email">{user?.email || 'admin@gondalmb.com'}</div>
            </div>
          </div>
          <button className="admin-logout-btn" onClick={handleLogout} id="admin-logout-btn">
            <LogOut size={16}/> Sign Out
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="admin-sidebar-overlay" onClick={() => setSidebarOpen(false)}/>
      )}

      {/* Main Content */}
      <div className="admin-main">
        <header className="admin-topbar">
          <button className="admin-menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={20}/> : <Menu size={20}/>}
          </button>
          <div className="admin-topbar-title">
            <Shield size={16} className="admin-topbar-icon"/>
            Administration
          </div>
          <div className="admin-topbar-actions">
            <Link to="/" target="_blank" className="btn btn-outline btn-sm">
              View Website
            </Link>
          </div>
        </header>
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
