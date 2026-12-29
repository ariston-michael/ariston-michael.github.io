import Image from "next/image";
import type { Project } from "@/lib/content";

export function ProjectDemo({ project }: { project: Project }) {
  if (!project.demo) return null;
  return (
    <figure className="project-demo">
      {project.id === "aircontrol" ? (
        <video
          controls
          playsInline
          preload="none"
          width={960}
          height={540}
          poster="/media/projects/aircontrol/poster.jpg"
          aria-label="Ariston raises both hands, then opens and closes one hand in front of a laptop running AirControl. Silent demo."
        >
          <source src="/media/projects/aircontrol/gestures.mp4" type="video/mp4" />
          <source src="/media/projects/aircontrol/gestures.webm" type="video/webm" />
        </video>
      ) : (
        <a href={project.demo.href}>
          <Image
            src="/media/projects/gridiq/dashboard.webp"
            width={1280}
            height={720}
            alt="Open GridIQ’s map of critical facilities across Greater Toronto, with priority scores and a ranked shortlist"
          />
        </a>
      )}
      <figcaption>
        <span>{project.id === "aircontrol" ? "Gesture demo · 14s · Silent" : "© Mapbox · © OpenStreetMap"}</span>
        <a href={project.demo.href}>{project.demo.label}</a>
      </figcaption>
    </figure>
  );
}
