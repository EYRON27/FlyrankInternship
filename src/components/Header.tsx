import React from 'react';
import { Sparkles, Moon, Sun, RotateCcw, Save, CheckCircle2 } from 'lucide-react';
import type { AppState } from '../types/settings';

interface HeaderProps {
  state: AppState;
  onThemeToggle: () => void;
  onResetDefaults: () => void;
  onSave: () => void;
  isSaved: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  state,
  onThemeToggle,
  onResetDefaults,
  onSave,
  isSaved,
}) => {
  return (
    <header className="glass-panel" style={{ padding: '16px 24px', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px var(--accent-glow)'
          }}
        >
          <Sparkles size={22} color="#FFFFFF" />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
              FlyRank AI Studio
            </h1>
            <span className="badge">Week 3 Assignment</span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            AI-Assisted Frontend Development Workspace & Configuration
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          onClick={onThemeToggle}
          className="btn-secondary"
          title="Toggle Theme"
          style={{ padding: '10px' }}
        >
          {state.appearance.theme === 'dark' ? <Sun size={18} color="var(--accent)" /> : <Moon size={18} color="var(--accent)" />}
        </button>

        <button
          onClick={onResetDefaults}
          className="btn-secondary"
          title="Reset to AI Assistant Defaults"
        >
          <RotateCcw size={16} />
          <span>Reset Preset</span>
        </button>

        <button
          onClick={onSave}
          className="btn-primary"
        >
          {isSaved ? (
            <>
              <CheckCircle2 size={18} />
              <span>Saved!</span>
            </>
          ) : (
            <>
              <Save size={18} />
              <span>Save Configuration</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
};
