export default function FeatureBanner() {
  const features = [
    { icon: "◈", title: "IMMERSIVE", sub: "AR Experience" },
    { icon: "▶", title: "SHORT & IMPACTFUL", sub: "Videos" },
    { icon: "◎", title: "EASY TO UNDERSTAND", sub: "For All Age Groups" },
    { icon: "★", title: "MOTIVATIONAL &", sub: "INSPIRING" },
  ];

  return (
    <div className="si-feature-banner">
      <div className="si-feature-banner__inner">
        {features.map((f) => (
          <div key={f.title} className="si-feature-banner__item">
            <span className="si-feature-banner__icon">{f.icon}</span>
            <div>
              <strong>{f.title}</strong>
              <span>{f.sub}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
