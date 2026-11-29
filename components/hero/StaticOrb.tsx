/** Lightweight SVG stand-in for the 3D sculpture (mobile, reduced motion, no WebGL). */
export default function StaticOrb({ className = "" }: { className?: string }) {
  const meridians = [0, 30, 60, 90, 120, 150];
  return (
    <svg viewBox="-200 -200 400 400" className={className} aria-hidden>
      <defs>
        <radialGradient id="orb-glow" cx="0" cy="0" r="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#b8ff45" stopOpacity="0.22" />
          <stop offset="0.55" stopColor="#b8ff45" stopOpacity="0.04" />
          <stop offset="1" stopColor="#b8ff45" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="orb-core" x1="-60" y1="-70" x2="60" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3a4236" />
          <stop offset="0.5" stopColor="#151914" />
          <stop offset="1" stopColor="#262c23" />
        </linearGradient>
      </defs>
      <circle r="200" fill="url(#orb-glow)" />
      <g fill="none" stroke="#b8ff45" strokeOpacity="0.3" strokeWidth="0.8">
        <circle r="118" />
        {meridians.map((a) => (
          <ellipse key={a} rx="118" ry={Math.max(6, Math.abs(Math.cos((a * Math.PI) / 180)) * 118)} transform={`rotate(${a + 20})`} />
        ))}
      </g>
      <ellipse rx="162" ry="38" fill="none" stroke="#f1f2ec" strokeOpacity="0.22" strokeWidth="0.8" transform="rotate(-24)" />
      <circle cx="148" cy="-64" r="4" fill="#b8ff45" />
      <polygon points="0,-62 54,-20 34,50 -34,50 -54,-20" fill="url(#orb-core)" stroke="#b8ff45" strokeOpacity="0.5" strokeWidth="0.8" />
      <polygon points="0,-22 20,8 -20,8" fill="none" stroke="#b8ff45" strokeWidth="1" />
    </svg>
  );
}
