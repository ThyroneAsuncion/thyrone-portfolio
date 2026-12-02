import { useEffect, useState } from "react";
import { personalInfo } from "../data/personalInfo";

const MIN_VISIBLE_MS = 900; // shortest time the loader stays on screen
const MAX_WAIT_MS = 4000; // never keep the loader longer than this

function PageLoader() {
  const [started, setStarted] = useState(false);
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);

  // Start the entrance transition on the next frame
  useEffect(() => {
    const frame = requestAnimationFrame(() => setStarted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  // Wait for the page and fonts to finish loading, so the animation
  // is not competing with them, then fade out
  useEffect(() => {
    let cancelled = false;

    const minTime = new Promise((r) => setTimeout(r, MIN_VISIBLE_MS));
    const pageLoaded = new Promise((r) => {
      if (document.readyState === "complete") r();
      else window.addEventListener("load", r, { once: true });
    });
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    const safety = new Promise((r) => setTimeout(r, MAX_WAIT_MS));

    Promise.race([Promise.all([minTime, pageLoaded, fontsReady]), safety]).then(
      () => {
        if (!cancelled) setFading(true);
      }
    );

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!fading) return;
    const timer = setTimeout(() => setGone(true), 600);
    return () => clearTimeout(timer);
  }, [fading]);

  if (gone) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[60] flex flex-col items-center justify-center bg-ink transition-opacity duration-500 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Glow made with a gradient instead of a blur filter (much cheaper to draw) */}
      <div className="absolute h-[28rem] w-[28rem] bg-[radial-gradient(circle,rgba(255,106,26,0.28),transparent_65%)]" />

      <p
        className={`relative font-display text-3xl font-extrabold tracking-tight text-white transition duration-700 ease-out sm:text-5xl ${
          started ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        {personalInfo.name.split(" ")[0]}
        <span className="text-neon-orange">.</span>
      </p>

      <div className="relative mt-6 h-0.5 w-40 overflow-hidden rounded-full bg-line">
        <div
          className={`h-full w-full origin-left bg-linear-to-r from-neon-orange via-neon-yellow to-neon-green transition-transform duration-[1200ms] ease-out will-change-transform ${
            started ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </div>
    </div>
  );
}

export default PageLoader;
