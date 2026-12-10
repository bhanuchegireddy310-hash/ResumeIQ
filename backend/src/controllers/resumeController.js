/**
 * Resume Controller
 * POST   /api/resumes/upload      – upload + text extraction
 * GET    /api/resumes             – list user's resumes
 * GET    /api/resumes/:id         – get single resume
 * DELETE /api/resumes/:id         – delete resume
 */

const path = require('path');
const fs = require('fs');
const ResumeRepository = require('../models/resumeRepository');
const TextExtractorService = require('../services/textExtractorService');

// POST /api/resumes/upload
exports.upload = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No file uploaded. Please attach a PDF or DOCX.' });
    }

    const { targetRole = '', targetCompany = '', jobDescription = '' } = req.body;
    const { filename, originalname, mimetype, size, path: filePath } = req.file;

    // Extract text
    let extractedText = '';
    try {
      extractedText = await TextExtractorService.extract(filePath, mimetype);
    } catch (extractErr) {
      console.warn('[Resume Upload] Text extraction failed:', extractErr.message);
    }

    // Store in repository
    const resume = await ResumeRepository.create({
      userId: req.user.id,
      fileName: filename,
      originalName: originalname,
      mimeType: mimetype,
      size: `${Math.max(1, Math.round(size / 1024))} KB`,
      extractedText,
      targetRole,
      targetCompany,
      jobDescription,
    });

    return res.status(201).json({
      success: true,
      resume: {
        id: resume.id,
        fileName: resume.originalName,
        targetRole: resume.targetRole,
        size: resume.size,
        extractedTextAvailable: resume.extractedTextAvailable,
        uploadedAt: resume.uploadedAt,
      },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/resumes
exports.getAll = async (req, res) => {
  const resumes = await ResumeRepository.findByUserId(req.user.id);
  return res.status(200).json({ success: true, resumes });
};

// GET /api/resumes/:id
exports.getOne = async (req, res) => {
  const resume = await ResumeRepository.findById(req.params.id);
  if (!resume || resume.userId !== req.user.id) {
    return res.status(404).json({ success: false, error: 'Resume not found.' });
  }
  return res.status(200).json({ success: true, resume });
};

// DELETE /api/resumes/:id
exports.remove = async (req, res) => {
  const resume = await ResumeRepository.findById(req.params.id);
  if (!resume || resume.userId !== req.user.id) {
    return res.status(404).json({ success: false, error: 'Resume not found.' });
  }

  // Delete file from disk
  const filePath = path.join(__dirname, '../../uploads', resume.fileName || '');
  if (resume.fileName && fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  await ResumeRepository.deleteById(req.params.id);
  return res.status(200).json({ success: true, message: 'Resume deleted successfully.' });
};
