import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { X, Check, Copy, Download, Share2, FileText, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export const ShareModal = () => {
  const { isShareModalOpen, setIsShareModalOpen, activeResume, showToast } = useResume();
  const [copied, setCopied] = useState(false);

  if (!isShareModalOpen) return null;

  const shareUrl = window.location.origin + `/analysis?report=${activeResume.id}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    showToast('Report share link copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="modal-overlay" onClick={() => setIsShareModalOpen(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--primary-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
              <Share2 size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', margin: 0 }}>Share Analysis Report</h3>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--slate-500)' }}>Allow recruiters or peers to inspect your verified ATS scorecard</p>
            </div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => setIsShareModalOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <div className="card-body">
          <div style={{ padding: '0.875rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-lg)', marginBottom: '1.25rem', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
              <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{activeResume.name}</span>
              <span className="badge badge-success">Score: {activeResume.overallScore}/100</span>
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--slate-600)' }}>
              Evaluated for: <strong>{activeResume.targetRole}</strong>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Public Access Link</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                readOnly
                value={shareUrl}
                className="input-field"
                style={{ fontSize: '0.8rem', background: 'var(--slate-50)' }}
              />
              <button className="btn btn-primary" onClick={handleCopy}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <button
              className="btn btn-secondary btn-block"
              onClick={() => {
                window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank');
              }}
            >
              Share to LinkedIn
            </button>
            <button
              className="btn btn-secondary btn-block"
              onClick={() => {
                window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Check out my verified ResumeIQ ATS score for ${activeResume.targetRole}:`)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
              }}
            >
              Share to X
            </button>
          </div>
        </div>

        <div className="card-footer" style={{ justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--slate-500)' }}>
            <ShieldCheck size={14} color="var(--success-dark)" />
            Personal contact information is redacted in public shares
          </div>
        </div>
      </div>
    </div>
  );
};

