import { useMemo } from 'react'

// Hand-built sunset city scene: sky, sun, skyline, bridge, ferris wheel, water and palms.
// Everything is SVG so it stays sharp and light (no image downloads).

function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

const HORIZON = 600

type Building = { x: number; w: number; h: number; windows: { x: number; y: number }[] }

function makeSkyline(seed: number, startX: number, endX: number, minH: number, maxH: number, winChance: number) {
  const r = rng(seed)
  const out: Building[] = []
  let x = startX
  while (x < endX) {
    const w = 26 + r() * 46
    const h = minH + Math.pow(r(), 1.6) * (maxH - minH)
    const windows: { x: number; y: number }[] = []
    for (let wy = HORIZON - h + 12; wy < HORIZON - 8; wy += 11) {
      for (let wx = x + 5; wx < x + w - 6; wx += 8) {
        if (r() < winChance) windows.push({ x: wx, y: wy })
      }
    }
    out.push({ x, w, h, windows })
    x += w + 2 + r() * 6
  }
  return out
}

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

function FerrisWheel({ x, y, r }: { x: number; y: number; r: number }) {
  const spokes = Array.from({ length: 16 }, (_, i) => (i * Math.PI * 2) / 16)
  return (
    <g transform={`translate(${x} ${y})`} className="ferris">
      <path d={`M ${-r * 0.55} ${HORIZON - y} L 0 0 L ${r * 0.55} ${HORIZON - y}`} stroke="#3a1a5c" strokeWidth="6" fill="none" />
      <g className="wheel">
        <circle r={r} stroke="#ff7ad9" strokeOpacity=".75" strokeWidth="3" fill="none" />
        <circle r={r * 0.82} stroke="#ff7ad9" strokeOpacity=".35" strokeWidth="1.5" fill="none" />
        {spokes.map((a, i) => (
          <g key={i}>
            <line x1="0" y1="0" x2={Math.cos(a) * r} y2={Math.sin(a) * r} stroke="#ff9be6" strokeOpacity=".45" strokeWidth="1.5" />
            <circle cx={Math.cos(a) * r} cy={Math.sin(a) * r} r="5" fill="#ffd36e" className="bulb" style={{ animationDelay: `${(i % 4) * 0.4}s` }} />
          </g>
        ))}
      </g>
      <circle r="8" fill="#3a1a5c" />
    </g>
  )
}

export default function Scene() {
  const far = useMemo(() => makeSkyline(7, 820, 1600, 60, 170, 0.12), [])
  const near = useMemo(() => makeSkyline(42, 960, 1600, 90, 340, 0.22), [])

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
        return Array.from({ length: 70 }, (_, i) => (
          <circle key={i} cx={r() * 1600} cy={r() * 260} r={r() * 1.3 + 0.3} fill="#fff" className="star" style={{ animationDelay: `${r() * 4}s` }} />
        ))
      }, [])}

      {/* clouds */}
      <g filter="url(#blur)" opacity=".55">
        <ellipse cx="300" cy="330" rx="260" ry="26" fill="#ff7aa8" className="cloud" />
        <ellipse cx="1250" cy="260" rx="300" ry="22" fill="#d9559c" className="cloud slow" />
        <ellipse cx="760" cy="420" rx="340" ry="18" fill="#ffa36b" className="cloud" />
        <ellipse cx="1400" cy="470" rx="220" ry="16" fill="#ff8f7a" className="cloud slow" />
      </g>

      {/* sun */}
      <circle cx="880" cy={HORIZON - 40} r="260" fill="url(#glow)" />
      <circle cx="880" cy={HORIZON - 40} r="150" fill="url(#sun)" mask="url(#sunStripes)" />

      {/* far skyline */}
      <g fill="#7b2a7a" opacity=".85">
        {far.map((b, i) => (
          <rect key={i} x={b.x} y={HORIZON - b.h} width={b.w} height={b.h} />
        ))}
      </g>

      <FerrisWheel x={1430} y={HORIZON - 190} r={150} />

      {/* near skyline */}
      <g>
        {near.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={HORIZON - b.h} width={b.w} height={b.h} fill="#3a1457" />
            {i % 3 === 0 && <rect x={b.x + b.w / 2 - 1} y={HORIZON - b.h - 26} width="2" height="26" fill="#3a1457" />}
            {i % 3 === 0 && <circle cx={b.x + b.w / 2} cy={HORIZON - b.h - 26} r="2.5" fill="#ff4f7b" className="beacon" />}
            {b.windows.map((w, j) => (
              <rect key={j} x={w.x} y={w.y} width="3.5" height="5" fill="#ffd38a" opacity=".8" />
            ))}
          </g>
        ))}
      </g>

      {/* bridge */}
      <g stroke="#4a1d63" fill="none">
        <path d="M120 572 L 820 572" strokeWidth="6" />
        <path d="M330 520 L 330 600 M 610 520 L 610 600" strokeWidth="8" />
        <path d="M120 572 Q 225 500 330 522 Q 470 600 610 522 Q 715 500 820 572" strokeWidth="2.5" />
        {Array.from({ length: 22 }, (_, i) => {
          const x = 140 + i * 31
          return <line key={i} x1={x} y1="572" x2={x} y2={548 + Math.abs(Math.sin((x - 120) / 160)) * 6} strokeWidth="1" />
        })}
      </g>

      {/* water */}
      <rect y={HORIZON} width="1600" height={900 - HORIZON} fill="url(#water)" />
      <g className="shimmer">
        {Array.from({ length: 14 }, (_, i) => {
          const w = 280 - i * 18
          return <rect key={i} x={880 - w / 2 + Math.sin(i * 1.7) * 14} y={HORIZON + 6 + i * 12} width={w} height="3" rx="1.5" fill="#ffc46b" opacity={0.75 - i * 0.045} />
        })}
      </g>
      <g opacity=".25">
        {near.map((b, i) => (
          <rect key={i} x={b.x} y={HORIZON} width={b.w} height={b.h * 0.35} fill="#1d0b3d" />
        ))}
      </g>

      {/* helicopter */}
      <g className="heli">
        <g transform="translate(0 150) scale(.9)">
          <ellipse cx="0" cy="0" rx="34" ry="12" fill="#1e0b33" />
          <path d="M28 -3 L 88 -6 L 92 -16 L 96 -16 L 96 2 L 28 6 Z" fill="#1e0b33" />
          <rect x="-60" y="-22" width="120" height="3" fill="#1e0b33" className="rotor" />
          <rect x="-2" y="-20" width="4" height="10" fill="#1e0b33" />
          <path d="M-22 14 L 22 14 M -16 10 L -16 14 M 16 10 L 16 14" stroke="#1e0b33" strokeWidth="3" />
          <circle cx="-30" cy="4" r="2.5" fill="#ff4f7b" className="beacon" />
        </g>
      </g>

      <rect y="700" width="1600" height="200" fill="url(#fade)" />

      {/* palms */}
      <Palm x={90} y={930} scale={1.25} delay={0} />
      <Palm x={250} y={960} scale={0.85} flip delay={1.2} />
      <Palm x={1530} y={940} scale={1.2} flip delay={0.6} />
      <Palm x={1360} y={980} scale={0.8} delay={1.8} />
    </svg>
  )
}
