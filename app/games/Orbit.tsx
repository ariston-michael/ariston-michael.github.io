"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./games.module.css";

const tau = Math.PI * 2;
const blocks = Array.from({ length: 36 }, (_, i) => {
  const a = (tau * i) / 18 + (i < 18 ? 0 : tau / 36);
  const r = i < 18 ? 84 : 123;
  return { x: r * Math.cos(a), y: r * Math.sin(a), a };
});
function launch(angle: number) {
  return {
    x: 181 * Math.cos(angle),
    y: 181 * Math.sin(angle),
    vx: -215 * Math.cos(angle + 0.14),
    vy: -215 * Math.sin(angle + 0.14),
  };
}
function initial() {
  return {
    angle: Math.PI / 2,
    ball: launch(Math.PI / 2),
    hit: new Set<number>(),
    lives: 3,
  };
}
type Game = ReturnType<typeof initial>;
function advance(g: Game, dt: number) {
  const b = g.ball;
  b.x += b.vx * dt;
  b.y += b.vy * dt;
  const radius = Math.hypot(b.x, b.y);
  const a = Math.atan2(b.y, b.x);
  if (radius > 231) {
    g.lives--;
    g.ball = launch(g.angle);
    return g.lives ? "Life lost" : "Game over";
  }
  if (
    radius >= 193 &&
    radius < 207 &&
    Math.cos(a - g.angle) > Math.cos(0.48) &&
    b.x * b.vx + b.y * b.vy > 0
  ) {
    const target = a + 0.56 * Math.sin(a - g.angle);
    b.vx = -215 * Math.cos(target);
    b.vy = -215 * Math.sin(target);
  }
  function reflect(x: number, y: number) {
    const dot = (b.vx * x + b.vy * y) / (x * x + y * y);
    if (dot < 0) {
      b.vx -= 2 * dot * x;
      b.vy -= 2 * dot * y;
    }
  }
  if (radius < 49) reflect(b.x, b.y);
  for (const [i, block] of blocks.entries()) {
    if (g.hit.has(i)) continue;
    const x = b.x - block.x,
      y = b.y - block.y;
    if (x * x + y * y < 18 * 18) {
      g.hit.add(i);
      reflect(x, y);
      if (g.hit.size === blocks.length) return "Cleared!";
      break;
    }
  }
  return "Playing";
}

function paint(ctx: CanvasRenderingContext2D, g: Game) {
  ctx.setTransform(2, 0, 0, 2, 460, 460);
  ctx.fillStyle = "#10263e";
  ctx.fillRect(-230, -230, 460, 460);
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = i % 4 ? "#52677b" : "#c4d4df";
    ctx.fillRect(((i * 197) % 458) - 229, ((i * i * 37) % 458) - 229, 2, 2);
  }
  function circle(x: number, y: number, r: number, color: string) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, tau);
    ctx.fill();
  }
  ctx.strokeStyle = "#38546d";
  ctx.lineWidth = 1;
  for (const r of [84, 123, 202]) {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, tau);
    ctx.stroke();
  }
  circle(0, 0, 43, "#d57858");
  circle(-5, -5, 37, "#ffc27c");
  ctx.strokeStyle = "#ffe7b5";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(0, 0, 60, 12, -0.36, 0, Math.PI);
  ctx.stroke();
  circle(-15, -15, 8, "#ffe2aa");
  circle(6, -21, 4, "#ffe2aa");
  blocks.forEach(({ x, y, a }, i) => {
    if (g.hit.has(i)) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    ctx.fillStyle = i < 18 ? "#94b8ee" : "#77ceba";
    ctx.fillRect(-9, -11, 18, 22);
    ctx.fillStyle = "#e9f5ee";
    ctx.fillRect(5, -11, 4, 22);
    ctx.restore();
  });
  ctx.beginPath();
  ctx.arc(0, 0, 202, g.angle - 0.48, g.angle + 0.48);
  ctx.strokeStyle = "#ffba78";
  ctx.lineWidth = 12;
  ctx.stroke();
  circle(g.ball.x, g.ball.y, 7, "#fff9dc");
}

export default function Orbit() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const game = useRef(initial());
  const [phase, setPhase] = useState("Ready");
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const running = phase === "Playing";
  const ended = phase === "Cleared!" || phase === "Game over";
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const g = game.current;
    paint(ctx, g);
    if (!running) return;
    let last = performance.now(),
      frame = 0;
    const held = new Set<string>();
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") setPhase("Paused");
      if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
      e.preventDefault();
      if (e.type === "keydown") held.add(e.key);
      else held.delete(e.key);
    }
    function pause() {
      setPhase("Paused");
    }
    function tick(now: number) {
      if (!el.getClientRects().length) return pause();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      g.angle +=
        (Number(held.has("ArrowLeft")) - Number(held.has("ArrowRight"))) *
        dt *
        4;
      const before = g.hit.size;
      let result = "Playing";
      for (let i = 0; i < 4 && result === "Playing"; i++)
        result = advance(g, dt / 4);
      if (before !== g.hit.size) setScore(g.hit.size);
      paint(ctx, g);
      if (result !== "Playing") {
        setLives(g.lives);
        setPhase(result);
      } else frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    window.addEventListener("keydown", key);
    window.addEventListener("keyup", key);
    window.addEventListener("blur", pause);
    document.addEventListener("visibilitychange", pause);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", key);
      window.removeEventListener("keyup", key);
      window.removeEventListener("blur", pause);
      document.removeEventListener("visibilitychange", pause);
    };
  }, [running]);
  function steer(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!running) return;
    const rect = e.currentTarget.getBoundingClientRect();
    game.current.angle = Math.atan2(
      e.clientY - rect.top - rect.height / 2,
      e.clientX - rect.left - rect.width / 2,
    );
  }
  return (
    <>
      <div className={styles.status} role="status">
        {phase}
        <span>
          {score}/36 · {lives} lives
        </span>
      </div>
      <canvas
        ref={canvas}
        width={920}
        height={920}
        aria-label="Orbit Break, a circular brick breaker"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          steer(e);
        }}
        onPointerMove={steer}
      />
      <button
        onClick={() => {
          if (ended) {
            game.current = initial();
            setScore(0);
            setLives(3);
          }
          setPhase(running ? "Paused" : "Playing");
        }}
      >
        {running
          ? "Pause"
          : ended
            ? "Play again"
            : phase === "Ready"
              ? "Start game"
              : "Resume"}
      </button>
    </>
  );
}
