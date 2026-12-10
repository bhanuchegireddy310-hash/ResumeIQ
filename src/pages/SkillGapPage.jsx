import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { ScoreGauge } from '../components/ScoreGauge';
import {
  GitBranch,
  AlertTriangle,
  CheckCircle,
  Lightbulb,
  ExternalLink,
  BookOpen,
  ArrowRight,
  TrendingUp,
  Download,
  Sparkles,
  Layers,
  ChevronRight
} from 'lucide-react';

export const SkillGapPage = () => {
  const { targetJob, showToast, setIsExportModalOpen } = useResume();
  const [activeTab, setActiveTab] = useState('gaps'); // 'gaps' | 'all' | 'verified'
  const [injectedBridges, setInjectedBridges] = useState({});

  const handleInject = (skillKey) => {
    setInjectedBridges((prev) => ({ ...prev, [skillKey]: true }));
    showToast(`Injected verified proof point for ${skillKey} into draft!`);
  };

  return (
    <div className="container-standard animate-fade-in" style={{ maxWidth: '720px', paddingBottom: '3.5rem' }}>
      {/* Top Calibrated Status */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span className="badge badge-primary">
          {targetJob.company} - {targetJob.role}
        </span>
        <span className="badge badge-neutral">
          14 of 18 verif.
        </span>
      </div>

      {/* Title */}
      <h1 style={{ fontSize: '1.45rem', marginBottom: '0.2rem' }}>Skill Gap Analysis</h1>
      <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', marginBottom: '1.25rem' }}>
        Comparative telemetry of verified competencies versus target role benchmark.
      </p>

      {/* Score Gauge Card */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.25rem' }}>
          <ScoreGauge score={78} size={90} strokeWidth={8} label="ACQUIRED" variant="primary" />
          <div>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.2rem' }}>Qualified Gaps</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--slate-600)', margin: '0 0 0.35rem', lineHeight: 1.4 }}>
              <strong>14 of 18</strong> competencies verified.
            </p>
            <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>
              Stripe baseline score: 85% for direct interview queue.
            </div>
          </div>
        </div>

        {/* 3 Metric Tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.65rem' }}>
          <div style={{ padding: '0.75rem', background: 'var(--danger-subtle)', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--danger-border)' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--danger-dark)' }}>4</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--slate-600)' }}>Critical Gaps</div>
          </div>
          <div style={{ padding: '0.75rem', background: 'var(--warning-subtle)', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--warning-border)' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--warning-dark)' }}>2</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--slate-600)' }}>Secondary</div>
          </div>
          <div style={{ padding: '0.75rem', background: 'var(--success-subtle)', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--success-border)' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--success-dark)' }}>+18.5%</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--slate-600)' }}>Match Lift</div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', background: 'var(--slate-100)', padding: 4, borderRadius: 'var(--radius-md)', marginBottom: '1.25rem' }}>
        <button
          className="btn btn-sm"
          style={{
            background: activeTab === 'gaps' ? '#FFFFFF' : 'transparent',
            color: activeTab === 'gaps' ? 'var(--primary)' : 'var(--slate-600)',
            fontWeight: 700,
          }}
          onClick={() => setActiveTab('gaps')}
        >
          Missing Gaps (4)
        </button>
        <button
          className="btn btn-sm"
          style={{
            background: activeTab === 'all' ? '#FFFFFF' : 'transparent',
            color: activeTab === 'all' ? 'var(--primary)' : 'var(--slate-600)',
            fontWeight: 700,
          }}
          onClick={() => setActiveTab('all')}
        >
          All Skills (18)
        </button>
        <button
          className="btn btn-sm"
          style={{
            background: activeTab === 'verified' ? '#FFFFFF' : 'transparent',
            color: activeTab === 'verified' ? 'var(--success-dark)' : 'var(--slate-600)',
            fontWeight: 700,
          }}
          onClick={() => setActiveTab('verified')}
        >
          Verified (14)
        </button>
      </div>

      {/* High Priority Missing Competencies */}
      {(activeTab === 'gaps' || activeTab === 'all') && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '0.95rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <AlertTriangle size={16} color="var(--danger)" /> High Priority Missing Competencies
            </h3>
            <span style={{ fontSize: '0.725rem', color: 'var(--slate-400)' }}>4 Flagged</span>
          </div>

          {/* Gap 1: GraphQL */}
          <div className="card" style={{ padding: '1.25rem', background: '#FFFFFF' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--slate-900)' }}>
                GraphQL & Schema Stitching
              </div>
              <span className="badge badge-danger">Critical Deficiency</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--slate-600)', margin: '0 0 0.75rem', lineHeight: 1.45 }}>
              Found 8x in Stripe job spec. <span style={{ color: 'var(--danger-dark)', fontWeight: 600 }}>0 instances detected</span> in your CV work history.
            </p>

            <div style={{ padding: '0.75rem', background: 'var(--primary-subtle)', borderRadius: 'var(--radius-md)', border: '1px solid var(--primary-border)', marginBottom: '0.85rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                <Lightbulb size={16} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div style={{ fontSize: '0.78rem', color: 'var(--slate-800)', lineHeight: 1.4 }}>
                  <strong>Actionable Bridge:</strong> Add Apollo Federation experience to your Senior Lead role summary to verify schema governance metrics.
                </div>
              </div>
            </div>

            <div style={{ padding: '0.65rem 0.85rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <BookOpen size={18} color="var(--primary)" />
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.8rem' }}>Apollo GraphQL Masterclass</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>1h 45m duration • +8% Match</div>
                </div>
              </div>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => handleInject('GraphQL')}
              >
                {injectedBridges['GraphQL'] ? '✓ Injected' : 'Quick Start'}
              </button>
            </div>
          </div>

          {/* Gap 2: Next.js 14 */}
          <div className="card" style={{ padding: '1.25rem', background: '#FFFFFF' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--slate-900)' }}>
                Next.js 14 App Router & SSR
              </div>
              <span className="badge badge-danger">Critical</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--slate-600)', margin: '0 0 0.75rem', lineHeight: 1.45 }}>
              Deep React foundation verified, but Next.js SSR enterprise migration is explicitly mandated in Stripe Core UI team.
            </p>

            <div style={{ padding: '0.75rem', background: 'var(--primary-subtle)', borderRadius: 'var(--radius-md)', border: '1px solid var(--primary-border)', marginBottom: '0.85rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                <Lightbulb size={16} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div style={{ fontSize: '0.78rem', color: 'var(--slate-800)', lineHeight: 1.4 }}>
                  <strong>Actionable Bridge:</strong> Highlight Server Components or Edge middleware deployment in project section.
                </div>
              </div>
            </div>

            <div style={{ padding: '0.65rem 0.85rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <BookOpen size={18} color="var(--primary)" />
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.8rem' }}>Next.js 14 Enterprise Architecture</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>2h duration • +10% Match</div>
                </div>
              </div>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => handleInject('Next.js 14')}
              >
                {injectedBridges['Next.js 14'] ? '✓ Injected' : 'Review'}
              </button>
            </div>
          </div>

          {/* Gap 3: Distributed Systems */}
          <div className="card" style={{ padding: '1.25rem', background: '#FFFFFF' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--slate-900)' }}>
                Distributed Systems & Telemetry
              </div>
              <span className="badge badge-warning">Moderate Gap</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--slate-600)', margin: '0 0 0.75rem', lineHeight: 1.45 }}>
              Expected for Staff/Lead bands (Prometheus, OpenTelemetry client pipelines, distributed tracing).
            </p>

            <div style={{ padding: '0.75rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--slate-700)' }}>
                <strong>Suggested Bridge:</strong> Link Grafana dashboards or synthetic alerting pipelines implemented in prior fintech positions.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Verified & Strong Matches */}
      {(activeTab === 'verified' || activeTab === 'all') && (
        <div className="card" style={{ padding: '1.25rem', marginBottom: '1.5rem', background: '#FFFFFF' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <CheckCircle size={16} color="var(--success)" />
              <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Verified & Strong Matches</h3>
            </div>
            <span className="badge badge-success">14 Confirmed</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div style={{ padding: '0.75rem 1rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.825rem' }}>React 18 & Concurrency Engine</div>
                <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>Verified in Lead role (95% confidence)</div>
              </div>
              <span className="badge badge-success">Exact</span>
            </div>

            <div style={{ padding: '0.75rem 1rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.825rem' }}>TypeScript Strict Mode Architecture</div>
                <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>5+ years production shipping history</div>
              </div>
              <span className="badge badge-success">Advanced</span>
            </div>

            <div style={{ padding: '0.75rem 1rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.825rem' }}>Design Systems & Multi-Brand Tokens</div>
                <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>Figma-to-code pipelines (Radix + Tailwind)</div>
              </div>
              <span className="badge badge-success">Advanced</span>
            </div>

            <div style={{ padding: '0.75rem 1rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.825rem' }}>Web Performance & Core Web Vitals</div>
                <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>Documented 42% p95 optimization at Scale</div>
              </div>
              <span className="badge badge-success">Expert</span>
            </div>
          </div>
        </div>
      )}

      {/* Target Skill Matrix Taxonomy */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.5rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Target Skill Matrix Taxonomy</h3>
          <span style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>Domain Weighting</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              <span style={{ fontWeight: 600 }}>Frontend Architecture & Frameworks</span>
              <span style={{ fontWeight: 700, color: 'var(--success-dark)' }}>92% Match</span>
            </div>
            <div style={{ height: 6, background: 'var(--slate-100)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
              <div style={{ width: '92%', height: '100%', background: 'var(--success)' }}></div>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              <span style={{ fontWeight: 600 }}>Data Management & API Protocols</span>
              <span style={{ fontWeight: 700, color: 'var(--warning-dark)' }}>68% Match</span>
            </div>
            <div style={{ height: 6, background: 'var(--slate-100)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
              <div style={{ width: '68%', height: '100%', background: 'var(--warning)' }}></div>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              <span style={{ fontWeight: 600 }}>Cloud & Build Infrastructure</span>
              <span style={{ fontWeight: 700, color: 'var(--danger-dark)' }}>58% Match</span>
            </div>
            <div style={{ height: 6, background: 'var(--slate-100)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
              <div style={{ width: '58%', height: '100%', background: 'var(--danger)' }}></div>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              <span style={{ fontWeight: 600 }}>Testing & Quality (Jest, Playwright)</span>
              <span style={{ fontWeight: 700, color: 'var(--success-dark)' }}>94% Match</span>
            </div>
            <div style={{ height: 6, background: 'var(--slate-100)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
              <div style={{ width: '94%', height: '100%', background: 'var(--success)' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Upskilling Roadmap */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.5rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={18} color="var(--primary)" />
            <h3 style={{ fontSize: '0.95rem', margin: 0 }}>AI Upskilling Roadmap</h3>
          </div>
          <span className="badge badge-primary">2 Fast-Track Actions</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
          <div style={{ padding: '0.85rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.75rem', flexShrink: 0 }}>
              1
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: '0.825rem' }}>Complete Apollo Federation Summary</div>
              <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>Automatic synthesis to candidate talent profile</div>
            </div>
            <span className="badge badge-success">+8.5%</span>
          </div>

          <div style={{ padding: '0.85rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.75rem', flexShrink: 0 }}>
              2
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: '0.825rem' }}>Auto-insert Next.js 14 Bullet</div>
              <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>Synthesizes verified SSR server components bullet</div>
            </div>
            <span className="badge badge-success">+10.0%</span>
          </div>
        </div>

        <button
          className="btn btn-primary btn-block"
          onClick={() => {
            handleInject('All Bridges');
            showToast('Injected all verified proof points into draft resume!');
          }}
        >
          <Sparkles size={16} /> Inject Verified Proof Points into UI
        </button>
      </div>

      {/* Export Report CTA */}
      <button
        className="btn btn-secondary btn-block"
        onClick={() => setIsExportModalOpen(true)}
      >
        <Download size={16} /> Export Skill Gap Report (PDF)
      </button>
    </div>
  );
};
