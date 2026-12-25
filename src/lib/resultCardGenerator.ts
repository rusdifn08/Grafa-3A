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
    throw new Error('Canvas 2D context tidak tersedia di browser ini');
  }

  const profile = LEARNING_STYLE_PROFILES[result.primaryStyle];
  const theme = LEARNING_STYLE_THEMES[result.primaryStyle];
  const levelLabel = getEducationLevelLabel(educationLevel);

  // Warm paper background
  ctx.fillStyle = '#F8F6F1';
  ctx.fillRect(0, 0, width, height);

  // Paper index card surface
  const cardX = 80;
  const cardY = 80;
  const cardW = width - 160;
  const cardH = height - 160;

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 28);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(28, 25, 23, 0.10)';
  ctx.stroke();

  const contentX = 144;
  const contentW = width - 288;

  // Flat notebook margin mark
  drawRoundedRect(ctx, contentX, 148, 36, 40, 6);
  ctx.strokeStyle = '#1C1917';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(contentX + 11, 149);
  ctx.lineTo(contentX + 11, 187);
  ctx.strokeStyle = '#1D4ED8';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#1C1917';
  ctx.font = '500 34px "Newsreader", Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('BelajarPas', contentX + 52, 179);

  // Right quiet meta
  ctx.textAlign = 'right';
  ctx.fillStyle = '#78716C';
  ctx.font = '400 22px "JetBrains Mono", monospace';
  ctx.fillText(levelLabel ? `${levelLabel} · V-A-K` : 'Kuis gaya belajar', contentX + contentW, 176);
  ctx.textAlign = 'left';

  // Header hairline
  ctx.beginPath();
  ctx.moveTo(contentX, 224);
  ctx.lineTo(contentX + contentW, 224);
  ctx.strokeStyle = 'rgba(28, 25, 23, 0.10)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Context label
  ctx.fillStyle = '#78716C';
  ctx.font = '400 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`Profil belajar · ${userName}`, contentX, 304);

  // Serif title + hand-drawn ink underline signature
  ctx.fillStyle = '#1C1917';
  ctx.font = '400 72px "Newsreader", Georgia, serif';
  ctx.fillText(profile.title, contentX, 396);
  const titleWidth = Math.min(ctx.measureText(profile.title).width, contentW);

  ctx.beginPath();
  ctx.moveTo(contentX, 422);
  ctx.quadraticCurveTo(contentX + titleWidth * 0.45, 408, contentX + titleWidth, 419);
  ctx.strokeStyle = theme.accentHex;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Tagline
  ctx.fillStyle = '#57534E';
  ctx.font = '400 26px "Plus Jakarta Sans", system-ui, sans-serif';
  const taglineLines = wrapLines(ctx, profile.tagline.replace(/\.$/, ''), contentW, 2);
  taglineLines.forEach((line, idx) => {
    ctx.fillText(line, contentX, 476 + idx * 36);
  });

  // Secondary combination note
  let nextY = 580;
  if (result.secondaryStyle) {
    const secTheme = LEARNING_STYLE_THEMES[result.secondaryStyle];
    ctx.beginPath();
    ctx.arc(contentX + 8, nextY - 8, 7, 0, Math.PI * 2);
    ctx.fillStyle = secTheme.accentHex;
    ctx.fill();

    ctx.fillStyle = '#57534E';
    ctx.font = '500 23px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(`Kecenderungan pendamping: ${secTheme.label}`, contentX + 26, nextY);
    nextY += 72;
  }

  // Divider above chart
  ctx.beginPath();
  ctx.moveTo(contentX, nextY);
  ctx.lineTo(contentX + contentW, nextY);
  ctx.strokeStyle = 'rgba(28, 25, 23, 0.08)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Single-accent V-A-K chart
  ctx.fillStyle = '#1C1917';
  ctx.font = '500 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Komposisi skor V-A-K', contentX, nextY + 56);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#78716C';
  ctx.font = '400 22px "JetBrains Mono", monospace';
  ctx.fillText('Total 100%', contentX + contentW, nextY + 56);
  ctx.textAlign = 'left';

  const order: LearningStyle[] = ['visual', 'auditori', 'kinestetik'];
  let barY = nextY + 120;

  for (const styleKey of order) {
    const stTheme = LEARNING_STYLE_THEMES[styleKey];
    const score = result.breakdown[styleKey];
    const isPrimary = styleKey === result.primaryStyle;

    ctx.fillStyle = isPrimary ? '#1C1917' : '#57534E';
    ctx.font = `${isPrimary ? '500' : '400'} 26px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.fillText(stTheme.label, contentX, barY);

    if (isPrimary) {
      const labelW = ctx.measureText(stTheme.label).width;
      ctx.fillStyle = theme.accentHex;
      ctx.font = '400 20px "JetBrains Mono", monospace';
      ctx.fillText('Utama', contentX + labelW + 16, barY);
    }

    ctx.textAlign = 'right';
    ctx.fillStyle = isPrimary ? '#1C1917' : '#57534E';
    ctx.font = `${isPrimary ? '500' : '400'} 24px "JetBrains Mono", monospace`;
    ctx.fillText(`${score.percentage}%  (${score.count}/8)`, contentX + contentW, barY);
    ctx.textAlign = 'left';

    const trackY = barY + 18;
    drawRoundedRect(ctx, contentX, trackY, contentW, 18, 9);
    ctx.fillStyle = '#F3F0E9';
    ctx.fill();

    const fillW = Math.max(score.percentage > 0 ? 18 : 0, (contentW * score.percentage) / 100);
    if (fillW > 0) {
      drawRoundedRect(ctx, contentX, trackY, fillW, 18, 9);
      ctx.fillStyle = isPrimary ? theme.accentHex : '#A8A29E';
      ctx.fill();
    }

    barY += 92;
  }

  // Top tip inset
  const tipBoxY = Math.max(barY + 16, 956);
  drawRoundedRect(ctx, contentX, tipBoxY, contentW, 168, 18);
  ctx.fillStyle = '#F3F0E9';
  ctx.fill();

  ctx.fillStyle = '#78716C';
  ctx.font = '400 20px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Tips utama untuk minggu ini', contentX + 32, tipBoxY + 46);

  ctx.fillStyle = '#1C1917';
  ctx.font = '400 23px "Plus Jakarta Sans", system-ui, sans-serif';
  const tipLines = wrapLines(ctx, profile.tips[0], contentW - 64, 3);
  tipLines.forEach((line, idx) => {
    ctx.fillText(line, contentX + 32, tipBoxY + 86 + idx * 34);
  });

  // Footer
  ctx.beginPath();
  ctx.moveTo(contentX, 1172);
  ctx.lineTo(contentX + contentW, 1172);
  ctx.strokeStyle = 'rgba(28, 25, 23, 0.08)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#78716C';
  ctx.font = '400 20px "JetBrains Mono", monospace';
  ctx.fillText('BelajarPas · Kuis gaya belajar', contentX, 1216);

  ctx.textAlign = 'right';
  ctx.fillText('V · A · K', contentX + contentW, 1216);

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
