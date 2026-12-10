import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { ScoreTrajectoryChart } from '../components/ScoreTrajectoryChart';
import {
  History,
  Search,
  Filter,
  FileText,
  TrendingUp,
  ArrowRight,
  MoreVertical,
  CheckCircle,
  AlertTriangle,
  Upload,
  Layers,
  Sparkles,
  Download,
  Copy,
  RotateCcw
} from 'lucide-react';

export const ResumeHistoryPage = () => {
  const { historyVersions, restoreVersion, setIsDiffModalOpen, setIsExportModalOpen, showToast } = useResume();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterTag, setFilterTag] = useState('all'); // 'all' | 'stripe' | 'lead'

  const filteredVersions = historyVersions.filter((v) => {
    const matchesSearch =
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.targetRole.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.date.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;
    if (filterTag === 'stripe') return v.targetRole.toLowerCase().includes('stripe');
    if (filterTag === 'lead') return v.targetRole.toLowerCase().includes('lead') || v.targetRole.toLowerCase().includes('staff');
    return true;
  });

  return (
    <div className="container-standard animate-fade-in" style={{ maxWidth: '720px', paddingBottom: '3.5rem' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <History size={18} />
          </div>
          <h1 style={{ fontSize: '1.35rem', margin: 0 }}>Resume History</h1>
          <span className="badge badge-primary">4 Active Versions</span>
        </div>
      </div>
      <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', margin: '0 0 1.25rem' }}>
        Track version improvements, ATS score changes, and targeted role scans over time.
      </p>

      {/* Score Trajectory Card */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <TrendingUp size={16} color="var(--primary)" />
            <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Score Trajectory</span>
          </div>
          <span className="badge badge-success">↗ +24 pts gain</span>
        </div>
        <div style={{ fontSize: '0.725rem', color: 'var(--slate-400)', marginBottom: '0.75rem' }}>
          4 iterations over 22 days
        </div>

        {/* Baseline vs Master Tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem' }}>
          <div style={{ padding: '0.75rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>Initial Baseline (Apr 19)</div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--slate-900)' }}>
              64 <span style={{ fontSize: '0.75rem', color: 'var(--slate-400)', fontWeight: 400 }}>/ 100</span>
            </div>
            <div style={{ fontSize: '0.675rem', color: 'var(--danger-dark)', fontWeight: 600 }}>⚠ Payout 0 Int.</div>
          </div>

          <div style={{ padding: '0.75rem', background: 'var(--primary-subtle)', borderRadius: 'var(--radius-md)', border: '1px solid var(--primary-border)' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--primary)', fontWeight: 600 }}>Current Master (Today)</div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--slate-900)' }}>
              88 <span style={{ fontSize: '0.75rem', color: 'var(--slate-400)', fontWeight: 400 }}>/ 100</span>
            </div>
            <div style={{ fontSize: '0.675rem', color: 'var(--success-dark)', fontWeight: 600 }}>✓ Top 5% qualified</div>
          </div>
        </div>

        {/* SVG Sparkline */}
        <ScoreTrajectoryChart
          versions={[
            { label: 'v1', score: 64 },
            { label: 'v2', score: 76 },
            { label: 'v3', score: 82 },
            { label: 'v4', score: 88 },
          ]}
        />

        {/* Primary Reason callout */}
        <div style={{ marginTop: '0.75rem', padding: '0.65rem 0.85rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', fontSize: '0.75rem', color: 'var(--slate-700)', lineHeight: 1.4 }}>
          <strong>Primary Reason:</strong> Eliminating 2-column layout raised parser readability score to Google XYZ quantified metrics.
        </div>
      </div>

      {/* Search Bar & Filter Chips */}
      <div style={{ marginBottom: '1.25rem' }}>
        <div className="input-container" style={{ marginBottom: '0.75rem' }}>
          <span className="input-icon"><Search size={16} /></span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search resumes, roles, or dates..."
            className="input-field"
          />
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            className={`btn btn-sm ${filterTag === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilterTag('all')}
          >
            All Versions ({historyVersions.length})
          </button>
          <button
            className={`btn btn-sm ${filterTag === 'stripe' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilterTag('stripe')}
          >
            Stripe Scans
          </button>
          <button
            className={`btn btn-sm ${filterTag === 'lead' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilterTag('lead')}
          >
            Lead / Staff Roles
          </button>
        </div>
      </div>

      {/* Versions List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.5rem' }}>
        {filteredVersions.map((v) => (
          <div key={v.id} className="card" style={{ padding: '1.25rem', background: '#FFFFFF' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: v.tagType === 'danger' ? 'var(--danger-subtle)' : 'var(--primary-subtle)', color: v.tagType === 'danger' ? 'var(--danger)' : 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FileText size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--slate-900)' }}>
                    {v.name}
                  </div>
                  <div style={{ fontSize: '0.725rem', color: 'var(--slate-400)' }}>
                    {v.date}
                  </div>
                </div>
              </div>
              <span className={`badge badge-${v.tagType}`}>
                {v.tag}
              </span>
            </div>

            {/* Target Role */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0.75rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', marginBottom: '0.75rem', fontSize: '0.78rem' }}>
              <span style={{ color: 'var(--slate-700)' }}><strong>Role:</strong> {v.targetRole}</span>
              <span style={{ color: 'var(--primary)', fontWeight: 600 }}>Tailored: {v.tailoredPercent}</span>
            </div>

            {/* Score Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '0.75rem', textAlign: 'center' }}>
              <div style={{ padding: '0.5rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>ATS Score</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--primary)' }}>{v.atsScore}/100</div>
              </div>
              <div style={{ padding: '0.5rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>Job Match</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800 }}>{v.jobMatch}%</div>
              </div>
              <div style={{ padding: '0.5rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>Impact</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800 }}>{v.impact}%</div>
              </div>
            </div>

            {/* Note */}
            <p style={{ margin: '0 0 0.85rem', fontSize: '0.75rem', color: 'var(--slate-600)', lineHeight: 1.45 }}>
              {v.note}
            </p>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {v.isMaster ? (
                <>
                  <button className="btn btn-primary btn-sm" style={{ flex: 2 }} onClick={() => navigate('/analysis')}>
                    View Analysis
                  </button>
                  <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => setIsExportModalOpen(true)}>
                    <Download size={13} /> PDF
                  </button>
                </>
              ) : v.id === 'v1' ? (
                <>
                  <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => restoreVersion('v1')}>
                    <RotateCcw size={13} /> Restore
                  </button>
                  <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => setIsDiffModalOpen(true)}>
                    View Diff
                  </button>
                </>
              ) : (
                <>
                  <button className="btn btn-primary btn-sm" style={{ flex: 2 }} onClick={() => setIsDiffModalOpen(true)}>
                    Compare with v4
                  </button>
                  <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => setIsExportModalOpen(true)}>
                    <Download size={13} /> Download
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Compare Side-by-Side Card */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem', background: '#FFFFFF', border: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
          <Layers size={20} color="var(--primary)" />
          <div>
            <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Compare Side-by-Side</h3>
            <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--slate-500)' }}>
              Analyze delta metrics and keyword density between revisions.
            </p>
          </div>
        </div>
        <button
          className="btn btn-secondary btn-block"
          style={{ marginTop: '0.5rem' }}
          onClick={() => setIsDiffModalOpen(true)}
        >
          <Sparkles size={15} /> Launch Version Diff Inspector
        </button>
      </div>

      {/* Primary CTA: Upload New Version */}
      <button
        className="btn btn-primary btn-block btn-lg"
        onClick={() => navigate('/upload')}
        style={{ boxShadow: '0 8px 24px rgba(79, 70, 229, 0.35)' }}
      >
        <Upload size={18} /> Upload New Resume Version (v5)
      </button>
    </div>
  );
};
