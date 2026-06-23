import SkillIndiaLogo from "../components/SkillIndiaLogo";
import FeatureBanner from "../components/FeatureBanner";

export default function CTAScreen({ onRestart }) {
  const handleShare = async () => {
    const url = "https://www.skillindia.gov.in";
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Skill India Mission",
          text: "Start your skill journey today!",
          url,
        });
      } else {
        window.open(url, "_blank");
      }
    } catch {
      /* user cancelled */
    }
  };

  return (
    <div className="si-screen si-screen--cta">
      <div className="si-screen__glow si-screen__glow--green" />

      <main className="si-cta__main">
        <h1 className="si-cta__title">
          START YOUR SKILL
          <br />
          <span className="si-accent-green">JOURNEY TODAY!</span>
        </h1>

        <div className="si-cta__logo-wrap">
          <div className="si-cta__ring" />
          <SkillIndiaLogo size="lg" />
        </div>

        <p className="si-cta__subtitle">Visit the official portal</p>

        <a
          href="https://www.skillindia.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="si-btn si-btn--primary si-btn--portal"
        >
          www.skillindia.gov.in
        </a>

        <div className="si-cta__actions">
          <button type="button" className="si-cta-action" onClick={handleShare}>
            <span>↗</span>
            Share
          </button>
          <button
            type="button"
            className="si-cta-action"
            onClick={() => window.open("https://www.skillindia.gov.in", "_blank")}
          >
            <span>ⓘ</span>
            Learn More
          </button>
          <button type="button" className="si-cta-action" onClick={onRestart}>
            <span>⌁</span>
            Scan Again
          </button>
        </div>
      </main>

      <FeatureBanner />
    </div>
  );
}
