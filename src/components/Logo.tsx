type LogoProps = {
  size?: number;
  className?: string;
  wordmark?: boolean;
  light?: boolean;
};

/**
 * TECHVERSE mark — a house silhouette whose interior holds an isometric
 * connected cube; circuit traces leave the cube and terminate in nodes on
 * the walls. Drawn as vector so it stays crisp at 16px and in one colour.
 */
export function LogoMark({
  size = 36,
  className = "",
  light = false,
}: Omit<LogoProps, "wordmark">) {
  const ink = light ? "#FFFFFF" : "#141B34";
  const accent = light ? "#FFFFFF" : "#485BFF";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      role="img"
      aria-label="TECHVERSE logo"
      className={className}
    >
      {/* house shell */}
      <path
        d="M3.6 18.4 20 5.2l16.4 13.2"
        stroke={ink}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.6 20.6V33.4h24.8V20.6"
        stroke={ink}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* circuit traces */}
      <path
        d="M13.6 24.2H9.2M26.4 24.2h4.4M20 17.4v2.2"
        stroke={accent}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="7.6" cy="24.2" r="1.7" fill={accent} />
      <circle cx="32.4" cy="24.2" r="1.7" fill={accent} />
      <circle cx="20" cy="17.4" r="1.7" fill={accent} />
      {/* isometric connected cube */}
      <path
        d="M20 21.2 26.6 25 20 28.8 13.4 25Z"
        fill={accent}
        fillOpacity="0.18"
        stroke={accent}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M13.4 25v5.6L20 34.4V28.8Z"
        stroke={accent}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M26.6 25v5.6L20 34.4V28.8Z"
        stroke={accent}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  size = 34,
  className = "",
  wordmark = true,
  light = false,
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={size} light={light} />
      {wordmark ? (
        <span
          className="font-display font-bold leading-none tracking-[0.02em]"
          style={{
            fontSize: size * 0.55,
            color: light ? "#FFFFFF" : "#141B34",
          }}
        >
          TECH<span style={{ color: light ? "#FFFFFF" : "#485BFF" }}>VERSE</span>
        </span>
      ) : null}
    </span>
  );
}
