export const SKILL_VIDEOS = [
  {
    id: 1,
    listTitle: "1. Skill India Mission",
    headerLine1: "SKILL INDIA",
    headerHighlight: "MISSION",
    headerHighlightClass: "si-accent-yellow",
    thumbnailClass: "si-thumb--mission",
    thumbnailLabel: "Skill India",
    duration: "02:14",
    language: "Hindi",
    description:
      "A national mission to empower youth with skills for a better future. Kaushal se Kal, Kal se Safalta.",
    aboutTitle: "About Skill India",
    aboutText:
      "Skill India is a national movement to empower youth with industry-relevant skills, creating pathways to employment and entrepreneurship across the country.",
    videoSrc: "/videos/skill-india.mp4",
    accent: "#00d4ff",
  },
  {
    id: 2,
    listTitle: "2. 30 Minutes a Day",
    headerLine1: "30 MINUTES A DAY",
    headerLine2: "SKILL UP YOUR LEVEL",
    headerHighlightClass: "si-accent-green",
    thumbnailClass: "si-thumb--30min",
    thumbnailLabel: "30 MINUTES A DAY",
    duration: "01:45",
    language: "Hindi",
    description:
      "Just 30 minutes a day can upgrade your skills and transform your future.",
    aboutTitle: "30 Minutes a Day",
    aboutText:
      "Small, consistent learning builds confidence and opens new career opportunities. Dedicate half an hour daily to skill up your level.",
    videoSrc: "/videos/30-minutes-day.mp4",
    accent: "#22c55e",
    icons: ["⏱", "📈", "💻", "🎯"],
  },
  {
    id: 3,
    listTitle: "3. Know About Your Skill",
    headerLine1: "KNOW ABOUT YOUR SKILL",
    thumbnailClass: "si-thumb--discover",
    thumbnailLabel: "Discover Your Skills",
    duration: "02:05",
    language: "Hindi",
    description:
      "Identify your interests, strengths and passion. Discover the skills that define you.",
    aboutTitle: "Know About Your Skill",
    aboutText:
      "Explore creative, analytical, technical, and enterprising paths to find the skills that match your strengths and aspirations.",
    videoSrc: "/videos/know-your-skill-1.mp4",
    accent: "#a78bfa",
  },
  {
    id: 4,
    listTitle: "4. Assess Your Strengths",
    headerLine1: "KNOW ABOUT YOUR SKILL",
    thumbnailClass: "si-thumb--assess",
    thumbnailLabel: "WHAT ARE YOUR STRENGTHS?",
    duration: "02:10",
    language: "Hindi",
    description:
      "Assess your abilities and explore the right career paths that match your strengths.",
    aboutTitle: "Assess Your Strengths",
    aboutText:
      "Understand your unique abilities and discover career paths aligned with your talents through guided skill assessment.",
    videoSrc: "/videos/know-your-skill-2.mp4",
    accent: "#f97316",
  },
];

export function getVideoById(id) {
  return SKILL_VIDEOS.find((v) => v.id === id) ?? SKILL_VIDEOS[0];
}

export function getNextVideoId(id) {
  const idx = SKILL_VIDEOS.findIndex((v) => v.id === id);
  if (idx < 0 || idx >= SKILL_VIDEOS.length - 1) return null;
  return SKILL_VIDEOS[idx + 1].id;
}
