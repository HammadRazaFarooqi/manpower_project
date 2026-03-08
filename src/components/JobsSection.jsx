import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Loader2, Briefcase } from 'lucide-react';
import { getJobs } from '../utils/db';
import JobCard from './JobCard';
import './JobsSection.css';

export default function JobsSection({ limit = 6, title = 'Latest Job Opportunities', subtitle = 'Explore our latest openings and find your perfect career match.' }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getJobs()
      .then(data => setJobs(data.filter(j => j.active !== false).slice(0, limit)))
      .catch(() => setJobs([]))
      .finally(() => setLoading(false));
  }, [limit]);

  return (
    <section className="jobs-section section">
      <div className="container">
        <div className="jobs-section-header">
          <div>
            <div className="section-tag"><Briefcase size={13}/> Open Positions</div>
            <h2 className="section-title">{title}</h2>
            <p className="section-subtitle">{subtitle}</p>
          </div>
          <Link to="/jobs" className="btn btn-outline view-all-btn" id="view-all-jobs-btn">
            View All Jobs <ArrowRight size={16}/>
          </Link>
        </div>

        {loading ? (
          <div className="jobs-loading">
            <Loader2 size={32} className="spinner" />
            <p>Loading jobs...</p>
          </div>
        ) : jobs.length === 0 ? (
          <div className="jobs-empty">
            <div className="jobs-empty-icon">
              <Briefcase size={40} />
            </div>
            <p>No jobs available at the moment.</p>
            <span>Please check back soon.</span>
          </div>
        ) : (
          <div className="jobs-grid grid-3">
            {jobs.map(job => <JobCard key={job.id} job={job} />)}
          </div>
        )}

        <div className="jobs-section-cta">
          <Link to="/jobs" className="btn btn-primary view-all-btn-bottom" id="view-all-jobs-bottom-btn">
            View All Available Jobs <ArrowRight size={16}/>
          </Link>
        </div>
      </div>
    </section>
  );
}
