import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { extractTextFromFile } from '../utils/pdfExtractor';
import { analyzeResumeText } from '../utils/resumeAnalyzer';
import { ResumeAPI, AnalysisAPI, TokenStorage } from '../services/api';
import {
  UploadCloud,
  FileText,
  Briefcase,
  Building,
  Sparkles,
  Check,
  RefreshCw,
  Trash2,
  Lock,
  ArrowRight,
  ShieldCheck,
  Layers,
  Wand2,
  Search,
  Loader2
} from 'lucide-react';

export const UploadPage = () => {
  const { activeResume, setUploadedResume, targetJob, setTargetJob, showToast, user, setUser } = useResume();
  const navigate = useNavigate();

  const [hasFile, setHasFile] = useState(Boolean(activeResume?.name));
  const [fileName, setFileName] = useState(activeResume?.name || 'Resume_Document.pdf');
  const [fileSize, setFileSize] = useState(activeResume?.size || '248 KB');
  const [extractedText, setExtractedText] = useState(activeResume?.rawText || '');
  const [fileObject, setFileObject] = useState(null); // actual File object for backend upload
  const [isExtracting, setIsExtracting] = useState(false);
  const [role, setRole] = useState(targetJob?.role || 'Senior Frontend Engineer / Tech Lead');
  const [company, setCompany] = useState(targetJob?.company || 'Target Employer');
  const [jobDescription, setJobDescription] = useState(targetJob?.description || '');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Analysis parameters checkboxes
  const [params, setParams] = useState({
    atsKeywords: true,
    starMethod: true,
    skillExtraction: true,
  });

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setFileSize(`${Math.max(1, Math.round(file.size / 1024))} KB`);
      setHasFile(true);
      setFileObject(file);
      setIsExtracting(true);
      try {
        const text = await extractTextFromFile(file);
        setExtractedText(text);
        showToast(`Uploaded ${file.name} (Extracted ${text.length} chars)`);
      } catch (err) {
        console.warn('Text extraction fallback:', err);
        setExtractedText(`Resume document: ${file.name}`);
        showToast(`Uploaded ${file.name}`);
      } finally {
        setIsExtracting(false);
      }
    }
  };
  const handleAnalyze = async () => {
    // Ensure user is authenticated
    const token = TokenStorage.get();
    if (!token) {
      showToast('Please log in to analyze your resume.', 'error');
      navigate('/login');
      return;
    }

    if (!fileObject) {
      showToast('No resume file selected.', 'error');
      return;
    }

    setIsAnalyzing(true);
    try {
      // 1. Upload resume to backend
      const uploadResp = await ResumeAPI.upload(fileObject, {
        targetRole: role,
        targetCompany: company,
        jobDescription,
      });
      const resumeId = uploadResp?.resume?.id;
      if (!resumeId) {
        throw new Error('Upload did not return a resume ID');
      }

      // 2. Request backend analysis
      const analysisResp = await AnalysisAPI.analyze({
        resumeId,
        targetJobRole: role,
        targetCompany: company,
        jobDescription,
      });

      if (analysisResp?.analysis) {
        setUploadedResume(analysisResp.analysis);
        showToast('Analysis completed successfully!');
      } else {
        throw new Error('Analysis response missing');
      }
    } catch (err) {
      console.error('Analysis flow error:', err);
      showToast(err.message || 'Failed to analyze resume.', 'error');
    } finally {
      setIsAnalyzing(false);
    }
  };



  return (
    <div className="container-standard animate-fade-in" style={{ maxWidth: '680px', paddingBottom: '3.5rem' }}>
      {/* Precision AI Engine Header Card */}
      <div
        className="card"
        style={{
          background: 'var(--primary-gradient)',
          color: '#FFFFFF',
          padding: '1.5rem',
          marginBottom: '1.25rem',
          boxShadow: 'var(--shadow-hover)',
          border: 'none',
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.25rem 0.65rem', background: 'rgba(255, 255, 255, 0.15)', borderRadius: 'var(--radius-full)', marginBottom: '0.65rem', fontSize: '0.725rem', fontWeight: 700, letterSpacing: '0.04em' }}>
          <Sparkles size={13} />
          PRECISION AI ENGINE
        </div>
        <h1 style={{ fontSize: '1.65rem', color: '#FFFFFF', marginBottom: '0.35rem' }}>
          Upload & Target Analysis
        </h1>
        <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '0.85rem', margin: 0 }}>
          Analyze your resume against specific job requirements with AI
        </p>
      </div>

      {/* Section 1: Source Resume */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileText size={18} color="var(--primary)" />
            <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Source Resume</h3>
          </div>
          <span className="badge badge-success">
            {hasFile ? '1 File Ready' : 'Awaiting File'}
          </span>
        </div>

        {!hasFile ? (
          <label
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2.5rem 1rem',
              border: '2px dashed var(--border-color)',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--slate-50)',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            <input type="file" accept=".pdf,.docx,.txt" onChange={handleFileUpload} style={{ display: 'none' }} />
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
              <UploadCloud size={24} />
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--slate-900)' }}>Tap to upload or drag resume here</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--slate-400)', marginTop: '0.25rem' }}>PDF, DOCX, or TXT up to 15MB</div>
          </label>
        ) : (
          <div style={{ background: 'var(--surface-sub)', borderRadius: 'var(--radius-lg)', padding: '1rem', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.85rem' }}>
              <div style={{ width: 40, height: 40, borderRadius: 8, background: 'var(--danger-subtle)', color: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <FileText size={22} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--slate-900)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {fileName}
                </div>
                <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>
                  {fileSize} • Uploaded just now
                </div>
              </div>
            </div>

            {/* Validation & Parsing Progress */}
            <div style={{ marginBottom: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.3rem' }}>
                <span style={{ fontWeight: 600, color: 'var(--slate-700)' }}>Validation & Parsing</span>
                <span style={{ fontWeight: 700, color: isExtracting ? 'var(--primary)' : 'var(--success-dark)' }}>
                  {isExtracting ? 'Extracting Text...' : '100% Complete'}
                </span>
              </div>
              <div style={{ height: 6, background: 'var(--slate-200)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                <div style={{ width: isExtracting ? '60%' : '100%', height: '100%', background: isExtracting ? 'var(--primary)' : 'var(--success)', transition: 'all 0.3s ease' }}></div>
              </div>
            </div>

            {/* Replace & Remove Actions */}
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
              <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer', margin: 0 }}>
                <input type="file" accept=".pdf,.docx,.txt" onChange={handleFileUpload} style={{ display: 'none' }} />
                <RefreshCw size={14} /> Replace
              </label>
              <button
                type="button"
                className="btn btn-sm"
                style={{ background: 'var(--danger-subtle)', color: 'var(--danger-dark)', border: '1px solid var(--danger-border)' }}
                onClick={() => {
                  setHasFile(false);
                  setFileName('');
                  setExtractedText('');
                  showToast('Resume removed. Please select a file.');
                }}
              >
                <Trash2 size={14} /> Remove
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Section 2: Target Job Context */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Briefcase size={18} color="var(--primary)" />
            <h3 style={{ fontSize: '0.95rem', margin: 0 }}>Target Job Context</h3>
          </div>
          <span className="badge badge-primary">High Impact</span>
        </div>

        <div className="form-group">
          <label className="form-label">
            <span>Target Job Role <span style={{ color: 'var(--danger)' }}>*</span></span>
          </label>
          <div className="input-container">
            <span className="input-icon"><Briefcase size={16} /></span>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Senior Frontend Engineer / Tech Lead"
              className="input-field"
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Target Company (Optional)</label>
          <div className="input-container">
            <span className="input-icon"><Building size={16} /></span>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Stripe, Google, Airbnb, Vercel"
              className="input-field"
            />
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
            <label className="form-label" style={{ margin: 0 }}>Paste Job Description</label>
            <span className="badge badge-neutral" style={{ fontSize: '0.7rem' }}>Recommended</span>
          </div>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            rows={5}
            placeholder="Paste requirements, tech stack keywords, and qualification bullet points..."
            className="textarea-field"
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.725rem', color: 'var(--slate-500)', marginTop: '0.35rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--success-dark)', fontWeight: 600 }}>
              <Check size={13} /> {jobDescription.length > 50 ? 'Rich context captured' : 'Awaiting job description'}
            </span>
            <span>{jobDescription.length.toLocaleString()} / 5,000 characters</span>
          </div>
        </div>
      </div>

      {/* Section 3: Analysis Parameters */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.5rem', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <span style={{ fontWeight: 700, fontSize: '0.875rem' }}>Analysis Parameters</span>
          <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>All Selected</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div
            style={{
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              background: 'var(--surface-sub)',
              border: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
            }}
            onClick={() => setParams({ ...params, atsKeywords: !params.atsKeywords })}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Search size={15} />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.825rem' }}>Deep ATS Keyword Audit</div>
                <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>Match frequency, semantic syns & gaps</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={params.atsKeywords}
              onChange={() => {}}
              style={{ width: 18, height: 18, accentColor: 'var(--primary)' }}
            />
          </div>

          <div
            style={{
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              background: 'var(--surface-sub)',
              border: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
            }}
            onClick={() => setParams({ ...params, starMethod: !params.starMethod })}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Wand2 size={15} />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.825rem' }}>Executive STAR-Method Bullet Check</div>
                <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>Metrics, action verbs & quantifiable results</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={params.starMethod}
              onChange={() => {}}
              style={{ width: 18, height: 18, accentColor: 'var(--primary)' }}
            />
          </div>

          <div
            style={{
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              background: 'var(--surface-sub)',
              border: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
            }}
            onClick={() => setParams({ ...params, skillExtraction: !params.skillExtraction })}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Layers size={15} />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.825rem' }}>Hard vs Soft Skill Extraction</div>
                <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)' }}>Categorized taxonomy matching target role</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={params.skillExtraction}
              onChange={() => {}}
              style={{ width: 18, height: 18, accentColor: 'var(--primary)' }}
            />
          </div>
        </div>
      </div>

      {/* Submit Action */}
      <button
        type="button"
        className="btn btn-primary btn-block btn-lg"
        onClick={handleAnalyze}
        disabled={isAnalyzing || isExtracting || !hasFile}
        style={{ boxShadow: '0 8px 24px rgba(79, 70, 229, 0.35)' }}
      >
        <Sparkles size={18} />
        {isAnalyzing ? 'Running Neural ATS Audit...' : 'Analyze Resume with AI (1 Credit)'}
      </button>

      <div style={{ textAlign: 'center', marginTop: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--slate-500)' }}>
        <Lock size={13} color="var(--success-dark)" />
        <span>Encrypted in-transit & zero-retention guarantee</span>
      </div>
    </div>
  );
};
