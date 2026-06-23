import { useState } from "react";
import CameraBackground from "./CameraBackground";

export default function CameraView({ compact = false }) {
  const [error, setError] = useState(null);

  return (
    <div className={`si-camera-view ${compact ? "si-camera-view--compact" : ""}`}>
      <CameraBackground onError={setError} />
      <div className="si-camera-view__corners" aria-hidden>
        <span /><span /><span /><span />
      </div>
      <div className="si-camera-view__badge">AR View</div>
      {error && (
        <div className="si-camera-view__error">
          <p>{error}</p>
          <p>Allow camera access to use AR mode</p>
        </div>
      )}
    </div>
  );
}
