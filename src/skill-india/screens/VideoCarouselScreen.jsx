import { SKILL_VIDEOS } from "../data/videos";
import CameraView from "../components/CameraView";
import InlineVideoFrame from "../components/InlineVideoFrame";

const ENROLL_URL = "https://skill-india-digital-hub.vercel.app/";

function VideoHeader({ video }) {
  if (video.headerHighlight) {
    return (
      <h2 className="si-video-header">
        {video.headerLine1}{" "}
        <span className="si-video-header__accent">{video.headerHighlight}</span>
      </h2>
    );
  }

  if (video.headerLine2) {
    return (
      <h2 className="si-video-header">
        <span className="si-video-header__accent">{video.headerLine1}</span>
        <br />
        {video.headerLine2}
      </h2>
    );
  }

  return <h2 className="si-video-header">{video.headerLine1}</h2>;
}

export default function VideoCarouselScreen({
  currentIndex,
  onIndexChange,
  autoPlay,
  onAutoPlayDone,
  onVideoComplete,
}) {
  const video = SKILL_VIDEOS[currentIndex];

  return (
    <div className="si-screen si-screen--carousel">
      <CameraView />

      <div className="si-carousel-overlay">
        <header className="si-carousel-header si-carousel-header--overlay">
          <div className="si-carousel-header__logos">
            <div className="si-carousel-header__logo-frame">
              <img
                src="/minstry-bigsize-logo.svg"
                alt="Ministry of Skill Development and Entrepreneurship, Government of India"
                className="si-carousel-header__logo-img"
              />
            </div>
            <div className="si-carousel-header__logo-frame">
              <img
                src="/skill-india-big-logo.svg"
                alt="Skill India"
                className="si-carousel-header__logo-img"
              />
            </div>
          </div>
        </header>

        <div className="si-carousel__stage">
          <div className="si-carousel__card">
            <InlineVideoFrame
              key={video.id}
              video={video}
              isActive
              autoPlay={autoPlay}
              onAutoPlayDone={onAutoPlayDone}
              onComplete={() => onVideoComplete(video.id)}
            />

            <div className="si-carousel__enroll">
              <a
                href={ENROLL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="si-btn si-btn--orange si-carousel__enroll-btn"
              >
                Enroll Now
              </a>
            </div>

            <div className="si-carousel__card-body">
              <VideoHeader video={video} />

              <div className="si-desc-box">
                <p>{video.description}</p>
              </div>

              <div className="si-dots">
                {SKILL_VIDEOS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`si-dot ${i === currentIndex ? "si-dot--active" : ""}`}
                    onClick={() => onIndexChange(i)}
                    aria-label={`Go to video ${i + 1}`}
                  />
                ))}
              </div>

              <div className="si-carousel-nav">
                <button
                  type="button"
                  className="si-btn si-btn--nav"
                  disabled={currentIndex === 0}
                  onClick={() => onIndexChange(currentIndex - 1)}
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  className="si-btn si-btn--nav"
                  disabled={currentIndex === SKILL_VIDEOS.length - 1}
                  onClick={() => onIndexChange(currentIndex + 1)}
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
