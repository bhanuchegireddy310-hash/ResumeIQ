import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { ScoreGauge } from '../components/ScoreGauge';
import {
  FileText,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  Sparkles,
  Zap,
  ArrowRight,
  ShieldCheck,
  Check,
  Edit2,
  ChevronRight,
  Layers
} from 'lucide-react';

export const ResumeInsightsPage = () => {
  const { activeResume, showToast } = useResume();
  const navigate = useNavigate();
  const [insightTab, setInsightTab] = useState('all'); // 'all' | 'strengths' | 'opportunities'
  const [fixedPassive, setFixedPassive] = useState(false);

  const handleQuickFix = () => {
    setFixedPassive(true);
    showToast('Applied executive power verbs! Impact score lifted by +4%.');
  };

  return (
    <div className="container-standard animate-fade-in" style={{ maxWidth: '720px', paddingBottom: '3.5rem' }}>
      {/* File Header */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FileText size={18} />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--slate-900)' }}>
                {activeResume.name}
              </div>
              <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>
                Updated 2 days ago
              </div>
            </div>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/upload')}>
            <Edit2 size={13} /> Change
          </button>
        </div>

        <div className="badge badge-primary" style={{ fontSize: '0.725rem' }}>
          ● Evaluated vs Stripe Staff/Lead Role
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', background: 'var(--slate-100)', padding: 4, borderRadius: 'var(--radius-md)', marginBottom: '1.25rem' }}>
        <button
          className="btn btn-sm"
          style={{
            background: insightTab === 'all' ? '#FFFFFF' : 'transparent',
            color: insightTab === 'all' ? 'var(--primary)' : 'var(--slate-600)',
            fontWeight: 700,
          }}
          onClick={() => setInsightTab('all')}
        >
          All Insights (10)
        </button>
        <button
          className="btn btn-sm"
          style={{
            background: insightTab === 'strengths' ? '#FFFFFF' : 'transparent',
            color: insightTab === 'strengths' ? 'var(--success-dark)' : 'var(--slate-600)',
            fontWeight: 700,
          }}
          onClick={() => setInsightTab('strengths')}
        >
          Strengths (5)
        </button>
        <button
          className="btn btn-sm"
          style={{
            background: insightTab === 'opportunities' ? '#FFFFFF' : 'transparent',
            color: insightTab === 'opportunities' ? 'var(--danger-dark)' : 'var(--slate-600)',
            fontWeight: 700,
          }}
          onClick={() => setInsightTab('opportunities')}
        >
          Opportunities (5)
        </button>
      </div>

      {/* Resolution Telemetry Card */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Resolution Telemetry</h3>
          <span style={{ fontSize: '0.725rem', color: 'var(--slate-400)', fontFamily: 'var(--font-mono)' }}>v4.4 AUDIT</span>
        </div>

        {/* 3 Circular Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '1rem', textAlign: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <ScoreGauge score={fixedPassive ? 88 : activeResume.impactScore} size={76} strokeWidth={7} label="IMPACT" variant="primary" />
            <div style={{ fontSize: '0.725rem', fontWeight: 600, color: 'var(--slate-700)', marginTop: '0.3rem' }}>Impact Score</div>
            <div style={{ fontSize: '0.675rem', color: 'var(--slate-400)' }}>Top Quartile</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <ScoreGauge score={98} size={76} strokeWidth={7} label="PARSE" variant="success" />
            <div style={{ fontSize: '0.725rem', fontWeight: 600, color: 'var(--slate-700)', marginTop: '0.3rem' }}>ATS Parse</div>
            <div style={{ fontSize: '0.675rem', color: 'var(--slate-400)' }}>Optimal Rate</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <ScoreGauge score={91} size={76} strokeWidth={7} label="VITALITY" variant="electric" />
            <div style={{ fontSize: '0.725rem', fontWeight: 600, color: 'var(--slate-700)', marginTop: '0.3rem' }}>Work Vitality</div>
            <div style={{ fontSize: '0.675rem', color: 'var(--slate-400)' }}>Top Notch</div>
          </div>
        </div>

        {/* Leverage Callout Banner */}
        <div style={{ padding: '0.85rem 1rem', background: 'var(--primary-subtle)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--primary-border)', display: 'flex', gap: '0.65rem' }}>
          <TrendingUp size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
          <div style={{ fontSize: '0.8rem', color: 'var(--slate-800)', lineHeight: 1.45 }}>
            <strong>3 high-leverage fixes can lift interview match score by +12%.</strong> Eliminating passive phrasing in section 2 provides the largest single gain.
          </div>
        </div>
      </div>

      {/* Strengths Section */}
      {(insightTab === 'all' || insightTab === 'strengths') && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)' }}></span>
              <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Strengths</h3>
            </div>
            <span className="badge badge-success">3 Verified</span>
          </div>

          {/* Strength 1 */}
          <div className="card" style={{ padding: '1.25rem', background: '#FFFFFF' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>High Technical Competency Density</div>
              <span className="badge badge-success">Strong</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--slate-600)', margin: '0 0 0.65rem', lineHeight: 1.45 }}>
              Verified 14 modern tech stack acronyms matching staff frontend requirements:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              <span className="badge badge-neutral">React 18</span>
              <span className="badge badge-neutral">TypeScript</span>
              <span className="badge badge-neutral">Next.js</span>
              <span className="badge badge-neutral">System Design</span>
              <span className="badge badge-neutral">+10 more</span>
            </div>
          </div>

          {/* Strength 2 */}
          <div className="card" style={{ padding: '1.25rem', background: '#FFFFFF' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Clear Reverse-Chronological Flow</div>
              <span className="badge badge-success">Strong</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--slate-600)', margin: 0, lineHeight: 1.45 }}>
              Senior Frontend → Lead Frontend progression presents a transparent trajectory with zero unexplained career gaps.
            </p>
          </div>

          {/* Strength 3 */}
          <div className="card" style={{ padding: '1.25rem', background: '#FFFFFF' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Quantified Business Outcomes in Bullets</div>
              <span className="badge badge-success">Optimal</span>
            </div>
            <div style={{ padding: '0.65rem 0.85rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', fontSize: '0.8rem', fontStyle: 'italic', color: 'var(--slate-800)', marginBottom: '0.5rem' }}>
              "Cut p99 by 42% and reduced cloud AWS spend by $180k/yr"
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--slate-500)', margin: 0 }}>
              Adheres perfectly to Google XYZ system formula: Accomplished [X] as measured by [Y], by doing [Z].
            </p>
          </div>
        </div>
      )}

      {/* Opportunities & Risks Section */}
      {(insightTab === 'all' || insightTab === 'opportunities') && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--danger)' }}></span>
              <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Opportunities & Risks</h3>
            </div>
            <span className="badge badge-danger">3 Actionable</span>
          </div>

          {/* Opportunity 1 */}
          <div className="card" style={{ padding: '1.25rem', background: '#FFFFFF' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Passive Verbs in Mid-Level Positions</div>
              <span className="badge badge-danger">High Pri</span>
            </div>
            <div style={{ padding: '0.65rem 0.85rem', background: fixedPassive ? 'var(--success-subtle)' : 'var(--danger-subtle)', borderRadius: 'var(--radius-md)', border: fixedPassive ? '1px solid var(--success-border)' : '1px solid var(--danger-border)', marginBottom: '0.75rem', fontSize: '0.8rem' }}>
              {fixedPassive ? (
                <span style={{ color: 'var(--success-dark)', fontWeight: 600 }}>
                  ✓ Spearheaded architecture for order state architecture overhaul, accelerating P95 query handling 34%.
                </span>
              ) : (
                <span style={{ color: 'var(--danger-dark)' }}>
                  "Was responsible for managing order global state rewrite and API integrations"
                </span>
              )}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>
                Suggests: <strong>Spearheaded, Orchestrated</strong>
              </div>
              <button
                className="btn btn-primary btn-sm"
                onClick={handleQuickFix}
                disabled={fixedPassive}
              >
                <Zap size={13} /> {fixedPassive ? 'Fixed' : 'Quick Fix'}
              </button>
            </div>
          </div>

          {/* Opportunity 2 */}
          <div className="card" style={{ padding: '1.25rem', background: '#FFFFFF' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Missing Leadership Scope Metrics</div>
              <span className="badge badge-warning">Medium</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--slate-600)', margin: '0 0 0.5rem', lineHeight: 1.45 }}>
              Mentorship and engineering excellence bullet points omit team headcount, sprint throughput, or onboarding cycle metrics.
            </p>
            <div style={{ padding: '0.5rem 0.75rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', fontSize: '0.75rem', color: 'var(--slate-700)' }}>
              Address by adding e.g. <em>"Mentored 6 SWEs across 2 timezones"</em>
            </div>
          </div>

          {/* Opportunity 3 */}
          <div className="card" style={{ padding: '1.25rem', background: '#FFFFFF' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Dense Paragraphs in Project Sections</div>
              <span className="badge badge-neutral">Layout</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--slate-600)', margin: 0, lineHeight: 1.45 }}>
              3 bullets currently exceed 4 lines. For 6-second recruiter scans, shorten items to crisp 2-line impact claims.
            </p>
          </div>
        </div>
      )}

      {/* Keyword Match Parity */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.5rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
          <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Keyword Match Parity</h3>
          <span style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>Stripe Benchmark</span>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
            <span style={{ fontWeight: 600 }}>Keyword Density Score</span>
            <span style={{ fontWeight: 700 }}>3.2% <span style={{ fontSize: '0.7rem', color: 'var(--slate-400)' }}>(Ideal 2%-4%)</span></span>
          </div>
          <div style={{ height: 6, background: 'var(--slate-100)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
            <div style={{ width: '64%', height: '100%', background: 'var(--primary)' }}></div>
          </div>
          <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)', marginTop: '0.35rem' }}>
            Optimal staffing band is 2.5% - 4.0%. Resume is balanced against keyword stuffing penalties.
          </div>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--slate-700)', marginBottom: '0.4rem' }}>
            MATCHED IN RESUME (5 Core Signals):
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            <span className="badge badge-success">✓ React 18</span>
            <span className="badge badge-success">✓ TypeScript 5</span>
            <span className="badge badge-success">✓ Micro-frontends</span>
            <span className="badge badge-success">✓ Web Vitals</span>
            <span className="badge badge-success">✓ Jest / CI</span>
          </div>
        </div>

        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--danger-dark)', marginBottom: '0.4rem' }}>
            MISSING HIGH-YIELD TERMS (Priority Additions):
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            <span className="badge badge-danger">GraphQL</span>
            <span className="badge badge-danger">WebGL / Canvas API</span>
            <span className="badge badge-danger">CI/CD Pipelines</span>
            <span className="badge badge-danger">P99 Latency</span>
            <span className="badge badge-danger">Distributed Caching</span>
          </div>
        </div>
      </div>

      {/* Auto-Fix Passive Bullets Callout */}
      <div
        className="card"
        style={{
          padding: '1.5rem',
          background: 'linear-gradient(135deg, #4338CA 0%, #4F46E5 100%)',
          color: '#FFFFFF',
          border: 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.725rem', color: '#C7D2FE', fontWeight: 700, marginBottom: '0.3rem' }}>
          <Sparkles size={14} /> AI REWRITER READY
        </div>
        <h3 style={{ color: '#FFFFFF', fontSize: '1.2rem', marginBottom: '0.4rem' }}>
          Auto-Fix 4 Passive Bullets Now
        </h3>
        <p style={{ color: '#E0E7FF', fontSize: '0.8rem', marginBottom: '1.25rem', lineHeight: 1.45 }}>
          Apply dynamic impact phrasing audits tailored for Stripe Staff level with instant one-tap accept.
        </p>
        <button
          className="btn btn-secondary btn-block"
          style={{ background: '#FFFFFF', color: 'var(--primary)', fontWeight: 700 }}
          onClick={() => navigate('/bullet-rewriter')}
        >
          Review & Apply Changes <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};
