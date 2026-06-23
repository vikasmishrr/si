import { SKILL_VIDEOS } from "../data/videos";
import CameraView from "../components/CameraView";

export default function AllVideosScreen({ onPlayVideo, onReplayAll, onClose }) {
  return (
    <div className="si-screen si-screen--all-videos">
      <CameraView compact />

      <div className="si-carousel-panel si-carousel-panel--full">
        <header className="si-carousel-header si-carousel-header--centered">
          <button type="button" className="si-icon-btn si-icon-btn--light" onClick={onClose} aria-label="Back">
            ←
          </button>
          <h2 className="si-all-videos__title">ALL VIDEOS</h2>
          <div className="si-header__spacer" />
        </header>

        <div className="si-all-videos__list">
          {SKILL_VIDEOS.map((video) => (
            <button
              key={video.id}
              type="button"
              className="si-video-list-item"
              onClick={() => onPlayVideo(video.id)}
            >
              <div className={`si-video-list-item__thumb ${video.thumbnailClass}`}>
                <span>▶</span>
              </div>
              <div className="si-video-list-item__info">
                <p className="si-video-list-item__title">{video.listTitle}</p>
                <p className="si-video-list-item__meta">
                  {video.duration} · {video.language}
                </p>
              </div>
              <span className="si-video-list-item__play">▶</span>
            </button>
          ))}
        </div>

        <footer className="si-all-videos__footer">
          <button type="button" className="si-btn si-btn--orange" onClick={onReplayAll}>
            ↻ Replay All Videos
          </button>
        </footer>
      </div>
    </div>
  );
}
