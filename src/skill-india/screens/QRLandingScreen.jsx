const STATS = [
  { value: "1.2Cr+", label: "Trained Candidates", icon: "people" },
  { value: "40,000+", label: "Training Centres", icon: "building" },
  { value: "600+", label: "Job Roles", icon: "briefcase" },
  { value: "15+", label: "Ministries & Partners", icon: "doc" },
];

const QUICK_LINKS = [
  { title: "Skill Courses", sub: "Learn & Grow", color: "#2563eb", icon: "courses" },
  { title: "Job Exchange", sub: "Find Opportunities", color: "#16a34a", icon: "jobs" },
  { title: "Schemes", sub: "Explore Programs", color: "#e8752a", icon: "schemes" },
  { title: "Resources", sub: "Guides & Tools", color: "#7c3aed", icon: "resources" },
  { title: "UpSkill", sub: "Advance Your Career", color: "#0891b2", icon: "upskill" },
  { title: "Partners", sub: "Our Network", color: "#db2777", icon: "partners" },
];

const TRUST_ITEMS = [
  { label: "Immersive WebAR Experience", icon: "ar", color: "#2563eb" },
  { label: "Learn Anywhere Anytime", icon: "learn", color: "#e8752a" },
  { label: "Government Trusted", icon: "shield", color: "#16a34a" },
  { label: "For India's Bright Future", icon: "future", color: "#7c3aed" },
];

