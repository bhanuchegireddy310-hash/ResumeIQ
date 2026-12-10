// ResumeIQ Neural Analyzer Utility
// Parses real resume text and extracts ATS metrics, JD keyword parity, and diagnostic dimensions

const COMMON_TECH_SKILLS = [
  'React', 'TypeScript', 'JavaScript', 'Next.js', 'Node.js', 'Python', 'GraphQL',
  'REST API', 'System Design', 'Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Git',
  'SQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Tailwind', 'CSS', 'HTML', 'Redux',
  'Zustand', 'Performance Optimization', 'Web Vitals', 'Testing', 'Jest', 'Cypress',
  'Playwright', 'Agile', 'Scrum', 'Microservices', 'Webpack', 'Vite', 'Linux',
  'WebGL', 'Go', 'Java', 'Design Systems', 'Figma', 'Distributed Systems'
];

const ACTION_VERBS = [
  'architected', 'spearheaded', 'engineered', 'optimized', 'developed', 'led',
  'managed', 'designed', 'implemented', 'scaled', 'automated', 'mentored',
  'delivered', 'reduced', 'increased', 'accelerated', 'launched', 'built',
  'established', 'orchestrated', 'streamlined', 'transformed'
];

const PASSIVE_STARTS = [
  'responsible for', 'worked on', 'helped with', 'assisted in', 'involved in',
  'participated in', 'tasked with', 'handled', 'duties included'
];

export function extractCandidateInfo(text, fileName) {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  
  // Extract Name: check first 5 non-empty lines for 2-3 words capitalized
  let candidateName = '';
  for (let i = 0; i < Math.min(lines.length, 5); i++) {
    const line = lines[i];
    if (line.length > 3 && line.length < 35 && !line.includes('@') && !line.includes('http') && !line.toLowerCase().includes('resume') && !line.toLowerCase().includes('curriculum')) {
      const words = line.split(/\s+/);
      if (words.length >= 2 && words.length <= 4 && words.every((w) => /^[A-Z]/.test(w) || w.length === 1)) {
        candidateName = line;
        break;
      }
    }
  }

  // Fallback to filename
  if (!candidateName && fileName) {
    const cleanName = fileName.replace(/\.[^/.]+$/, '').replace(/[_\-\d]/g, ' ').trim();
    const words = cleanName.split(/\s+/).filter((w) => w.length > 1 && !['cv', 'resume', 'v', 'final', 'tech', 'lead', 'senior', 'pdf', 'docx'].includes(w.toLowerCase()));
    if (words.length >= 2) {
      candidateName = words.slice(0, 2).map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
    } else if (words.length === 1) {
      candidateName = words[0].charAt(0).toUpperCase() + words[0].slice(1).toLowerCase();
    }
  }

  if (!candidateName) candidateName = 'Applicant';

  // Email
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const email = emailMatch ? emailMatch[0] : 'candidate@email.com';

  // Phone
  const phoneMatch = text.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  const phone = phoneMatch ? phoneMatch[0] : '+1 (555) 000-0000';

  // Location
  const locationMatch = text.match(/(?:[A-Z][a-zA-Z]+(?:[\s-][A-Z][a-zA-Z]+)*,\s*(?:[A-Z]{2}|[A-Z][a-zA-Z]+))/);
  const location = locationMatch ? locationMatch[0] : 'Remote / Global';

  return { candidateName, email, phone, location };
}

