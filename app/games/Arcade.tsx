"use client";

import { useState } from "react";
import Snake from "./Snake";
import Orbit from "./Orbit";
import styles from "./games.module.css";

const games = [
  [
    "Orbit Break",
    "Break all 36 blocks. Drag around the planet or use the left and right arrow keys to steer the shield. You have three lives.",
  ],
  [
    "Pixel Pairs",
    "Flip two tiles at a time. Find all eight matching pairs in as few turns as you can.",
  ],
  [
    "Switchboard",
    "Turn off every light. Each switch flips its own light and the neighbours above, below and to each side.",
  ],
  [
    "Snake",
    "Eat apples to grow. Swipe, tap the arrows or use the arrow keys. Avoid the walls and your tail.",
  ],
];

export default function Arcade() {
  const [index, select] = useState(0);
  return (
    <div className={styles.console}>
      <div className={styles.library}>
        <div role="group" aria-label="Choose a game" className={styles.choices}>
          {games.map(([name], i) => (
            <button
              type="button"
              key={name}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              <span aria-hidden="true">0{i + 1}</span>
              {name}
            </button>
          ))}
        </div>
        <p>{games[index][1]}</p>
      </div>
      <section
        key={index}
        aria-label={games[index][0]}
        className={styles.screen}
      >
        {index === 0 ? (
          <Orbit />
        ) : index === 3 ? (
          <Snake />
        ) : (
          <Puzzle pairs={index === 1} />
        )}
      </section>
    </div>
  );
}

const symbols = ["★", "◆", "▲", "●", "♥", "☂", "☀", "✿"];
function shuffle() {
  const deck = [...symbols, ...symbols];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}
function flip(lights: boolean[], id: number) {
  return lights.map((on, i) =>
    Math.abs((i % 4) - (id % 4)) +
      Math.abs(Math.floor(i / 4) - Math.floor(id / 4)) <=
    1
      ? !on
      : on,
  );
}
function panel() {
  return [0, 3, 5, 9, 14].reduce(flip, Array<boolean>(16).fill(false));
}

function Puzzle({ pairs }: { pairs: boolean }) {
  const [deck, setDeck] = useState<string[]>([]);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [lights, setLights] = useState(panel);
  const [moves, setMoves] = useState(0);
  const won = pairs ? matched.length === 16 : !lights.some(Boolean);

  function choose(i: number) {
    if (won) return;
    if (!pairs) {
      setLights(flip(lights, i));
      setMoves(moves + 1);
      return;
    }
    if (matched.includes(i)) return;
    if (!deck.length) setDeck(shuffle());
    if (open.length !== 1) {
      setOpen([i]);
      return;
    }
    if (open[0] === i) return;
    setMoves(moves + 1);
    if (deck[open[0]] === deck[i]) {
      setMatched([...matched, open[0], i]);
      setOpen([]);
    } else setOpen([open[0], i]);
  }

  return (
    <>
      <div className={styles.status} role="status">
        {won
          ? "Solved!"
          : pairs
            ? matched.length / 2 + " / 8 pairs"
            : lights.filter(Boolean).length + " lights on"}
        <span>Turns {moves}</span>
      </div>
      <div className={styles.tiles}>
        {lights.map((on, i) => {
          const show = matched.includes(i) || open.includes(i);
          const face = pairs ? (show ? deck[i] : "?") : on ? "●" : "○";
          return (
            <button
              key={i}
              aria-label={`Tile ${i + 1}, ${pairs ? (matched.includes(i) ? "matched " + face : show ? face : "hidden") : on ? "on" : "off"}`}
              data-lit={pairs ? show : on}
              data-done={matched.includes(i)}
              onClick={() => choose(i)}
            >
              {face}
            </button>
          );
        })}
      </div>
      <button
        onClick={() => {
          setMoves(0);
          setOpen([]);
          setMatched([]);
          setDeck([]);
          setLights(panel());
        }}
      >
        Restart
      </button>
    </>
  );
}
