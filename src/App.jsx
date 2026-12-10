import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ResumeProvider } from './context/ResumeContext';
import { Navbar } from './components/Navbar';
import { MobileNav } from './components/MobileNav';
import { ShareModal, ExportModal, DiffModal } from './components/Modals';
import { Toast } from './components/Toast';

// Pages
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { UploadPage } from './pages/UploadPage';
import { AnalysisResultsPage } from './pages/AnalysisResultsPage';
import { AtsCheckerPage } from './pages/AtsCheckerPage';
import { JdMatcherPage } from './pages/JdMatcherPage';
import { BulletRewriterPage } from './pages/BulletRewriterPage';
import { SkillGapPage } from './pages/SkillGapPage';
import { ResumeInsightsPage } from './pages/ResumeInsightsPage';
import { ResumeHistoryPage } from './pages/ResumeHistoryPage';

const AppLayout = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/auth' || location.pathname === '/login';

  return (
    <div className="app-wrapper">
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/landing" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/analysis" element={<AnalysisResultsPage />} />
          <Route path="/ats-checker" element={<AtsCheckerPage />} />
          <Route path="/jd-matcher" element={<JdMatcherPage />} />
          <Route path="/bullet-rewriter" element={<BulletRewriterPage />} />
          <Route path="/skills" element={<SkillGapPage />} />
          <Route path="/insights" element={<ResumeInsightsPage />} />
          <Route path="/history" element={<ResumeHistoryPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>

      {/* Persistent Mobile Bottom Navigation (Hidden on desktop via CSS) */}
      {!isAuthPage && <MobileNav />}

      {/* Global Modals & Notifications */}
      <ShareModal />
      <ExportModal />
      <DiffModal />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <ResumeProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </ResumeProvider>
  );
}
