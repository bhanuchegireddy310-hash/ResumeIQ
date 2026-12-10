import React, { createContext, useContext, useState, useEffect } from 'react';
import { analyzeResumeText } from '../utils/resumeAnalyzer';
import { TokenStorage } from '../services/api';

const ResumeContext = createContext();

const DEFAULT_RESUME_TEXT = '';

export const ResumeProvider = ({ children }) => {
  // Initialize Target Job
  const [targetJob, setTargetJob] = useState(() => {
    const saved = localStorage.getItem('resumeiq_target_job');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { }
    }
    return {
      role: 'Senior Frontend Engineer / Tech Lead',
      company: 'Tech Leaders',
      description: `We are seeking a Senior Frontend Engineer proficient in TypeScript, React 18, Next.js App Router, Performance Optimization, and Design Systems. You will architect robust web applications, mentor junior engineers, and ship low-latency checkout experiences handling high transaction volumes. Strong GraphQL, WebGL, and CI/CD experience is highly desirable.`,
    };
  });

  // Initialize Active Resume from localStorage or initial analysis
  const [activeResume, setActiveResume] = useState(() => {
    const saved = localStorage.getItem('resumeiq_active_resume');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { }
    }
    // Generate initial analysis from default
    const initialAnalysis = analyzeResumeText(DEFAULT_RESUME_TEXT, 'Candidate_CV_2025.pdf', {
      role: 'Senior Frontend Engineer / Tech Lead',
      company: 'Tech Leaders',
    });
    initialAnalysis.id = 'res-initial';
    initialAnalysis.size = '248 KB';
    initialAnalysis.updatedAt = 'Today, 10:42 AM';
    return initialAnalysis;
  });

  // Target Job Description update with persistence
  useEffect(() => {
    try {
      localStorage.setItem('resumeiq_target_job', JSON.stringify(targetJob));
    } catch (e) { }
  }, [targetJob]);

  // Active Resume update with persistence
  useEffect(() => {
    try {
      localStorage.setItem('resumeiq_active_resume', JSON.stringify(activeResume));
    } catch (e) { }
  }, [activeResume]);

  // Bullets State
  const [bullets, setBullets] = useState(() => {
    if (activeResume?.bulletRewrites && activeResume.bulletRewrites.length > 0) {
      return activeResume.bulletRewrites;
    }
    return [];
  });

  // Version History items
  const [historyVersions, setHistoryVersions] = useState(() => {
    const saved = localStorage.getItem('resumeiq_history_versions');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { }
    }
    return [
      {
        id: 'v4',
        name: activeResume.name,
        date: 'Today, 10:42 AM',
        tag: `Active Scan (${activeResume.overallScore} ATS)`,
        tagType: 'success',
        targetRole: `${activeResume.targetCompany} • ${activeResume.targetRole}`,
        tailoredPercent: `${activeResume.jobMatchScore}%`,
        atsScore: activeResume.atsScore,
        jobMatch: activeResume.jobMatchScore,
        impact: activeResume.impactScore,
        note: `${activeResume.matchedSkills?.length || 0} skills matched, ${activeResume.missingSkills?.length || 0} gaps detected.`,
        isMaster: true,
      },
      {
        id: 'v3',
        name: 'Technical_Lead_Revision_v3.pdf',
        date: 'May 14, 2025',
        tag: 'Optimized (82 ATS)',
        tagType: 'primary',
        targetRole: 'Staff UI Engineer',
        tailoredPercent: '71%',
        atsScore: 82,
        jobMatch: 71,
        impact: 79,
        note: 'Design system metrics added, passive verbs replaced with proactive deliverables.',
        isMaster: false,
      },
      {
        id: 'v2',
        name: 'FullStack_Application_v2.pdf',
        date: 'May 08, 2025',
        tag: 'Submitted (91 ATS)',
        tagType: 'success',
        targetRole: 'Full Stack Engineering Team',
        tailoredPercent: '85%',
        atsScore: 91,
        jobMatch: 85,
        impact: 88,
        note: 'Interview Scheduled! 🎉 Passed ATS filter with 91 score.',
        isMaster: false,
      },
      {
        id: 'v1',
        name: 'Original_Unoptimized_Draft_v1.pdf',
        date: 'Apr 19, 2025',
        tag: 'Baseline (64 ATS)',
        tagType: 'danger',
        targetRole: 'Unspecified Tech Role',
        tailoredPercent: '52%',
        atsScore: 64,
        jobMatch: 52,
        impact: 55,
        note: 'Detected Structural Failures: Multi-column layout caused parsing loss, lacks quantified business outcomes.',
        isMaster: false,
      },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem('resumeiq_history_versions', JSON.stringify(historyVersions));
    } catch (e) { }
  }, [historyVersions]);

  // Toast Notifications
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  // Modals state
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isDiffModalOpen, setIsDiffModalOpen] = useState(false);
  const [diffPair, setDiffPair] = useState({ base: 'v1', target: 'v4' });

  // Authenticated user state
  const [user, setUser] = useState({
    name: activeResume.candidateName || 'Applicant',
    email: activeResume.email || 'alex.morgan@example.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    credits: 14,
    plan: 'Pro Plan',
    isAuthenticated: !!TokenStorage.get(), // true if token exists
  });

  // Sync authentication flag with token changes
  useEffect(() => {
    const token = TokenStorage.get();
    setUser(prev => ({ ...prev, isAuthenticated: !!token }));
  }, []);

  // Action handlers
  const acceptBullet = (id) => {
    setBullets((prev) =>
      prev.map((b) => (b.id === id ? { ...b, accepted: true } : b))
    );
    setActiveResume((prev) => {
      const updated = {
        ...prev,
        overallScore: Math.min(98, prev.overallScore + 2),
        atsScore: Math.min(98, prev.atsScore + 1),
        impactScore: Math.min(98, prev.impactScore + 3),
      };
      try {
        localStorage.setItem('resumeiq_active_resume', JSON.stringify(updated));
      } catch (e) { }
      return updated;
    });
    showToast('Bullet accepted and integrated into active resume!');
  };

  // Set newly uploaded resume analysis data (Requirements 3, 4, 5, 6)
  const setUploadedResume = (newAnalysisData) => {
    setActiveResume(newAnalysisData);
    try {
      localStorage.setItem('resumeiq_active_resume', JSON.stringify(newAnalysisData));
    } catch (e) { }

    if (newAnalysisData.bulletRewrites && newAnalysisData.bulletRewrites.length > 0) {
      setBullets(newAnalysisData.bulletRewrites);
    }

    if (newAnalysisData.candidateName) {
      setUser((prev) => ({
        ...prev,
        name: newAnalysisData.candidateName,
        email: newAnalysisData.email || prev.email,
      }));
    }

    // Prepend to history versions
    const newVersion = {
      id: `v-${Date.now()}`,
      name: newAnalysisData.name,
      date: 'Today, Just now',
      tag: `Active Scan (${newAnalysisData.overallScore} ATS)`,
      tagType: newAnalysisData.overallScore >= 80 ? 'success' : 'primary',
      targetRole: `${newAnalysisData.targetCompany} • ${newAnalysisData.targetRole}`,
      tailoredPercent: `${newAnalysisData.jobMatchScore}%`,
      atsScore: newAnalysisData.atsScore,
      jobMatch: newAnalysisData.jobMatchScore,
      impact: newAnalysisData.impactScore,
      note: `${newAnalysisData.matchedSkills?.length || 0} skills matched, ${newAnalysisData.missingSkills?.length || 0} gaps detected.`,
      isMaster: true,
    };

    setHistoryVersions((prev) => [
      newVersion,
      ...prev.map((v) => ({ ...v, isMaster: false })),
    ]);
  };

  const restoreVersion = (versionId) => {
    const version = historyVersions.find((v) => v.id === versionId);
    if (version) {
      setActiveResume((prev) => ({
        ...prev,
        id: version.id,
        name: version.name,
        atsScore: version.atsScore,
        overallScore: Math.round((version.atsScore + version.jobMatch + version.impact) / 3),
        jobMatchScore: version.jobMatch,
        impactScore: version.impact,
        status: version.tag,
      }));
      showToast(`Restored version ${version.name} as active!`);
    }
  };

  return (
    <ResumeContext.Provider
      value={{
        activeResume,
        setActiveResume,
        setUploadedResume,
        targetJob,
        setTargetJob,
        bullets,
        setBullets,
        acceptBullet,
        historyVersions,
        setHistoryVersions,
        restoreVersion,
        toast,
        showToast,
        isShareModalOpen,
        setIsShareModalOpen,
        isExportModalOpen,
        setIsExportModalOpen,
        isDiffModalOpen,
        setIsDiffModalOpen,
        diffPair,
        setDiffPair,
        user,
        setUser,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => useContext(ResumeContext);
