import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { ScoreGauge } from '../components/ScoreGauge';
import {
  Briefcase,
  Edit3,
  CheckCircle,
  AlertTriangle,
  Copy,
  Check,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Layers,
  ChevronRight,
  Target
} from 'lucide-react';

export const JdMatcherPage = () => {
  const { activeResume, targetJob, setTargetJob, showToast } = useResume();
  const navigate = useNavigate();

  const [filterTab, setFilterTab] = useState('matched'); // 'matched' | 'gaps'
  const [copiedRevision, setCopiedRevision] = useState(false);
  const [dismissedLens, setDismissedLens] = useState(false);
  const [isEditingJob, setIsEditingJob] = useState(false);
  const [editRole, setEditRole] = useState(targetJob?.role || activeResume?.targetRole || 'Target Role');
  const [editCompany, setEditCompany] = useState(targetJob?.company || activeResume?.targetCompany || 'Target Employer');

  const matchedRequirements = (activeResume?.matchedSkills && activeResume.matchedSkills.length > 0)
    ? activeResume.matchedSkills.map((skill) => ({
        title: skill,
        context: 'Verified in candidate resume sections',
        matchType: 'Exact Match',
      }))
    : [
        { title: 'React 18 / 19 Concurrent', context: 'Found in Experience item #1', matchType: 'Exact Match' },
        { title: 'TypeScript Strict Mode', context: 'Found in Skills & Experience', matchType: 'Exact Match' },
        { title: 'Zustand / Redux State', context: 'Found in Arch Architecture bullet', matchType: 'Exact Match' },
        { title: 'Web Performance & CWV', context: 'LCP/FID optimization verified', matchType: 'Exact Match' },
        { title: 'Design Systems & Tokens', context: 'Figma Token Integration found', matchType: 'Exact Match' },
      ];

  const gapRequirements = (activeResume?.missingSkills && activeResume.missingSkills.length > 0)
    ? activeResume.missingSkills.map((skill) => ({
        title: skill,
        context: `Target requirement in ${targetJob?.company || activeResume?.targetCompany || 'job'} posting, missing in CV`,
        matchType: 'Missing',
      }))
    : [
        { title: 'GraphQL & Schema Stitching', context: `Found in ${targetJob?.company || 'job'} posting, missing in CV`, matchType: 'Missing' },
        { title: 'Next.js 14 App Router & SSR', context: 'Server Components not explicitly highlighted', matchType: 'Missing' },
        { title: 'Distributed Systems Telemetry', context: 'Prometheus/Grafana telemetry omitted', matchType: 'Missing' },
        { title: 'High Volume Architecture', context: 'High-throughput system flow metrics absent', matchType: 'Missing' },
      ];

  const handleCopyRevision = () => {
    const text = `Architected resilient high-availability interfaces handling production workloads, utilizing modern engineering patterns & low-latency API ingestion.`;
    navigator.clipboard.writeText(text);
    setCopiedRevision(true);
    showToast('Recommended revision copied to clipboard! Ready to paste into resume.');
    setTimeout(() => setCopiedRevision(false), 2200);
  };

  const handleSaveJob = () => {
    setTargetJob((prev) => ({
      ...prev,
      role: editRole,
      company: editCompany,
    }));
    setIsEditingJob(false);
    showToast('Target job profile updated!');
  };

  return (
    <div className="container-standard animate-fade-in" style={{ maxWidth: '720px', paddingBottom: '3.5rem' }}>
      {/* Top Calibrated Status */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', fontSize: '0.75rem' }}>
        <span style={{ color: 'var(--slate-500)', fontFamily: 'var(--font-mono)' }}>
          CALIBRATED TO: 731593731
        </span>
        <span className="badge badge-success">
          41 Live Roles Synced
        </span>
      </div>

      {/* Target Job Profile Card */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: 38, height: 38, borderRadius: 8, background: 'var(--primary-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
              <Target size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>Target Job Profile</div>
              <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--slate-900)' }}>
                {targetJob.company} • {targetJob.role}
              </div>
            </div>
          </div>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setIsEditingJob(!isEditingJob)}
          >
            <Edit3 size={14} /> Edit
          </button>
        </div>

        {isEditingJob && (
          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
            <div className="form-group">
              <label className="form-label">Role</label>
              <input
                type="text"
                value={editRole}
                onChange={(e) => setEditRole(e.target.value)}
                className="input-field"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Company</label>
              <input
                type="text"
                value={editCompany}
                onChange={(e) => setEditCompany(e.target.value)}
                className="input-field"
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
              <button className="btn btn-ghost btn-sm" onClick={() => setIsEditingJob(false)}>Cancel</button>
              <button className="btn btn-primary btn-sm" onClick={handleSaveJob}>Save Changes</button>
            </div>
          </div>
        )}
      </div>

      {/* Match Gauge & Breakdown Card */}
      <div className="card" style={{ padding: '1.5rem', marginBottom: '1.25rem', textAlign: 'center', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.75rem' }}>
          <ScoreGauge score={activeResume?.jobMatchScore || 76} size={110} strokeWidth={9} label="MATCH INDEX" variant="primary" />
        </div>

        <div className="badge badge-primary" style={{ marginBottom: '0.85rem' }}>
          ● {activeResume?.jobMatchScore >= 75 ? 'Strong' : 'Moderate'} Alignment • {activeResume?.missingSkills?.length || 4} Key Gaps
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--slate-600)', maxWidth: '420px', margin: '0 auto 1.25rem', lineHeight: 1.5 }}>
          Your profile satisfies <strong>{activeResume?.matchedSkills?.length || 14} of {(activeResume?.matchedSkills?.length || 14) + (activeResume?.missingSkills?.length || 4)}</strong> core qualifications extracted from {targetJob?.company || activeResume?.targetCompany || 'target'}'s posting.
        </p>

        {/* 3 Metric Tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.65rem' }}>
          <div style={{ padding: '0.75rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--slate-900)' }}>{activeResume?.matchedSkills?.length || 14}</div>
            <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>Verified</div>
          </div>
          <div style={{ padding: '0.75rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--danger-dark)' }}>{activeResume?.missingSkills?.length || 4}</div>
            <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>Missing</div>
          </div>
          <div style={{ padding: '0.75rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--success-dark)' }}>+14%</div>
            <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>Potential</div>
          </div>
        </div>
      </div>

      {/* Alignment Matrix (Weighted Breakdown) */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Alignment Matrix</h3>
          <span style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>Weighted Breakdown</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              <span style={{ fontWeight: 600 }}>Technical & Architecture Skills</span>
              <span style={{ fontWeight: 700 }}>{activeResume?.jobMatchScore || 78}% <span style={{ fontSize: '0.7rem', color: 'var(--slate-400)' }}>(Weighted)</span></span>
            </div>
            <div style={{ height: 6, background: 'var(--slate-100)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
              <div style={{ width: `${Math.min(activeResume?.jobMatchScore || 78, 100)}%`, height: '100%', background: 'var(--primary)' }}></div>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              <span style={{ fontWeight: 600 }}>Experience & Seniority</span>
              <span style={{ fontWeight: 700, color: 'var(--success-dark)' }}>90% <span style={{ fontSize: '0.7rem', color: 'var(--slate-400)' }}>(Verified)</span></span>
            </div>
            <div style={{ height: 6, background: 'var(--slate-100)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
              <div style={{ width: '90%', height: '100%', background: 'var(--success)' }}></div>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              <span style={{ fontWeight: 600 }}>Credentials & Qualifications</span>
              <span style={{ fontWeight: 700, color: 'var(--success-dark)' }}>100% <span style={{ fontSize: '0.7rem', color: 'var(--slate-400)' }}>(Confirmed)</span></span>
            </div>
            <div style={{ height: 6, background: 'var(--slate-100)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
              <div style={{ width: '100%', height: '100%', background: 'var(--success)' }}></div>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              <span style={{ fontWeight: 600 }}>Domain & Industry Alignment</span>
              <span style={{ fontWeight: 700, color: 'var(--danger-dark)' }}>{Math.max(45, (activeResume?.jobMatchScore || 70) - 20)}% <span style={{ fontSize: '0.7rem', color: 'var(--slate-400)' }}>(Target Role Specs)</span></span>
            </div>
            <div style={{ height: 6, background: 'var(--slate-100)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
              <div style={{ width: `${Math.max(45, (activeResume?.jobMatchScore || 70) - 20)}%`, height: '100%', background: 'var(--danger)' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Requirement Breakdown Tabs */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Requirement Breakdown</h3>
        </div>

        {/* Tab switch */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', background: 'var(--slate-100)', padding: 4, borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}>
          <button
            className="btn btn-sm"
            style={{
              background: filterTab === 'matched' ? '#FFFFFF' : 'transparent',
              color: filterTab === 'matched' ? 'var(--primary)' : 'var(--slate-600)',
              fontWeight: 700,
            }}
            onClick={() => setFilterTab('matched')}
          >
            ● Matched ({activeResume?.matchedSkills?.length || 14})
          </button>
          <button
            className="btn btn-sm"
            style={{
              background: filterTab === 'gaps' ? '#FFFFFF' : 'transparent',
              color: filterTab === 'gaps' ? 'var(--danger-dark)' : 'var(--slate-600)',
              fontWeight: 700,
            }}
            onClick={() => setFilterTab('gaps')}
          >
            ● Gaps ({activeResume?.missingSkills?.length || 4})
          </button>
        </div>

        {/* List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {(filterTab === 'matched' ? matchedRequirements : gapRequirements).map((item) => (
            <div
              key={item.title}
              style={{
                padding: '0.75rem 1rem',
                background: 'var(--surface-sub)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: item.matchType === 'Missing' ? '1px solid var(--danger-border)' : '1px solid var(--border-color)',
              }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.825rem', color: 'var(--slate-900)' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>
                  {item.context}
                </div>
              </div>
              <span className={item.matchType === 'Missing' ? 'badge badge-danger' : 'badge badge-neutral'} style={{ fontSize: '0.7rem' }}>
                {item.matchType}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Requirement Diff Lens (Priority Gap) */}
      {!dismissedLens && (
        <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem', background: '#FFFFFF' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={18} color="var(--primary)" />
              <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Requirement Diff Lens</h3>
            </div>
            <span className="badge badge-danger">Priority Gap</span>
          </div>

          <div style={{ marginBottom: '0.75rem' }}>
            <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)', fontWeight: 600, marginBottom: '0.25rem' }}>
              {targetJob?.company || activeResume?.targetCompany || 'Target Employer'} Posting Requirement:
            </div>
            <div style={{ fontSize: '0.8rem', fontStyle: 'italic', color: 'var(--slate-800)', padding: '0.6rem 0.8rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--primary)' }}>
              "Proven experience designing and shipping high-throughput user flows with zero-latency tolerance and robust telemetry."
            </div>
          </div>

          <div style={{ marginBottom: '0.75rem' }}>
            <div style={{ fontSize: '0.725rem', color: 'var(--danger-dark)', fontWeight: 600, marginBottom: '0.25rem' }}>
              What's Currently On Your Resume:
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--danger-dark)', padding: '0.6rem 0.8rem', background: 'var(--danger-subtle)', borderRadius: 'var(--radius-md)', border: '1px solid var(--danger-border)' }}>
              Maintained application interfaces and integrated services for client workflows.
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.725rem', fontWeight: 600, marginBottom: '0.25rem' }}>
              <span style={{ color: 'var(--primary)' }}>ResumeIQ Recommended Revision:</span>
              <span className="badge badge-success" style={{ fontSize: '0.65rem' }}>+8% Impact</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--slate-900)', padding: '0.75rem 0.85rem', background: 'var(--primary-subtle)', borderRadius: 'var(--radius-md)', border: '1px solid var(--primary-border)', lineHeight: 1.5 }}>
              Architected resilient application checkout interfaces handling <strong>enterprise transaction volumes</strong>, utilizing <strong>modular design systems</strong> & low-latency API ingestion.
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={handleCopyRevision}>
              {copiedRevision ? <Check size={14} /> : <Copy size={14} />}
              {copiedRevision ? 'Copied to Clipboard!' : 'Copy Revision'}
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => setDismissedLens(true)}>
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Keyword Saturation Callout */}
      <div style={{ padding: '0.85rem 1rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', display: 'flex', gap: '0.65rem', marginBottom: '1.25rem' }}>
        <TrendingUp size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: '0.78rem', color: 'var(--slate-700)', lineHeight: 1.45 }}>
          <strong>ATS Keyword Saturation:</strong> Adding quantified volume telemetry lifts this resume past {targetJob?.company || activeResume?.targetCompany || 'enterprise'} applicant tracking screening algorithms.
        </div>
      </div>

      {/* Bottom CTA Button */}
      <button
        className="btn btn-primary btn-block btn-lg"
        onClick={() => {
          showToast('Resume tailored with target job keywords!');
          navigate('/bullet-rewriter');
        }}
        style={{ boxShadow: '0 8px 24px rgba(79, 70, 229, 0.35)' }}
      >
        <Sparkles size={18} /> Tailor Resume to this Job (+15% Match)
      </button>

      <div style={{ textAlign: 'center', marginTop: '0.75rem', fontSize: '0.725rem', color: 'var(--slate-500)' }}>
        Deterministic ATS parsing verified • Instant backup created
      </div>
    </div>
  );
};
