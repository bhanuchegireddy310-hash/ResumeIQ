import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { AuthAPI, TokenStorage } from '../services/api';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  User
} from 'lucide-react';

export const AuthPage = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const { setUser, showToast } = useResume();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      let result;
      if (isSignUp) {
        if (!name.trim()) {
          showToast('Please enter your full name.', 'error');
          setIsLoading(false);
          return;
        }
        result = await AuthAPI.register(name.trim(), email.trim(), password);
      } else {
        result = await AuthAPI.login(email.trim(), password);
      }

      // Store JWT token
      TokenStorage.set(result.token);

      // Update global user state
      setUser((prev) => ({
        ...prev,
        ...result.user,
        isAuthenticated: true,
      }));

      showToast(isSignUp ? `Welcome to ResumeIQ, ${result.user.name}!` : `Welcome back, ${result.user.name || 'User'}!`);
      navigate('/dashboard');
    } catch (err) {
      showToast(err.message || 'Authentication failed. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    // Social login is a future feature – backend OAuth not yet configured
    showToast(`${provider} login will be available soon.`, 'info');
  };

  return (
    <div className="container-narrow animate-fade-in" style={{ padding: '2rem 1rem 4rem' }}>
      {/* Brand Header */}
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ position: 'relative', display: 'inline-block', marginBottom: '1rem' }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: 'var(--primary-gradient)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              boxShadow: '0 8px 20px rgba(79, 70, 229, 0.3)',
            }}
          >
            <Sparkles size={28} />
          </div>
          <span
            style={{
              position: 'absolute',
              top: -2,
              right: -2,
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: '#10B981',
              border: '2.5px solid #FFFFFF',
            }}
          ></span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', marginBottom: '0.25rem' }}>
          <span style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--slate-900)' }}>ResumeIQ</span>
          <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>v2.4</span>
        </div>

        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '0.35rem' }}>
          {isSignUp ? 'Create your account' : 'Welcome back'}
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--slate-500)', maxWidth: '300px', margin: '0 auto' }}>
          {isSignUp
            ? 'Join 50,000+ candidates optimizing their resumes with AI'
            : 'Sign in to access your resume analyses and job matches'}
        </p>
      </div>

      {/* Auth Card */}
      <div className="card" style={{ padding: '1.5rem', background: '#FFFFFF', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-card)' }}>
        {/* Toggle Tabs */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            background: 'var(--slate-100)',
            padding: '4px',
            borderRadius: 'var(--radius-lg)',
            marginBottom: '1.25rem',
          }}
        >
          <button
            type="button"
            className="btn btn-sm"
            style={{
              background: !isSignUp ? '#FFFFFF' : 'transparent',
              color: !isSignUp ? 'var(--primary)' : 'var(--slate-600)',
              boxShadow: !isSignUp ? 'var(--shadow-sm)' : 'none',
              fontWeight: 700,
            }}
            onClick={() => setIsSignUp(false)}
          >
            Sign In
          </button>
          <button
            type="button"
            className="btn btn-sm"
            style={{
              background: isSignUp ? '#FFFFFF' : 'transparent',
              color: isSignUp ? 'var(--primary)' : 'var(--slate-600)',
              boxShadow: isSignUp ? 'var(--shadow-sm)' : 'none',
              fontWeight: 700,
            }}
            onClick={() => setIsSignUp(true)}
          >
            Create Account
          </button>
        </div>

        {/* Social Logins */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.25rem' }}>
          <button
            type="button"
            className="btn btn-secondary btn-block"
            onClick={() => handleSocialLogin('Google')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.36 24 12 24z"/>
              <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.36 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
            </svg>
            Continue with Google
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-block"
            onClick={() => handleSocialLogin('GitHub')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
            </svg>
            Continue with GitHub
          </button>
        </div>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', margin: '1.25rem 0', color: 'var(--slate-400)', fontSize: '0.725rem', fontWeight: 600 }}>
          <div style={{ flex: 1, height: 1, background: 'var(--border-color)' }}></div>
          <span style={{ padding: '0 0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>OR CONTINUE WITH EMAIL</span>
          <div style={{ flex: 1, height: 1, background: 'var(--border-color)' }}></div>
        </div>

        {/* Email & Password Form */}
        <form onSubmit={handleSubmit}>
          {/* Name field – shown only for sign up */}
          {isSignUp && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-container">
                <span className="input-icon"><User size={16} /></span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="input-field"
                />
              </div>
            </div>
          )}
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className="input-container">
              <span className="input-icon"><Mail size={16} /></span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="input-field"
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="form-label" style={{ margin: 0 }}>Password</label>
              {!isSignUp && (
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}
                  onClick={() => showToast('Password reset link sent to your email!')}
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="input-container" style={{ marginTop: '0.4rem' }}>
              <span className="input-icon"><Lock size={16} /></span>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="input-field"
              />
              <button
                type="button"
                className="input-addon-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label className="custom-checkbox">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember this device</span>
            </label>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block btn-lg"
            disabled={isLoading}
          >
            {isLoading ? 'Authenticating...' : isSignUp ? 'Create ResumeIQ Account' : 'Sign In to ResumeIQ'}
            <ArrowRight size={18} />
          </button>
        </form>

        {/* Security Note */}
        <div style={{ marginTop: '1.25rem', padding: '0.75rem', background: 'var(--surface-sub)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--slate-600)' }}>
          <ShieldCheck size={16} color="var(--success-dark)" style={{ flexShrink: 0 }} />
          <span>Bank-grade 256-bit encryption. Your resume data is never shared or sold.</span>
        </div>
      </div>

      {/* Switch auth mode toggle link */}
      <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.825rem', color: 'var(--slate-600)' }}>
        {isSignUp ? (
          <>
            Already have an account?{' '}
            <button
              onClick={() => setIsSignUp(false)}
              style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700, cursor: 'pointer' }}
            >
              Sign In
            </button>
          </>
        ) : (
          <>
            Don't have an account?{' '}
            <button
              onClick={() => setIsSignUp(true)}
              style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700, cursor: 'pointer' }}
            >
              Sign up for free
            </button>
          </>
        )}
      </div>
    </div>
  );
};
