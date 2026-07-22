import React from 'react';
import type { UserProfile } from '../../types/settings';
import { User, Mail, Briefcase, Bell, Sparkles } from 'lucide-react';

interface ProfileTabProps {
  profile: UserProfile;
  onChange: (updated: Partial<UserProfile>) => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({ profile, onChange }) => {
  const avatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '4px' }}>User Profile & Settings</h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Manage your personal details, developer role, and notification preferences.
        </p>
      </div>

      {/* Avatar Picker */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <label className="form-label" style={{ marginBottom: '12px' }}>
          <Sparkles size={16} color="var(--accent)" />
          Choose Avatar Profile
        </label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <img
            src={profile.avatarUrl}
            alt="Current Avatar"
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid var(--accent)',
              boxShadow: '0 0 12px var(--accent-glow)',
            }}
          />
          <div style={{ display: 'flex', gap: '12px' }}>
            {avatars.map((url, idx) => (
              <img
                key={idx}
                src={url}
                alt={`Avatar Option ${idx + 1}`}
                onClick={() => onChange({ avatarUrl: url })}
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  cursor: 'pointer',
                  border: profile.avatarUrl === url ? '2px solid var(--accent)' : '2px solid transparent',
                  opacity: profile.avatarUrl === url ? 1 : 0.6,
                  transition: 'all 0.2s ease',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Basic Info Form */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div className="form-group">
          <label className="form-label">
            <User size={16} /> Full Name
          </label>
          <input
            type="text"
            className="form-input"
            value={profile.name}
            onChange={(e) => onChange({ name: e.target.value })}
            placeholder="e.g. Aaron Developer"
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            <Mail size={16} /> Email Address
          </label>
          <input
            type="email"
            className="form-input"
            value={profile.email}
            onChange={(e) => onChange({ email: e.target.value })}
            placeholder="aaron@flyrank.ai"
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            <Briefcase size={16} /> Role / Designation
          </label>
          <select
            className="form-select"
            value={profile.role}
            onChange={(e) => onChange({ role: e.target.value })}
          >
            <option value="Frontend AI Engineer Intern">Frontend AI Engineer Intern</option>
            <option value="Full Stack AI Engineer">Full Stack AI Engineer</option>
            <option value="React UI/UX Developer">React UI/UX Developer</option>
            <option value="AI Prompt Engineer">AI Prompt Engineer</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Bio & Track Goals</label>
          <textarea
            className="form-textarea"
            rows={3}
            value={profile.bio}
            onChange={(e) => onChange({ bio: e.target.value })}
            placeholder="Tell us about your learning goals during the FlyRank internship..."
          />
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Bell size={18} color="var(--accent)" />
          Notification Preferences
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Email Alerts</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Receive notifications for task updates</div>
            </div>
            <input
              type="checkbox"
              checked={profile.notifications.emailAlerts}
              onChange={(e) =>
                onChange({
                  notifications: { ...profile.notifications, emailAlerts: e.target.checked },
                })
              }
              style={{ width: '18px', height: '18px', accentColor: 'var(--accent)' }}
            />
          </label>

          <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>AI Completion Alerts</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Get notified when AI background generation finishes</div>
            </div>
            <input
              type="checkbox"
              checked={profile.notifications.aiCompletion}
              onChange={(e) =>
                onChange({
                  notifications: { ...profile.notifications, aiCompletion: e.target.checked },
                })
              }
              style={{ width: '18px', height: '18px', accentColor: 'var(--accent)' }}
            />
          </label>

          <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Weekly Progress Summary</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Receive a weekly digest of your AI prompt usage</div>
            </div>
            <input
              type="checkbox"
              checked={profile.notifications.weeklySummary}
              onChange={(e) =>
                onChange({
                  notifications: { ...profile.notifications, weeklySummary: e.target.checked },
                })
              }
              style={{ width: '18px', height: '18px', accentColor: 'var(--accent)' }}
            />
          </label>
        </div>
      </div>
    </div>
  );
};
