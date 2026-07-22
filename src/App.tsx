import { useState, useEffect, useCallback } from 'react';
import type { AppState } from './types/settings';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import type { TabType } from './components/Sidebar';
import { Toast } from './components/Toast';
import { LivePreview } from './components/LivePreview';
import { ProfileTab } from './components/tabs/ProfileTab';
import { AiConfigTab } from './components/tabs/AiConfigTab';
import { AnalyticsTab } from './components/tabs/AnalyticsTab';
import { AppearanceTab } from './components/tabs/AppearanceTab';
import { SubmissionTab } from './components/tabs/SubmissionTab';

const defaultState: AppState = {
  profile: {
    name: 'Aaron Dev',
    email: 'aaron@flyrank.ai',
    role: 'Frontend AI Engineer Intern',
    bio: 'Building state-of-the-art React applications using AI coding assistants for the FlyRank Internship track.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    notifications: {
      emailAlerts: true,
      aiCompletion: true,
      weeklySummary: false,
    },
  },
  aiConfig: {
    model: 'gemini-3.1-pro',
    temperature: 0.7,
    maxTokens: 4096,
    systemPrompt: 'You are an expert React TypeScript engineer. Write modular, highly-performant, and visually stunning code using CSS design tokens.',
    autoSuggest: true,
    codeFormatting: 'strict',
  },
  appearance: {
    theme: 'dark',
    accentColor: 'violet',
    fontSize: 'md',
    compactMode: false,
  },
};

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('submission');
  const [isSaved, setIsSaved] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // LocalStorage state with safety catch (Refactored example)
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem('flyrank_settings_v1');
      return saved ? JSON.parse(saved) : defaultState;
    } catch (err) {
      console.error('Error loading settings from localStorage:', err);
      return defaultState;
    }
  });

  // Apply Theme & Accent to Root Element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.appearance.theme);
    document.documentElement.setAttribute('data-accent', state.appearance.accentColor);
  }, [state.appearance.theme, state.appearance.accentColor]);

  // Save Settings
  const handleSave = useCallback(() => {
    try {
      localStorage.setItem('flyrank_settings_v1', JSON.stringify(state));
      setIsSaved(true);
      setToastMessage('Configuration saved successfully to LocalStorage!');
      setShowToast(true);
      setTimeout(() => setIsSaved(false), 3000);
    } catch (err) {
      setToastMessage('Failed to save settings!');
      setShowToast(true);
    }
  }, [state]);

  // Toggle Theme
  const handleThemeToggle = () => {
    setState((prev) => ({
      ...prev,
      appearance: {
        ...prev.appearance,
        theme: prev.appearance.theme === 'dark' ? 'light' : 'dark',
      },
    }));
  };

  // Reset to Defaults
  const handleResetDefaults = () => {
    setState(defaultState);
    localStorage.removeItem('flyrank_settings_v1');
    setToastMessage('Reset to AI Assistant Default Preset!');
    setShowToast(true);
  };

  return (
    <div style={{ minHeight: '100vh', padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>
      <Header
        state={state}
        onThemeToggle={handleThemeToggle}
        onResetDefaults={handleResetDefaults}
        onSave={handleSave}
        isSaved={isSaved}
      />

      <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

        <main style={{ flex: 1, minWidth: 0 }}>
          {activeTab === 'profile' && (
            <ProfileTab
              profile={state.profile}
              onChange={(updated) =>
                setState((prev) => ({ ...prev, profile: { ...prev.profile, ...updated } }))
              }
            />
          )}

          {activeTab === 'aiconfig' && (
            <AiConfigTab
              config={state.aiConfig}
              onChange={(updated) =>
                setState((prev) => ({ ...prev, aiConfig: { ...prev.aiConfig, ...updated } }))
              }
            />
          )}

          {activeTab === 'analytics' && <AnalyticsTab />}

          {activeTab === 'appearance' && (
            <AppearanceTab
              appearance={state.appearance}
              onChange={(updated) =>
                setState((prev) => ({ ...prev, appearance: { ...prev.appearance, ...updated } }))
              }
            />
          )}

          {activeTab === 'submission' && <SubmissionTab />}
        </main>

        <LivePreview state={state} />
      </div>

      {showToast && (
        <Toast message={toastMessage} onClose={() => setShowToast(false)} />
      )}
    </div>
  );
}
