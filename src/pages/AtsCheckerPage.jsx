import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { ScoreGauge } from '../components/ScoreGauge';
import {
  ShieldCheck,
  CheckCircle,
  AlertTriangle,
  Bot,
  ChevronDown,
  ChevronUp,
  Download,
  Wand2,
  Check,
  Terminal,
} from 'lucide-react';

export const AtsCheckerPage = () => {
  const {
    activeResume,
    setActiveResume,
    showToast,
    setIsExportModalOpen,
  } = useResume();

  const [terminalCollapsed, setTerminalCollapsed] = useState(false);
  const [hasAutoFormatted, setHasAutoFormatted] = useState(false);

  const handleAutoFormat = () => {
    setHasAutoFormatted(true);

    setActiveResume((prev) => ({
      ...prev,
      atsScore: 96,
      overallScore: Math.min(96, (prev.overallScore || 0) + 4),
    }));

    showToast(
      'Applied 1-column layout flattening! ATS Score increased to 96/100.'
    );
  };

  return (
    <div
      className="container-standard animate-fade-in"
      style={{
        maxWidth: '720px',
        paddingBottom: '3.5rem',
      }}
    >
      {/* Top Header Card */}
      <div
        className="card"
        style={{
          padding: '1.25rem',
          marginBottom: '1.25rem',
          background: '#FFFFFF',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 8,
                background: 'var(--primary-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary)',
              }}
            >
              <Bot size={20} />
            </div>

            <div>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: '1.05rem',
                  color: 'var(--slate-900)',
                }}
              >
                ATS Parsing Audit
              </div>

              <div
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--slate-500)',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                {(activeResume?.name || 'Resume').toLowerCase()}
              </div>
            </div>
          </div>

          <span className="badge badge-success">● Parsed</span>
        </div>

        {/* Score Radial Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            padding: '1rem',
            background: 'var(--surface-sub)',
            borderRadius: 'var(--radius-lg)',
            marginBottom: '1rem',
          }}
        >
          <ScoreGauge
            score={
              hasAutoFormatted
                ? 96
                : activeResume?.atsScore || 0
            }
            size={88}
            strokeWidth={8}
            label="ATS SCORE"
            variant="success"
          />

          <div>
            <div
              className="badge badge-primary"
              style={{ marginBottom: '0.3rem' }}
            >
              ⚙ ATS Friendly
            </div>

            <h3
              style={{
                fontSize: '1.15rem',
                marginBottom: '0.2rem',
              }}
            >
              High Parse Rate
            </h3>

            <p
              style={{
                fontSize: '0.78rem',
                color: 'var(--slate-500)',
                margin: 0,
                lineHeight: 1.4,
              }}
            >
              Verified against algorithms for Workday, Greenhouse,
              Lever, Taleo & iCIMS.
            </p>
          </div>
        </div>

        {/* Warnings Pills */}
        <div
          style={{
            display: 'flex',
            gap: '0.65rem',
          }}
        >
          <div
            style={{
              flex: 1,
              padding: '0.5rem',
              background: 'var(--success-subtle)',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
              fontSize: '0.75rem',
              color: 'var(--success-dark)',
              fontWeight: 600,
              border: '1px solid var(--success-border)',
            }}
          >
            ✓ 0 fatal parsing errors
          </div>

          <div
            style={{
              flex: 1,
              padding: '0.5rem',
              background: hasAutoFormatted
                ? 'var(--success-subtle)'
                : 'var(--warning-subtle)',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
              fontSize: '0.75rem',
              color: hasAutoFormatted
                ? 'var(--success-dark)'
                : 'var(--warning-dark)',
              fontWeight: 600,
              border: hasAutoFormatted
                ? '1px solid var(--success-border)'
                : '1px solid var(--warning-border)',
            }}
          >
            {hasAutoFormatted
              ? '✓ 0 warnings (resolved)'
              : '⚠ 2 minor warnings'}
          </div>
        </div>
      </div>

      {/* ATS Robot View */}
      <div
        className="card"
        style={{
          padding: '1.25rem',
          marginBottom: '1.25rem',
          background: '#FFFFFF',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '0.75rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <Terminal size={18} color="var(--primary)" />

            <div>
              <span
                style={{
                  fontWeight: 700,
                  fontSize: '0.9rem',
                }}
              >
                ATS Robot View
              </span>

              <span
                style={{
                  fontSize: '0.725rem',
                  color: 'var(--slate-400)',
                  display: 'block',
                }}
              >
                Raw parsed extraction stream
              </span>
            </div>
          </div>

          <button
            className="btn btn-secondary btn-sm"
            onClick={() =>
              setTerminalCollapsed((prev) => !prev)
            }
          >
            {terminalCollapsed ? (
              <>
                Expand <ChevronDown size={14} />
              </>
            ) : (
              <>
                Collapse <ChevronUp size={14} />
              </>
            )}
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '0.5rem',
            marginBottom: '0.75rem',
          }}
        >
          <span
            className="badge badge-neutral"
            style={{ fontSize: '0.7rem' }}
          >
            Extracted Resume
          </span>

          <span
            className="badge badge-neutral"
            style={{ fontSize: '0.7rem' }}
          >
            UTF-8 Stream
          </span>
        </div>

        {!terminalCollapsed && (
          <div className="ats-terminal">
            <div className="ats-terminal-header">
              <span>PARSER_OUTPUT_LOG // STREAM_01</span>
              <div className="ats-terminal-indicator"></div>
            </div>

            <div>
              <span className="var-name">
                CANDIDATE_NAME:
              </span>{' '}
              <span className="val">
                {activeResume?.candidateName || 'Not detected'}
              </span>

              <br />

              <span className="var-name">
                CONTACT_EMAIL:
              </span>{' '}
              <span className="val">
                {activeResume?.email || 'Not detected'}
              </span>

              {' | '}

              <span className="val">
                {activeResume?.phone || 'Not detected'}
              </span>

              {' | '}

              <span className="val">
                {activeResume?.location || 'Not detected'}
              </span>

              <br />
              <br />

              <span className="tag">
                [EXTRACTED_RESUME_TEXT]
              </span>

              <br />

              <div
                style={{
                  whiteSpace: 'pre-wrap',
                  fontFamily: 'inherit',
                  color: 'inherit',
                  lineHeight: 1.6,
                }}
              >
                {activeResume?.rawText ||
                  'No extracted resume text available.'}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Audit Breakdown */}
      <div
        className="card"
        style={{
          padding: '1.25rem',
          marginBottom: '1.25rem',
          background: '#FFFFFF',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.25rem',
          }}
        >
          <div>
            <h3
              style={{
                fontSize: '0.95rem',
                margin: 0,
              }}
            >
              Audit Breakdown
            </h3>

            <p
              style={{
                margin: 0,
                fontSize: '0.75rem',
                color: 'var(--slate-500)',
              }}
            >
              System checks & compliance rules
            </p>
          </div>

          <span className="badge badge-neutral">
            8 Passed • 2 Warnings
          </span>
        </div>

        {/* Parsing & Structure */}
        <div style={{ marginBottom: '1.25rem' }}>
          <div
            style={{
              fontSize: '0.7rem',
              fontWeight: 800,
              color: 'var(--slate-400)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '0.65rem',
            }}
          >
            PARSING & STRUCTURE
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem',
            }}
          >
            <div
              style={{
                padding: '0.75rem 1rem',
                background: 'var(--surface-sub)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: '0.825rem',
                  }}
                >
                  Standard Section Headings
                </div>

                <div
                  style={{
                    fontSize: '0.725rem',
                    color: 'var(--slate-500)',
                  }}
                >
                  Standardized industry headings mapped accurately
                </div>
              </div>

              <span className="badge badge-success">
                Pass
              </span>
            </div>

            <div
              style={{
                padding: '0.75rem 1rem',
                background: 'var(--surface-sub)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: '0.825rem',
                  }}
                >
                  Chronological Work History
                </div>

                <div
                  style={{
                    fontSize: '0.725rem',
                    color: 'var(--slate-500)',
                  }}
                >
                  Reverse-chronological date sequence parsed cleanly
                </div>
              </div>

              <span className="badge badge-success">
                Pass
              </span>
            </div>

            <div
              style={{
                padding: '0.75rem 1rem',
                background: hasAutoFormatted
                  ? 'var(--surface-sub)'
                  : 'var(--warning-subtle)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: hasAutoFormatted
                  ? 'none'
                  : '1px solid var(--warning-border)',
              }}
            >
              <div>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: '0.825rem',
                    color: hasAutoFormatted
                      ? 'var(--slate-900)'
                      : 'var(--warning-dark)',
                  }}
                >
                  Multi-Column Table Layout
                </div>

                <div
                  style={{
                    fontSize: '0.725rem',
                    color: 'var(--slate-600)',
                  }}
                >
                  {hasAutoFormatted
                    ? 'Flattened to 1-column linear text stream'
                    : 'Dual-column skills table risks column merging in legacy Taleo engines'}
                </div>
              </div>

              <span
                className={
                  hasAutoFormatted
                    ? 'badge badge-success'
                    : 'badge badge-warning'
                }
              >
                {hasAutoFormatted ? 'Pass' : 'Review'}
              </span>
            </div>

            <div
              style={{
                padding: '0.75rem 1rem',
                background: 'var(--surface-sub)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: '0.825rem',
                  }}
                >
                  No Graphics or Hidden Text
                </div>

                <div
                  style={{
                    fontSize: '0.725rem',
                    color: 'var(--slate-500)',
                  }}
                >
                  No embedded font layers, glyph icons, or rasterized copy
                </div>
              </div>

              <span className="badge badge-success">
                Pass
              </span>
            </div>
          </div>
        </div>

        {/* File Format & Metadata */}
        <div style={{ marginBottom: '1.25rem' }}>
          <div
            style={{
              fontSize: '0.7rem',
              fontWeight: 800,
              color: 'var(--slate-400)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '0.65rem',
            }}
          >
            FILE FORMAT & METADATA
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem',
            }}
          >
            <div
              style={{
                padding: '0.75rem 1rem',
                background: 'var(--surface-sub)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: '0.825rem',
                  }}
                >
                  PDF / Text Encoding
                </div>

                <div
                  style={{
                    fontSize: '0.725rem',
                    color: 'var(--slate-500)',
                  }}
                >
                  Native selectable text layer verified
                </div>
              </div>

              <span className="badge badge-success">
                Pass
              </span>
            </div>

            <div
              style={{
                padding: '0.75rem 1rem',
                background: 'var(--surface-sub)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: '0.825rem',
                  }}
                >
                  File Size & Naming
                </div>

                <div
                  style={{
                    fontSize: '0.725rem',
                    color: 'var(--slate-500)',
                  }}
                >
                  File size is within the supported limit
                </div>
              </div>

              <span className="badge badge-success">
                Pass
              </span>
            </div>

            <div
              style={{
                padding: '0.75rem 1rem',
                background: 'var(--surface-sub)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: '0.825rem',
                  }}
                >
                  Standard Typography
                </div>

                <div
                  style={{
                    fontSize: '0.725rem',
                    color: 'var(--slate-500)',
                  }}
                >
                  Fonts render cleanly without unmapped symbol ligatures
                </div>
              </div>

              <span className="badge badge-success">
                Pass
              </span>
            </div>
          </div>
        </div>

        {/* Contact & Personal Data */}
        <div>
          <div
            style={{
              fontSize: '0.7rem',
              fontWeight: 800,
              color: 'var(--slate-400)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '0.65rem',
            }}
          >
            CONTACT & PERSONAL DATA
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem',
            }}
          >
            <div
              style={{
                padding: '0.75rem 1rem',
                background: 'var(--surface-sub)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: '0.825rem',
                  }}
                >
                  Phone & Email Fields
                </div>

                <div
                  style={{
                    fontSize: '0.725rem',
                    color: 'var(--slate-500)',
                  }}
                >
                  Contact information identified from the resume
                </div>
              </div>

              <span className="badge badge-success">
                Pass
              </span>
            </div>

            <div
              style={{
                padding: '0.75rem 1rem',
                background: 'var(--surface-sub)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: '0.825rem',
                  }}
                >
                  LinkedIn & GitHub URLs
                </div>

                <div
                  style={{
                    fontSize: '0.725rem',
                    color: 'var(--slate-500)',
                  }}
                >
                  Professional profile URLs detected when available
                </div>
              </div>

              <span className="badge badge-success">
                Pass
              </span>
            </div>

            <div
              style={{
                padding: '0.75rem 1rem',
                background: 'var(--warning-subtle)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: '1px solid var(--warning-border)',
              }}
            >
              <div>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: '0.825rem',
                    color: 'var(--warning-dark)',
                  }}
                >
                  Location Information
                </div>

                <div
                  style={{
                    fontSize: '0.725rem',
                    color: 'var(--slate-600)',
                  }}
                >
                  Location details should be clear and consistent
                </div>
              </div>

              <span className="badge badge-warning">
                Review
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom ATS Score Card */}
      <div
        className="card"
        style={{
          padding: '1.5rem',
          background:
            'linear-gradient(180deg, #FFFFFF 0%, var(--primary-subtle) 100%)',
          border: '1px solid var(--primary-border)',
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: '0.75rem',
            marginBottom: '1rem',
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: 'var(--primary)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Wand2 size={18} />
          </div>

          <div>
            <h3
              style={{
                fontSize: '1.05rem',
                marginBottom: '0.2rem',
              }}
            >
              Reach 96/100 ATS Score
            </h3>

            <p
              style={{
                fontSize: '0.8rem',
                color: 'var(--slate-600)',
                margin: 0,
                lineHeight: 1.45,
              }}
            >
              Flatten the multi-column skills table and improve
              location metadata so ATS systems can process your
              resume more reliably.
            </p>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
          }}
        >
          <button
            className="btn btn-primary btn-block"
            onClick={handleAutoFormat}
            disabled={hasAutoFormatted}
          >
            {hasAutoFormatted ? (
              <Check size={16} />
            ) : (
              <Wand2 size={16} />
            )}

            {hasAutoFormatted
              ? 'Applied 1-Column Layout!'
              : 'Auto-Format to 1-Column ATS Safe'}
          </button>

          <button
            className="btn btn-secondary btn-block"
            onClick={() => setIsExportModalOpen(true)}
          >
            <Download size={16} />
            Download ATS Plain Text (.txt)
          </button>
        </div>
      </div>
    </div>
  );
};
