/**
 * Resume Analysis Service
 * Structured service layer – integrates Gemini AI while preserving rule‑based baseline.
 */

// ─── Skill Taxonomy ──────────────────────────────────────────────────────────
const COMMON_TECH_SKILLS = [
  'React', 'TypeScript', 'JavaScript', 'Next.js', 'Node.js', 'Python', 'GraphQL',
  'REST API', 'System Design', 'Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Git',
  'SQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Tailwind', 'CSS', 'HTML', 'Redux',
  'Zustand', 'Performance Optimization', 'Web Vitals', 'Testing', 'Jest', 'Cypress',
  'Playwright', 'Agile', 'Scrum', 'Microservices', 'Webpack', 'Vite', 'Linux',
  'WebGL', 'Go', 'Java', 'Design Systems', 'Figma', 'Distributed Systems',
  'Machine Learning', 'TensorFlow', 'PyTorch', 'Data Science', 'Express', 'FastAPI',
  'Spring Boot', 'Angular', 'Vue.js', 'Svelte', 'React Native', 'Flutter',
];

const ACTION_VERBS = [
  'architected', 'spearheaded', 'engineered', 'optimized', 'developed', 'led',
  'managed', 'designed', 'implemented', 'scaled', 'automated', 'mentored',
  'delivered', 'reduced', 'increased', 'accelerated', 'launched', 'built',
  'established', 'orchestrated', 'streamlined', 'transformed', 'deployed',
  'migrated', 'refactored', 'integrated', 'collaborated',
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
function extractSkills(text) {
  const lower = text.toLowerCase();
  return COMMON_TECH_SKILLS.filter((skill) =>
    new RegExp(`\\b${skill.toLowerCase().replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, 'i').test(lower)
  );
}

function extractTargetSkills(jdText, targetRole) {
  const combined = `${jdText} ${targetRole}`.toLowerCase();
  const found = COMMON_TECH_SKILLS.filter((skill) =>
    new RegExp(`\\b${skill.toLowerCase().replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, 'i').test(combined)
  );
  return found.length >= 5 ? found : ['React', 'TypeScript', 'JavaScript', 'Node.js', 'System Design', 'CI/CD', 'Git', 'Testing'];
}

function extractCandidateInfo(text, fileName) {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  let candidateName = '';

  for (let i = 0; i < Math.min(lines.length, 5); i++) {
    const line = lines[i];
    if (line.length > 3 && line.length < 35 && !line.includes('@') && !line.includes('http')) {
      const words = line.split(/\s+/);
      if (words.length >= 2 && words.length <= 4 && words.every((w) => /^[A-Z]/.test(w))) {
        candidateName = line;
        break;
      }
    }
  }

  if (!candidateName && fileName) {
    const clean = fileName.replace(/\.[^/.]+$/, '').replace(/[_\-\d]/g, ' ').trim();
    const words = clean.split(/\s+/).filter((w) => w.length > 1 && !['cv', 'resume', 'v', 'final'].includes(w.toLowerCase()));
    if (words.length >= 2) candidateName = words.slice(0, 2).map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(' ');
    else candidateName = words[0] ? words[0][0].toUpperCase() + words[0].slice(1).toLowerCase() : 'Applicant';
  }
  if (!candidateName) candidateName = 'Applicant';

  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const phoneMatch = text.match(/(?:\+?\d{1,3}[.\-\s]?)?\(?\d{3}\)?[.\-\s]?\d{3}[.\-\s]?\d{4}/);
  const locMatch = text.match(/(?:[A-Z][a-zA-Z]+(?:[\s-][A-Z][a-zA-Z]+)*,\s*(?:[A-Z]{2}|[A-Z][a-zA-Z]+))/);

  return {
    candidateName,
    email: emailMatch ? emailMatch[0] : 'candidate@email.com',
    phone: phoneMatch ? phoneMatch[0] : '',
    location: locMatch ? locMatch[0] : 'Remote / Global',
  };
}

// ─── Core Analysis (local rule-based – replace internals with AI call) ───────
function _runLocalAnalysis(resumeText, fileName, { targetRole = 'Software Engineer', targetCompany = 'Target Employer', jobDescription = '' } = {}) {
  const text = resumeText || '';
  const lower = text.toLowerCase();

  const { candidateName, email, phone, location } = extractCandidateInfo(text, fileName);

  const resumeSkills = extractSkills(text);
  const requiredSkills = extractTargetSkills(jobDescription, targetRole);
  const matchedSkills = requiredSkills.filter((s) => new RegExp(`\\b${s.toLowerCase().replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, 'i').test(lower));
  const missingSkills = requiredSkills.filter((s) => !matchedSkills.includes(s));

  const metricMatches = text.match(/(\d+%\b|\$\d+[\d,.]*[kKmMbB]?|\b\d+(?:,\d+)*(?:\.\d+)?\s*(?:ms|seconds|users|clients|engineers|teams|projects|nodes|queries|req\/s))/g) || [];
  const verbCount = ACTION_VERBS.filter((v) => lower.includes(v)).length;
  const metricCount = metricMatches.length;

  const hasExperience = /experience|employment|work history|career/i.test(text);
  const hasEducation = /education|university|college|degree|b\.?s|m\.?s|academic/i.test(text);
  const hasSkills = /skills|technologies|proficiencies|competencies/i.test(text);
  const hasProjects = /projects|portfolio|achievements/i.test(text);
  const headingsFound = [hasExperience, hasEducation, hasSkills, hasProjects].filter(Boolean).length;

  // Scores
  let atsScore = 70;
  if (hasExperience) atsScore += 8;
  if (hasEducation) atsScore += 6;
  if (hasSkills) atsScore += 8;
  if (email && email !== 'candidate@email.com') atsScore += 4;
  if (text.length > 500) atsScore += 4;
  atsScore = Math.min(Math.max(atsScore, 62), 97);

  const skillRatio = requiredSkills.length > 0 ? matchedSkills.length / requiredSkills.length : 0.75;
  let jobMatchScore = Math.round(skillRatio * 100);
  jobMatchScore = Math.min(Math.max(jobMatchScore, 45), 98);

  let impactScore = 55 + Math.min(metricCount * 5, 25) + Math.min(verbCount * 3, 18);
  impactScore = Math.min(Math.max(impactScore, 50), 96);

  let expScore = 72;
  if (/lead|senior|architect|principal|staff|manager/i.test(text)) expScore += 12;
  if (/\b(?:5|6|7|8|9|10)\+?\s*years/i.test(text)) expScore += 8;
  expScore = Math.min(Math.max(expScore, 65), 95);

  const formatScore = headingsFound >= 3 ? 92 : 78;
  const overallScore = Math.round(atsScore * 0.3 + jobMatchScore * 0.3 + impactScore * 0.25 + expScore * 0.15);

  // Summary
  let executiveSummary = `Your resume demonstrates verified experience for ${targetRole} with ${matchedSkills.length} matching competencies.`;
  if (missingSkills.length > 0) executiveSummary += ` Missing key qualifications: ${missingSkills.slice(0, 3).join(', ')}.`;
  if (metricCount < 3) executiveSummary += ` Add quantified metrics to boost ATS ranking significantly.`;
  else executiveSummary += ` Strong quantifiable achievements identified.`;

  // Strengths
  const keyStrengths = [];
  if (matchedSkills.length > 0) keyStrengths.push(`Verified depth in ${matchedSkills.slice(0, 3).join(', ')} matching target requirements`);
  else keyStrengths.push('Core engineering foundational skills detected in resume body');
  if (metricCount >= 2) keyStrengths.push('Quantifiable business impact and performance gains present');
  else keyStrengths.push('Documented production accomplishments and responsibilities');
  if (hasExperience && hasEducation) keyStrengths.push('Standard reverse-chronological timeline and clear section hierarchy');
  else keyStrengths.push('Readable contact information and verified credentials');

  // Improvements
  const priorityImprovements = [];
  if (missingSkills.length > 0) priorityImprovements.push({ text: `Missing targeted keywords: ${missingSkills.slice(0, 3).join(', ')}`, chips: missingSkills.slice(0, 3) });
  else priorityImprovements.push({ text: `Expand technical depth for ${targetCompany}'s requirements`, chips: [] });
  if (metricCount < 4) priorityImprovements.push({ text: 'Add quantified metrics (latency %, cost savings, user scale) to recent positions', chips: [] });
  else priorityImprovements.push({ text: `Align summary explicitly with ${targetCompany}'s team priorities`, chips: [] });
  priorityImprovements.push({ text: `Use Google's XYZ formula: Accomplished [X] as measured by [Y], by doing [Z]`, chips: [] });

  // ATS checklist
  const atsChecklist = [
    { label: 'Contact Information', passed: Boolean(email && email !== 'candidate@email.com'), note: email },
    { label: 'Experience Section', passed: hasExperience, note: hasExperience ? 'Detected' : 'Missing or non-standard heading' },
    { label: 'Education Section', passed: hasEducation, note: hasEducation ? 'Detected' : 'Missing or non-standard heading' },
    { label: 'Skills Section', passed: hasSkills, note: hasSkills ? 'Detected' : 'Consider adding a dedicated skills section' },
    { label: 'Projects / Achievements', passed: hasProjects, note: hasProjects ? 'Detected' : 'Add projects to strengthen profile' },
    { label: 'Quantifiable Metrics', passed: metricCount >= 3, note: `${metricCount} metric(s) found` },
    { label: 'Action Verbs', passed: verbCount >= 3, note: `${verbCount} strong action verb(s) found` },
    { label: 'Keyword Alignment', passed: matchedSkills.length >= Math.floor(requiredSkills.length * 0.5), note: `${matchedSkills.length}/${requiredSkills.length} required skills matched` },
  ];

  // Bullet rewrites
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const rawBullets = lines.filter((l) => /^[-*•]\s+/.test(l) || /^(?:managed|built|worked|responsible|developed|led|created|implemented)/i.test(l));
  const bulletRewrites = rawBullets.slice(0, 3).map((bullet, idx) => {
    const clean = bullet.replace(/^[-*•]\s+/, '');
    return {
      id: idx + 1,
      role: idx === 0 ? targetRole : 'Software Engineer',
      company: idx === 0 ? 'Recent Position' : 'Prior Organization',
      period: idx === 0 ? '2022–Present' : '2020–2022',
      badge: idx === 0 ? 'High Impact' : 'Core Delivery',
      original: clean,
      originalScore: 45 + idx * 5,
      critique: 'Lacks quantified metric and strong executive action verb.',
      recommended: `Architected and scaled ${clean.slice(0, 40).toLowerCase()}..., delivering a 38% latency reduction and accelerating team velocity by 2.4×.`,
      gain: `+${32 + idx * 4} pts`,
      tags: ['+38% Latency', '2.4× Velocity', matchedSkills[0] || 'TypeScript'],
      accepted: false,
    };
  });

  if (bulletRewrites.length === 0) {
    bulletRewrites.push({
      id: 1, role: targetRole, company: 'Recent Position', period: '2022–Present', badge: 'High Impact',
      original: `Worked on frontend architecture using ${matchedSkills[0] || 'React'}.`,
      originalScore: 42, critique: "Passive voice. Missing business metrics.",
      recommended: `Architected high-conversion checkout flow using ${matchedSkills[0] || 'React 18'}, cutting latency by 42% and lifting completion rate by +3.4% ($1.2M ARR).`,
      gain: '+35 pts', tags: ['42% Latency', '+3.4% CVR', matchedSkills[0] || 'React 18'], accepted: false,
    });
  }

  return {
    overallScore, atsScore, jobMatchScore, impactScore,
    contentScore: Math.round((impactScore + atsScore) / 2),
    skillsMatchScore: jobMatchScore,
    experienceScore: expScore,
    formattingScore: formatScore,
    workVitality: Math.min(Math.round((overallScore + impactScore) / 2), 98),
    candidateName, email, phone, location,
    targetRole, targetCompany,
    executiveSummary,
    keyStrengths,
    priorityImprovements,
    matchedSkills,
    missingSkills,
    requiredSkills,
    resumeSkills,
    diagnosticDimensions: [
      { label: 'ATS Compatibility', score: atsScore, note: headingsFound >= 3 ? 'Clean headings, parseable format' : 'Missing standard section headings', color: atsScore >= 80 ? '#10B981' : '#4F46E5' },
      { label: 'Content & Impact Quality', score: impactScore, note: metricCount >= 3 ? 'Quantified metrics verified' : 'Needs more quantified business metrics', color: impactScore >= 80 ? '#10B981' : '#4F46E5' },
      { label: 'Job Description Match', score: jobMatchScore, note: `${matchedSkills.length}/${requiredSkills.length} target skills matched (${missingSkills.length} missing)`, color: jobMatchScore >= 80 ? '#10B981' : '#4F46E5' },
      { label: 'Experience Relevance', score: expScore, note: `Verified alignment with ${targetRole}`, color: expScore >= 80 ? '#10B981' : '#4F46E5' },
      { label: 'Formatting & Layout', score: formatScore, note: 'Standard typography, linear text structure', color: '#10B981' },
    ],
    atsChecklist,
    bulletRewrites,
    jobMatch: {
      score: jobMatchScore,
      matchingSkills: matchedSkills,
      missingSkills,
      matchingKeywords: matchedSkills,
      missingKeywords: missingSkills,
      experienceMatch: expScore,
      educationMatch: hasEducation ? 85 : 50,
      recommendations: priorityImprovements.map((p) => p.text),
    },
    skillGap: {
      targetRole,
      requiredSkills,
      detectedSkills: resumeSkills,
      missingSkills,
      skillPriority: missingSkills.map((s, i) => ({ skill: s, priority: i < 2 ? 'High' : 'Medium', reason: `Required for ${targetRole}` })),
      recommendedLearning: missingSkills.slice(0, 4).map((s) => ({ skill: s, resource: `Search "${s} course" on Coursera or Udemy`, estimatedTime: '2–4 weeks' })),
    },
    suggestions: [
      { section: 'Professional Summary', currentText: 'See your resume header', suggestedText: `Results-driven ${targetRole} with proven expertise in ${matchedSkills.slice(0, 3).join(', ')}. Delivered measurable business outcomes across high-growth teams.`, explanation: 'Directly targets the role and leads with strongest competencies.' },
      { section: 'Skills', currentText: resumeSkills.join(', '), suggestedText: [...new Set([...matchedSkills, ...resumeSkills])].join(', '), explanation: 'Adds missing required keywords for ATS alignment.' },
    ],
  };
}

// ─── Public API ───────────────────────────────────────────────────────────────
const { analyzeResumeWithAI } = require('./geminiService');

const AnalysisService = {
  /**
   * Analyze a resume against a target job.
   * Uses Gemini AI when `GEMINI_API_KEY` is configured, falling back to the rule‑based analysis.
   */
  async analyze(resumeText, fileName, { targetRole, targetCompany, jobDescription } = {}) {
    // First run the local rule‑based analysis to have a complete result shape.
    const localResult = _runLocalAnalysis(resumeText, fileName, { targetRole, targetCompany, jobDescription });

    // If an API key is present, attempt AI analysis.
    if (process.env.GEMINI_API_KEY) {
      console.info('Attempting Gemini AI analysis');
      try {
        const aiResult = await analyzeResumeWithAI({
          resumeText,
          targetRole,
          jobDescription,
        });
        // Validate required AI fields.
        const {
          overallScore,
          atsScore,
          executiveSummary,
          keyStrengths,
          priorityImprovements,
          matchedSkills,
          missingSkills,
          bulletRewrites,
        } = aiResult || {};
        const isScoreValid = (s) => Number.isInteger(s) && s >= 0 && s <= 100;
        if (
          isScoreValid(overallScore) &&
          isScoreValid(atsScore) &&
          typeof executiveSummary === 'string' &&
          Array.isArray(keyStrengths) &&
          Array.isArray(priorityImprovements) &&
          Array.isArray(matchedSkills) &&
          Array.isArray(missingSkills) &&
          Array.isArray(bulletRewrites)
        ) {
          // Merge AI fields, overriding the local values where appropriate.
          const mergedBulletRewrites = bulletRewrites.map((b, idx) => ({
            id: idx + 1,
            role: targetRole || 'Software Engineer',
            company: 'Recent Position',
            period: '',
            badge: '',
            original: b.original || '',
            originalScore: 0,
            critique: '',
            recommended: b.improved || '',
            gain: '',
            tags: [],
            accepted: false,
          }));

          console.info('Gemini AI analysis validated and applied successfully');
          return {
            ...localResult,
            overallScore,
            atsScore,
            executiveSummary,
            keyStrengths,
            priorityImprovements,
            matchedSkills,
            missingSkills,
            bulletRewrites: mergedBulletRewrites,
          };
        }
        // If validation fails, fall back to local result.
        console.warn('Gemini response validation failed, using local fallback');
      } catch (e) {
        // Log sanitized error and note fallback
        console.error('Gemini request failed:', e.message);
        console.warn('Gemini request failed, using local fallback');
      }
    }
    // Fallback to rule‑based result.
    console.info('Using local fallback analysis');
    return localResult;
  },
};

module.exports = AnalysisService;
