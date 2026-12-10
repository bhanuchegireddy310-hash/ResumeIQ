import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileUp,
  FileSearch,
  TrendingUp,
  Settings,
  ShieldCheck,
  Target,
  Wand2,
  GitBranch,
  History,
  X
} from 'lucide-react';

export const MobileNav = () => {
  const [showToolsSheet, setShowToolsSheet] = useState(false);

  return (
    <>
      <nav className="mobile-bottom-nav">
        <NavLink
          to="/dashboard"
          className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
        >
          <LayoutDashboard size={20} />
          <span>Overview</span>
        </NavLink>

        <NavLink
          to="/upload"
          className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
        >
          <FileUp size={20} />
          <span>Upload</span>
        </NavLink>

        <NavLink
          to="/analysis"
          className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
        >
          <FileSearch size={20} />
          <span>Analysis</span>
        </NavLink>

        <NavLink
          to="/insights"
          className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
        >
          <TrendingUp size={20} />
          <span>Insights</span>
        </NavLink>

        <button
          className="mobile-nav-item"
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          onClick={() => setShowToolsSheet(!showToolsSheet)}
          aria-label="Open more tools drawer"
        >
          <Settings size={20} />
          <span>Tools</span>
        </button>
      </nav>

      {/* Bottom Sheet for More Tools on Mobile */}
      {showToolsSheet && (
        <div
          className="modal-overlay"
          style={{ alignItems: 'flex-end', padding: 0 }}
          onClick={() => setShowToolsSheet(false)}
        >
          <div
            className="modal-content"
            style={{
              borderBottomLeftRadius: 0,
              borderBottomRightRadius: 0,
              maxHeight: '80vh',
              animation: 'fadeIn 0.25s ease',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="card-header">
              <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>All ResumeIQ Modules</span>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowToolsSheet(false)}>
                <X size={18} />
              </button>
            </div>

            <div className="card-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.65rem' }}>
              <NavLink
                to="/ats-checker"
                className="card card-hover"
                style={{ padding: '0.75rem', textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}
                onClick={() => setShowToolsSheet(false)}
              >
                <div style={{ color: 'var(--primary)' }}><ShieldCheck size={20} /></div>
                <div style={{ fontWeight: 600, fontSize: '0.8rem' }}>ATS Audit</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>10 Rule Validation</div>
              </NavLink>

              <NavLink
                to="/jd-matcher"
                className="card card-hover"
                style={{ padding: '0.75rem', textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}
                onClick={() => setShowToolsSheet(false)}
              >
                <div style={{ color: 'var(--primary)' }}><Target size={20} /></div>
                <div style={{ fontWeight: 600, fontSize: '0.8rem' }}>JD Matcher</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>Stripe Alignment</div>
              </NavLink>

              <NavLink
                to="/bullet-rewriter"
                className="card card-hover"
                style={{ padding: '0.75rem', textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}
                onClick={() => setShowToolsSheet(false)}
              >
                <div style={{ color: 'var(--primary)' }}><Wand2 size={20} /></div>
                <div style={{ fontWeight: 600, fontSize: '0.8rem' }}>AI Rewriter</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>STAR Method</div>
              </NavLink>

              <NavLink
                to="/skills"
                className="card card-hover"
                style={{ padding: '0.75rem', textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}
                onClick={() => setShowToolsSheet(false)}
              >
                <div style={{ color: 'var(--primary)' }}><GitBranch size={20} /></div>
                <div style={{ fontWeight: 600, fontSize: '0.8rem' }}>Skill Gaps</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>GraphQL & Next.js</div>
              </NavLink>

              <NavLink
                to="/history"
                className="card card-hover"
                style={{ padding: '0.75rem', textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}
                onClick={() => setShowToolsSheet(false)}
              >
                <div style={{ color: 'var(--primary)' }}><History size={20} /></div>
                <div style={{ fontWeight: 600, fontSize: '0.8rem' }}>Version History</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>4 Active Iterations</div>
              </NavLink>

              <NavLink
                to="/landing"
                className="card card-hover"
                style={{ padding: '0.75rem', textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}
                onClick={() => setShowToolsSheet(false)}
              >
                <div style={{ color: 'var(--primary)' }}><Settings size={20} /></div>
                <div style={{ fontWeight: 600, fontSize: '0.8rem' }}>Landing Demo</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>Public Homepage</div>
              </NavLink>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