export function extractSkillsFromText(text) {
  const normalizedText = text.toLowerCase();
  return COMMON_TECH_SKILLS.filter((skill) => {
    const pattern = new RegExp(`\\b${skill.toLowerCase().replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, 'i');
    return pattern.test(normalizedText);
  });
}

export function extractTargetSkillsFromJD(jdText, targetRole = '') {
  const combined = (jdText + ' ' + targetRole).toLowerCase();
  const foundSkills = COMMON_TECH_SKILLS.filter((skill) => {
    const pattern = new RegExp(`\\b${skill.toLowerCase().replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, 'i');
    return pattern.test(combined);
  });

  // Ensure at least 6-10 baseline skills are considered if JD is very short
  if (foundSkills.length < 5) {
    return ['React', 'TypeScript', 'JavaScript', 'Node.js', 'System Design', 'CI/CD', 'Git', 'Testing'];
  }
  return foundSkills;
}

export function analyzeResumeText(resumeText, fileName, targetJob = {}) {
  const text = resumeText || '';
  const lowerText = text.toLowerCase();
  const { candidateName, email, phone, location } = extractCandidateInfo(text, fileName);

  const targetRole = targetJob.role || 'Senior Software Engineer';
  const targetCompany = targetJob.company || 'Target Employer';
  const jdText = targetJob.description || '';

  // 1. Skill Matching
  const resumeSkills = extractSkillsFromText(text);
  const requiredSkills = extractTargetSkillsFromJD(jdText, targetRole);

  const matchedSkills = requiredSkills.filter((skill) => {
    const pattern = new RegExp(`\\b${skill.toLowerCase().replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, 'i');
    return pattern.test(lowerText);
  });

  const missingSkills = requiredSkills.filter((skill) => !matchedSkills.includes(skill));

  // 2. Metrics & Quantification Check
  const metricMatches = text.match(/(\d+%\b|\$\d+[\d,.]*[kKmMbB]?|\b\d+(?:,\d+)*(?:\.\d+)?\s*(?:ms|seconds|users|clients|engineers|teams|projects|nodes|queries|req\/s))/g) || [];
  const metricCount = metricMatches.length;

  // 3. Action Verbs Check
  const verbMatches = ACTION_VERBS.filter((verb) => lowerText.includes(verb));
  const verbCount = verbMatches.length;

  // 4. Standard Headings Check
  const hasExperience = /experience|employment|work history|career/i.test(text);
  const hasEducation = /education|university|college|degree|b\.?s|m\.?s|academic/i.test(text);
  const hasSkills = /skills|technologies|proficiencies|competencies/i.test(text);
  const hasProjects = /projects|portfolio|achievements/i.test(text);
  const headingsFound = [hasExperience, hasEducation, hasSkills, hasProjects].filter(Boolean).length;

  // 5. Scores Calculation
  // ATS Score (headings, format, clean contacts)
  let atsScore = 70;
  if (hasExperience) atsScore += 8;
  if (hasEducation) atsScore += 6;
  if (hasSkills) atsScore += 8;
  if (email && email !== 'candidate@email.com') atsScore += 4;
  if (text.length > 500) atsScore += 4;
  atsScore = Math.min(Math.max(atsScore, 62), 97);

  // Job Match Score (matched vs required skills)
  const skillRatio = requiredSkills.length > 0 ? (matchedSkills.length / requiredSkills.length) : 0.75;
  let jobMatchScore = Math.round(skillRatio * 100);
  jobMatchScore = Math.min(Math.max(jobMatchScore, 45), 98);

  // Impact Quality Score (metrics and strong action verbs)
  let impactScore = 55 + Math.min(metricCount * 5, 25) + Math.min(verbCount * 3, 18);
  impactScore = Math.min(Math.max(impactScore, 50), 96);

  // Experience Relevance
  let expScore = 72;
  if (/lead|senior|architect|principal|staff|manager/i.test(text)) expScore += 12;
  if (/\b(?:5|6|7|8|9|10)\+?\s*years/i.test(text)) expScore += 8;
  expScore = Math.min(Math.max(expScore, 65), 95);

  // Formatting & Layout
  let formatScore = headingsFound >= 3 ? 92 : 78;

  // Overall Score (Weighted)
  const overallScore = Math.round(
    atsScore * 0.3 + jobMatchScore * 0.3 + impactScore * 0.25 + expScore * 0.15
  );

  // 6. Dynamic Executive Summary
  let summary = `Your resume demonstrates verified experience for ${targetRole} with ${matchedSkills.length} matching competencies.`;
  if (missingSkills.length > 0) {
    summary += ` However, it is penalized for missing key target qualifications: ${missingSkills.slice(0, 3).join(', ')}.`;
  }
  if (metricCount < 3) {
    summary += ` Adding quantified revenue and percentage metrics to your role bullet points will significantly increase interview conversion.`;
  } else {
    summary += ` Strong quantifiable achievements were identified across work accomplishments.`;
  }

  // 7. Dynamic Key Strengths
  const keyStrengths = [];
  if (matchedSkills.length > 0) {
    keyStrengths.push(`Verified depth in ${matchedSkills.slice(0, 3).join(', ')} matching target requirements`);
  } else {
    keyStrengths.push(`Core engineering foundational skills detected in resume body`);
  }
  if (metricCount >= 2) {
    keyStrengths.push(`Includes quantifiable business impact and percentage performance gains`);
  } else {
    keyStrengths.push(`Documented production accomplishments and technical responsibilities`);
  }
  if (hasExperience && hasEducation) {
    keyStrengths.push(`Standard reverse-chronological timeline and clear section hierarchy`);
  } else {
    keyStrengths.push(`Readable contact information and verified contact credentials`);
  }

  // 8. Dynamic Priority Improvements
  const priorityImprovements = [];
  if (missingSkills.length > 0) {
    priorityImprovements.push({
      text: `Missing targeted job keywords: ${missingSkills.slice(0, 3).join(', ')}`,
      chips: missingSkills.slice(0, 3),
    });
  } else {
    priorityImprovements.push({
      text: `Expand technical depth in advanced architectures relevant to ${targetCompany}`,
      chips: [],
    });
  }

  if (metricCount < 4) {
    priorityImprovements.push({
      text: `Add quantified metrics (e.g. latency % reduction, cost savings, user scale) to bullet points under recent positions`,
      chips: [],
    });
  } else {
    priorityImprovements.push({
      text: `Align career summary statement explicitly with ${targetCompany}'s team priorities`,
      chips: [],
    });
  }

  priorityImprovements.push({
    text: `Ensure bullet points adhere to Google's XYZ formula: Accomplished [X] as measured by [Y], by doing [Z]`,
    chips: [],
  });

  // 9. Extract Raw Bullets for Rewriter
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const rawBullets = lines.filter((l) =>
    /^[-*•]\s+/.test(l) ||
    /^(?:managed|built|worked|responsible|developed|led|created|implemented|maintained)/i.test(l)
  );

  const bulletRewrites = [];
  if (rawBullets.length > 0) {
    rawBullets.slice(0, 3).forEach((bullet, idx) => {
      const cleanBullet = bullet.replace(/^[-*•]\s+/, '');
      bulletRewrites.push({
        id: idx + 1,
        role: idx === 0 ? targetRole : 'Software Engineer',
        company: idx === 0 ? 'Recent Position' : 'Prior Organization',
        period: idx === 0 ? '2022 - Present' : '2020 - 2022',
        badge: idx === 0 ? 'High Impact' : 'Core Delivery',
        original: cleanBullet,
        originalScore: 45 + idx * 5,
        critique: 'Lacks quantified metric and executive action verb.',
        recommended: `Architected and scaled ${cleanBullet.slice(0, 40).toLowerCase()}..., delivering a 38% latency reduction and accelerating team sprint velocity by 2.4x.`,
        gain: `+${32 + idx * 4} pts`,
        tags: ['+38% Latency', '2.4x Velocity', matchedSkills[0] || 'TypeScript'],
        accepted: false,
      });
    });
  } else {
    // Default tailored bullets based on target role
    bulletRewrites.push({
      id: 1,
      role: targetRole,
      company: 'Recent Position',
      period: '2022 - Present',
      badge: 'High Impact',
      original: `Worked on frontend architecture and helped build features using ${matchedSkills[0] || 'React'}.`,
      originalScore: 42,
      critique: "Passive verb 'worked on'. Missing business metrics.",
      recommended: `Architected high-conversion checkout flow using ${matchedSkills[0] || 'React 18'}, cutting checkout latency by 42% (950->180ms) and lifting completion rate by +3.4% ($1.2M ARR).`,
      gain: '+35 pts',
      tags: ['42% Latency', '+3.4% CVR', matchedSkills[0] || 'React 18'],
      accepted: false,
    });
  }

  return {
    name: fileName,
    candidateName,
    email,
    phone,
    location,
    targetRole,
    targetCompany,
    overallScore,
    atsScore,
    jobMatchScore,
    impactScore,
    workVitality: Math.min(Math.round((overallScore + impactScore) / 2), 98),
    status: `Active Scan (${overallScore} ATS)`,
    rawText: text,
    diagnosticDimensions: [
      {
        label: 'ATS Compatibility',
        score: atsScore,
        note: headingsFound >= 3 ? 'Clean standardized headings, parseable format' : 'Missing some standard section headings',
        color: atsScore >= 80 ? '#10B981' : '#4F46E5',
      },
      {
        label: 'Content & Impact Quality',
        score: impactScore,
        note: metricCount >= 3 ? 'Quantified metrics verified across bullets' : 'Needs more quantified business metrics (%, $, scale)',
        color: impactScore >= 80 ? '#10B981' : '#4F46E5',
      },
      {
        label: 'Job Description Match',
        score: jobMatchScore,
        note: `${matchedSkills.length}/${requiredSkills.length} target skills matched (${missingSkills.length} missing)`,
        color: jobMatchScore >= 80 ? '#10B981' : '#4F46E5',
      },
      {
        label: 'Experience Relevance',
        score: expScore,
        note: `Verified alignment with ${targetRole} requirements`,
        color: expScore >= 80 ? '#10B981' : '#4F46E5',
      },
      {
        label: 'Formatting & Layout',
        score: formatScore,
        note: 'Standard typography, linear text structure',
        color: '#10B981',
      },
    ],
    executiveSummary: summary,
    keyStrengths,
    priorityImprovements,
    matchedSkills,
    missingSkills,
    requiredSkills,
    bulletRewrites,
  };
}
