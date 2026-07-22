import React from 'react';
import type { AppState } from '../types/settings';
import { Eye, Cpu, Palette } from 'lucide-react';

interface LivePreviewProps {
  state: AppState;
}

export const LivePreview: React.FC<LivePreviewProps> = ({ state }) => {
  const { profile, aiConfig, appearance } = state;

  return (
    <div className="glass-panel" style={{ width: '320px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px', flexShrink: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Eye size={18} color="var(--accent)" />
          <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Live Profile Card</h3>
        </div>
        <span className="badge" style={{ fontSize: '0.65rem' }}>Active Sync</span>
      </div>

      {/* User Card */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '10px' }}>
        <img
          src={profile.avatarUrl}
          alt={profile.name}
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            objectFit: 'cover',
            border: '3px solid var(--accent)',
            boxShadow: '0 4px 16px var(--accent-glow)',
          }}
        />
        <div>
          <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{profile.name || 'Anonymous User'}</h4>
          <span style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 600 }}>{profile.role}</span>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {profile.bio || 'No bio provided...'}
        </p>
      </div>

      {/* Active AI Config */}
      <div style={{ background: 'var(--bg-input)', padding: '14px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Cpu size={16} color="var(--accent)" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            Active AI Engine
          </span>
        </div>
        <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          {aiConfig.model}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
          <span>Temp: <strong>{aiConfig.temperature}</strong></span>
          <span>Suggest: <strong>{aiConfig.autoSuggest ? 'On' : 'Off'}</strong></span>
        </div>
      </div>

      {/* Theme Specs */}
      <div style={{ background: 'var(--bg-input)', padding: '14px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Palette size={16} color="var(--accent)" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            Theme & Accent
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, textTransform: 'capitalize' }}>
            {appearance.theme} Mode
          </span>
          <span className="badge" style={{ textTransform: 'capitalize' }}>
            {appearance.accentColor}
          </span>
        </div>
      </div>
    </div>
  );
};
