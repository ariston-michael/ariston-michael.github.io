"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/content";

export function ProjectDemo({ project }: { project: Project }) {
  if (!project.demo) return null;
  return <DemoLoop name={project.name} {...project.demo} />;
}

function DemoLoop({
  name,
  clip,
  note,
  link,
}: { name: string } & NonNullable<Project["demo"]>) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const pausedByUser = useRef(false);

  useEffect(() => {
    const video = ref.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (
        !visible ||
        document.hidden ||
        motion.matches ||
        pausedByUser.current
      ) {
        video.pause();
      } else {
        video.play().catch(() => {}); // Browser policy may require the Play button.
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      setReady(true);
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  function toggle() {
    const video = ref.current!;
    pausedByUser.current = !video.paused;
    if (video.paused)
      video.play().catch(() => {
        video.controls = true;
      });
    else video.pause();
  }

  return (
    <figure className="project-demo">
      <video
        ref={ref}
        controls={!ready}
        muted
        loop
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        playsInline
        preload="none"
        width={clip.width}
        height={clip.height}
        poster={clip.poster}
        aria-label={clip.alt}
      >
        <source src={`${clip.src}.mp4`} type="video/mp4" />
        <source src={`${clip.src}.webm`} type="video/webm" />
      </video>
      <figcaption>
        {ready && (
          <button
            type="button"
            onClick={toggle}
            aria-label={`${playing ? "Pause" : "Play"} demo: ${name}`}
          >
            {playing ? "Pause demo" : "Play demo"}
          </button>
        )}
        {note && <span>{note}</span>}
        {link && <a href={link.href}>{link.label}</a>}
      </figcaption>
    </figure>
  );
}
