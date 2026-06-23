import { useRef, useState, useEffect } from "react";

function getThumbTime(el) {
  if (!Number.isFinite(el.duration) || el.duration <= 0) return 0.8;
  return Math.min(1.2, el.duration * 0.1);
}

export default function InlineVideoFrame({
  video,
  isActive,
  autoPlay,
  onAutoPlayDone,
  onComplete,
}) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [thumbReady, setThumbReady] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setPlaying(false);
      setThumbReady(false);
      const el = videoRef.current;
      if (el) {
        el.pause();
        el.currentTime = 0;
      }
    }
  }, [isActive]);

  useEffect(() => {
    setThumbReady(false);
    const el = videoRef.current;
    if (!el || !isActive) return;

    const primeThumbnail = () => {
      const onSeeked = () => {
        setThumbReady(true);
        el.removeEventListener("seeked", onSeeked);
      };

      el.addEventListener("seeked", onSeeked);
      try {
        el.currentTime = getThumbTime(el);
      } catch {
        setThumbReady(true);
      }
    };

    if (el.readyState >= 1) {
      primeThumbnail();
    } else {
      el.addEventListener("loadeddata", primeThumbnail, { once: true });
    }

    return () => {
      el.removeEventListener("loadeddata", primeThumbnail);
    };
  }, [video.videoSrc, isActive]);

  useEffect(() => {
    if (autoPlay && isActive) {
      setPlaying(true);
      onAutoPlayDone?.();
    }
  }, [autoPlay, isActive, onAutoPlayDone]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (playing) el.play().catch(() => setPlaying(false));
    else el.pause();
  }, [playing]);

  const handlePlay = () => {
    const el = videoRef.current;
    if (el) {
      el.muted = false;
      el.currentTime = 0;
    }
    setPlaying(true);
  };

  const handleToggle = (e) => {
    e.stopPropagation();
    setPlaying((p) => !p);
  };

  const handleEnded = () => {
    setPlaying(false);
    const el = videoRef.current;
    if (el) {
      try {
        el.currentTime = getThumbTime(el);
      } catch {
        /* ignore */
      }
    }
    onComplete?.();
  };

  const showPoster = !playing && (thumbReady || video.thumbnailSrc);

  return (
    <div className={`si-video-frame ${video.thumbnailClass}`}>
      {video.thumbnailSrc && !playing && (
        <img
          src={video.thumbnailSrc}
          alt=""
          className="si-video-frame__poster"
          draggable={false}
        />
      )}

      <video
        ref={videoRef}
        src={video.videoSrc}
        poster={video.thumbnailSrc}
        className={`si-video-frame__video${!playing && thumbReady && !video.thumbnailSrc ? " si-video-frame__video--thumb" : ""}`}
        playsInline
        preload="auto"
        muted={!playing}
        onEnded={handleEnded}
      />

      {!playing && (
        <div
          className={`si-video-frame__overlay${
            showPoster ? " si-video-frame__overlay--poster" : " si-video-frame__overlay--placeholder"
          }`}
        >
          {video.icons && (
            <div className="si-video-frame__icons">
              {video.icons.map((icon) => (
                <span key={icon}>{icon}</span>
              ))}
            </div>
          )}
          {!showPoster && (
            <p className="si-video-frame__label">{video.thumbnailLabel}</p>
          )}
          <button
            type="button"
            className="si-play-btn"
            onClick={handlePlay}
            aria-label={`Play ${video.listTitle}`}
          >
            ▶
          </button>
        </div>
      )}

      {playing && (
        <button
          type="button"
          className="si-video-frame__tap"
          onClick={handleToggle}
          aria-label="Pause video"
        />
      )}
    </div>
  );
}
