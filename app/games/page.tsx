import Link from "next/link";
import { OSWindow } from "@/components/OSWindow";
import Arcade from "./Arcade";
import styles from "./games.module.css";

export const metadata = {
  title: "Arcade | Ariston OS",
  description: "Play Orbit Break, Pixel Pairs, Switchboard and Snake in your browser.",
  alternates: { canonical: "/games/" },
};

export default function Games() {
  return (
    <main id="main" className={styles.desktop}>
      <header>
        <h1>Ariston Arcade</h1>
        <Link href="/">Back to portfolio</Link>
      </header>
      <OSWindow title="games.exe" meta="04 games">
        <noscript>Enable JavaScript to play these games.</noscript>
        <Arcade />
      </OSWindow>
    </main>
  );
}
