"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./WindowFrame.module.css";

type WindowState = "normal" | "minimized" | "maximized" | "closed";
const WindowContext = createContext<{
  title: string;
  state: WindowState;
  change: (state: WindowState) => void;
} | null>(null);

export function WindowControls() {
  const window = useContext(WindowContext);
  if (!window) return null;
  const { title, state, change } = window;
  return (
    <div className={styles.controls} data-window-controls>
      <button type="button" aria-label={`${state === "minimized" ? "Restore" : "Minimize"} ${title}`} onClick={() => change(state === "minimized" ? "normal" : "minimized")}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 12h10" /></svg>
      </button>
      <button type="button" aria-label={`${state === "maximized" ? "Restore" : "Maximize"} ${title}`} onClick={() => change(state === "maximized" ? "normal" : "maximized")}>
        <svg viewBox="0 0 16 16" aria-hidden="true">{state === "maximized" ? <path d="M5 5V2h9v9h-3M2 5h9v9H2z" /> : <path d="M3 3h10v10H3z" />}</svg>
      </button>
      <button type="button" aria-label={`Close ${title}`} onClick={() => change("closed")}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8m0-8-8 8" /></svg>
      </button>
    </div>
  );
}

export function WindowFrame({ title, bar, children, className = "", as: Tag = "div", id, labelledBy }: {
  title: string;
  bar: ReactNode;
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "main";
  id?: string;
  labelledBy?: string;
}) {
  const [state, setState] = useState<WindowState>("normal");
  const frame = useRef<HTMLDivElement>(null);
  const previousState = useRef(state);
  useEffect(() => {
    if (previousState.current === "closed" || state === "closed") {
      frame.current?.querySelector<HTMLButtonElement>(state === "closed" ? "[data-window-reopen]" : "button")?.focus();
    }
    previousState.current = state;
  }, [state]);
  useEffect(() => {
    if (state !== "maximized") return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setState("normal");
        frame.current?.querySelector<HTMLButtonElement>('button[aria-label^="Restore"]')?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [state]);
  return (
    <WindowContext.Provider value={{ title, state, change: setState }}>
      <noscript><style>{`[data-window-controls] { display: none !important; }`}</style></noscript>
      <Tag ref={frame} id={id} tabIndex={-1}
        aria-labelledby={state === "normal" || state === "maximized" ? labelledBy : undefined}
        aria-label={state === "minimized" || state === "closed" ? title : undefined}
        className={`${className} ${styles.frame} ${state === "maximized" ? styles.maximized : ""}`}
        data-window={title} data-window-state={state}>
        <div className={styles.content} hidden={state === "closed"}>{bar}</div>
        <div className={styles.content} hidden={state === "minimized" || state === "closed"}>{children}</div>
        {state === "closed" && <div className={styles.recovery}><span>{title} is closed.</span><button type="button" data-window-reopen onClick={() => setState("normal")}>Reopen {title}</button></div>}
      </Tag>
    </WindowContext.Provider>
  );
}
