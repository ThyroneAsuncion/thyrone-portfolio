import { useCallback, useEffect, useRef, useState } from "react";

function ModalContent({ project, onClose }) {
  const [index, setIndex] = useState(0);
  const closeRef = useRef(null);
  const total = project.screenshots.length;

  const prev = useCallback(
    () => setIndex((i) => (i - 1 + total) % total),
    [total]
  );
  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (total > 1 && e.key === "ArrowLeft") prev();
      if (total > 1 && e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, prev, next, total]);

  const arrowClass =
    "absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-ink/80 font-mono text-lg text-white backdrop-blur transition hover:border-neon-orange hover:text-neon-orange";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-line bg-ink shadow-[0_0_60px_-15px] shadow-neon-orange/40"
      >
        {/* Screenshot carousel */}
        <div className="relative bg-black/50">
          {total > 0 ? (
            <div className="flex h-[45vh] items-center justify-center p-4 sm:h-[52vh]">
              <img
                key={index}
                src={encodeURI(project.screenshots[index])}
                alt={`${project.title} screenshot ${index + 1} of ${total}`}
                className="max-h-full max-w-full rounded-md object-contain"
              />
            </div>
          ) : (
            <div className="flex h-48 items-center justify-center font-mono text-sm text-mist/70">
              Screenshots coming soon
            </div>
          )}

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous screenshot"
                className={`${arrowClass} left-3`}
              >
                &lt;
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next screenshot"
                className={`${arrowClass} right-3`}
              >
                &gt;
              </button>
              <p
                aria-live="polite"
                className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 font-mono text-xs text-white"
              >
                {index + 1} / {total}
              </p>
            </>
          )}

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-3 right-3 rounded-full border border-line bg-ink/80 px-3 py-1 font-mono text-sm text-mist backdrop-blur transition hover:border-neon-orange hover:text-neon-orange"
          >
            Close
          </button>
        </div>

        {/* Details */}
        <div className="p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-neon-green">
            {project.type} &middot; {project.role}
          </p>
          <h3
            id="project-modal-title"
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            {project.title}
          </h3>
          <p className="mt-5 leading-relaxed text-mist">
            {project.description}
          </p>

          <h4 className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-neon-orange">
            Contributions
          </h4>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-mist marker:text-neon-green">
            {project.contributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h4 className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-neon-orange">
            Technologies
          </h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line px-3 py-1 font-mono text-xs text-mist"
              >
                {tech}
              </li>
            ))}
          </ul>

          {(project.github || project.liveDemo) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-neon-green/60 px-5 py-2 text-sm font-semibold text-neon-green transition hover:bg-neon-green/10"
                >
                  GitHub
                </a>
              )}
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-neon-orange px-5 py-2 text-sm font-semibold text-ink"
                >
                  Live demo
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  if (!project) return null;
  // key resets the carousel to the first screenshot for each project
  return <ModalContent key={project.id} project={project} onClose={onClose} />;
}

export default ProjectModal;
