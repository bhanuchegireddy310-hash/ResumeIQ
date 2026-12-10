import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { ScoreGauge } from '../components/ScoreGauge';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Star,
  Cpu,
  Layers,
  Wand2,
  Target,
  FileCheck2,
  Lock,
  ChevronRight,
  UploadCloud
} from 'lucide-react';

export const LandingPage = () => {
  const { setIsDiffModalOpen } = useResume();
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '3rem' }}>
      {/* Hero Section */}
      <section style={{ textAlign: 'center', padding: '3.5rem 1rem 2rem', maxWidth: '860px', margin: '0 auto' }}>
        {/* Top Innovation Pill */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.35rem 0.9rem', background: 'var(--primary-subtle)', borderRadius: 'var(--radius-full)', border: '1px solid var(--primary-border)', marginBottom: '1.5rem' }}>
          <Sparkles size={14} color="var(--primary)" />
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '0.02em' }}>
            AI Resume Intelligence 2.0 • 85+ ATS Parser Compatibility
          </span>
        </div>

        {/* Hero Title */}
        <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', lineHeight: 1.15, fontWeight: 800, color: 'var(--slate-900)', marginBottom: '1.25rem' }}>
          Turn Your Resume Into Your <span style={{ background: 'var(--primary-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Career Advantage</span>
        </h1>

        <p style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', color: 'var(--slate-600)', maxWidth: '640px', margin: '0 auto 2rem', lineHeight: 1.6 }}>
          Instant ATS parsing, skill gap analysis, and tailored bullet rewrites to land 3x more top-tier interviews at high-bar companies.
        </p>

        {/* Primary CTA and Sub-badge */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}>
          <Link to="/upload" className="btn btn-primary btn-lg" style={{ fontSize: '1.05rem', padding: '0.85rem 2rem', boxShadow: '0 8px 24px rgba(79, 70, 229, 0.35)' }}>
            Analyze Your Resume Now <ArrowRight size={18} />
          </Link>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--slate-500)', background: 'var(--surface-sub)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)' }}>
            <ShieldCheck size={14} color="var(--primary)" />
            <span>Upload 1-File • Instant Free Score • Zero Spam</span>
          </div>
        </div>

        {/* Social Proof */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ display: 'flex' }}>
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&auto=format&fit=crop&q=80" alt="Candidate" style={{ width: 28, height: 28, borderRadius: '50%', border: '2px solid #fff' }} />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&auto=format&fit=crop&q=80" alt="Candidate" style={{ width: 28, height: 28, borderRadius: '50%', border: '2px solid #fff', marginLeft: -8 }} />
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&auto=format&fit=crop&q=80" alt="Candidate" style={{ width: 28, height: 28, borderRadius: '50%', border: '2px solid #fff', marginLeft: -8 }} />
            </div>
            <div style={{ display: 'flex', gap: '2px', color: '#F59E0B' }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="#F59E0B" />
              ))}
            </div>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--slate-500)', fontWeight: 500 }}>
            Trusted by 50,000+ candidates placed at top tech leaders:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
            {['Google', 'Stripe', 'Meta', 'Netflix', 'Airbnb', 'Figma'].map((brand) => (
              <span key={brand} className="badge badge-neutral" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Live Sample Analysis Preview Card (From Stitch Landing Page Screen) */}
      <section style={{ maxWidth: '640px', margin: '1rem auto 3.5rem', padding: '0 1rem' }}>
        <div className="card" style={{ boxShadow: 'var(--shadow-hover)', border: '1px solid var(--border-hover)' }}>
          {/* File Top Bar */}
          <div className="card-header" style={{ background: '#FFFFFF' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--primary-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                <FileText size={18} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>Alex_Morgan_StaffEng.pdf</div>
                <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>Revised 2d ago • Target: Tech Lead</div>
              </div>
            </div>
            <span className="badge badge-primary">Pass Engine</span>
          </div>

          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Score Radial Row */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <ScoreGauge score={88} size={76} strokeWidth={7} label="SCORE" variant="success" />
                <div>
                  <h3 style={{ fontSize: '1.1rem', margin: 0 }}>Strong Match</h3>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--slate-500)' }}>Top 8% of all tech scans</p>
                </div>
              </div>
              <button className="btn btn-secondary btn-sm" onClick={() => setIsDiffModalOpen(true)}>
                View Diff
              </button>
            </div>

            {/* Sub-Metrics Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div style={{ padding: '0.85rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>Keyword Match</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--slate-900)' }}>72%</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--success-dark)', fontWeight: 600 }}>High Density</div>
              </div>
              <div style={{ padding: '0.85rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>ATS Structure</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--slate-900)' }}>96%</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--success-dark)', fontWeight: 600 }}>Clean Tables</div>
              </div>
            </div>

            {/* Missing Key Signals */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--slate-800)' }}>Missing Key Signals</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--danger-dark)', fontWeight: 600 }}>4 Critical</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                <span className="badge badge-danger">KUBERNETES</span>
                <span className="badge badge-danger">DISTRIBUTED CACHE</span>
                <span className="badge badge-warning">gRPC</span>
                <span className="badge badge-warning">WEBSOCKET</span>
              </div>
            </div>

            {/* Instant AI Bullet Diff Transformation */}
            <div className="diff-box">
              <div className="diff-before" style={{ fontSize: '0.8rem' }}>
                <div style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.2rem', color: 'var(--danger)' }}>
                  Original Draft (Passive)
                </div>
                <del>Managed front-end CI/CD and helped improve dev experience for engineers.</del>
              </div>
              <div className="diff-after" style={{ fontSize: '0.8rem' }}>
                <div style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.2rem', color: 'var(--success-dark)' }}>
                  AI Tailored STAR Rewrite (+38% Impact)
                </div>
                Architected automated CI/CD pipeline in GitHub Actions, reducing <strong>p95 build latency by 42%</strong> across 120+ micro-frontends.
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.725rem', color: 'var(--slate-500)' }}>
              <CheckCircle2 size={13} color="var(--success)" />
              Parsed in 740ms. Zero layout errors on Workday & Taleo ATS standards.
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid - ENGINEERED FOR SENIORS */}
      <section style={{ maxWidth: '960px', margin: '0 auto 4rem', padding: '0 1rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            ENGINEERED FOR SENIORS
          </div>
          <h2 style={{ fontSize: '1.75rem', marginTop: '0.3rem' }}>
            Built specifically for high-bar tech roles
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
          <div className="card card-hover" style={{ padding: '1.25rem' }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--primary-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', marginBottom: '0.85rem' }}>
              <Cpu size={20} />
            </div>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>ATS Compatibility Engine</h3>
            <p style={{ fontSize: '0.825rem', color: 'var(--slate-600)', lineHeight: 1.5 }}>
              Uncover hidden parse errors, incompatible multi-column tables, and header parsing issues that reject 70% of resumes before a human recruiter sees them.
            </p>
          </div>

          <div className="card card-hover" style={{ padding: '1.25rem' }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--primary-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', marginBottom: '0.85rem' }}>
              <Target size={20} />
            </div>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>Skill Gap Telemetry</h3>
            <p style={{ fontSize: '0.825rem', color: 'var(--slate-600)', lineHeight: 1.5 }}>
              Evaluate your experience stack against live hiring benchmarks to flag missing frameworks, protocol acronyms, and systems proficiencies.
            </p>
          </div>

          <div className="card card-hover" style={{ padding: '1.25rem' }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--primary-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', marginBottom: '0.85rem' }}>
              <Wand2 size={20} />
            </div>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>Executive STAR Rewriter</h3>
            <p style={{ fontSize: '0.825rem', color: 'var(--slate-600)', lineHeight: 1.5 }}>
              Turn routine task descriptions into quantifiable business impact metrics using recruiter-approved power verbs and structured frameworks.
            </p>
          </div>

          <div className="card card-hover" style={{ padding: '1.25rem' }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--primary-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', marginBottom: '0.85rem' }}>
              <Layers size={20} />
            </div>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>Real-Time JD Match Alignment</h3>
            <p style={{ fontSize: '0.825rem', color: 'var(--slate-600)', lineHeight: 1.5 }}>
              Paste target job descriptions to compute criteria-by-criteria match before submitting, highlighting required keywords and domain context.
            </p>
          </div>
        </div>
      </section>

      {/* 3 Frictionless Steps */}
      <section style={{ maxWidth: '640px', margin: '0 auto 4rem', padding: '0 1rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            NO FLUFF, JUST IMPACT
          </div>
          <h2 style={{ fontSize: '1.6rem', marginTop: '0.3rem' }}>
            Ready in three frictionless steps
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--primary)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>
              1
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Drop Your Resume</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--slate-500)' }}>Upload PDF or DOCX format in under 3 seconds.</div>
            </div>
          </div>

          <div className="card" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--primary)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>
              2
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Define Target Position</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--slate-500)' }}>Paste job description to compute exact keyword parity.</div>
            </div>
          </div>

          <div className="card" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--primary)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>
              3
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Deploy 1-Click Polish</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--slate-500)' }}>Receive ATS score, accept rewrites, and export clean.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Quote */}
      <section style={{ maxWidth: '640px', margin: '0 auto 3rem', padding: '0 1rem' }}>
        <div className="card" style={{ padding: '1.5rem', background: '#FFFFFF', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.85rem' }}>
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
              alt="Marcus Lin"
              style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover' }}
            />
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.925rem' }}>Marcus Lin</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>Now Senior Payment Lead @ Stripe</div>
            </div>
          </div>
          <p style={{ fontStyle: 'italic', color: 'var(--slate-700)', fontSize: '0.875rem', lineHeight: 1.5, marginBottom: '0.85rem' }}>
            "ResumeIQ pointed out that my resume was completely unreadable by Greenhouse's parser because of multi-column tables. Fixed in 10 minutes, interviewed 4 days later."
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span className="badge badge-success">Verified Hire • $245k Base</span>
            <span className="badge badge-neutral">Offer in 14 days</span>
          </div>
        </div>
      </section>

      {/* Bottom CTA Card */}
      <section style={{ maxWidth: '640px', margin: '0 auto', padding: '0 1rem' }}>
        <div
          className="card"
          style={{
            padding: '2.5rem 1.5rem',
            textAlign: 'center',
            background: 'linear-gradient(180deg, #FFFFFF 0%, var(--primary-subtle) 100%)',
            border: '1px solid var(--primary-border)',
            boxShadow: 'var(--shadow-hover)',
          }}
        >
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
            <Sparkles size={24} />
          </div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Ready to beat the ATS filter?</h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)', maxWidth: '420px', margin: '0 auto 1.5rem' }}>
            Join over 50,000 engineers and leaders getting referred by top tier engineering teams today.
          </p>
          <button
            className="btn btn-primary btn-lg"
            style={{ width: '100%', maxWidth: '320px', margin: '0 auto' }}
            onClick={() => navigate('/upload')}
          >
            Get Started Free <ArrowRight size={18} />
          </button>
          <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)', marginTop: '0.75rem' }}>
            No credit card required • Instant score
          </div>
        </div>
      </section>
    </div>
  );
};
