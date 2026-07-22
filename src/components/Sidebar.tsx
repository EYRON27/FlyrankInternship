import React from 'react';
import { User, Cpu, BarChart3, Palette, FileCheck } from 'lucide-react';

export type TabType = 'profile' | 'aiconfig' | 'analytics' | 'appearance' | 'submission';

interface SidebarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'profile', label: 'User Profile', icon: User, desc: 'Personal info & notifications' },
    { id: 'aiconfig', label: 'AI Model Config', icon: Cpu, desc: 'Prompts, temperature & limits' },
    { id: 'analytics', label: 'AI Metrics', icon: BarChart3, desc: 'Prompt stats & efficiency' },
    { id: 'appearance', label: 'Appearance', icon: Palette, desc: 'Themes & accent colors' },
    { id: 'submission', label: 'FlyRank Submission', icon: FileCheck, desc: 'Prompts & refactoring docs' },
  ] as const;

  return (
    <aside className="glass-panel" style={{ width: '280px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0 }}>
      <div style={{ padding: '8px 12px 16px 12px', borderBottom: '1px solid var(--border-color)', marginBottom: '8px' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Navigation
        </span>
      </div>

      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id as TabType)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 14px',
              borderRadius: '12px',
              border: isActive ? '1px solid var(--accent)' : '1px solid transparent',
              background: isActive ? 'var(--accent-light)' : 'transparent',
              color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s ease',
              width: '100%'
            }}
          >
            <Icon size={20} color={isActive ? 'var(--accent)' : 'var(--text-muted)'} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: isActive ? 700 : 600, fontSize: '0.9rem', color: isActive ? 'var(--accent)' : 'var(--text-primary)' }}>
                {tab.label}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {tab.desc}
              </div>
            </div>
          </button>
        );
      })}
    </aside>
  );
};
