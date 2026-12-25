export type LearningStyle = 'visual' | 'auditori' | 'kinestetik';

export type AppStep = 'intro' | 'quiz' | 'lead' | 'analyzing' | 'result';

export type EducationLevel = 'sma' | 'mahasiswa';

export interface QuizOption {
  id: string;
  label: string;
  style: LearningStyle;
}

export interface QuizQuestion {
  id: number;
  question: string;
  contextTag: string;
  options: [QuizOption, QuizOption, QuizOption];
}

export type QuizAnswers = Partial<Record<number, LearningStyle>>;

export interface LeadData {
  name: string;
  email: string;
  educationLevel?: EducationLevel;
  submittedAt: string;
}

export interface ScoreBreakdown {
  visual: { count: number; percentage: number };
  auditori: { count: number; percentage: number };
  kinestetik: { count: number; percentage: number };
}

export interface QuizResult {
  primaryStyle: LearningStyle;
  secondaryStyle: LearningStyle | null;
  isTie: boolean;
  breakdown: ScoreBreakdown;
}

export interface UTMParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
}

export interface RecommendedTool {
  name: string;
  usage: string;
}

export interface StyleProfileContent {
  style: LearningStyle;
  title: string;
  tagline: string;
  summary: string;
  strengths: string[];
  tips: string[];
  avoidPitfalls: string[];
  recommendedTools: RecommendedTool[];
  promoOffer: {
    badge: string;
    title: string;
    description: string;
    ctaLabel: string;
    previewPoints: string[];
  };
}

export interface QuizSessionState {
  step: AppStep;
  currentQuestionIndex: number;
  answers: QuizAnswers;
  leadData: LeadData | null;
  checkedTips: string[];
}

export interface TrackingEventLog {
  id: string;
  eventName: string;
  isCustom: boolean;
  params: Record<string, unknown>;
  dispatchedToFbq: boolean;
  timestamp: string;
}
