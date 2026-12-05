import {
  siPython,
  siReact,
  siTypescript,
  siJavascript,
  siFastapi,
  siGit,
  siFlask,
  siLinux,
  siGithub,
  siGodotengine,
  siAstro,
  type SimpleIcon,
} from 'simple-icons'

export function BrandIcon({ icon, size = 36, color }: { icon: SimpleIcon; size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} role="img" aria-label={icon.title}>
      <path d={icon.path} fill={color ?? `#${icon.hex}`} />
    </svg>
  )
}

export function AwsIcon({ size = 36 }: { size?: number }) {
  return (
    <svg viewBox="0 0 60 36" width={size * 1.6} height={size} role="img" aria-label="AWS">
      <text x="30" y="20" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="20" fill="#fff">
        aws
      </text>
      <path d="M8 26 Q 30 36 50 26" stroke="#FF9900" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M45 23 L 51 25.5 L 48 31" stroke="#FF9900" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      />
    </svg>
  )
}

export function GithubIcon({ size = 20 }: { size?: number }) {
  return <BrandIcon icon={siGithub} size={size} color="currentColor" />
}

export const stack: { label: string; icon: SimpleIcon | 'aws' }[] = [
  { label: 'Python', icon: siPython },
  { label: 'React', icon: siReact },
  { label: 'TypeScript', icon: siTypescript },
  { label: 'JavaScript', icon: siJavascript },
  { label: 'FastAPI', icon: siFastapi },
  { label: 'AWS', icon: 'aws' },
  { label: 'Git', icon: siGit },
  { label: 'Flask', icon: siFlask },
  { label: 'Linux', icon: siLinux },
  { label: 'Astro', icon: siAstro },
  { label: 'Godot', icon: siGodotengine },
]
