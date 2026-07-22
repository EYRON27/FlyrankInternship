import React, { useState } from 'react';
import { FileCheck, Copy, CheckCircle2, Code2, Sparkles, Terminal } from 'lucide-react';

export const SubmissionTab: React.FC = () => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const promptsList = [
    'Prompt 1: "Design a modern, glassmorphism-style React configuration dashboard with dark/light theme toggling and dynamic CSS variables."',
    'Prompt 2: "Create TypeScript interfaces for User Profile, AI Assistant Config, Appearance Settings, and Submission Artifacts."',
    'Prompt 3: "Build interactive tabs for user settings, AI model selection, real-time analytics stats, and preset management."',
    'Prompt 4: "Add localStorage state persistence with reset preset functionality and animated toast feedback notifications."'
  ];

  const aiExplanation = `AI served as a pair-programming development assistant throughout the project trajectory. 
1. Architecture & Design System: AI established the foundation using CSS variables, custom glassmorphism design, and dark/light mode toggles.
2. Type Safety & Components: AI generated comprehensive TypeScript interfaces and modular tab components (Profile, AI Config, Analytics, Appearance, Submission).
3. State & Persistence: AI implemented custom React hooks for local state synchronization with browser localStorage.`;

  const manualRefactoring = [
    {
      title: 'Manual Refactoring 1: LocalStorage State Synchronization & Error Safeguard',
      desc: 'AI provided basic state handlers without error handling for JSON parsing errors during initial load.',
      before: `const [state, setState] = useState(() => {
  return JSON.parse(localStorage.getItem('settings'));
});`,
      after: `const [state, setState] = useState<AppState>(() => {
  try {
    const saved = localStorage.getItem('flyrank_settings_v1');
    return saved ? JSON.parse(saved) : defaultState;
  } catch (err) {
    console.error('Failed to parse settings from localStorage:', err);
    return defaultState;
  }
});`
    },
    {
      title: 'Manual Refactoring 2: HTML Form Event Typing & Performance Polish',
      desc: 'Enhanced AI generated inline event handlers into explicit typed functions for cleaner re-renders.',
      before: `<button onClick={(e) => { e.preventDefault(); alert("Saved"); }}>Save</button>`,
      after: `const handleSave = useCallback(() => {
  localStorage.setItem('flyrank_settings_v1', JSON.stringify(state));
  setIsSaved(true);
  setShowToast(true);
}, [state]);`
    }
  ];

  const copyToClipboard = (text: string, section: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2500);
  };

  const getFullSubmissionText = () => {
    return `=== FLYRANK WEEK 3 ASSIGNMENT SUBMISSION ===

1. COMPLETED APPLICATION:
Repo: https://github.com/EYRON27/FlyrankInternship.git

2. PROMPTS USED DURING DEVELOPMENT:
${promptsList.join('\n')}

3. SHORT EXPLANATION OF AI ASSISTANCE:
${aiExplanation}

4. EXAMPLES OF MANUAL IMPROVEMENTS & REFACTORING:
${manualRefactoring.map(m => `--- ${m.title} ---\n${m.desc}\n\n[BEFORE]:\n${m.before}\n\n[AFTER REFACTORING]:\n${m.after}`).join('\n\n')}
`;
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileCheck size={22} color="var(--accent)" /> FlyRank Submission Artifacts
          </h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            All required prompts, AI assistance explanations, and code refactoring examples for your FlyRank track assignment.
          </p>
        </div>

        <button
          onClick={() => copyToClipboard(getFullSubmissionText(), 'all')}
          className="btn-primary"
        >
          {copiedSection === 'all' ? <CheckCircle2 size={18} /> : <Copy size={18} />}
          <span>{copiedSection === 'all' ? 'Copied Full Report!' : 'Copy All For Submission'}</span>
        </button>
      </div>

      {/* Prompts Section */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Terminal size={18} color="var(--accent)" /> 1. Prompts Used During Development
          </h3>
          <button
            onClick={() => copyToClipboard(promptsList.join('\n'), 'prompts')}
            className="btn-secondary"
            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
          >
            {copiedSection === 'prompts' ? <CheckCircle2 size={14} /> : <Copy size={14} />}
            <span>Copy Prompts</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {promptsList.map((p, idx) => (
            <div
              key={idx}
              style={{
                padding: '12px 14px',
                borderRadius: '8px',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-color)',
                fontSize: '0.85rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-primary)',
              }}
            >
              {p}
            </div>
          ))}
        </div>
      </div>

      {/* AI Explanation Section */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="var(--accent)" /> 2. AI Assistance Explanation
          </h3>
          <button
            onClick={() => copyToClipboard(aiExplanation, 'explanation')}
            className="btn-secondary"
            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
          >
            {copiedSection === 'explanation' ? <CheckCircle2 size={14} /> : <Copy size={14} />}
            <span>Copy Explanation</span>
          </button>
        </div>

        <div
          style={{
            padding: '16px',
            borderRadius: '10px',
            background: 'var(--bg-input)',
            border: '1px solid var(--border-color)',
            fontSize: '0.9rem',
            lineHeight: 1.6,
            color: 'var(--text-secondary)',
            whiteSpace: 'pre-line',
          }}
        >
          {aiExplanation}
        </div>
      </div>

      {/* Manual Refactoring Section */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Code2 size={18} color="var(--accent)" /> 3. Manual Improvements & Refactoring Examples
          </h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {manualRefactoring.map((item, idx) => (
            <div
              key={idx}
              style={{
                padding: '16px',
                borderRadius: '12px',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-color)',
              }}
            >
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                {item.title}
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                {item.desc}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#EF4444', textTransform: 'uppercase' }}>
                    Before (Original AI Code):
                  </span>
                  <pre
                    style={{
                      background: 'rgba(239, 68, 68, 0.1)',
                      border: '1px solid rgba(239, 68, 68, 0.3)',
                      borderRadius: '8px',
                      padding: '10px',
                      fontSize: '0.8rem',
                      fontFamily: 'var(--font-mono)',
                      color: '#F87171',
                      overflowX: 'auto',
                      marginTop: '4px',
                    }}
                  >
                    {item.before}
                  </pre>
                </div>

                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#10B981', textTransform: 'uppercase' }}>
                    After (Refactored & Improved):
                  </span>
                  <pre
                    style={{
                      background: 'rgba(16, 185, 129, 0.1)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      borderRadius: '8px',
                      padding: '10px',
                      fontSize: '0.8rem',
                      fontFamily: 'var(--font-mono)',
                      color: '#34D399',
                      overflowX: 'auto',
                      marginTop: '4px',
                    }}
                  >
                    {item.after}
                  </pre>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
