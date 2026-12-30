// Authentic lightweight SVG/CSS Indian carnival & mela architectural decorations

export function FestoonLights({ className = '' }: { className?: string }) {
  const bulbs = [
    { cx: 50, cy: 24, cls: 'bulb-twinkle-a', r: 5.5 },
    { cx: 118, cy: 40, cls: 'bulb-twinkle-b', r: 6 },
    { cx: 188, cy: 49, cls: 'bulb-twinkle-c', r: 5.5 },
    { cx: 262, cy: 52, cls: 'bulb-twinkle-a', r: 6 },
    { cx: 338, cy: 48, cls: 'bulb-twinkle-b', r: 5.5 },
    { cx: 414, cy: 38, cls: 'bulb-twinkle-c', r: 6 },
    { cx: 490, cy: 22, cls: 'bulb-twinkle-a', r: 5.5 },
    { cx: 562, cy: 36, cls: 'bulb-twinkle-b', r: 6 },
    { cx: 636, cy: 47, cls: 'bulb-twinkle-c', r: 5.5 },
    { cx: 715, cy: 52, cls: 'bulb-twinkle-a', r: 6 },
    { cx: 794, cy: 47, cls: 'bulb-twinkle-b', r: 5.5 },
    { cx: 870, cy: 36, cls: 'bulb-twinkle-c', r: 6 },
    { cx: 945, cy: 20, cls: 'bulb-twinkle-a', r: 5.5 },
    { cx: 1020, cy: 36, cls: 'bulb-twinkle-b', r: 6 },
    { cx: 1094, cy: 47, cls: 'bulb-twinkle-c', r: 5.5 },
    { cx: 1170, cy: 52, cls: 'bulb-twinkle-a', r: 6 },
    { cx: 1246, cy: 48, cls: 'bulb-twinkle-b', r: 5.5 },
    { cx: 1320, cy: 38, cls: 'bulb-twinkle-c', r: 6 },
    { cx: 1390, cy: 24, cls: 'bulb-twinkle-a', r: 5.5 },
  ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none w-full overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1440 76"
        preserveAspectRatio="none"
        className="w-full h-11 sm:h-14 block animate-light-swing"
      >
        <defs>
          <radialGradient id="festoonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7D6" stopOpacity="1" />
            <stop offset="36%" stopColor="#F5B838" stopOpacity="0.88" />
            <stop offset="72%" stopColor="#D95D14" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#D95D14" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M0,4 Q245,86 490,14 Q718,86 945,12 Q1192,86 1440,8"
          fill="none"
          stroke="#1E0A08"
          strokeOpacity="0.72"
          strokeWidth="2.6"
        />
        <path
          d="M0,4 Q245,86 490,14 Q718,86 945,12 Q1192,86 1440,8"
          fill="none"
          stroke="#F5B838"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        {bulbs.map((b) => (
          <g key={b.cx} className={b.cls}>
            <circle cx={b.cx} cy={b.cy + 5} r={b.r * 3.1} fill="url(#festoonGlow)" />
            <rect
              x={b.cx - 2.5}
              y={b.cy - 4}
              width="5"
              height="6"
              rx="1"
              fill="#3A1D12"
            />
            <circle cx={b.cx} cy={b.cy + 5} r={b.r} fill="#FFE99A" />
            <circle cx={b.cx - 1.5} cy={b.cy + 3.5} r={b.r * 0.42} fill="#FFFFFF" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function CarnivalAwningValance({
  bottomBg = '#FFF8EC',
  variant = 'red-gold',
  className = '',
}: {
  bottomBg?: string;
  variant?: 'red-gold' | 'red-cream';
  className?: string;
}) {
  const count = 24;
  const width = 60;
  const totalWidth = count * width;
  const altFill = variant === 'red-gold' ? '#F5B838' : '#FFF8EC';
  const mainFill = variant === 'red-gold' ? '#A91214' : '#B01716';
  const altFill2 = variant === 'red-gold' ? '#FFF8EC' : '#FFF8EC';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none w-full overflow-hidden leading-none ${className}`}
      style={{ backgroundColor: bottomBg }}
    >
      <div className="h-1.5 w-full bg-gradient-to-r from-[#8A0F12] via-[#FFD15C] to-[#8A0F12]" />
      <svg
        viewBox={`0 0 ${totalWidth} 38`}
        preserveAspectRatio="none"
        className="w-full h-7 sm:h-9 block"
      >
        {Array.from({ length: count }).map((_, i) => {
          const x = i * width;
          const fill =
            variant === 'red-gold'
              ? i % 3 === 0
                ? mainFill
                : i % 3 === 1
                  ? altFill
                  : '#D95D14'
              : i % 2 === 0
                ? mainFill
                : altFill2;
          return (
            <g key={i}>
              <path
                d={`M${x},0 L${x + width},0 L${x + width},12 A${width / 2},22 0 0,1 ${x},12 Z`}
                fill={fill}
              />
              <path
                d={`M${x},12 A${width / 2},22 0 0,0 ${x + width},12`}
                fill="none"
                stroke="#FDE8A5"
                strokeWidth="2.2"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function CarnivalPennants({ className = '' }: { className?: string }) {
  const palette = ['#C51C1B', '#F5B838', '#D95D14', '#4D0A0E', '#FFF8EC'];
  const flags = Array.from({ length: 24 }).map((_, i) => {
    const x1 = i * 60;
    const x2 = x1 + 60;
    const xm = x1 + 30;
    const t = (i / 23) * Math.PI;
    const sag = Math.sin(t) * 16;
    return {
      points: `${x1},${4 + sag} ${x2},${4 + sag} ${xm},${42 + sag}`,
      fill: palette[i % palette.length],
    };
  });

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none w-full overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1440 66"
        preserveAspectRatio="none"
        className="w-full h-10 sm:h-12 block animate-bunting-sway"
      >
        <path
          d="M0,4 Q720,36 1440,4"
          fill="none"
          stroke="#F5B838"
          strokeWidth="2.2"
          strokeOpacity="0.9"
        />
        {flags.map((f, idx) => (
          <polygon
            key={idx}
            points={f.points}
            fill={f.fill}
            stroke="#240908"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
        ))}
      </svg>
    </div>
  );
}

const CONFETTI_PIECES = [
  { left: '6%', size: 7, color: '#FFD15C', dur: '11s', delay: '0s', round: false },
  { left: '15%', size: 6, color: '#C51C1B', dur: '14s', delay: '-3s', round: true },
  { left: '24%', size: 8, color: '#D95D14', dur: '12.5s', delay: '-6s', round: false },
  { left: '36%', size: 5, color: '#FFF8EC', dur: '15s', delay: '-1.5s', round: true },
  { left: '49%', size: 7, color: '#F5B838', dur: '13s', delay: '-7.5s', round: false },
  { left: '62%', size: 6, color: '#C51C1B', dur: '11.8s', delay: '-4s', round: true },
  { left: '74%', size: 8, color: '#FFD15C', dur: '14.5s', delay: '-9s', round: false },
  { left: '84%', size: 6, color: '#D95D14', dur: '12s', delay: '-2s', round: true },
  { left: '93%', size: 7, color: '#FFF8EC', dur: '13.8s', delay: '-5.5s', round: false },
];

export function CarnivalConfetti({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${className}`}
    >
      {CONFETTI_PIECES.map((piece, idx) => (
        <span
          key={idx}
          className="absolute top-0 animate-confetti-drift"
          style={{
            left: piece.left,
            width: `${piece.size}px`,
            height: piece.round ? `${piece.size}px` : `${piece.size * 1.4}px`,
            borderRadius: piece.round ? '9999px' : '1px',
            backgroundColor: piece.color,
            animationDuration: piece.dur,
            animationDelay: piece.delay,
          }}
        />
      ))}
    </div>
  );
}

export function CarnivalSignboard({
  kicker,
  title,
  accent,
  subtitle,
  tone = 'maroon',
}: {
  kicker: string;
  title: string;
  accent?: string;
  subtitle?: string;
  tone?: 'maroon' | 'cream';
}) {
  const isDark = tone === 'maroon';
  return (
    <div
      className={`relative px-5 py-4 sm:px-7 sm:py-5 rounded-sm carnival-signboard-frame ${
        isDark
          ? 'bg-gradient-to-b from-[#4D0A0E] to-[#2B0709] text-[#FFF8EC]'
          : 'bg-gradient-to-b from-[#FFFDF7] to-[#F6E9CE] text-[#1E0A08]'
      }`}
    >
      {/* Four tiny corner brass rivets */}
      <span aria-hidden="true" className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full bg-[#F5B838]" />
      <span aria-hidden="true" className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#F5B838]" />
      <span aria-hidden="true" className="absolute bottom-2 left-2 w-1.5 h-1.5 rounded-full bg-[#F5B838]" />
      <span aria-hidden="true" className="absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full bg-[#F5B838]" />

      <p
        className={`text-[11px] sm:text-xs font-extrabold tracking-[0.2em] uppercase ${
          isDark ? 'text-[#FFD15C]' : 'text-[#C51C1B]'
        }`}
      >
        {kicker}
      </p>
      <h2
        className={`mt-1.5 font-editorial font-black text-[clamp(1.75rem,4vw,3.1rem)] leading-[1.06] text-balance ${
          isDark ? 'text-[#FFF8EC]' : 'text-[#1E0A08]'
        }`}
      >
        {title}{' '}
        {accent && (
          <span className={isDark ? 'italic text-[#F5B838]' : 'italic text-[#C51C1B]'}>
            {accent}
          </span>
        )}
      </h2>
      {subtitle && (
        <p
          className={`mt-2 text-xs sm:text-sm leading-relaxed max-w-2xl ${
            isDark ? 'text-[#F6E9CE]/90' : 'text-[#2A120E]/85'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
