import { describe, expect, it } from 'vitest';
import type { LearningStyle, QuizResult } from '../types/quiz';
import {
  buildWhatsAppShareUrl,
  formatShareSummary,
  getCombinationInsight,
  getEducationLevelLabel,
} from './resultFormatter';

const SAMPLE_RESULT: QuizResult = {
  primaryStyle: 'visual',
  secondaryStyle: 'kinestetik',
  isTie: true,
  breakdown: {
    visual: { count: 3, percentage: 38 },
    auditori: { count: 2, percentage: 25 },
    kinestetik: { count: 3, percentage: 37 },
  },
};

describe('getCombinationInsight', () => {
  it('returns null when secondaryStyle is null or identical to primaryStyle', () => {
    expect(getCombinationInsight('visual', null)).toBeNull();
    expect(getCombinationInsight('auditori', 'auditori')).toBeNull();
  });

  it('returns tailored advice for all 6 ordered style combinations', () => {
    const styles: LearningStyle[] = ['visual', 'auditori', 'kinestetik'];
    for (const primary of styles) {
      for (const secondary of styles) {
        if (primary === secondary) continue;
        const insight = getCombinationInsight(primary, secondary);
        expect(insight).not.toBeNull();
        expect(insight?.headline.length).toBeGreaterThan(5);
        expect(insight?.advice.length).toBeGreaterThan(15);
      }
    }
  });
});

describe('formatShareSummary & buildWhatsAppShareUrl', () => {
  it('formats summary with user name, education level, combination, and percentages', () => {
    const text = formatShareSummary('Rusdi Fadli', SAMPLE_RESULT, 'mahasiswa');
    expect(text).toContain('Rusdi Fadli (Mahasiswa)');
    expect(text).toContain('Pembelajar Visual');
    expect(text).toContain('Kombinasi pendamping: Kinestetik');
    expect(text).toContain('Visual 38%');
    expect(text).toContain('Auditori 25%');
    expect(text).toContain('Kinestetik 37%');
  });

  it('maps education level labels cleanly', () => {
    expect(getEducationLevelLabel('sma')).toBe('Siswa SMA');
    expect(getEducationLevelLabel('mahasiswa')).toBe('Mahasiswa');
    expect(getEducationLevelLabel(undefined)).toBeNull();
  });

  it('builds a properly URL-encoded WhatsApp share link', () => {
    const url = buildWhatsAppShareUrl('Halo dunia! 100% cocok');
    expect(url).toBe('https://wa.me/?text=Halo%20dunia!%20100%25%20cocok');
  });
});
