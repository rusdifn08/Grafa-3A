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
  barClassName = 'bg-[#2563EB]',
  trackClassName = 'bg-[#E7E5E4]',
  heightClassName = 'h-2',
}: ProgressBarProps) {
  const safeMax = max <= 0 ? 100 : max;
  const clamped = Math.max(0, Math.min(safeMax, value));
  const percent = (clamped / safeMax) * 100;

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
        className={`h-full rounded-full transition-all duration-500 ease-out ${barClassName}`}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
