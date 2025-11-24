interface MoonIconProps {
  className?: string;
  size?: number;
}

export function MoonIcon({ className = "", size = 24 }: MoonIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Lua Crescente */}
      <path
        d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Estrelas ao redor */}
      <circle cx="19" cy="5" r="0.8" fill="currentColor" />
      <circle cx="17" cy="7" r="0.6" fill="currentColor" />
      <circle cx="20" cy="8" r="0.5" fill="currentColor" />
    </svg>
  );
}
