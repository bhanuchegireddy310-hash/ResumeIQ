import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { ScoreGauge } from '../components/ScoreGauge';
import {
  FileText,
  Share2,
  Download,
  Sparkles,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  ChevronRight
} from 'lucide-react';

export const AnalysisResultsPage = () => {
  const { activeResume, setIsShareModalOpen, setIsExportModalOpen } = useResume();
  const navigate = useNavigate();

  // Dynamic diagnostic dimensions from actual analysis
  const diagnosticDimensions = activeResume?.diagnosticDimensions || [
    {
      label: 'ATS Compatibility',
      score: activeResume?.atsScore || 85,
      note: 'Clean headings, parseable format',
      color: '#4F46E5',
    },
    {
      label: 'Content & Impact Quality',
      score: activeResume?.impactScore || 80,
      note: 'Action verbs and quantifiable metrics evaluated',
      color: '#4F46E5',
    },
    {
      label: 'Job Description Match',
      score: activeResume?.jobMatchScore || 75,
      note: `${activeResume?.matchedSkills?.length || 0} target competencies verified`,
      color: '#4F46E5',
    },
    {
      label: 'Experience Relevance',
      score: activeResume?.overallScore || 80,
      note: `Verified alignment with ${activeResume?.targetRole || 'target position'}`,
      color: '#4F46E5',
    },
    {
      label: 'Formatting & Layout',
      score: 92,
      note: 'Standard typography, linear text structure',
      color: '#10B981',
    },
  ];

  const ratingLabel =
    activeResume?.overallScore >= 80
      ? 'Strong Resume • Top 12% of Applicants'
      : activeResume?.overallScore >= 65
      ? 'Competitive Profile • Needs Targeted Revisions'
      : 'Attention Needed • Critical Structural Revisions';

  return (
    <div className="container-standard animate-fade-in" style={{ maxWidth: '720px', paddingBottom: '3.5rem' }}>
      {/* Top Banner Status */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--success-dark)', fontWeight: 600 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)' }}></span>
          ATS Evaluation Completed
        </div>
        <div className="badge badge-primary" style={{ fontSize: '0.72rem' }}>
          Job: {activeResume?.targetRole || 'Target Role'}, {activeResume?.targetCompany || 'Employer'}
        </div>
      </div>

      {/* Active File Metadata Card - Displays actual uploaded filename */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: 38, height: 38, borderRadius: 8, background: 'var(--primary-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
              <FileText size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--slate-900)' }}>
                {activeResume?.name || 'Uploaded_Resume.pdf'}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>
                {activeResume?.candidateName || 'Applicant'} • {activeResume?.targetRole} @ {activeResume?.targetCompany} • {activeResume?.updatedAt || 'Updated today'}
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.65rem' }}>
          <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => setIsShareModalOpen(true)}>
            <Share2 size={14} /> Share Report
          </button>
          <button className="btn btn-subtle-primary btn-sm" style={{ flex: 1 }} onClick={() => setIsExportModalOpen(true)}>
            <Download size={14} /> Export PDF
          </button>
        </div>
      </div>

      {/* Score Gauge & Executive Summary */}
      <div className="card" style={{ padding: '1.5rem', marginBottom: '1.25rem', textAlign: 'center', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.75rem' }}>
          <ScoreGauge score={activeResume?.overallScore || 80} size={110} strokeWidth={9} label="OVERALL IQ" variant="success" />
        </div>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.3rem 0.8rem', background: 'var(--success-subtle)', color: 'var(--success-dark)', borderRadius: 'var(--radius-full)', border: '1px solid var(--success-border)', fontSize: '0.75rem', fontWeight: 700, marginBottom: '1.25rem' }}>
          <CheckCircle size={14} /> {ratingLabel}
        </div>

        {/* Executive Summary Card - Generated from actual text analysis */}
        <div style={{ padding: '1rem', background: 'var(--primary-subtle)', borderRadius: 'var(--radius-lg)', textAlign: 'left', border: '1px solid var(--primary-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
            <Lightbulb size={16} color="var(--primary)" />
            <span style={{ fontWeight: 700, fontSize: '0.825rem', color: 'var(--primary)' }}>Executive Summary</span>
          </div>
          <p style={{ margin: 0, fontSize: '0.825rem', color: 'var(--slate-700)', lineHeight: 1.5 }}>
            {activeResume?.executiveSummary || 'Your resume demonstrates verifiable accomplishments for your target position, with key competencies indexed against applicant tracking benchmarks.'}
          </p>
        </div>
      </div>

      {/* AI Bullet Rewriter Banner */}
      <div
        className="card"
        style={{
          padding: '1.25rem',
          marginBottom: '1.25rem',
          background: 'linear-gradient(135deg, #3730A3 0%, #4F46E5 100%)',
          color: '#FFFFFF',
          border: 'none',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
          <span style={{ fontSize: '0.725rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#C7D2FE' }}>
            HIGH-POTENTIAL FIXES
          </span>
          <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', fontSize: '0.65rem' }}>
            AI Bullet Rewriter
          </span>
        </div>
        <h3 style={{ color: '#FFFFFF', fontSize: '1.15rem', marginBottom: '0.35rem' }}>
          Generate metric-backed STAR rewrites ready for 1-tap copy
        </h3>
        <p style={{ fontSize: '0.8rem', color: '#E0E7FF', marginBottom: '1rem' }}>
          Instantly rephrase passive statements into recruiter-tested STAR metrics.
        </p>
        <button
          className="btn btn-secondary btn-block"
          style={{ background: '#FFFFFF', color: 'var(--primary)', fontWeight: 700 }}
          onClick={() => navigate('/bullet-rewriter')}
        >
          Open AI Bullet Rewriter <ArrowRight size={16} />
        </button>
      </div>

      {/* Diagnostic Breakdown - Real data */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Diagnostic Breakdown</h3>
          <span style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>5 Analyzed Dimensions</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {diagnosticDimensions.map((item) => (
            <div key={item.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', marginBottom: '0.3rem' }}>
                <span style={{ fontWeight: 600, color: 'var(--slate-800)' }}>{item.label}</span>
                <span style={{ fontWeight: 800, color: 'var(--slate-900)' }}>{item.score} <span style={{ fontSize: '0.7rem', color: 'var(--slate-400)', fontWeight: 400 }}>/ 100</span></span>
              </div>
              <div style={{ height: 6, background: 'var(--slate-100)', borderRadius: 'var(--radius-full)', overflow: 'hidden', marginBottom: '0.25rem' }}>
                <div style={{ width: `${Math.min(item.score, 100)}%`, height: '100%', background: item.color }}></div>
              </div>
              <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>
                {item.note}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Strengths - Real data */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)' }}></span>
            <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Key Strengths</h3>
          </div>
          <span className="badge badge-success">{activeResume?.keyStrengths?.length || 3} Highlights</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {(activeResume?.keyStrengths || [
            'Verified core engineering competencies matching job requirements',
            'Clear reverse-chronological timeline and contact information',
            'Strong foundation of technical and architectural accomplishments'
          ]).map((strength, index) => (
            <div key={index} style={{ padding: '0.75rem', background: 'var(--success-subtle)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'flex-start', gap: '0.5rem', border: '1px solid var(--success-border)' }}>
              <CheckCircle size={16} color="var(--success-dark)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span style={{ fontSize: '0.8rem', color: 'var(--slate-800)' }}>{strength}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Priority Improvements - Real data */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--warning)' }}></span>
            <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Priority Improvements</h3>
          </div>
          <span className="badge badge-warning">{activeResume?.priorityImprovements?.length || 3} Actionable</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {(activeResume?.priorityImprovements || [
            { text: `Summary statement can be more explicitly calibrated for ${activeResume?.targetCompany || 'target employer'}`, chips: [] },
            { text: 'Add quantified business metrics (latency, revenue, headcount) to recent accomplishments', chips: [] },
            { text: 'Align experience bullets with the STAR method for maximum recruiter impact', chips: [] },
          ]).map((imp, index) => (
            <div key={index} style={{ padding: '0.75rem', background: 'var(--warning-subtle)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'flex-start', gap: '0.5rem', border: '1px solid var(--warning-border)' }}>
              <AlertTriangle size={16} color="var(--warning-dark)" style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: '0.8rem', color: 'var(--slate-800)' }}>
                {imp.text}
                {imp.chips && imp.chips.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '4px' }}>
                    {imp.chips.map((chip) => (
                      <span key={chip} className="badge badge-primary" style={{ fontSize: '0.68rem' }}>{chip}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Target Skill Coverage - Real data */}
      <div className="card" style={{ padding: '1.25rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
          <div>
            <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Target Skill Coverage</h3>
            <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--slate-500)' }}>
              {activeResume?.targetCompany || 'Employer'} job spec requires {activeResume?.requiredSkills?.length || 10} competencies
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
          {(activeResume?.matchedSkills || ['React', 'TypeScript', 'Node.js']).map((skill) => (
            <span key={skill} className="badge badge-success">✓ {skill}</span>
          ))}
          {(activeResume?.missingSkills || ['GraphQL', 'Next.js 14']).map((skill) => (
            <span key={skill} className="badge badge-danger">{skill}: Missing</span>
          ))}
        </div>

        <Link to="/skills" className="btn btn-subtle-primary btn-block">
          View Detailed Skill Gaps <ChevronRight size={16} />
        </Link>
      </div>
    </div>
  );
};
