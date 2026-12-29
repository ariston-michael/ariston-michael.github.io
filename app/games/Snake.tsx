"use client";

import { useEffect, useReducer, useRef } from "react";
import styles from "./games.module.css";

const side = 16;
const directions = { Left: -1, Up: -side, Down: side, Right: 1 };
const arrows = { Left: "←", Up: "↑", Down: "↓", Right: "→" };
type Direction = keyof typeof directions;
type State = {
  body: number[];
  food: number;
  heading: number;
  turns: number[];
  phase: "Ready" | "Playing" | "Paused" | "Game over" | "Cleared!";
};
const start: State = {
  body: [134, 133, 132, 131],
  food: 138,
  heading: 1,
  turns: [],
  phase: "Ready",
};
type Action = "toggle" | "pause" | Direction | { random: number };

function update(state: State, action: Action): State {
  const { body, food, heading, turns, phase } = state;
  if (action === "toggle") {
    if (phase === "Playing") return { ...state, phase: "Paused" };
    return { ...(phase === "Paused" ? state : start), phase: "Playing" };
  }
  if (phase !== "Playing") return state;
  if (action === "pause") return { ...state, phase: "Paused" };
  if (typeof action === "string") {
    const next = directions[action];
    // Buffer two quick corners without allowing an instant reversal.
    if (
      turns.length >= 2 ||
      Math.abs(turns.at(-1) ?? heading) === Math.abs(next)
    )
      return state;
    return { ...state, turns: [...turns, next] };
  }

  const step = turns[0] ?? heading;
  const head = body[0] + step;
  const eating = head === food;
  const rest = eating ? body : body.slice(0, -1);
  if (
    head < 0 ||
    head >= side * side ||
    Math.abs((head % side) - (body[0] % side)) > 1 ||
    rest.includes(head)
  ) {
    return { ...state, phase: "Game over" };
  }
  const moved = {
    ...state,
    body: [head, ...rest],
    heading: step,
    turns: turns.slice(1),
  };
  if (!eating) return moved;
  const occupied = new Set(moved.body);
  const free = Array.from({ length: side * side }, (_, i) => i).filter(
    (i) => !occupied.has(i),
  );
  if (!free.length) return { ...moved, food: -1, phase: "Cleared!" };
  return { ...moved, food: free[Math.floor(action.random * free.length)] };
}

export default function Snake() {
  const [state, dispatch] = useReducer(update, start);
  const { body, food, phase, heading } = state;
  const score = body.length - start.body.length;
  const board = useRef<SVGSVGElement>(null);
  const swipe = useRef<[number, number] | null>(null);
  const playing = phase === "Playing";
  const delay = Math.max(95, 215 - score * 5);

  useEffect(() => {
    if (!playing) return;
    function pause() {
      dispatch("pause");
    }
    function key(event: KeyboardEvent) {
      if (event.key === "Escape") pause();
      const dir = event.key.slice(5);
      if (event.key.startsWith("Arrow") && Object.hasOwn(directions, dir)) {
        event.preventDefault();
        dispatch(dir as Direction);
      }
    }
    const timer = window.setInterval(() => {
      if (!board.current?.getClientRects().length) return pause();
      dispatch({ random: Math.random() });
    }, delay);
    window.addEventListener("keydown", key);
    window.addEventListener("blur", pause);
    document.addEventListener("visibilitychange", pause);
    return () => {
      clearInterval(timer);
      window.removeEventListener("keydown", key);
      window.removeEventListener("blur", pause);
      document.removeEventListener("visibilitychange", pause);
    };
  }, [playing, delay]);

  const angle =
    heading === 1 ? 0 : heading === -1 ? 180 : heading === side ? 90 : -90;
  return (
    <>
      <div className={styles.status} role="status">
        {phase}
        <span>Score {score}</span>
      </div>
      <svg
        ref={board}
        className={styles.snake}
        viewBox="0 0 320 320"
        role="img"
        aria-label="Snake board with an orange apple"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          swipe.current = [e.clientX, e.clientY];
        }}
        onPointerMove={(e) => {
          if (!swipe.current || !e.currentTarget.hasPointerCapture(e.pointerId))
            return;
          const dx = e.clientX - swipe.current[0],
            dy = e.clientY - swipe.current[1];
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 14) return;
          dispatch(
            Math.abs(dx) > Math.abs(dy)
              ? dx > 0
                ? "Right"
                : "Left"
              : dy > 0
                ? "Down"
                : "Up",
          );
          swipe.current = [e.clientX, e.clientY];
        }}
        onLostPointerCapture={() => {
          swipe.current = null;
        }}
      >
        <defs>
          <pattern
            id="cells"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <rect width="20" height="20" fill="#18334b" stroke="#26445e" />
          </pattern>
        </defs>
        <rect width="320" height="320" fill="url(#cells)" />
        {food >= 0 && (
          <g
            transform={`translate(${(food % side) * 20} ${Math.floor(food / side) * 20})`}
          >
            <path fill="#ff9560" d="M2 7h2V5h12v2h2v8h-2v3H4v-3H2z" />
            <path fill="#bce992" d="M10 5V2h3V0h4v3h-3v2z" />
            <path fill="#ffebbf" d="M5 8h3v3H5z" />
          </g>
        )}
        {body.map((cell, i) => (
          <g
            key={cell}
            transform={`translate(${(cell % side) * 20 + 10} ${Math.floor(cell / side) * 20 + 10})`}
          >
            <rect
              x="-9"
              y="-9"
              width="18"
              height="18"
              rx="3"
              fill={i === 0 ? "#defba4" : i % 2 ? "#78d4b5" : "#54b8a3"}
            />
            {i === 0 && (
              <path
                transform={`rotate(${angle})`}
                fill="#10263e"
                d="M1 -6h4v4H1zM1 2h4v4H1z"
              />
            )}
          </g>
        ))}
      </svg>
      <div className={styles.pad}>
        {(Object.keys(directions) as Direction[]).map((dir) => (
          <button
            key={dir}
            disabled={!playing}
            aria-label={`Move ${dir.toLowerCase()}`}
            onClick={() => dispatch(dir)}
          >
            {arrows[dir]}
          </button>
        ))}
      </div>
      <button onClick={() => dispatch("toggle")}>
        {playing
          ? "Pause"
          : phase === "Ready"
            ? "Start game"
            : phase === "Paused"
              ? "Resume"
              : "Play again"}
      </button>
    </>
  );
}
