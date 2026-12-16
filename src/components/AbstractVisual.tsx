export function AbstractVisual({ variant, prefix }: { variant: 'field' | 'waves'; prefix: string }) {
  return (
    <div className="signal-visual" aria-hidden="true">
      {variant === 'field' ? <FieldGraphic prefix={prefix} /> : <WaveGraphic prefix={prefix} />}
    </div>
  )
}

function FieldGraphic({ prefix }: { prefix: string }) {
  const glowA = `${prefix}-glow-a`
  const glowB = `${prefix}-glow-b`
  const line = `${prefix}-line`
  return (
    <svg viewBox="0 0 640 440" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={glowA} cx="72%" cy="38%" r="58%">
          <stop offset="0%" stopColor="var(--visual-glow-a)" stopOpacity="0.95" />
          <stop offset="55%" stopColor="var(--visual-glow-a)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--visual-glow-a)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={glowB} cx="28%" cy="78%" r="52%">
          <stop offset="0%" stopColor="var(--visual-glow-b)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="var(--visual-glow-b)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={line} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--visual-line-start)" />
          <stop offset="100%" stopColor="var(--visual-line-end)" />
        </linearGradient>
      </defs>
      <rect width="640" height="440" fill="var(--visual-bg)" />
      <rect width="640" height="440" fill={`url(#${glowA})`} />
      <rect width="640" height="440" fill={`url(#${glowB})`} />
      <g fill="none" stroke={`url(#${line})`} strokeWidth="1.25">
        <ellipse cx="400" cy="214" rx="36" ry="24" opacity="0.95" />
        <ellipse cx="400" cy="214" rx="84" ry="52" opacity="0.8" />
        <ellipse cx="400" cy="214" rx="142" ry="86" opacity="0.62" />
        <ellipse cx="400" cy="214" rx="210" ry="128" opacity="0.45" />
        <ellipse cx="400" cy="214" rx="290" ry="176" opacity="0.28" />
      </g>
      <g fill="var(--visual-node)">
        <circle cx="400" cy="214" r="4.5" />
        <circle cx="468" cy="188" r="2.4" opacity="0.8" />
        <circle cx="338" cy="248" r="2" opacity="0.6" />
        <circle cx="512" cy="246" r="1.6" opacity="0.45" />
      </g>
    </svg>
  )
}

function WaveGraphic({ prefix }: { prefix: string }) {
  const glowA = `${prefix}-glow-a`
  const glowB = `${prefix}-glow-b`
  const line = `${prefix}-line`
  return (
    <svg viewBox="0 0 640 520" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={glowA} cx="70%" cy="30%" r="60%">
          <stop offset="0%" stopColor="var(--visual-glow-a)" stopOpacity="0.8" />
          <stop offset="100%" stopColor="var(--visual-glow-a)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={glowB} cx="20%" cy="80%" r="55%">
          <stop offset="0%" stopColor="var(--visual-glow-b)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--visual-glow-b)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={line} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--visual-line-start)" />
          <stop offset="50%" stopColor="var(--visual-line-mid)" />
          <stop offset="100%" stopColor="var(--visual-line-end)" />
        </linearGradient>
      </defs>
      <rect width="640" height="520" fill="var(--visual-bg)" />
      <rect width="640" height="520" fill={`url(#${glowA})`} />
      <rect width="640" height="520" fill={`url(#${glowB})`} />
      <g fill="none" stroke={`url(#${line})`} strokeLinecap="round">
        <path d="M-20 300 C 80 240, 160 360, 280 286 S 470 180, 660 250" strokeWidth="1.6" />
        <path d="M-20 340 C 90 280, 180 400, 300 326 S 500 220, 660 290" strokeWidth="1.3" opacity="0.75" />
        <path d="M-20 380 C 110 320, 200 440, 320 366 S 520 260, 660 330" strokeWidth="1.1" opacity="0.5" />
        <path d="M40 150 C 140 110, 200 190, 300 150 S 460 80, 600 140" strokeWidth="1.2" opacity="0.55" />
      </g>
      <g fill="var(--visual-node)">
        <circle cx="300" cy="150" r="3.5" />
        <circle cx="470" cy="214" r="2.5" opacity="0.75" />
        <circle cx="180" cy="318" r="2" opacity="0.55" />
      </g>
    </svg>
  )
}
