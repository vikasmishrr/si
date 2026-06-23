import { useEffect, useRef } from "react";

export default function CameraBackground({ active = true, onReady, onError }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    let stream = null;

    const start = async () => {
      try {
        if (
          !window.isSecureContext &&
          window.location.protocol !== "https:" &&
          window.location.hostname !== "localhost"
        ) {
          onError?.("Camera requires HTTPS. Use localhost or a secure connection.");
          return;
        }

        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "environment",
            width: { ideal: 1920 },
            height: { ideal: 1080 },
          },
        });

        const video = videoRef.current;
        if (video) {
          video.srcObject = stream;
          try {
            await video.play();
          } catch (playErr) {
            const playMsg = playErr instanceof Error ? playErr.message : "";
            if (!playMsg.includes("interrupted") && !playMsg.includes("AbortError")) {
              throw playErr;
            }
            await new Promise((r) => setTimeout(r, 100));
            await video.play().catch(() => {});
          }
          onReady?.();
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : "Camera access failed";
        if (message.includes("interrupted") || message.includes("abort")) return;
        onError?.(message);
      }
    };

    start();

    return () => {
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [active, onReady, onError]);

  return (
    <video
      ref={videoRef}
      className="si-camera-bg"
      autoPlay
      playsInline
      muted
      aria-hidden
    />
  );
}
