/**
 * Analysis Controller
 * POST /api/analysis/analyze          – analyze a resume
 * GET  /api/analysis/:id              – get analysis result
 * POST /api/analysis/job-match        – job description match
 * GET  /api/analysis/:id/skill-gap    – skill gap
 * POST /api/analysis/:id/suggestions  – AI improvement suggestions
 */

const ResumeRepository = require('../models/resumeRepository');
const AnalysisService = require('../services/analysisService');

// POST /api/analysis/analyze
exports.analyze = async (req, res, next) => {
  try {
    console.info('Analysis endpoint /api/analysis/analyze called');
    const { resumeId, targetJobRole, jobDescription, targetCompany } = req.body;

    if (!resumeId) {
      return res.status(400).json({ success: false, error: 'resumeId is required.' });
    }

    const resumeRecord = await ResumeRepository.findByIdWithText(resumeId);
    if (!resumeRecord || resumeRecord.userId !== req.user.id) {
      return res.status(404).json({ success: false, error: 'Resume not found.' });
    }

    const analysis = await AnalysisService.analyze(
      resumeRecord.extractedText,
      resumeRecord.originalName,
      {
        targetRole: targetJobRole || resumeRecord.targetRole || 'Software Engineer',
        targetCompany: targetCompany || resumeRecord.targetCompany || 'Target Employer',
        jobDescription: jobDescription || resumeRecord.jobDescription || '',
      }
    );
    console.info('Analysis service returned');

    // Persist analysis on resume record
    await ResumeRepository.updateAnalysis(resumeId, analysis);

    // Build response shaped for the frontend's activeResume / ResumeContext
    return res.status(200).json({
      success: true,
      analysis: {
        ...analysis,
        id: resumeId,
        name: resumeRecord.originalName,
        size: resumeRecord.size,
        updatedAt: new Date().toLocaleString(),
        status: `Active Scan (${analysis.overallScore} ATS)`,
        rawText: resumeRecord.extractedText,
      },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/analysis/:id
exports.getAnalysis = async (req, res) => {
  const resume = await ResumeRepository.findById(req.params.id);
  if (!resume || resume.userId !== req.user.id) {
    return res.status(404).json({ success: false, error: 'Analysis not found.' });
  }
  if (!resume.analysis) {
    return res.status(404).json({ success: false, error: 'No analysis found for this resume. Run an analysis first.' });
  }
  return res.status(200).json({ success: true, analysis: resume.analysis });
};

// POST /api/analysis/job-match
exports.jobMatch = async (req, res, next) => {
  try {
    const { resumeId, targetJobRole, jobDescription, targetCompany } = req.body;

    if (!resumeId) {
      return res.status(400).json({ success: false, error: 'resumeId is required.' });
    }

    const resumeRecord = await ResumeRepository.findByIdWithText(resumeId);
    if (!resumeRecord || resumeRecord.userId !== req.user.id) {
      return res.status(404).json({ success: false, error: 'Resume not found.' });
    }

    const analysis = await AnalysisService.analyze(
      resumeRecord.extractedText,
      resumeRecord.originalName,
      { targetRole: targetJobRole, targetCompany, jobDescription }
    );

    return res.status(200).json({ success: true, jobMatch: analysis.jobMatch });
  } catch (err) {
    next(err);
  }
};

// GET /api/analysis/:id/skill-gap
exports.skillGap = async (req, res, next) => {
  try {
    const resumeRecord = await ResumeRepository.findByIdWithText(req.params.id);
    if (!resumeRecord || resumeRecord.userId !== req.user.id) {
      return res.status(404).json({ success: false, error: 'Resume not found.' });
    }

    const analysis = await AnalysisService.analyze(
      resumeRecord.extractedText,
      resumeRecord.originalName,
      { targetRole: resumeRecord.targetRole, targetCompany: resumeRecord.targetCompany, jobDescription: resumeRecord.jobDescription }
    );

    return res.status(200).json({ success: true, skillGap: analysis.skillGap });
  } catch (err) {
    next(err);
  }
};

// POST /api/analysis/:id/suggestions
exports.suggestions = async (req, res, next) => {
  try {
    const resumeRecord = await ResumeRepository.findByIdWithText(req.params.id);
    if (!resumeRecord || resumeRecord.userId !== req.user.id) {
      return res.status(404).json({ success: false, error: 'Resume not found.' });
    }

    const { targetRole, jobDescription } = req.body;

    const analysis = await AnalysisService.analyze(
      resumeRecord.extractedText,
      resumeRecord.originalName,
      { targetRole: targetRole || resumeRecord.targetRole, jobDescription: jobDescription || resumeRecord.jobDescription }
    );

    return res.status(200).json({ success: true, suggestions: analysis.suggestions });
  } catch (err) {
    next(err);
  }
};
