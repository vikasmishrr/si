import { AnimatePresence, motion } from "framer-motion";
import { useExperienceStore } from "./store";
import QRLandingScreen from "./screens/QRLandingScreen";
import VideoCarouselScreen from "./screens/VideoCarouselScreen";
import AllVideosScreen from "./screens/AllVideosScreen";
import CTAScreen from "./screens/CTAScreen";
import "./skill-india.css";

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.25 },
};

export default function ExperienceApp() {
  const {
    screen,
    carouselIndex,
    autoPlay,
    watchedVideos,
    setScreen,
    setCarouselIndex,
    setAutoPlay,
    goToVideo,
    markWatched,
    restart,
  } = useExperienceStore();

  const handleStart = () => setScreen("carousel");

  const handleVideoComplete = (id) => {
    markWatched(id);
    const newCount = watchedVideos.has(id) ? watchedVideos.size : watchedVideos.size + 1;
    if (newCount >= 4) {
      setTimeout(() => setScreen("cta"), 600);
    }
  };

  const handleReplayAll = () => {
    goToVideo(1);
  };

  return (
    <div className={`si-app${screen === "landing" ? " si-app--landing" : ""}`}>
      <AnimatePresence mode="wait">
        {screen === "landing" && (
          <motion.div key="landing" className="si-app__screen" {...fade}>
            <QRLandingScreen onStart={handleStart} />
          </motion.div>
        )}

        {screen === "carousel" && (
          <motion.div key="carousel" className="si-app__screen" {...fade}>
            <VideoCarouselScreen
              currentIndex={carouselIndex}
              onIndexChange={setCarouselIndex}
              autoPlay={autoPlay}
              onAutoPlayDone={() => setAutoPlay(false)}
              onVideoComplete={handleVideoComplete}
            />
          </motion.div>
        )}

        {screen === "all-videos" && (
          <motion.div key="all-videos" className="si-app__screen" {...fade}>
            <AllVideosScreen
              onPlayVideo={goToVideo}
              onReplayAll={handleReplayAll}
              onClose={() => setScreen("carousel")}
            />
          </motion.div>
        )}

        {screen === "cta" && (
          <motion.div key="cta" className="si-app__screen" {...fade}>
            <CTAScreen onRestart={restart} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
