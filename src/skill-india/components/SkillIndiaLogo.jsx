export default function SkillIndiaLogo({ size = "md", variant = "dark" }) {
  const sizes = { sm: 32, md: 44, lg: 72 };
  const h = sizes[size] ?? sizes.md;

  return (
    <div className={`si-logo si-logo--${size} si-logo--${variant}`}>
      <svg viewBox="0 0 48 48" height={h} aria-hidden>
        <circle cx="24" cy="24" r="22" fill="#1e3a5f" stroke="#e8752a" strokeWidth="1.5" />
        <path
          d="M24 8 L28 20 L40 20 L30 28 L34 40 L24 32 L14 40 L18 28 L8 20 L20 20 Z"
          fill="#f97316"
        />
        <circle cx="24" cy="24" r="6" fill="#22c55e" />
      </svg>
      <div className="si-logo__text">
        <span className="si-logo__en">Skill India</span>
        <span className="si-logo__hi">कौशल भारत</span>
      </div>
    </div>
  );
}
