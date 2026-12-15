import React, { useMemo } from 'react';

// Symmetric heart path in a 240x220 viewBox
const HEART_PATH =
  'M120 202 C120 202 22 140 22 72 C22 36 50 16 80 16 C99 16 113 26 120 40 C127 26 141 16 160 16 C190 16 218 36 218 72 C218 140 120 202 120 202 Z';

// Warm rose/burgundy mosaic palette (cycles softly across pieces)
const PIECE_COLORS = [
  '#c94a63',
  '#d85f76',
  '#b63b55',
  '#e0768a',
  '#a9324d',
  '#cf566e',
  '#e68a9b',
  '#bc425c',
];

// 40 visible cells laid out along the heart contour (6+8+8+7+6+3+2 = 40)
function buildHeartPieces() {
  const rows = [
    { y: 20, h: 27, w: 29, xs: [34, 62, 89, 123, 150, 178] }, // top two lobes (6)
    { y: 46, h: 27, w: 25.5, xs: [19, 44, 69, 94.5, 120, 145.5, 171, 196] }, // upper wide (8)
    { y: 72, h: 27, w: 25.5, xs: [19, 44, 69, 94.5, 120, 145.5, 171, 196] }, // widest (8)
    { y: 98, h: 27, w: 27, xs: [27, 53.5, 80, 106.5, 133, 159.5, 186] }, // mid taper (7)
    { y: 124, h: 27, w: 26.5, xs: [41, 67, 93.5, 120, 146.5, 173] }, // lower taper (6)
    { y: 150, h: 27, w: 30, xs: [75, 105, 135] }, // near tip (3)
    { y: 176, h: 30, w: 28, xs: [93, 120] }, // bottom tip (2)
  ];

  const pieces = [];
  let idx = 0;
  for (const row of rows) {
    for (const x of row.xs) {
      const cx = x + row.w / 2;
      const cy = row.y + row.h / 2;
      // Slight deterministic offset angle for flying-in snap feel
      const angle = ((idx * 37) % 24) - 12;
      const color = PIECE_COLORS[(idx * 3 + Math.floor(idx / 6)) % PIECE_COLORS.length];
      pieces.push({
        index: idx,
        x,
        y: row.y,
        w: row.w,
        h: row.h,
        cx,
        cy,
        angle,
        color,
      });
      idx += 1;
    }
  }
  return pieces;
}

const SPARKLES = [
  { cx: 28, cy: 26, r: 3, delay: '0s' },
  { cx: 214, cy: 30, r: 2.5, delay: '0.4s' },
  { cx: 14, cy: 118, r: 2, delay: '0.8s' },
  { cx: 226, cy: 110, r: 3, delay: '1.1s' },
  { cx: 52, cy: 192, r: 2.2, delay: '0.6s' },
  { cx: 190, cy: 190, r: 2.6, delay: '1.4s' },
];

export default function LovePuzzle({
  filledCount = 0,
  essayDone = false,
  latestIndex = -1,
  size = 'md',
  showCaption = true,
  compact = false,
}) {
  const pieces = useMemo(() => buildHeartPieces(), []);
  const clampedFilled = Math.max(0, Math.min(40, filledCount));
  const isComplete = clampedFilled === 40 && essayDone;
  const totalParts = clampedFilled + (essayDone ? 1 : 0);
  const pct = Math.round((totalParts / 41) * 100);
  const clipId = useMemo(
    () => `heart-clip-${Math.random().toString(36).slice(2, 8)}`,
    []
  );

  return (
    <div className={`puzzle-wrap puzzle-${size} ${isComplete ? 'puzzle-complete' : ''} ${compact ? 'puzzle-compact' : ''}`}>
      <div className="puzzle-stage">
        <svg
          viewBox="0 0 240 220"
          className="puzzle-svg"
          role="img"
          aria-label={`Puzzle hati terisi ${clampedFilled} dari 40 pertanyaan${essayDone ? ' dan esai selesai' : ''}`}
        >
          <defs>
            <clipPath id={clipId}>
              <path d={HEART_PATH} />
            </clipPath>
            <linearGradient id="sealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff2f4" />
              <stop offset="50%" stopColor="#ffd3dc" />
              <stop offset="100%" stopColor="#f8a8b8" />
            </linearGradient>
          </defs>

          {/* Soft heart base silhouette */}
          <path d={HEART_PATH} className="puzzle-base" />

          {/* 40 mosaic puzzle tiles clipped smoothly inside the heart */}
          <g clipPath={`url(#${clipId})`}>
            {pieces.map((p) => {
              const isFilled = p.index < clampedFilled;
              const isLatest = p.index === latestIndex && isFilled;
              return (
                <rect
                  key={p.index}
                  x={p.x + 0.8}
                  y={p.y + 0.8}
                  width={p.w - 1.6}
                  height={p.h - 1.6}
                  rx="4"
                  ry="4"
                  fill={isFilled ? p.color : 'rgba(201, 74, 99, 0.08)'}
                  stroke={isFilled ? 'rgba(255, 245, 247, 0.52)' : 'rgba(143, 52, 72, 0.14)'}
                  strokeWidth="1"
                  className={`puzzle-piece ${isFilled ? 'filled' : 'empty'} ${isLatest ? 'latest' : ''}`}
                  style={{
                    transformOrigin: `${p.cx}px ${p.cy}px`,
                    '--enter-angle': `${p.angle}deg`,
                  }}
                />
              );
            })}
          </g>

          {/* Outer delicate heart outline */}
          <path d={HEART_PATH} className="puzzle-outline" />

          {/* Center seal piece (41st piece) representing the essay */}
          {essayDone && (
            <g className="puzzle-seal">
              <circle cx="120" cy="108" r="24" fill="rgba(255,255,255,0.22)" />
              <path
                d="M120 124 C120 124 101 112 101 100 C101 93.5 106 89 111.5 89 C115.5 89 118.4 91 120 94 C121.6 91 124.5 89 128.5 89 C134 89 139 93.5 139 100 C139 112 120 124 120 124 Z"
                fill="url(#sealGrad)"
                stroke="#fff"
                strokeWidth="1.5"
              />
            </g>
          )}

          {/* Celebration sparkles when complete */}
          {isComplete &&
            SPARKLES.map((s, i) => (
              <circle
                key={i}
                cx={s.cx}
                cy={s.cy}
                r={s.r}
                className="puzzle-sparkle"
                style={{ animationDelay: s.delay }}
              />
            ))}
        </svg>
      </div>

      {showCaption && (
        <div className="puzzle-caption">
          <div className="puzzle-pct">
            {isComplete ? '100% Utuh' : `${pct}% Terangkai`}
          </div>
          <div className="puzzle-meta">
            {isComplete
              ? '40 keping + esai menyatu sempurna'
              : `${clampedFilled}/40 pertanyaan${essayDone ? ' • Esai selesai' : ' • Menunggu esai'}`}
          </div>
        </div>
      )}
    </div>
  );
}
