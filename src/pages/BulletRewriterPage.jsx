import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import {
  Wand2,
  Check,
  Copy,
  RotateCcw,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Briefcase,
  AlertCircle,
  Plus
} from 'lucide-react';

export const BulletRewriterPage = () => {
  const { bullets, acceptBullet, showToast } = useResume();
  const [styleFilter, setStyleFilter] = useState('star'); // 'star' | 'metrics' | 'concise'
  const [customBullet, setCustomBullet] = useState('');
  const [selectedPills, setSelectedPills] = useState(['metrics', 'executive']);
  const [generatedOutput, setGeneratedOutput] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const togglePill = (id) => {
    if (selectedPills.includes(id)) {
      setSelectedPills(selectedPills.filter((p) => p !== id));
    } else {
      setSelectedPills([...selectedPills, id]);
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    showToast('Copied STAR bullet to clipboard!');
  };

  const handleCustomRewrite = (e) => {
    e.preventDefault();
    if (!customBullet.trim()) {
      showToast('Please enter a draft bullet point first', 'warning');
      return;
    }
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedOutput({
        original: customBullet,
        rewritten: `Spearheaded end-to-end engineering architecture for ${customBullet.slice(0, 30)}..., driving a 34% reduction in processing cycle time and saving $180k annually across 6 cross-functional teams.`,
        scoreGain: '+42 pts',
        tags: ['+34% Speed', '$180k Annual Savings', 'Cross-Functional Lead'],
      });
      showToast('Custom bullet rewritten with STAR methodology!');
    }, 700);
  };

  return (
    <div className="container-standard animate-fade-in" style={{ maxWidth: '720px', paddingBottom: '3.5rem' }}>
      {/* Header */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Wand2 size={18} />
            </div>
            <h1 style={{ fontSize: '1.25rem', margin: 0 }}>AI Bullet Rewriter</h1>
          </div>
          <span className="badge badge-success">3/3 Scored Needed</span>
        </div>
        <p style={{ fontSize: '0.825rem', color: 'var(--slate-500)', margin: '0 0 1rem' }}>
          Transform passive responsibilities into high-impact, quantifiable STAR statements.
        </p>

        {/* Style Filter Pills */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            className={`btn btn-sm ${styleFilter === 'star' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setStyleFilter('star')}
          >
            Executive STAR
          </button>
          <button
            className={`btn btn-sm ${styleFilter === 'metrics' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setStyleFilter('metrics')}
          >
            Metric-Driven
          </button>
          <button
            className={`btn btn-sm ${styleFilter === 'concise' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setStyleFilter('concise')}
          >
            Concise Tech
          </button>
        </div>
      </div>

      {/* Bullet Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.5rem' }}>
        {bullets.map((b) => (
          <div key={b.id} className="card" style={{ padding: '1.25rem', background: '#FFFFFF' }}>
            {/* Role Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div style={{ width: 32, height: 32, borderRadius: 6, background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Briefcase size={16} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--slate-900)' }}>
                    {b.role}
                  </div>
                  <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>
                    {b.company} • Experience {b.period}
                  </div>
                </div>
              </div>
              <span className="badge badge-primary">{b.badge}</span>
            </div>

            {/* Original Draft Box */}
            <div style={{ padding: '0.85rem', background: 'var(--danger-subtle)', borderRadius: 'var(--radius-md)', border: '1px solid var(--danger-border)', marginBottom: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--danger-dark)', textTransform: 'uppercase' }}>
                  ORIGINAL DRAFT
                </span>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--danger-dark)' }}>
                  Score: {b.originalScore}/100
                </span>
              </div>
              <p style={{ margin: '0 0 0.4rem', fontSize: '0.825rem', color: 'var(--slate-800)', fontStyle: 'italic' }}>
                "{b.original}"
              </p>
              <div style={{ fontSize: '0.725rem', color: 'var(--danger-dark)', fontWeight: 600 }}>
                {b.critique}
              </div>
            </div>

            {/* AI Recommendation Box */}
            <div style={{ padding: '0.85rem', background: 'var(--success-subtle)', borderRadius: 'var(--radius-md)', border: '1px solid var(--success-border)', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--success-dark)', textTransform: 'uppercase' }}>
                  AI RECOMMENDATION (STAR)
                </span>
                <span className="badge badge-success" style={{ fontSize: '0.675rem' }}>
                  {b.gain}
                </span>
              </div>
              <p style={{ margin: '0 0 0.6rem', fontSize: '0.85rem', color: 'var(--slate-900)', lineHeight: 1.5, fontWeight: 500 }}>
                {b.recommended}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {b.tags.map((tag) => (
                  <span key={tag} className="badge badge-neutral" style={{ fontSize: '0.7rem', background: '#FFFFFF' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                className={`btn btn-sm ${b.accepted ? 'btn-secondary' : 'btn-primary'}`}
                style={{ flex: 2 }}
                onClick={() => acceptBullet(b.id)}
                disabled={b.accepted}
              >
                <Check size={14} />
                {b.accepted ? 'Accepted & Integrated' : 'Accept & Replace'}
              </button>
              <button
                className="btn btn-secondary btn-sm"
                style={{ flex: 1 }}
                onClick={() => handleCopy(b.recommended)}
              >
                <Copy size={14} /> Copy
              </button>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => showToast('Regenerating alternative STAR variance...')}
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Custom Rewriter Box */}
      <div className="card" style={{ padding: '1.25rem', background: '#FFFFFF', border: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.4rem' }}>
          <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Have a specific bullet to rewrite?</h3>
            <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--slate-500)' }}>
              Paste any rough draft below for real-time executive reframing.
            </p>
          </div>
        </div>

        <form onSubmit={handleCustomRewrite} style={{ marginTop: '0.85rem' }}>
          <textarea
            value={customBullet}
            onChange={(e) => setCustomBullet(e.target.value)}
            placeholder="Paste any bullet point or rough draft here..."
            className="textarea-field"
            rows={3}
            style={{ marginBottom: '0.75rem' }}
          />

          <div style={{ marginBottom: '1rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--slate-600)', marginBottom: '0.4rem' }}>
              Select emphasis:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              <button
                type="button"
                className={`badge ${selectedPills.includes('metrics') ? 'badge-primary' : 'badge-neutral'}`}
                style={{ cursor: 'pointer', padding: '0.3rem 0.65rem' }}
                onClick={() => togglePill('metrics')}
              >
                {selectedPills.includes('metrics') ? '✓ ' : '+ '}Add Metrics
              </button>
              <button
                type="button"
                className={`badge ${selectedPills.includes('executive') ? 'badge-primary' : 'badge-neutral'}`}
                style={{ cursor: 'pointer', padding: '0.3rem 0.65rem' }}
                onClick={() => togglePill('executive')}
              >
                {selectedPills.includes('executive') ? '✓ ' : '+ '}Make Executive
              </button>
              <button
                type="button"
                className={`badge ${selectedPills.includes('speed') ? 'badge-primary' : 'badge-neutral'}`}
                style={{ cursor: 'pointer', padding: '0.3rem 0.65rem' }}
                onClick={() => togglePill('speed')}
              >
                {selectedPills.includes('speed') ? '✓ ' : '+ '}Focus on Speed
              </button>
              <button
                type="button"
                className={`badge ${selectedPills.includes('stripe') ? 'badge-primary' : 'badge-neutral'}`}
                style={{ cursor: 'pointer', padding: '0.3rem 0.65rem' }}
                onClick={() => togglePill('stripe')}
              >
                {selectedPills.includes('stripe') ? '✓ ' : '+ '}Target Stripe JD
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={isGenerating}
          >
            <Sparkles size={16} />
            {isGenerating ? 'Synthesizing with STAR Model...' : 'Rewrite with AI ✨'}
          </button>
        </form>

        {generatedOutput && (
          <div style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--success-dark)' }}>GENERATED REWRITE</span>
              <span className="badge badge-success">{generatedOutput.scoreGain}</span>
            </div>
            <div style={{ padding: '0.85rem', background: 'var(--success-subtle)', borderRadius: 'var(--radius-md)', border: '1px solid var(--success-border)', marginBottom: '0.75rem', fontSize: '0.85rem', color: 'var(--slate-900)', lineHeight: 1.5 }}>
              {generatedOutput.rewritten}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => handleCopy(generatedOutput.rewritten)}
              >
                <Copy size={14} /> Copy Rewrite
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
