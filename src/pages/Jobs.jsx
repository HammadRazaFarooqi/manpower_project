import { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Briefcase, ChevronDown, X, Loader2 } from 'lucide-react';
import { getJobs, getTrades, getCountries } from '../utils/db';
import JobCard from '../components/JobCard';
import './Jobs.css';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [trades, setTrades] = useState([]);
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ trade: '', country: '', gender: '' });

  useEffect(() => {
    Promise.all([getJobs(), getTrades(), getCountries()])
      .then(([j, t, c]) => {
        setJobs(j.filter(job => job.active !== false));
        setFiltered(j.filter(job => job.active !== false));
        setTrades(t.filter(t => t.active !== false));
        setCountries(c.filter(c => c.active !== false));
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = [...jobs];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(j =>
        j.title?.toLowerCase().includes(q) ||
        j.description?.toLowerCase().includes(q) ||
        j.country?.toLowerCase().includes(q) ||
        j.trade?.toLowerCase().includes(q)
      );
    }
    if (filters.trade) result = result.filter(j => j.trade === filters.trade);
    if (filters.country) result = result.filter(j => j.country === filters.country);
    if (filters.gender) result = result.filter(j => j.gender === filters.gender);
    setFiltered(result);
  }, [search, filters, jobs]);

  const clearFilters = () => {
    setSearch('');
    setFilters({ trade: '', country: '', gender: '' });
  };

  const hasFilters = search || filters.trade || filters.country || filters.gender;

  return (
    <main>
      {/* Hero */}
      <section className="jobs-page-hero">
        <div className="container">
          <div className="section-tag"><Briefcase size={13}/> Current Openings</div>
          <h1 className="section-title" style={{ color: '#fff', marginTop: 8 }}>Browse <span style={{ color: '#93c5fd' }}>Job Opportunities</span></h1>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.75)', marginBottom: 32 }}>
            Find your perfect job from our curated list of opportunities across the globe.
          </p>
          {/* Search bar */}
          <div className="jobs-search-bar">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search jobs by title, country, trade..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="search-input"
              id="jobs-search-input"
            />
            {search && <button className="search-clear" onClick={() => setSearch('')}><X size={16}/></button>}
          </div>
        </div>
      </section>

      <div className="container jobs-page-body">
        <div className="jobs-page-layout">
          {/* Sidebar Filters */}
          <aside className="jobs-sidebar">
            <div className="sidebar-header">
              <Filter size={16}/> Filters
              {hasFilters && (
                <button className="clear-filters" onClick={clearFilters}><X size={14}/> Clear</button>
              )}
            </div>

            <div className="sidebar-group">
              <label className="sidebar-label">Trade / Category</label>
              <select
                className="form-control sidebar-select"
                value={filters.trade}
                onChange={e => setFilters(f => ({ ...f, trade: e.target.value }))}
                id="filter-trade"
              >
                <option value="">All Trades</option>
                {trades.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
              </select>
            </div>

            <div className="sidebar-group">
              <label className="sidebar-label">Country</label>
              <select
                className="form-control sidebar-select"
                value={filters.country}
                onChange={e => setFilters(f => ({ ...f, country: e.target.value }))}
                id="filter-country"
              >
                <option value="">All Countries</option>
                {countries.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </div>

            <div className="sidebar-group">
              <label className="sidebar-label">Gender</label>
              <select
                className="form-control sidebar-select"
                value={filters.gender}
                onChange={e => setFilters(f => ({ ...f, gender: e.target.value }))}
                id="filter-gender"
              >
                <option value="">Any Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>
          </aside>

          {/* Jobs Grid */}
          <div className="jobs-main">
            <div className="jobs-results-header">
              <span className="results-count">
                {loading ? 'Loading...' : `${filtered.length} job${filtered.length !== 1 ? 's' : ''} found`}
              </span>
            </div>

            {loading ? (
              <div className="jobs-loading-state">
                <Loader2 size={32} className="spinner" />
                <p>Loading jobs...</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="jobs-no-results">
                <Briefcase size={48} />
                <h3>No jobs found</h3>
                <p>Try adjusting your search or filters.</p>
                {hasFilters && (
                  <button className="btn btn-outline btn-sm" onClick={clearFilters}>Clear Filters</button>
                )}
              </div>
            ) : (
              <div className="jobs-grid-page grid-3">
                {filtered.map(job => <JobCard key={job.id} job={job} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
