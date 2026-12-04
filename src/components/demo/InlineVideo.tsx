"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Video that always plays inside the page: no fullscreen, no picture-in-picture.
 * Tap to play or pause. Playing one video pauses any other on the page.
 * With autoPlay it starts muted as soon as the page opens (browsers block autoplay with sound)
 * and shows a "Tap for sound" button that restarts it from the beginning with sound.
 */
export default function InlineVideo({ src, poster, autoPlay = false }: { src: string; poster: string; autoPlay?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [muted, setMuted] = useState(autoPlay);

  // Try to start with sound. Browsers only allow that if the visitor already interacted with the site,
  // so if it is blocked, start muted and turn the sound on at the visitor's first tap, click or key press.
  useEffect(() => {
    const v = ref.current;
    if (!v || !autoPlay) return;
    let done = false;
    const unmute = () => {
      if (done) return;
      done = true;
      v.currentTime = 0;
      v.muted = false;
      v.loop = false;
      setMuted(false);
      void v.play().catch(() => {});
      remove();
    };
    const events = ["pointerdown", "touchstart", "keydown"] as const;
    const remove = () => events.forEach((e) => document.removeEventListener(e, unmute));
    v.muted = false;
    v.play()
      .then(() => {
        done = true;
        v.loop = false;
        setMuted(false);
      })
      .catch(() => {
        v.muted = true;
        void v.play().catch(() => {});
        events.forEach((e) => document.addEventListener(e, unmute, { once: true }));
      });
    return remove;
  }, [autoPlay]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (muted) {
      document.querySelectorAll("video").forEach((o) => {
        if (o !== v) o.pause();
      });
      v.currentTime = 0;
      v.muted = false;
      v.loop = false;
      setMuted(false);
      void v.play();
      return;
    }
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
        muted={muted}
        loop={autoPlay && muted}
        preload={autoPlay ? "auto" : "metadata"}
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
      {muted && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#0f2147", color: "#fff", border: "2px solid #fff", borderRadius: 999, padding: "12px 22px", fontWeight: 700, fontSize: 16, boxShadow: "0 8px 24px rgba(0,0,0,0.35)", whiteSpace: "nowrap" }}>
            🔊 Tap for sound
          </div>
        </div>
      )}
      {!muted && !playing && (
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
