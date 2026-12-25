import {
  COMBINATION_INSIGHTS,
  LEARNING_STYLE_PROFILES,
  LEARNING_STYLE_THEMES,
  type CombinationPairKey,
} from '../data/learningStyles';
import type { EducationLevel, LearningStyle, QuizResult } from '../types/quiz';

export function getEducationLevelLabel(level?: EducationLevel): string | null {
  if (level === 'sma') return 'Siswa SMA';
  if (level === 'mahasiswa') return 'Mahasiswa';
  return null;
}

export function getCombinationInsight(
  primaryStyle: LearningStyle,
  secondaryStyle: LearningStyle | null,
): { headline: string; advice: string } | null {
  if (!secondaryStyle || secondaryStyle === primaryStyle) {
    return null;
  }

  const key: CombinationPairKey = `${primaryStyle}_${secondaryStyle}`;
  return COMBINATION_INSIGHTS[key] ?? null;
}

export function formatShareSummary(
  userName: string,
  result: QuizResult,
  educationLevel?: EducationLevel,
): string {
  const profile = LEARNING_STYLE_PROFILES[result.primaryStyle];
  const { visual, auditori, kinestetik } = result.breakdown;
  const levelLabel = getEducationLevelLabel(educationLevel);
  const nameWithLevel = levelLabel ? `${userName} (${levelLabel})` : userName;

  const lines = [
    `Hasil Kuis Gaya Belajar BelajarPas — ${nameWithLevel}`,
    `Gaya dominan: ${profile.title}`,
  ];

  if (result.secondaryStyle) {
    lines.push(`Kombinasi pendamping: ${LEARNING_STYLE_THEMES[result.secondaryStyle].label}`);
  }

  lines.push(
    `Skor: Visual ${visual.percentage}% • Auditori ${auditori.percentage}% • Kinestetik ${kinestetik.percentage}%`,
    `Tips cepat: ${profile.tips[0]}`,
  );

  return lines.join('\n');
}

export function buildWhatsAppShareUrl(summaryText: string): string {
  return `https://wa.me/?text=${encodeURIComponent(summaryText)}`;
}
