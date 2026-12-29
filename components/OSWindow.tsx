import { WindowFrame, WindowControls } from "./WindowFrame";
import type { ReactNode } from "react";

/** Shared title bar with working window actions. */
export function WindowBar({ title, meta }: { title: string; meta?: string }) {
  return (
    <div className="window-bar">
      <span className="window-mark" aria-hidden="true">
        ▦
      </span>
      <span>{title}</span>
      <span className="window-meta">{meta}</span>
      <WindowControls />
    </div>
  );
}
export function OSWindow({
  title,
  meta,
  children,
  className = "",
}: {
  title: string;
  meta?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <WindowFrame title={title} className={`os-window ${className}`} bar={<WindowBar title={title} meta={meta} />}>
      {children}
    </WindowFrame>
  );
}
