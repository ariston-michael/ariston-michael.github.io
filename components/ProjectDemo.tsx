"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Project } from "@/lib/content";

export function ProjectDemo({ project }: { project: Project }) {
  if (!project.demo) return null;
  if (project.id === "aircontrol") return <GestureLoop {...project.demo} />;
  return (
    <figure className="project-demo">
      <a href={project.demo.href}>
        <Image
          src="/media/projects/gridiq/dashboard.webp"
          width={1280}
          height={720}
          alt="Open GridIQ’s map of critical facilities across Greater Toronto, with priority scores and a ranked shortlist"
        />
      </a>
      <figcaption>
        <span>© Mapbox · © OpenStreetMap</span>
        <a href={project.demo.href}>{project.demo.label}</a>
      </figcaption>
    </figure>
  );
}

function GestureLoop({ href, label }: { href: string; label: string }) {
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
        width={960}
        height={540}
        poster="/media/projects/aircontrol/poster.jpg"
        aria-label="Ariston raises both hands, then opens and closes one hand in front of a laptop running AirControl. Silent demo."
      >
        <source
          src="/media/projects/aircontrol/gestures.mp4"
          type="video/mp4"
        />
        <source
          src="/media/projects/aircontrol/gestures.webm"
          type="video/webm"
        />
      </video>
      <figcaption>
        {ready && (
          <button type="button" onClick={toggle}>
            {playing ? "Pause demo" : "Play demo"}
          </button>
        )}
        <a href={href}>{label}</a>
      </figcaption>
    </figure>
  );
}
