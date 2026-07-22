import React from 'react';
import type { AppearanceSettings, AccentColor } from '../../types/settings';
import { Palette, Sun, Moon, Sparkles, Check } from 'lucide-react';

interface AppearanceTabProps {
  appearance: AppearanceSettings;
  onChange: (updated: Partial<AppearanceSettings>) => void;
}

export const AppearanceTab: React.FC<AppearanceTabProps> = ({ appearance, onChange }) => {
  const accents: { id: AccentColor; name: string; hex: string }[] = [
    { id: 'violet', name: 'Electric Violet', hex: '#8B5CF6' },
    { id: 'emerald', name: 'Emerald Green', hex: '#10B981' },
    { id: 'cyan', name: 'Cyber Cyan', hex: '#06B6D4' },
    { id: 'amber', name: 'Amber Gold', hex: '#F59E0B' },
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '4px' }}>Appearance & Aesthetics</h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Customize workspace theme modes, dynamic accent colors, and font scaling.
        </p>
      </div>

      {/* Theme Selection */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <label className="form-label" style={{ marginBottom: '14px' }}>
          <Palette size={16} color="var(--accent)" /> Interface Mode
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div
            onClick={() => onChange({ theme: 'dark' })}
            style={{
              padding: '16px',
              borderRadius: '12px',
              border: appearance.theme === 'dark' ? '2px solid var(--accent)' : '1px solid var(--border-color)',
              background: 'rgba(11, 15, 23, 0.9)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: '#F3F4F6',
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Moon size={20} color="#8B5CF6" />
              <div>
                <div style={{ fontWeight: 700 }}>Dark Glassmorphism</div>
                <div style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>Deep OLED-friendly palette</div>
              </div>
            </div>
            {appearance.theme === 'dark' && <Check size={18} color="var(--accent)" />}
          </div>

          <div
            onClick={() => onChange({ theme: 'light' })}
            style={{
              padding: '16px',
              borderRadius: '12px',
              border: appearance.theme === 'light' ? '2px solid var(--accent)' : '1px solid var(--border-color)',
              background: '#FFFFFF',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: '#0F172A',
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Sun size={20} color="#F59E0B" />
              <div>
                <div style={{ fontWeight: 700 }}>Light Clean Mode</div>
                <div style={{ fontSize: '0.75rem', color: '#64748B' }}>High-contrast daytime UI</div>
              </div>
            </div>
            {appearance.theme === 'light' && <Check size={18} color="var(--accent)" />}
          </div>
        </div>
      </div>

      {/* Accent Color Selection */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <label className="form-label" style={{ marginBottom: '14px' }}>
          <Sparkles size={16} color="var(--accent)" /> Accent Brand Color
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px' }}>
          {accents.map((acc) => (
            <div
              key={acc.id}
              onClick={() => onChange({ accentColor: acc.id })}
              style={{
                padding: '12px 16px',
                borderRadius: '12px',
                border: appearance.accentColor === acc.id ? `2px solid ${acc.hex}` : '1px solid var(--border-color)',
                background: 'var(--bg-input)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'all 0.2s ease',
              }}
            >
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: acc.hex,
                  boxShadow: `0 0 10px ${acc.hex}66`,
                }}
              />
              <span style={{ fontWeight: 600, fontSize: '0.9rem', flex: 1 }}>{acc.name}</span>
              {appearance.accentColor === acc.id && <Check size={16} color={acc.hex} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
