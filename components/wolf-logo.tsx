export function WolfLogo({ size = 40, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="MatroxMata logo"
    >
      <defs>
        <linearGradient id="mm-wolf" x1="0" y1="0" x2="100" y2="100">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="55%" stopColor="#7a1fd0" />
          <stop offset="100%" stopColor="#e11d48" />
        </linearGradient>
      </defs>
      <path
        d="M14 14 L28 34 L22 56 L36 74 L50 88 L64 74 L78 56 L72 34 L86 14 L66 26 L50 22 L34 26 Z"
        fill="url(#mm-wolf)"
        opacity="0.18"
      />
      <path
        d="M14 14 L28 34 L22 56 L36 74 L50 88 L64 74 L78 56 L72 34 L86 14 L66 26 L50 22 L34 26 Z"
        stroke="url(#mm-wolf)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M32 40 L44 46 L38 54 Z" fill="url(#mm-wolf)" />
      <path d="M68 40 L56 46 L62 54 Z" fill="url(#mm-wolf)" />
      <path d="M50 52 L44 62 L50 66 L56 62 Z" fill="url(#mm-wolf)" />
      <path d="M50 70 L46 66 L50 74 L54 66 Z" fill="url(#mm-wolf)" />
      <path
        d="M26 20 L36 30 M74 20 L64 30"
        stroke="url(#mm-wolf)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
