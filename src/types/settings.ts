export type ThemeMode = 'dark' | 'light' | 'system';
export type AccentColor = 'violet' | 'emerald' | 'cyan' | 'amber';

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  bio: string;
  avatarUrl: string;
  notifications: {
    emailAlerts: boolean;
    aiCompletion: boolean;
    weeklySummary: boolean;
  };
}

export interface AiConfig {
  model: string;
  temperature: number;
  maxTokens: number;
  systemPrompt: string;
  autoSuggest: boolean;
  codeFormatting: 'strict' | 'flexible' | 'minimal';
}

export interface AppearanceSettings {
  theme: ThemeMode;
  accentColor: AccentColor;
  fontSize: 'sm' | 'md' | 'lg';
  compactMode: boolean;
}

export interface AppState {
  profile: UserProfile;
  aiConfig: AiConfig;
  appearance: AppearanceSettings;
}

export interface SubmissionDoc {
  title: string;
  prompts: string[];
  explanation: string;
  manualRefactorings: {
    title: string;
    description: string;
    before: string;
    after: string;
  }[];
}
