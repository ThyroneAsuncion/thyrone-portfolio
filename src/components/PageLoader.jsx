import { useEffect, useState } from "react";
import { personalInfo } from "../data/personalInfo";

function PageLoader() {
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 1100);
    const removeTimer = setTimeout(() => setGone(true), 1700);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[60] flex flex-col items-center justify-center bg-ink transition-opacity duration-500 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="absolute h-72 w-72 animate-pulse rounded-full bg-neon-orange/25 blur-[110px]" />
      <p className="relative animate-pulse font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
        {personalInfo.name.split(" ")[0]}
        <span className="text-neon-orange">.</span>
      </p>
      <div className="relative mt-6 h-0.5 w-40 overflow-hidden rounded-full bg-line">
        <div className="h-full w-full origin-left animate-pulse bg-linear-to-r from-neon-orange via-neon-yellow to-neon-green" />
      </div>
    </div>
  );
}

export default PageLoader;
