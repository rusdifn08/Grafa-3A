import { TIE_BREAKER_PRIORITY, TOTAL_QUESTIONS } from '../data/questions';
import type { LearningStyle, QuizAnswers, QuizResult, ScoreBreakdown } from '../types/quiz';

const STYLE_ORDER: LearningStyle[] = ['visual', 'auditori', 'kinestetik'];

function pickByTieBreaker(candidates: LearningStyle[], answers: QuizAnswers): LearningStyle {
  for (const questionId of TIE_BREAKER_PRIORITY) {
    const chosen = answers[questionId];
    if (chosen && candidates.includes(chosen)) {
      return chosen;
    }
  }
  return STYLE_ORDER.find((style) => candidates.includes(style)) ?? candidates[0];
}

function computeNormalizedPercentages(
  counts: Record<LearningStyle, number>,
  total: number,
  primaryStyle: LearningStyle,
  secondaryStyle: LearningStyle | null,
): Record<LearningStyle, number> {
  if (total === 0) {
    return { visual: 0, auditori: 0, kinestetik: 0 };
  }

  const exact = STYLE_ORDER.map((style) => {
    const raw = (counts[style] / total) * 100;
    const rounded = Math.round(raw);
    return {
      style,
      count: counts[style],
      raw,
      rounded,
      roundedUp: rounded > raw,
      roundedDown: rounded < raw,
    };
  });

  const percentages: Record<LearningStyle, number> = {
    visual: exact.find((item) => item.style === 'visual')!.rounded,
    auditori: exact.find((item) => item.style === 'auditori')!.rounded,
    kinestetik: exact.find((item) => item.style === 'kinestetik')!.rounded,
  };

  let diff = percentages.visual + percentages.auditori + percentages.kinestetik - 100;

  const rankValue = (style: LearningStyle): number => {
    if (style === primaryStyle) return 0;
    if (style === secondaryStyle) return 1;
    return 2;
  };

  if (diff > 0) {
    // Kurangi 1% dari kategori peringkat paling rendah yang nilainya terbulatkan ke atas
    const candidates = exact
      .filter((item) => item.roundedUp && item.rounded > 0)
      .sort((a, b) => {
        if (a.count !== b.count) return a.count - b.count;
        return rankValue(b.style) - rankValue(a.style);
      });

    for (const candidate of candidates) {
      if (diff === 0) break;
      percentages[candidate.style] -= 1;
      diff -= 1;
    }

    // Pengaman tambahan jika masih ada selisih
    if (diff > 0) {
      const fallback = [...exact].sort((a, b) => b.count - a.count || rankValue(b.style) - rankValue(a.style));
      percentages[fallback[0].style] -= diff;
    }
  } else if (diff < 0) {
    // Tambahkan 1% ke kategori peringkat paling tinggi yang nilainya terbulatkan ke bawah
    const candidates = exact
      .filter((item) => item.roundedDown)
      .sort((a, b) => {
        if (a.count !== b.count) return b.count - a.count;
        return rankValue(a.style) - rankValue(b.style);
      });

    for (const candidate of candidates) {
      if (diff === 0) break;
      percentages[candidate.style] += 1;
      diff += 1;
    }

    if (diff < 0) {
      percentages[primaryStyle] += Math.abs(diff);
    }
  }

  return percentages;
}

export function countAnsweredQuestions(answers: QuizAnswers): number {
  let count = 0;
  for (let id = 1; id <= TOTAL_QUESTIONS; id += 1) {
    if (answers[id] === 'visual' || answers[id] === 'auditori' || answers[id] === 'kinestetik') {
      count += 1;
    }
  }
  return count;
}

export function calculateQuizResult(answers: QuizAnswers): QuizResult {
  const counts: Record<LearningStyle, number> = {
    visual: 0,
    auditori: 0,
    kinestetik: 0,
  };

  for (let id = 1; id <= TOTAL_QUESTIONS; id += 1) {
    const selectedStyle = answers[id];
    if (selectedStyle && selectedStyle in counts) {
      counts[selectedStyle] += 1;
    }
  }

  const total = counts.visual + counts.auditori + counts.kinestetik;
  const maxScore = Math.max(counts.visual, counts.auditori, counts.kinestetik);
  const topStyles = STYLE_ORDER.filter((style) => counts[style] === maxScore);

  let primaryStyle: LearningStyle;
  let secondaryStyle: LearningStyle | null = null;
  let isTie = false;

  if (topStyles.length > 1) {
    isTie = true;
    primaryStyle = pickByTieBreaker(topStyles, answers);
    const remainingTop = topStyles.filter((style) => style !== primaryStyle);
    secondaryStyle =
      remainingTop.length === 1 ? remainingTop[0] : pickByTieBreaker(remainingTop, answers);
  } else {
    primaryStyle = topStyles[0];
    const otherStyles = STYLE_ORDER.filter((style) => style !== primaryStyle);
    const secondMax = Math.max(...otherStyles.map((style) => counts[style]));

    if (secondMax > 0 && maxScore - secondMax <= 1) {
      const secondCandidates = otherStyles.filter((style) => counts[style] === secondMax);
      secondaryStyle =
        secondCandidates.length === 1
          ? secondCandidates[0]
          : pickByTieBreaker(secondCandidates, answers);
    }
  }

  const percentages = computeNormalizedPercentages(counts, total, primaryStyle, secondaryStyle);

  const breakdown: ScoreBreakdown = {
    visual: { count: counts.visual, percentage: percentages.visual },
    auditori: { count: counts.auditori, percentage: percentages.auditori },
    kinestetik: { count: counts.kinestetik, percentage: percentages.kinestetik },
  };

  return {
    primaryStyle,
    secondaryStyle,
    isTie,
    breakdown,
  };
}
