interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  barClassName?: string;
  trackClassName?: string;
  heightClassName?: string;
}

export function ProgressBar({
  value,
  max = 100,
  label = 'Progres',
  barClassName = 'bg-[#1D4ED8]',
  trackClassName = 'bg-[#E7E5E4]',
  heightClassName = 'h-1.5',
}: ProgressBarProps) {
  const safeMax = max <= 0 ? 100 : max;
  const clamped = Math.max(0, Math.min(safeMax, value));
  const ratio = clamped / safeMax;

  return (
    <div
      className={`w-full overflow-hidden rounded-full ${trackClassName} ${heightClassName}`}
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={safeMax}
    >
      <div
        className={`h-full w-full origin-left rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${barClassName}`}
        style={{ transform: `scaleX(${ratio})` }}
      />
    </div>
  );
}
