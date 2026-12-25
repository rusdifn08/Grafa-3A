interface InkUnderlineProps {
  color?: string;
  className?: string;
}

export function InkUnderline({ color = '#1D4ED8', className = '' }: InkUnderlineProps) {
  return (
    <svg
      viewBox="0 0 180 10"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none block h-2 w-full ${className}`}
    >
      <path
        d="M2 7.5C42 3.2 128 2.4 178 6.2"
        stroke={color}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
