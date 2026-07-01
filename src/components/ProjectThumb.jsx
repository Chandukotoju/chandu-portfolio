const icons = {
  siya: (
    <svg viewBox="0 0 64 64" className="h-10 w-10">
      <circle cx="32" cy="16" r="6" fill="currentColor" />
      <circle cx="12" cy="44" r="5" fill="currentColor" opacity="0.7" />
      <circle cx="32" cy="44" r="5" fill="currentColor" opacity="0.7" />
      <circle cx="52" cy="44" r="5" fill="currentColor" opacity="0.7" />
      <path
        d="M32 22 L12 39 M32 22 L32 39 M32 22 L52 39"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  ),
  peekazoo: (
    <svg viewBox="0 0 64 64" className="h-10 w-10">
      <rect
        x="14"
        y="8"
        width="36"
        height="48"
        rx="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect x="22" y="16" width="10" height="10" fill="currentColor" opacity="0.8" />
      <line x1="20" y1="34" x2="44" y2="34" stroke="currentColor" strokeWidth="2" />
      <line x1="20" y1="42" x2="44" y2="42" stroke="currentColor" strokeWidth="2" />
      <path d="M20 50 L26 44 L32 50 L44 40" stroke="currentColor" strokeWidth="2" fill="none" />
    </svg>
  ),
  bgr: (
    <svg viewBox="0 0 64 64" className="h-10 w-10">
      <rect x="8" y="30" width="34" height="14" rx="2" fill="currentColor" opacity="0.85" />
      <rect x="42" y="22" width="14" height="22" rx="2" fill="currentColor" />
      <circle cx="18" cy="46" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="46" cy="46" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <line x1="10" y1="24" x2="34" y2="24" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  carpool: (
    <svg viewBox="0 0 64 64" className="h-10 w-10">
      <path
        d="M10 40 h10 l4 -10 h16 l4 10 h10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect x="14" y="30" width="36" height="10" rx="2" fill="currentColor" opacity="0.85" />
      <circle cx="20" cy="46" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="44" cy="46" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
}

export default function ProjectThumb({ icon, color }) {
  return (
    <div
      className="mb-4 flex aspect-video w-full items-center justify-center rounded-lg"
      style={{
        background: `linear-gradient(to bottom right, ${color}26, ${color}0d)`,
        color,
      }}
    >
      {icons[icon]}
    </div>
  )
}
