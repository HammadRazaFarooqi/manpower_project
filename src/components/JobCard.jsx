import { useState } from 'react';
import { MapPin, Briefcase, DollarSign, Users, Clock, Tag, ChevronRight } from 'lucide-react';
import ApplyModal from './ApplyModal';
import './JobCard.css';

export default function JobCard({ job }) {
  const [applyOpen, setApplyOpen] = useState(false);

  const placeholderImg = `https://ui-avatars.com/api/?name=${encodeURIComponent(job.title || 'Job')}&background=1a56db&color=fff&size=80&bold=true`;

  return (
    <>
      <div className="job-card card" id={`job-card-${job.id}`}>
        <div className="job-card-header">
          <div className="job-card-img">
            <img
              src={job.image || placeholderImg}
              alt={job.title}
              onError={e => { e.target.src = placeholderImg; }}
            />
          </div>
          <div className="job-card-title-area">
            <h3 className="job-card-title">{job.title}</h3>
            <div className="job-card-meta">
              {job.country && (
                <span className="job-meta-item">
                  <MapPin size={13} />
                  {job.country}{job.city ? `, ${job.city}` : ''}
                </span>
              )}
              {job.trade && (
                <span className="job-meta-item">
                  <Tag size={13} />
                  {job.trade}
                </span>
              )}
            </div>
          </div>
          {job.gender && (
            <span className={`badge ${job.gender === 'Male' ? 'badge-blue' : job.gender === 'Female' ? 'badge-green' : 'badge-grey'} job-gender-badge`}>
              {job.gender}
            </span>
          )}
        </div>

        <p className="job-card-desc">
          {job.description?.length > 120
            ? `${job.description.slice(0, 120)}...`
            : job.description || 'No description available.'}
        </p>

        <div className="job-card-details">
          {job.salary && (
            <div className="job-detail">
              <DollarSign size={14} />
              <span>{job.salary}</span>
            </div>
          )}
          {job.age && (
            <div className="job-detail">
              <Users size={14} />
              <span>Age: {job.age}</span>
            </div>
          )}
          {job.experience && (
            <div className="job-detail">
              <Briefcase size={14} />
              <span>{job.experience}</span>
            </div>
          )}
        </div>

        <div className="job-card-footer">
          <span className="job-card-date">
            <Clock size={12} />
            {job.createdAt
              ? new Date(job.createdAt).toLocaleDateString('en-PK', { month: 'short', day: 'numeric', year: 'numeric' })
              : 'Recently posted'}
          </span>
          <button
            className="btn btn-primary btn-sm job-apply-btn"
            onClick={() => setApplyOpen(true)}
            id={`apply-btn-${job.id}`}
          >
            Apply Now <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {applyOpen && (
        <ApplyModal
          job={job}
          onClose={() => setApplyOpen(false)}
        />
      )}
    </>
  );
}