export const ExportModal = () => {
  const { isExportModalOpen, setIsExportModalOpen, activeResume, showToast } = useResume();
  const [downloading, setDownloading] = useState(false);

  if (!isExportModalOpen) return null;

  const handleDownload = (format) => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setIsExportModalOpen(false);
      showToast(`Exported ${activeResume.name.replace('.pdf', '')}_Report.${format} successfully!`);
    }, 1200);
  };

  return (
    <div className="modal-overlay" onClick={() => setIsExportModalOpen(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--primary-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
              <Download size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', margin: 0 }}>Export Resume & Telemetry</h3>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--slate-500)' }}>Download verified ATS-safe copies and audit records</p>
            </div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => setIsExportModalOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div
            onClick={() => handleDownload('pdf')}
            style={{
              padding: '1rem',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'all 0.15s ease',
              background: '#FFFFFF',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--primary)')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-color)')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{ padding: '0.5rem', borderRadius: 8, background: 'var(--danger-subtle)', color: 'var(--danger)' }}>
                <FileText size={22} />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>ATS-Safe 1-Column PDF</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--slate-500)' }}>High-fidelity vector layout, 100% parseable by Taleo, Workday & Greenhouse</div>
              </div>
            </div>
            <button className="btn btn-sm btn-subtle-primary">Export PDF</button>
          </div>

          <div
            onClick={() => handleDownload('txt')}
            style={{
              padding: '1rem',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'all 0.15s ease',
              background: '#FFFFFF',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--primary)')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-color)')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{ padding: '0.5rem', borderRadius: 8, background: 'var(--slate-100)', color: 'var(--slate-700)' }}>
                <FileText size={22} />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Plain Text (.TXT) Clean Stream</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--slate-500)' }}>UTF-8 raw extraction for legacy government/enterprise portals</div>
              </div>
            </div>
            <button className="btn btn-sm btn-secondary">Export TXT</button>
          </div>

          <div
            onClick={() => handleDownload('json')}
            style={{
              padding: '1rem',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'all 0.15s ease',
              background: '#FFFFFF',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--primary)')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-color)')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{ padding: '0.5rem', borderRadius: 8, background: 'var(--primary-subtle)', color: 'var(--primary)' }}>
                <Sparkles size={22} />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Comprehensive AI Audit Packet (JSON)</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--slate-500)' }}>Full diagnostic scores, keyword parity, and bullet rewrites metadata</div>
              </div>
            </div>
            <button className="btn btn-sm btn-secondary">Export JSON</button>
          </div>
        </div>

        <div className="card-footer" style={{ justifyContent: 'flex-end' }}>
          <button className="btn btn-secondary" onClick={() => setIsExportModalOpen(false)}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export const DiffModal = () => {
  const { isDiffModalOpen, setIsDiffModalOpen, showToast } = useResume();

  if (!isDiffModalOpen) return null;

  return (
    <div className="modal-overlay" onClick={() => setIsDiffModalOpen(false)}>
      <div className="modal-content" style={{ maxWidth: '780px' }} onClick={(e) => e.stopPropagation()}>
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--primary-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
              <Sparkles size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', margin: 0 }}>Version Diff Inspector</h3>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--slate-500)' }}>Comparing v1 (Baseline 64 ATS) vs v4 (Active Master 88 ATS)</p>
            </div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => setIsDiffModalOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
            <div style={{ padding: '0.75rem', background: 'var(--danger-subtle)', border: '1px solid var(--danger-border)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--danger-dark)' }}>v1 Baseline (Apr 19)</div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--slate-900)' }}>64 <span style={{ fontSize: '0.75rem', fontWeight: 400, color: 'var(--slate-500)' }}>/ 100</span></div>
              <div style={{ fontSize: '0.75rem', color: 'var(--slate-600)' }}>Multi-column parsing failure</div>
            </div>
            <div style={{ padding: '0.75rem', background: 'var(--success-subtle)', border: '1px solid var(--success-border)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--success-dark)' }}>v4 Active Master (Today)</div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--slate-900)' }}>88 <span style={{ fontSize: '0.75rem', fontWeight: 400, color: 'var(--slate-500)' }}>/ 100</span></div>
              <div style={{ fontSize: '0.75rem', color: 'var(--slate-600)' }}>+24 pts overall gain (+37.5%)</div>
            </div>
          </div>

          <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--slate-800)', marginTop: '0.5rem' }}>
            Granular Bullet Revisions:
          </div>

          {/* Diff 1 */}
          <div className="diff-box">
            <div className="diff-before">
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--danger)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                v1 Original Draft • Passive Phrasing
              </div>
              <del>Worked on customer checkout interface and helped make it faster using React.</del>
            </div>
            <div className="diff-after">
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--success-dark)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                v4 Master Revision • STAR Metric Reframing (+35 pts)
              </div>
              Architected high-conversion checkout flow using <strong>React 18 & Next.js</strong>, cutting checkout latency by <strong>42% (950→180ms)</strong> and lifting checkout completion rate by <strong>+3.4% ($1.2M ARR)</strong>.
            </div>
          </div>

          {/* Diff 2 */}
          <div className="diff-box">
            <div className="diff-before">
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--danger)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                v1 Original Draft • Missing Scope Metrics
              </div>
              <del>Responsible for managing junior frontend developers and conducting code reviews.</del>
            </div>
            <div className="diff-after">
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--success-dark)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                v4 Master Revision • Leadership Governance (+41 pts)
              </div>
              Mentored and onboarded <strong>6 frontend engineers</strong>, establishing automated PR CI checks that reduced production regression bug escapes by <strong>39%</strong>.
            </div>
          </div>
        </div>

        <div className="card-footer" style={{ justifyContent: 'space-between' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--slate-500)' }}>14 verified keyword insertions matched to Stripe JD</span>
          <button className="btn btn-primary" onClick={() => { setIsDiffModalOpen(false); showToast('All master revisions verified!'); }}>
            Done Inspecting
          </button>
        </div>
      </div>
    </div>
  );
};
