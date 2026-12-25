import { LEARNING_STYLE_PROFILES, LEARNING_STYLE_THEMES } from '../data/learningStyles';
import { getEducationLevelLabel } from '../domain/resultFormatter';
import type { EducationLevel, LearningStyle, QuizResult } from '../types/quiz';

interface ResultCardParams {
  userName: string;
  result: QuizResult;
  educationLevel?: EducationLevel;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 4,
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width <= maxWidth) {
      currentLine = testLine;
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
      if (lines.length === maxLines - 1) break;
    }
  }

  if (currentLine && lines.length < maxLines) {
    lines.push(currentLine);
  }

  return lines;
}

export function generateResultCardDataUrl({
  userName,
  result,
  educationLevel,
}: ResultCardParams): string {
  const canvas = document.createElement('canvas');
  const width = 1080;
  const height = 1350;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context tidak tersedia di browser ini.');
  }

  const profile = LEARNING_STYLE_PROFILES[result.primaryStyle];
  const theme = LEARNING_STYLE_THEMES[result.primaryStyle];
  const levelLabel = getEducationLevelLabel(educationLevel);
  const firstName = userName.trim().split(/\s+/)[0] || userName;

  // Background Warm Off-White
  ctx.fillStyle = '#FAF9F6';
  ctx.fillRect(0, 0, width, height);

  // Main Card Surface
  const cardX = 72;
  const cardY = 72;
  const cardW = width - 144;
  const cardH = height - 144;

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 40);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#E7E5E4';
  ctx.stroke();

  // Accent Top Stripe inside card
  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 40);
  ctx.clip();
  ctx.fillStyle = theme.accentHex;
  ctx.fillRect(cardX, cardY, cardW, 18);
  ctx.restore();

  // Header Brand
  const contentX = 132;
  const contentW = width - 264;

  drawRoundedRect(ctx, contentX, 146, 56, 56, 16);
  ctx.fillStyle = '#2563EB';
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 28px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BP', contentX + 28, 175);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#1C1917';
  ctx.font = '800 32px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('BelajarPas', contentX + 74, 175);

  ctx.fillStyle = '#57534E';
  ctx.font = '500 20px "Inter", system-ui, sans-serif';
  ctx.fillText('Kuis Gaya Belajar', contentX + 74, 202);

  // Education Level Pill on top right
  if (levelLabel) {
    ctx.font = '600 20px "Inter", system-ui, sans-serif';
    const pillTextW = ctx.measureText(levelLabel).width;
    const pillW = pillTextW + 40;
    const pillX = cardX + cardW - 60 - pillW;
    drawRoundedRect(ctx, pillX, 152, pillW, 44, 22);
    ctx.fillStyle = '#FAF9F6';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#E7E5E4';
    ctx.stroke();
    ctx.fillStyle = '#57534E';
    ctx.textAlign = 'center';
    ctx.fillText(levelLabel, pillX + pillW / 2, 181);
    ctx.textAlign = 'left';
  }

  // Greeting
  ctx.fillStyle = '#57534E';
  ctx.font = '500 28px "Inter", system-ui, sans-serif';
  ctx.fillText(`Profil gaya belajar untuk ${firstName}`, contentX, 290);

  // Accent Hero Panel
  drawRoundedRect(ctx, contentX, 326, contentW, 250, 28);
  ctx.fillStyle = theme.tintHex;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = theme.borderHex;
  ctx.stroke();

  ctx.fillStyle = theme.darkTextHex;
  ctx.font = '700 22px "Inter", system-ui, sans-serif';
  ctx.fillText('GAYA BELAJAR DOMINAN', contentX + 40, 384);

  ctx.fillStyle = '#1C1917';
  ctx.font = '800 64px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(profile.title, contentX + 40, 464);

  ctx.fillStyle = '#57534E';
  ctx.font = '500 25px "Inter", system-ui, sans-serif';
  const taglineLines = wrapLines(ctx, profile.tagline, contentW - 80, 2);
  taglineLines.forEach((line, idx) => {
    ctx.fillText(line, contentX + 40, 514 + idx * 34);
  });

  // Secondary Style Badge
  let nextY = 626;
  if (result.secondaryStyle) {
    const secTheme = LEARNING_STYLE_THEMES[result.secondaryStyle];
    const badgeText = `Kombinasi Pendamping: ${secTheme.label}`;
    ctx.font = '700 22px "Inter", system-ui, sans-serif';
    const bw = ctx.measureText(badgeText).width + 44;
    drawRoundedRect(ctx, contentX, nextY - 24, bw, 48, 24);
    ctx.fillStyle = secTheme.tintHex;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = secTheme.borderHex;
    ctx.stroke();
    ctx.fillStyle = secTheme.darkTextHex;
    ctx.fillText(badgeText, contentX + 22, nextY + 8);
    nextY += 68;
  }

  // Breakdown Section
  ctx.fillStyle = '#1C1917';
  ctx.font = '700 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Komposisi Skor V-A-K', contentX, nextY + 12);

  const order: LearningStyle[] = ['visual', 'auditori', 'kinestetik'];
  let barY = nextY + 54;

  for (const styleKey of order) {
    const stTheme = LEARNING_STYLE_THEMES[styleKey];
    const score = result.breakdown[styleKey];

    ctx.fillStyle = '#1C1917';
    ctx.font = '600 26px "Inter", system-ui, sans-serif';
    ctx.fillText(stTheme.label, contentX, barY);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#1C1917';
    ctx.font = '700 26px "Inter", system-ui, sans-serif';
    ctx.fillText(`${score.percentage}% (${score.count}/8)`, contentX + contentW, barY);
    ctx.textAlign = 'left';

    // Track
    const trackY = barY + 16;
    drawRoundedRect(ctx, contentX, trackY, contentW, 24, 12);
    ctx.fillStyle = '#F5F5F4';
    ctx.fill();

    // Fill
    const fillW = Math.max(score.percentage > 0 ? 24 : 0, (contentW * score.percentage) / 100);
    if (fillW > 0) {
      drawRoundedRect(ctx, contentX, trackY, fillW, 24, 12);
      ctx.fillStyle = stTheme.accentHex;
      ctx.fill();
    }

    barY += 86;
  }

  // Top Tip Card
  const tipBoxY = Math.max(barY + 10, 940);
  drawRoundedRect(ctx, contentX, tipBoxY, contentW, 184, 24);
  ctx.fillStyle = '#FAF9F6';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#E7E5E4';
  ctx.stroke();

  ctx.fillStyle = theme.darkTextHex;
  ctx.font = '700 20px "Inter", system-ui, sans-serif';
  ctx.fillText('TIPS UTAMA UNTUKMU', contentX + 32, tipBoxY + 46);

  ctx.fillStyle = '#1C1917';
  ctx.font = '500 24px "Inter", system-ui, sans-serif';
  const tipLines = wrapLines(ctx, profile.tips[0], contentW - 64, 3);
  tipLines.forEach((line, idx) => {
    ctx.fillText(line, contentX + 32, tipBoxY + 86 + idx * 34);
  });

  // Footer
  ctx.strokeStyle = '#E7E5E4';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(contentX, 1180);
  ctx.lineTo(contentX + contentW, 1180);
  ctx.stroke();

  ctx.fillStyle = '#57534E';
  ctx.font = '600 22px "Inter", system-ui, sans-serif';
  ctx.fillText('BelajarPas • Kuis Gaya Belajar', contentX, 1226);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#A8A29E';
  ctx.font = '500 20px "Inter", system-ui, sans-serif';
  ctx.fillText('Temukan cara belajarmu sendiri', contentX + contentW, 1226);

  return canvas.toDataURL('image/png');
}

export function downloadResultCardPng(params: ResultCardParams): void {
  const dataUrl = generateResultCardDataUrl(params);
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `BelajarPas-Hasil-${params.result.primaryStyle}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
