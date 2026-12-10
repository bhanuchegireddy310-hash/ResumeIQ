import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { ScoreGauge } from '../components/ScoreGauge';
import {
  Upload,
  FileText,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  ChevronRight,
  UploadCloud,
  CheckCircle,
  Clock,
  Briefcase,
  Layers,
  Lightbulb,
  FileSpreadsheet
} from 'lucide-react';

export const DashboardPage = () => {
  const { activeResume, showToast, setIsDiffModalOpen } = useResume();
  const navigate = useNavigate();
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    showToast('File received! Redirecting to target job matching setup...');
    navigate('/upload');
  };

  return (
    <div className="container-standard animate-fade-in" style={{ paddingBottom: '3.5rem' }}>
      {/* Top Greeting & Upload Action */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', marginBottom: '0.2rem' }}>Good morning, {activeResume?.candidateName ? activeResume.candidateName.split(' ')[0] : 'there'} 👋</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--slate-500)' }}>
            <Briefcase size={14} color="var(--primary)" />
            <span>Target: <strong>{activeResume.targetRole}</strong></span>
          </div>
        </div>
        <Link to="/upload" className="btn btn-primary" style={{ padding: '0.5rem 1.1rem' }}>
          <Upload size={16} /> Upload New
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {/* Left Column / Primary Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Active Resume Score Card */}
          <div className="card" style={{ padding: '1.25rem', background: '#FFFFFF' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--primary-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                  <FileText size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--slate-900)' }}>
                    {activeResume.name}
                  </div>
                  <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>
                    Updated today • ATS Optimized
                  </div>
                </div>
              </div>
              <span className="badge badge-success">Strong</span>
            </div>

            {/* Score Radial Row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.25rem' }}>
              <ScoreGauge score={activeResume.overallScore} size={90} strokeWidth={8} label="SCORE" variant="success" />
              <div>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.2rem' }}>Elite Profile</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', lineHeight: 1.4 }}>
                  Top 12% among engineering peers this hiring cycle.
                </p>
              </div>
            </div>

            {/* 3 Metrics Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
              <Link to="/ats-checker" style={{ textDecoration: 'none' }}>
                <div style={{ padding: '0.7rem 0.5rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--border-color)', transition: 'all 0.15s ease' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3px' }}>
                    ATS Score <CheckCircle size={10} color="var(--success-dark)" />
                  </div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                    {activeResume.atsScore}%
                  </div>
                </div>
              </Link>

              <Link to="/jd-matcher" style={{ textDecoration: 'none' }}>
                <div style={{ padding: '0.7rem 0.5rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--border-color)', transition: 'all 0.15s ease' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3px' }}>
                    Job Match <TrendingUp size={10} color="var(--primary)" />
                  </div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                    {activeResume.jobMatchScore}%
                  </div>
                </div>
              </Link>

              <Link to="/insights" style={{ textDecoration: 'none' }}>
                <div style={{ padding: '0.7rem 0.5rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--border-color)', transition: 'all 0.15s ease' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3px' }}>
                    Impact <Sparkles size={10} color="var(--electric)" />
                  </div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                    {activeResume.impactScore}%
                  </div>
                </div>
              </Link>
            </div>

            {/* Keyword action pill */}
            <Link
              to="/bullet-rewriter"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.65rem 0.85rem',
                background: 'var(--primary-subtle)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--primary)',
                fontSize: '0.78rem',
                fontWeight: 600,
                textDecoration: 'none',
                border: '1px solid var(--primary-border)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={15} />
                <span>3 critical keyword suggestions available</span>
              </div>
              <ChevronRight size={15} />
            </Link>
          </div>

          {/* Activity Overview (Last 30 Days) */}
          <div className="card" style={{ padding: '1.25rem', background: '#FFFFFF' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span style={{ fontWeight: 700, fontSize: '0.875rem' }}>Activity Overview</span>
              <span style={{ fontSize: '0.725rem', color: 'var(--slate-400)' }}>Last 30 Days</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
              <div style={{ padding: '0.75rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)', marginBottom: '0.2rem' }}>Resumes</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>4</div>
                <div style={{ fontSize: '0.675rem', color: 'var(--slate-400)' }}>active variants</div>
              </div>

              <div style={{ padding: '0.75rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)', marginBottom: '0.2rem' }}>Applications</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>18</div>
                <div style={{ fontSize: '0.675rem', color: 'var(--slate-400)' }}>tracked in pipeline</div>
              </div>

              <div style={{ padding: '0.75rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)', marginBottom: '0.2rem' }}>Interview Rate</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--success-dark)' }}>42%</div>
                <div style={{ fontSize: '0.675rem', color: 'var(--success-dark)', fontWeight: 600 }}>+14% vs avg</div>
              </div>
            </div>
          </div>

          {/* High Priority Gap Alert Card */}
          <div
            className="card"
            style={{
              padding: '1.25rem',
              background: 'var(--warning-subtle)',
              border: '1px solid var(--warning-border)',
            }}
          >
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: '#FDE68A', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--warning-dark)', flexShrink: 0 }}>
                <AlertTriangle size={18} />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--warning-dark)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>HIGH PRIORITY GAP</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>{activeResume?.targetCompany || 'Target'} Job Target</span>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--slate-800)', margin: '0.3rem 0 0.6rem', lineHeight: 1.4 }}>
                  Missing critical requirements found in the {activeResume?.targetRole || 'target'} job description:
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.85rem' }}>
                  {(activeResume?.missingSkills?.slice(0, 3) || ['Next.js 14', 'WebGL', 'GraphQL']).map((s) => (
                    <span key={s} className="badge badge-primary" style={{ fontSize: '0.72rem' }}>{s}</span>
                  ))}
                </div>
                <Link to="/skills" className="btn btn-sm btn-subtle-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  View Skill Gap Analysis <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column / Scans & Quick Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Recent Tailored Scans */}
          <div className="card" style={{ padding: '1.25rem', background: '#FFFFFF' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span style={{ fontWeight: 700, fontSize: '0.875rem' }}>Recent Tailored Scans</span>
              <Link to="/history" style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600 }}>
                View All
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Link
                to="/analysis"
                className="card card-hover"
                style={{ padding: '0.85rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', textDecoration: 'none' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--primary-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                    <Briefcase size={16} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.825rem', color: 'var(--slate-900)' }}>
                      {activeResume?.targetRole || 'Frontend Lead'} • {activeResume?.targetCompany || 'Target Employer'}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>
                      Active scan • <span style={{ color: 'var(--success-dark)', fontWeight: 600 }}>Ready</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--slate-900)' }}>{activeResume?.overallScore || 86}</span>
                  <ChevronRight size={16} color="var(--slate-400)" />
                </div>
              </Link>

              <Link
                to="/jd-matcher"
                className="card card-hover"
                style={{ padding: '0.85rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', textDecoration: 'none' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--warning-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--warning-dark)' }}>
                    <Briefcase size={16} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.825rem', color: 'var(--slate-900)' }}>
                      Staff UI Engineer • Figma
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>
                      Scanned yesterday • <span style={{ color: 'var(--warning-dark)', fontWeight: 600 }}>Needs Review</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--slate-900)' }}>78</span>
                  <ChevronRight size={16} color="var(--slate-400)" />
                </div>
              </Link>

              <Link
                to="/history"
                className="card card-hover"
                style={{ padding: '0.85rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', textDecoration: 'none' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--success-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success-dark)' }}>
                    <Briefcase size={16} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.825rem', color: 'var(--slate-900)' }}>
                      Full Stack React • Airbnb
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>
                      Scanned 3d ago • <span style={{ color: 'var(--success-dark)', fontWeight: 600 }}>Optimized</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--slate-900)' }}>91</span>
                  <ChevronRight size={16} color="var(--slate-400)" />
                </div>
              </Link>
            </div>
          </div>

          {/* Quick Upload Drag & Drop Zone */}
          <div
            className="card"
            style={{
              padding: '1.5rem',
              textAlign: 'center',
              border: isDragging ? '2px dashed var(--primary)' : '2px dashed var(--border-color)',
              background: isDragging ? 'var(--primary-subtle)' : 'var(--slate-50)',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => navigate('/upload')}
          >
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.75rem' }}>
              <UploadCloud size={24} />
            </div>
            <h4 style={{ fontSize: '0.95rem', marginBottom: '0.35rem' }}>Drop new file or tap to browse</h4>
            <p style={{ fontSize: '0.78rem', color: 'var(--slate-500)', maxWidth: '280px', margin: '0 auto 0.75rem', lineHeight: 1.4 }}>
              Supports PDF, DOCX up to 15MB. Real-time ATS keyword matching.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.4rem' }}>
              <span className="badge badge-mono">PDF</span>
              <span className="badge badge-mono">DOCX</span>
              <span className="badge badge-mono">TXT</span>
            </div>
          </div>

          {/* Pro-tip banner */}
          <div
            style={{
              padding: '0.85rem 1rem',
              background: 'var(--surface-sub)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)',
              display: 'flex',
              gap: '0.65rem',
              alignItems: 'flex-start',
            }}
          >
            <Lightbulb size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
            <p style={{ fontSize: '0.78rem', color: 'var(--slate-700)', margin: 0, lineHeight: 1.45 }}>
              Adding quantified revenue impact metrics to your recent lead role can increase match probability by <strong>19%</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
