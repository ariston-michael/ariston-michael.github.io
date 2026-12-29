"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import styles from "./card.module.css";

const reducedMotion = "(prefers-reduced-motion: reduce)";
function subscribe(callback: () => void) {
  const query = window.matchMedia(reducedMotion);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

/**
 * Silent looping portrait layered over the still photo. The photo underneath
 * stays in place whenever motion is reduced, JavaScript is off, autoplay is
 * blocked or the clip fails, so the card never depends on this component.
 */
export function LivePortrait({ src }: { src: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const motionAllowed = useSyncExternalStore(
    subscribe,
    () => !window.matchMedia(reducedMotion).matches,
    () => false,
  );
  if (!motionAllowed) return null;

  return (
    <>
      <video
        ref={video}
        className={styles.livePortrait}
        src={src}
        width={640}
        height={640}
        autoPlay
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="auto"
        tabIndex={-1}
        aria-hidden="true"
        data-live-portrait={ready ? "ready" : "loading"}
        onPlaying={() => {
          setReady(true);
          setPaused(false);
        }}
        onPause={() => setPaused(true)}
        onError={() => setReady(false)}
      />
      {ready && (
        <button
          type="button"
          className={styles.portraitToggle}
          aria-label={paused ? "Play moving portrait" : "Pause moving portrait"}
          onClick={() => {
            const clip = video.current;
            if (!clip) return;
            if (clip.paused) void clip.play().catch(() => undefined);
            else clip.pause();
          }}
        >
          <svg viewBox="0 0 8 8" aria-hidden="true" shapeRendering="crispEdges">
            {paused ? (
              <path d="M2 1h1v1h1v1h1v1h1v1H5v1H4v1H2z" />
            ) : (
              <path d="M1 1h2v6H1zM5 1h2v6H5z" />
            )}
          </svg>
        </button>
      )}
    </>
  );
}
