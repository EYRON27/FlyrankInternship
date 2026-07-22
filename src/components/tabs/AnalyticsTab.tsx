import React from 'react';
import { BarChart3, MessageSquare, Zap, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const AnalyticsTab: React.FC = () => {
  const stats = [
    { label: 'Prompts Executed', value: '42', change: '+12 this week', icon: MessageSquare },
    { label: 'Tokens Generated', value: '128.4K', change: 'Avg 3.1k per prompt', icon: Zap },
    { label: 'Development Time Saved', value: '5.4 hrs', change: '~65% speedup', icon: Clock },
    { label: 'Code Quality Score', value: '98/100', change: '0 Lint Warnings', icon: ShieldCheck },
  ];

  const RecentPrompts = [
    { text: 'Create a glassmorphism theme system with CSS variables for dark/light mode', time: '10 mins ago', status: 'Success' },
    { text: 'Generate TypeScript definitions for user settings and AI configurations', time: '25 mins ago', status: 'Success' },
    { text: 'Refactor form handler to support localStorage persistence and real-time state sync', time: '1 hour ago', status: 'Success' },
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '4px' }}>AI Productivity Metrics</h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Real-time tracking of AI assistance metrics and prompt history during your FlyRank track.
        </p>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        {stats.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div key={idx} className="glass-panel" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{s.label}</span>
                <div style={{ padding: '8px', borderRadius: '10px', background: 'var(--accent-light)' }}>
                  <Icon size={18} color="var(--accent)" />
                </div>
              </div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>{s.value}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600, marginTop: '4px' }}>{s.change}</div>
            </div>
          );
        })}
      </div>

      {/* Prompt Execution Breakdown */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BarChart3 size={18} color="var(--accent)" />
          Recent AI Assistant Prompts
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {RecentPrompts.map((p, idx) => (
            <div
              key={idx}
              style={{
                padding: '12px 16px',
                borderRadius: '10px',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px'
              }}
            >
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                  "{p.text}"
                </p>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{p.time}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#10B981', fontWeight: 700 }}>
                <CheckCircle2 size={14} />
                {p.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
