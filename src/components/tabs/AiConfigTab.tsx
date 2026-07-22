import React from 'react';
import type { AiConfig } from '../../types/settings';
import { Cpu, Sliders, Terminal, Code2, Zap } from 'lucide-react';

interface AiConfigTabProps {
  config: AiConfig;
  onChange: (updated: Partial<AiConfig>) => void;
}

export const AiConfigTab: React.FC<AiConfigTabProps> = ({ config, onChange }) => {
  const models = [
    { id: 'gemini-3.1-pro', name: 'Gemini 3.1 Pro (High Intelligence)', provider: 'Google DeepMind' },
    { id: 'claude-3.5-sonnet', name: 'Claude 3.5 Sonnet', provider: 'Anthropic' },
    { id: 'gpt-4o', name: 'GPT-4o Omnimodal', provider: 'OpenAI' },
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '4px' }}>AI Assistant Settings</h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Configure parameters, system prompts, and preferences for your coding assistant.
        </p>
      </div>

      <div className="glass-panel" style={{ padding: '24px' }}>
        <div className="form-group">
          <label className="form-label">
            <Cpu size={16} color="var(--accent)" /> Active AI Model Engine
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginTop: '8px' }}>
            {models.map((m) => (
              <div
                key={m.id}
                onClick={() => onChange({ model: m.id })}
                style={{
                  padding: '14px',
                  borderRadius: '12px',
                  border: config.model === m.id ? '2px solid var(--accent)' : '1px solid var(--border-color)',
                  background: config.model === m.id ? 'var(--accent-light)' : 'var(--bg-input)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: config.model === m.id ? 'var(--accent)' : 'var(--text-primary)' }}>
                  {m.name}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {m.provider}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Temperature Slider */}
        <div className="form-group" style={{ marginTop: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label className="form-label">
              <Sliders size={16} /> Temperature (Creativity Index)
            </label>
            <span style={{ fontWeight: 700, color: 'var(--accent)', fontSize: '0.9rem' }}>
              {config.temperature}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={config.temperature}
            onChange={(e) => onChange({ temperature: parseFloat(e.target.value) })}
            style={{ width: '100%', accentColor: 'var(--accent)', cursor: 'pointer', marginTop: '8px' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            <span>Precise & Deterministic (0.0)</span>
            <span>Balanced (0.5)</span>
            <span>Creative (1.0)</span>
          </div>
        </div>

        {/* System Prompt Input */}
        <div className="form-group" style={{ marginTop: '20px' }}>
          <label className="form-label">
            <Terminal size={16} /> Default System Prompt / Instructions
          </label>
          <textarea
            className="form-textarea"
            rows={4}
            value={config.systemPrompt}
            onChange={(e) => onChange({ systemPrompt: e.target.value })}
            placeholder="e.g. You are an expert React TypeScript developer. Always output clean, modular code with modern CSS styling..."
          />
        </div>

        {/* Options */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '20px' }}>
          <div className="form-group">
            <label className="form-label">
              <Code2 size={16} /> Code Formatting Style
            </label>
            <select
              className="form-select"
              value={config.codeFormatting}
              onChange={(e) => onChange({ codeFormatting: e.target.value as any })}
            >
              <option value="strict">Strict TypeScript & Prettier</option>
              <option value="flexible">Standard Modern JS/TS</option>
              <option value="minimal">Minimalist Clean Code</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">
              <Zap size={16} /> Real-time Inline Auto-Suggest
            </label>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onChange({ autoSuggest: !config.autoSuggest })}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              {config.autoSuggest ? 'Enabled (Instant Completion)' : 'Disabled'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
