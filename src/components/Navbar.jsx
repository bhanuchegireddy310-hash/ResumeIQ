import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { TokenStorage } from '../services/api';
import {
  Bell,
  Sparkles,
  User,
  Upload,
  FileCheck,
  Search,
  Wand2,
  GitBranch,
  History,
  TrendingUp,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Shield,
  Layers
} from 'lucide-react';

export const Navbar = () => {
  const { user, setUser, activeResume, showToast } = useResume();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    TokenStorage.clear();
    setUser((prev) => ({ ...prev, isAuthenticated: false, name: '', email: '' }));
    setShowUserMenu(false);
    showToast('Signed out successfully.');
    navigate('/auth');
  };

  const notifications = [
    {
      id: 1,
      title: 'Interview Scheduled! 🎉',
      desc: 'Airbnb recruitment team reviewed your 91 ATS scored variant.',
      time: '2h ago',
      unread: true,
    },
    {
      id: 2,
      title: 'Critical Gap Alert',
      desc: 'Stripe posting requires WebGL & GraphQL. 2 bridges ready.',
      time: '4h ago',
      unread: true,
    },
    {
      id: 3,
      title: 'ATS Parse Complete',
      desc: `${activeResume?.name || 'Resume'} parsed with 0 errors across ATS engines.`,
      time: 'Just now',
      unread: false,
    },
  ];

  return (
    <header className="app-header">
      {/* Left: Brand Logo & Target Badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Link to="/dashboard" className="app-logo">
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'var(--primary-gradient)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              boxShadow: '0 2px 8px rgba(79, 70, 229, 0.3)',
            }}
          >
            <Sparkles size={18} />
          </div>
          <span style={{ fontWeight: 800 }}>ResumeIQ</span>
          <span className="app-logo-badge">AI</span>
        </Link>

        {/* Target role indicator on larger screens */}
        <div
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.2rem 0.6rem',
            background: 'var(--surface-sub)',
            borderRadius: 'var(--radius-full)',
            border: '1px solid var(--border-color)',
            fontSize: '0.75rem',
            color: 'var(--slate-600)',
          }}
          className="desktop-target-pill"
        >
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--success)' }}></span>
          <span style={{ fontWeight: 600, color: 'var(--slate-800)' }}>Target:</span> {activeResume?.targetCompany} {activeResume?.targetRole}
        </div>
      </div>

      {/* Middle: Desktop Navigation Links */}
      <nav className="header-nav" style={{ display: 'none' }} id="desktop-nav-menu">
        <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Overview
        </NavLink>
        <NavLink to="/upload" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Upload
        </NavLink>
        <NavLink to="/analysis" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Analysis
        </NavLink>
        <NavLink to="/ats-checker" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          ATS Audit
        </NavLink>
        <NavLink to="/jd-matcher" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          JD Match
        </NavLink>
        <NavLink to="/bullet-rewriter" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Rewriter
        </NavLink>
        <NavLink to="/skills" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Skill Gaps
        </NavLink>
        <NavLink to="/insights" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Insights
        </NavLink>
        <NavLink to="/history" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          History
        </NavLink>
      </nav>

      <style>{`
        @media (min-width: 1080px) {
          #desktop-nav-menu { display: flex !important; }
          .desktop-target-pill { display: flex !important; }
        }
      `}</style>

      {/* Right: Actions, Notifications & User Avatar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
        {/* Credits pill */}
        <Link
          to="/upload"
          className="badge badge-primary"
          style={{ textDecoration: 'none', padding: '0.3rem 0.65rem', cursor: 'pointer' }}
          title="14 AI Analysis Credits Available"
        >
          <Sparkles size={12} />
          <span>{user.credits} Credits</span>
        </Link>

        {/* Notifications Button */}
        <div style={{ position: 'relative' }}>
          <button
            className="btn btn-ghost btn-sm"
            style={{ width: 36, height: 36, padding: 0, position: 'relative' }}
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowUserMenu(false);
            }}
            aria-label="View notifications"
          >
            <Bell size={18} />
            <span
              style={{
                position: 'absolute',
                top: 7,
                right: 7,
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: 'var(--primary)',
                border: '1.5px solid #FFFFFF',
              }}
            ></span>
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: '44px',
                width: 320,
                background: '#FFFFFF',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-overlay)',
                zIndex: 60,
                animation: 'fadeIn 0.2s ease',
              }}
            >
              <div style={{ padding: '0.85rem 1rem', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, fontSize: '0.875rem' }}>Notifications</span>
                <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>2 unread</span>
              </div>
              <div style={{ maxHeight: 280, overflowY: 'auto' }}>
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    style={{
                      padding: '0.75rem 1rem',
                      borderBottom: '1px solid var(--border-subtle)',
                      background: n.unread ? 'var(--primary-subtle)' : '#FFFFFF',
                      cursor: 'pointer',
                    }}
                    onClick={() => {
                      setShowNotifications(false);
                      if (n.id === 1) navigate('/history');
                      else if (n.id === 2) navigate('/skills');
                      else navigate('/ats-checker');
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.8rem', color: 'var(--slate-900)' }}>{n.title}</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--slate-400)' }}>{n.time}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--slate-600)', lineHeight: 1.35 }}>
                      {n.desc}
                    </p>
                  </div>
                ))}
              </div>
              <div style={{ padding: '0.5rem', textAlign: 'center', background: 'var(--slate-50)', borderTop: '1px solid var(--border-subtle)', borderBottomLeftRadius: 'var(--radius-xl)', borderBottomRightRadius: 'var(--radius-xl)' }}>
                <Link to="/history" style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600 }} onClick={() => setShowNotifications(false)}>
                  View All Activity →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Dropdown */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowNotifications(false);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
            }}
            aria-label="User profile menu"
          >
            <img
              src={user.avatar}
              alt={user.name}
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                objectFit: 'cover',
                border: '1.5px solid var(--primary-border)',
              }}
            />
            <ChevronDown size={14} color="var(--slate-500)" />
          </button>

          {showUserMenu && (
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: '44px',
                width: 240,
                background: '#FFFFFF',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-overlay)',
                zIndex: 60,
                animation: 'fadeIn 0.2s ease',
              }}
            >
              <div style={{ padding: '0.85rem 1rem', borderBottom: '1px solid var(--border-subtle)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>{user.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>{user.email}</div>
                <div style={{ marginTop: '0.4rem' }}>
                  <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>{user.plan}</span>
                </div>
              </div>

              <div style={{ padding: '0.4rem 0' }}>
                <Link
                  to="/landing"
                  className="nav-link"
                  style={{ width: '100%', padding: '0.5rem 1rem', borderRadius: 0 }}
                  onClick={() => setShowUserMenu(false)}
                >
                  <Layers size={15} /> Landing Page Demo
                </Link>
                <Link
                  to="/history"
                  className="nav-link"
                  style={{ width: '100%', padding: '0.5rem 1rem', borderRadius: 0 }}
                  onClick={() => setShowUserMenu(false)}
                >
                  <History size={15} /> Version History
                </Link>
                <button
                  type="button"
                  className="nav-link"
                  style={{ width: '100%', padding: '0.5rem 1rem', borderRadius: 0, color: 'var(--danger-dark)', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}
                  onClick={handleLogout}
                >
                  <LogOut size={15} /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile menu hamburger toggle for screens < 1080px */}
        <button
          className="btn btn-ghost btn-sm"
          style={{ width: 36, height: 36, padding: 0 }}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle all pages navigation menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Full Navigation Drawer when hamburger clicked */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: 60,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(20px)',
            zIndex: 90,
            padding: '1.25rem',
            overflowY: 'auto',
            animation: 'fadeIn 0.2s ease',
          }}
        >
          <div style={{ marginBottom: '1rem', fontWeight: 700, fontSize: '0.9rem', color: 'var(--slate-500)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            All 11 Stitch Screens & Tools:
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
            <Link
              to="/landing"
              className="card card-hover"
              style={{ padding: '0.85rem 1rem', textDecoration: 'none' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <div style={{ fontWeight: 700, color: 'var(--primary)' }}>1. Landing Page</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--slate-600)' }}>Turn Resume Into Career Advantage</div>
            </Link>

            <Link
              to="/auth"
              className="card card-hover"
              style={{ padding: '0.85rem 1rem', textDecoration: 'none' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <div style={{ fontWeight: 700, color: 'var(--primary)' }}>2. Sign In & Registration</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--slate-600)' }}>ResumeIQ v2.4 Authentication</div>
            </Link>

            <Link
              to="/dashboard"
              className="card card-hover"
              style={{ padding: '0.85rem 1rem', textDecoration: 'none' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <div style={{ fontWeight: 700, color: 'var(--primary)' }}>3. Mobile / Desktop Dashboard</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--slate-600)' }}>Elite Profile • 82 Overall Score</div>
            </Link>

            <Link
              to="/upload"
              className="card card-hover"
              style={{ padding: '0.85rem 1rem', textDecoration: 'none' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <div style={{ fontWeight: 700, color: 'var(--primary)' }}>4. Upload & Job Matcher</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--slate-600)' }}>Target Analysis & Parameter Configuration</div>
            </Link>

            <Link
              to="/analysis"
              className="card card-hover"
              style={{ padding: '0.85rem 1rem', textDecoration: 'none' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <div style={{ fontWeight: 700, color: 'var(--primary)' }}>5. AI Analysis Results</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--slate-600)' }}>Diagnostic Breakdown & Key Strengths</div>
            </Link>

            <Link
              to="/ats-checker"
              className="card card-hover"
              style={{ padding: '0.85rem 1rem', textDecoration: 'none' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <div style={{ fontWeight: 700, color: 'var(--primary)' }}>6. ATS Compatibility Checker</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--slate-600)' }}>Robot Stream & 10 Parser Rules</div>
            </Link>

            <Link
              to="/jd-matcher"
              className="card card-hover"
              style={{ padding: '0.85rem 1rem', textDecoration: 'none' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <div style={{ fontWeight: 700, color: 'var(--primary)' }}>7. Job Description Matcher</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--slate-600)' }}>Stripe Alignment Matrix & Diff Lens</div>
            </Link>

            <Link
              to="/bullet-rewriter"
              className="card card-hover"
              style={{ padding: '0.85rem 1rem', textDecoration: 'none' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <div style={{ fontWeight: 700, color: 'var(--primary)' }}>8. AI Bullet Rewriter</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--slate-600)' }}>STAR Metric Transformer & Custom Rewriter</div>
            </Link>

            <Link
              to="/skills"
              className="card card-hover"
              style={{ padding: '0.85rem 1rem', textDecoration: 'none' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <div style={{ fontWeight: 700, color: 'var(--primary)' }}>9. Skill Gap Analysis</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--slate-600)' }}>GraphQL, Next.js 14 & Telemetry Bridges</div>
            </Link>

            <Link
              to="/insights"
              className="card card-hover"
              style={{ padding: '0.85rem 1rem', textDecoration: 'none' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <div style={{ fontWeight: 700, color: 'var(--primary)' }}>10. Resume Insights</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--slate-600)' }}>Resolution Telemetry & Keyword Density</div>
            </Link>

            <Link
              to="/history"
              className="card card-hover"
              style={{ padding: '0.85rem 1rem', textDecoration: 'none' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <div style={{ fontWeight: 700, color: 'var(--primary)' }}>11. Resume History</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--slate-600)' }}>Score Trajectory (+24 pts) & 4 Revisions</div>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
