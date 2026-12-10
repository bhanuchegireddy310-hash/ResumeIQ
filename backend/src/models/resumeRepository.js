const Resume = require("./Resume");

const ResumeRepository = {
  async create({
    userId,
    fileName,
    originalName,
    mimeType,
    size,
    extractedText,
    targetRole,
    targetCompany,
    jobDescription,
  }) {
    const resume = await Resume.create({
      userId,
      fileName,
      originalName,
      mimeType,
      size,
      extractedText,
      targetRole: targetRole || "",
      targetCompany: targetCompany || "",
      jobDescription: jobDescription || "",
      analysis: null,
    });

    return toPublic(resume.toObject());
  },

  async findById(id) {
    const resume = await Resume.findById(id).lean();
    return resume ? toPublic(resume) : null;
  },

  async findByIdWithText(id) {
    const resume = await Resume.findById(id).lean();
    return resume ? toPublic(resume, true) : null;
  },

  async findByUserId(userId) {
    const resumes = await Resume.find({ userId })
      .sort({ createdAt: -1 })
      .lean();

    return resumes.map((resume) => toPublic(resume));
  },

  async updateAnalysis(id, analysis) {
    const resume = await Resume.findByIdAndUpdate(
      id,
      {
        analysis,
        updatedAt: new Date(),
      },
      { new: true }
    ).lean();

    return resume ? toPublic(resume) : null;
  },

  async deleteById(id) {
    const result = await Resume.findByIdAndDelete(id);
    return Boolean(result);
  },
};

function toPublic(resume, includeText = false) {
  const publicResume = {
    id: resume._id.toString(),
    userId: resume.userId,
    fileName: resume.fileName,
    originalName: resume.originalName,
    mimeType: resume.mimeType,
    size: resume.size,
    targetRole: resume.targetRole,
    targetCompany: resume.targetCompany,
    jobDescription: resume.jobDescription,
    analysis: resume.analysis,
    uploadedAt: resume.createdAt,
    updatedAt: resume.updatedAt,
    extractedTextAvailable: Boolean(
      resume.extractedText && resume.extractedText.length > 50
    ),
  };

  if (includeText) {
    publicResume.extractedText = resume.extractedText || "";
  }

  return publicResume;
}

module.exports = ResumeRepository;