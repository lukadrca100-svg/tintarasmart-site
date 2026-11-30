"use client";

import { useRef, useState } from "react";

/**
 * Video that always plays inside the page: no fullscreen, no picture-in-picture.
 * Tap to play or pause. Playing one video pauses any other on the page.
 */
export default function InlineVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      document.querySelectorAll("video").forEach((o) => {
        if (o !== v) o.pause();
      });
      void v.play();
    } else {
      v.pause();
    }
  };

  return (
    <div
      onClick={toggle}
      onDoubleClick={(e) => e.preventDefault()}
      style={{ position: "relative", cursor: "pointer", userSelect: "none" }}
    >
      <video
        ref={ref}
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        disablePictureInPicture
        controlsList="nofullscreen nodownload noremoteplayback noplaybackrate"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          setProgress(v.duration ? v.currentTime / v.duration : 0);
        }}
        onContextMenu={(e) => e.preventDefault()}
        style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", pointerEvents: "none" }}
      />
      {!playing && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.15)" }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(255,255,255,0.92)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(0,0,0,0.3)" }}>
            <div style={{ width: 0, height: 0, borderTop: "12px solid transparent", borderBottom: "12px solid transparent", borderLeft: "20px solid #0f2147", marginLeft: 5 }} />
          </div>
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 4, background: "rgba(255,255,255,0.25)" }}>
        <div style={{ height: "100%", width: `${progress * 100}%`, background: "#fff" }} />
      </div>
    </div>
  );
}