function Icon({ name, color = "currentColor" }) {
  const props = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true };

  switch (name) {
    case "people":
      return (
        <svg {...props}>
          <circle cx="9" cy="8" r="3" stroke={color} strokeWidth="1.6" />
          <circle cx="16" cy="9" r="2.5" stroke={color} strokeWidth="1.6" />
          <path d="M4 19c0-2.8 2.2-5 5-5s5 2.2 5 5M14 19c0-2-1.5-3.8-3.5-4.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "building":
      return (
        <svg {...props}>
          <path d="M5 20V8l7-4 7 4v12" stroke={color} strokeWidth="1.6" />
          <path d="M9 20v-5h6v5M9 11h2M13 11h2M9 15h2M13 15h2" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "briefcase":
      return (
        <svg {...props}>
          <rect x="4" y="9" width="16" height="10" rx="2" stroke={color} strokeWidth="1.6" />
          <path d="M9 9V7a3 3 0 016 0v2" stroke={color} strokeWidth="1.6" />
        </svg>
      );
    case "doc":
      return (
        <svg {...props}>
          <path d="M8 4h8l4 4v12a2 2 0 01-2 2H8a2 2 0 01-2-2V6a2 2 0 012-2z" stroke={color} strokeWidth="1.6" />
          <path d="M14 4v4h4M9 13h6M9 17h4" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "courses":
      return (
        <svg {...props}>
          <path d="M12 3l9 5-9 5-9-5 9-5z" stroke={color} strokeWidth="1.6" />
          <path d="M3 13l9 5 9-5M3 17l9 5 9-5" stroke={color} strokeWidth="1.6" />
        </svg>
      );
    case "jobs":
      return (
        <svg {...props}>
          <rect x="4" y="9" width="16" height="10" rx="2" stroke={color} strokeWidth="1.6" />
          <path d="M9 9V7a3 3 0 016 0v2" stroke={color} strokeWidth="1.6" />
        </svg>
      );
    case "schemes":
      return (
        <svg {...props}>
          <circle cx="8" cy="8" r="2.5" stroke={color} strokeWidth="1.6" />
          <circle cx="16" cy="8" r="2.5" stroke={color} strokeWidth="1.6" />
          <path d="M4 18c0-2.2 1.8-4 4-4s4 1.8 4 4M12 18c0-2.2 1.8-4 4-4" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "resources":
      return (
        <svg {...props}>
          <path d="M6 4h12v16H6z" stroke={color} strokeWidth="1.6" />
          <path d="M9 8h6M9 12h6M9 16h4" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "upskill":
      return (
        <svg {...props}>
          <path d="M4 18h16M7 14l3-4 3 2 4-6" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "partners":
      return (
        <svg {...props}>
          <path d="M7 12a3 3 0 106 0M5 19c0-2 1.5-3.5 4-3.5M15 19c0-2 1.5-3.5 4-3.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "ar":
      return (
        <svg {...props}>
          <path d="M5 5h14v14H5z" stroke={color} strokeWidth="1.6" />
          <path d="M9 9h6v6H9z" stroke={color} strokeWidth="1.6" />
        </svg>
      );
    case "learn":
      return (
        <svg {...props}>
          <path d="M12 4l8 4-8 4-8-4 8-4z" stroke={color} strokeWidth="1.6" />
          <path d="M4 12l8 4 8-4" stroke={color} strokeWidth="1.6" />
        </svg>
      );
    case "shield":
      return (
        <svg {...props}>
          <path d="M12 3l8 3v6c0 4.5-3.5 7.5-8 9-4.5-1.5-8-4.5-8-9V6l8-3z" stroke={color} strokeWidth="1.6" />
          <path d="M9 12l2 2 4-4" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "future":
      return (
        <svg {...props}>
          <circle cx="9" cy="9" r="2.5" stroke={color} strokeWidth="1.6" />
          <circle cx="15" cy="9" r="2.5" stroke={color} strokeWidth="1.6" />
          <path d="M5 18c0-2 1.8-3.5 4-3.5M15 18c0-2 1.8-3.5 4-3.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "scan":
      return (
        <svg className="si-landing__btn-icon" viewBox="0 0 24 24" aria-hidden>
          <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
          <path fill="currentColor" d="M10.5 9.5h3v3h-3zM9 8h6v8H9z" opacity="0.9" />
        </svg>
      );
    default:
      return null;
  }
}

export default function QRLandingScreen({ onStart }) {
  return (
    <div className="si-screen si-screen--landing">
      <div className="si-landing">
          <div className="si-landing__gov">
          <span className="si-landing__gov-flag" aria-hidden>
            🇮🇳
          </span>
          <span>Government of India</span>
          </div>

          <header className="si-landing__header">
          <div className="si-landing__header-logos">
            <div className="si-landing__logo-frame">
              <img
                src="/minstry-bigsize-logo.svg"
                alt="Ministry of Skill Development and Entrepreneurship, Government of India"
                className="si-landing__logo-img"
              />
            </div>
            <div className="si-landing__logo-frame">
              <img
                src="/skill-india-big-logo.svg"
                alt="Skill India"
                className="si-landing__logo-img"
              />
            </div>
          </div>
          </header>

          <section className="si-landing__hero si-landing__hero--banner">
          <img
            src="/22.png"
            alt="PMKVY 4.0 — Empowering Youth in New Age Skills"
            className="si-landing__hero-banner"
          />
          </section>

          <section className="si-landing__stats">
          {STATS.map((stat) => (
            <div key={stat.label} className="si-landing__stat">
              <div className="si-landing__stat-icon">
                <Icon name={stat.icon} color="#fff" />
              </div>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
          </section>

          <section className="si-landing__links">
          {QUICK_LINKS.map((link) => (
            <div key={link.title} className="si-landing__link">
              <div className="si-landing__link-icon" style={{ color: link.color }}>
                <Icon name={link.icon} color={link.color} />
              </div>
              <strong>{link.title}</strong>
              <span>{link.sub}</span>
            </div>
          ))}
          </section>

          <section className="si-landing__trust">
          {TRUST_ITEMS.map((item) => (
            <div key={item.label} className="si-landing__trust-item">
              <div className="si-landing__trust-icon" style={{ color: item.color }}>
                <Icon name={item.icon} color={item.color} />
              </div>
              <span>{item.label}</span>
            </div>
          ))}
          </section>

          <section className="si-landing__footer" aria-label="Call to action">
          <p className="si-landing__footer-tagline">कौशल से कल · Skills for Tomorrow</p>
          <button type="button" className="si-landing__btn" onClick={onStart}>
            <Icon name="scan" />
            <span className="si-landing__btn-label">START EXPERIENCE</span>
            <span className="si-landing__btn-arrow" aria-hidden>
              →
            </span>
          </button>
          <div className="si-landing__powered">
            <span>Powered By Fascino Ai</span>
            <img src="/fascino-logo.png" alt="Fascino" className="si-landing__powered-logo" />
          </div>
          </section>
      </div>
    </div>
  );
}
