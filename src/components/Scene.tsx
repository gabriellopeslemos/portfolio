import { useMemo } from 'react'

// Minimal sunset scene: sky, striped sun, water and two palms.
// Everything is SVG so it stays sharp and light (no image downloads).

function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

const HORIZON = 600

function Palm({ x, y, scale = 1, flip = false, delay = 0 }: { x: number; y: number; scale?: number; flip?: boolean; delay?: number }) {
  const fronds = [
    'M0 0 C -40 -20, -110 -10, -160 40 C -110 0, -50 -2, 0 8 Z',
    'M0 0 C -30 -40, -100 -60, -150 -30 C -95 -45, -40 -25, 0 6 Z',
    'M0 0 C -10 -50, -40 -100, -90 -110 C -45 -85, -20 -50, 4 4 Z',
    'M0 0 C 20 -50, 60 -95, 110 -100 C 65 -80, 30 -45, -4 4 Z',
    'M0 0 C 40 -40, 110 -55, 160 -25 C 105 -40, 50 -20, 0 6 Z',
    'M0 0 C 45 -15, 120 -5, 165 45 C 115 5, 55 0, 0 8 Z',
    'M0 0 C 20 10, 60 40, 80 100 C 50 50, 25 25, -2 6 Z',
    'M0 0 C -20 10, -55 40, -75 95 C -45 50, -22 25, 2 6 Z',
  ]
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <path d="M-6 0 C 10 -180, 30 -330, 70 -470 L 84 -466 C 46 -330, 28 -180, 14 0 Z" fill="var(--palm)" />
      <g transform="translate(77 -470)">
        <g className="sway" style={{ animationDelay: `${delay}s` }}>
          {fronds.map((d, i) => (
            <path key={i} d={d} fill="var(--palm)" />
          ))}
          <circle r="10" fill="var(--palm)" />
        </g>
      </g>
    </g>
  )
}

export default function Scene() {
  return (
    <svg className="scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d0b3d" />
          <stop offset=".28" stopColor="#4b1a6e" />
          <stop offset=".5" stopColor="#a02a7f" />
          <stop offset=".64" stopColor="#ff4f7b" />
          <stop offset=".7" stopColor="#ff8a5c" />
          <stop offset=".75" stopColor="#ffc46b" />
        </linearGradient>
        <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3a3" />
          <stop offset=".55" stopColor="#ffc35c" />
          <stop offset="1" stopColor="#ff6a5c" />
        </linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a2a77" />
          <stop offset=".35" stopColor="#3e1757" />
          <stop offset="1" stopColor="#170a2c" />
        </linearGradient>
        <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#170a2c" stopOpacity="0" />
          <stop offset="1" stopColor="#170a2c" />
        </linearGradient>
        <radialGradient id="glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ffb35c" stopOpacity=".7" />
          <stop offset="1" stopColor="#ff4f7b" stopOpacity="0" />
        </radialGradient>
        <mask id="sunStripes">
          <rect x="0" y="0" width="1600" height="900" fill="#fff" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x="0" y={HORIZON - 70 + i * 13} width="1600" height={2 + i * 1.4} fill="#000" />
          ))}
        </mask>
        <filter id="blur" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      <rect width="1600" height={HORIZON + 2} fill="url(#sky)" />

      {/* stars */}
      {useMemo(() => {
        const r = rng(3)
        return Array.from({ length: 40 }, (_, i) => (
          <circle key={i} cx={r() * 1600} cy={r() * 260} r={r() * 1.3 + 0.3} fill="#fff" className="star" style={{ animationDelay: `${r() * 4}s` }} />
        ))
      }, [])}

      {/* sun */}
      <circle cx="880" cy={HORIZON - 40} r="260" fill="url(#glow)" />
      <circle cx="880" cy={HORIZON - 40} r="150" fill="url(#sun)" mask="url(#sunStripes)" />

      {/* water */}
      <rect y={HORIZON} width="1600" height={900 - HORIZON} fill="url(#water)" />
      <g className="shimmer">
        {Array.from({ length: 14 }, (_, i) => {
          const w = 280 - i * 18
          return <rect key={i} x={880 - w / 2 + Math.sin(i * 1.7) * 14} y={HORIZON + 6 + i * 12} width={w} height="3" rx="1.5" fill="#ffc46b" opacity={0.75 - i * 0.045} />
        })}
      </g>
      <rect y="700" width="1600" height="200" fill="url(#fade)" />

      {/* palms */}
      <Palm x={90} y={930} scale={1.25} delay={0} />
      <Palm x={1530} y={940} scale={1.2} flip delay={0.6} />
    </svg>
  )
}
