import { useEffect, useRef } from "react";

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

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
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-line bg-ink p-6 shadow-[0_0_60px_-15px] shadow-neon-orange/40 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-neon-green">
              {project.type} &middot; {project.role}
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              {project.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-full border border-line px-3 py-1 font-mono text-sm text-mist transition hover:border-neon-orange hover:text-neon-orange"
          >
            Close
          </button>
        </div>

        <p className="mt-6 leading-relaxed text-mist">{project.description}</p>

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

        <h4 className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-neon-orange">
          Screenshots
        </h4>
        {project.screenshots.length > 0 ? (
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {project.screenshots.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`${project.title} screenshot ${i + 1}`}
                className="w-full rounded-lg border border-line"
              />
            ))}
          </div>
        ) : (
          <div className="mt-3 flex h-40 items-center justify-center rounded-lg border border-dashed border-line font-mono text-sm text-mist/70">
            Screenshots coming soon
          </div>
        )}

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
  );
}

export default ProjectModal;
