"use client";
import { useState, useSyncExternalStore } from "react";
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
  const [ready, setReady] = useState(false);
  const motionAllowed = useSyncExternalStore(
    subscribe,
    () => !window.matchMedia(reducedMotion).matches,
    () => false,
  );
  if (!motionAllowed) return null;

  return (
    <video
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
      onPlaying={() => setReady(true)}
      onError={() => setReady(false)}
    />
  );
}
