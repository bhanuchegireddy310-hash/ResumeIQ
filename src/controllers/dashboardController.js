/**
 * Dashboard Controller
 * GET /api/dashboard
 */

const ResumeRepository = require('../models/resumeRepository');

exports.getDashboard = (req, res) => {
  const resumes = ResumeRepository.findByUserId(req.user.id);
  const analyzed = resumes.filter((r) => r.analysis);

  const avgScore = analyzed.length > 0
    ? Math.round(analyzed.reduce((sum, r) => sum + (r.analysis?.overallScore || 0), 0) / analyzed.length)
    : 0;

  const latest = resumes[0] || null;

  return res.status(200).json({
    success: true,
    dashboard: {
      user: req.user,
      totalResumes: resumes.length,
      totalAnalyzed: analyzed.length,
      averageScore: avgScore,
      latestResume: latest
        ? {
            id: latest.id,
            name: latest.originalName,
            uploadedAt: latest.uploadedAt,
            score: latest.analysis?.overallScore || null,
          }
        : null,
      recentResumes: resumes.slice(0, 5).map((r) => ({
        id: r.id,
        name: r.originalName,
        uploadedAt: r.uploadedAt,
        score: r.analysis?.overallScore || null,
        targetRole: r.targetRole,
      })),
    },
  });
};
