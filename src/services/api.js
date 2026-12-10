/**
 * ResumeIQ – Centralized API Service
 * All backend calls go through this file.
 * Set VITE_API_URL in .env to change the base URL.
 */

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// ─── Token Storage ────────────────────────────────────────────────────────────
export const TokenStorage = {
  get: () => localStorage.getItem('resumeiq_token'),
  set: (token) => localStorage.setItem('resumeiq_token', token),
  clear: () => localStorage.removeItem('resumeiq_token'),
};

// ─── Core Fetch Wrapper ───────────────────────────────────────────────────────
async function request(method, path, body = null, isFormData = false) {
  const token = TokenStorage.get();

  const headers = {};
  if (!isFormData) headers['Content-Type'] = 'application/json';
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const options = {
    method,
    headers,
    ...(body ? { body: isFormData ? body : JSON.stringify(body) } : {}),
  };

  const res = await fetch(`${BASE_URL}${path}`, options);
  const data = await res.json();

  if (!res.ok) {
    const error = new Error(data.error || `Request failed (${res.status})`);
    error.status = res.status;
    error.data = data;
    throw error;
  }

  return data;
}

// ─── Auth API ─────────────────────────────────────────────────────────────────
export const AuthAPI = {
  register: (name, email, password) =>
    request('POST', '/auth/register', { name, email, password }),

  login: (email, password) =>
    request('POST', '/auth/login', { email, password }),

  getMe: () => request('GET', '/auth/me'),
};

// ─── Resume API ───────────────────────────────────────────────────────────────
export const ResumeAPI = {
  /**
   * Upload a resume file.
   * @param {File} file – PDF / DOCX / TXT
   * @param {{ targetRole, targetCompany, jobDescription }} meta
   */
  upload: (file, { targetRole = '', targetCompany = '', jobDescription = '' } = {}) => {
    const form = new FormData();
    form.append('resume', file);
    form.append('targetRole', targetRole);
    form.append('targetCompany', targetCompany);
    form.append('jobDescription', jobDescription);
    return request('POST', '/resumes/upload', form, true);
  },

  getAll: () => request('GET', '/resumes'),

  getOne: (id) => request('GET', `/resumes/${id}`),

  delete: (id) => request('DELETE', `/resumes/${id}`),
};

// ─── Analysis API ─────────────────────────────────────────────────────────────
export const AnalysisAPI = {
  /**
   * Analyze a resume.
   * @param {{ resumeId, targetJobRole, targetCompany, jobDescription }} params
   */
  analyze: ({ resumeId, targetJobRole, targetCompany, jobDescription }) =>
    request('POST', '/analysis/analyze', { resumeId, targetJobRole, targetCompany, jobDescription }),

  get: (id) => request('GET', `/analysis/${id}`),

  jobMatch: ({ resumeId, targetJobRole, targetCompany, jobDescription }) =>
    request('POST', '/analysis/job-match', { resumeId, targetJobRole, targetCompany, jobDescription }),

  skillGap: (resumeId) => request('GET', `/analysis/${resumeId}/skill-gap`),

  suggestions: (resumeId, { targetRole, jobDescription } = {}) =>
    request('POST', `/analysis/${resumeId}/suggestions`, { targetRole, jobDescription }),
};

// ─── Dashboard API ────────────────────────────────────────────────────────────
export const DashboardAPI = {
  get: () => request('GET', '/dashboard'),
};
