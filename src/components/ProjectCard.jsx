function ProjectCard({ project, onOpen }) {
  const cover = project.screenshots[0];

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      aria-label={`View details and screenshots for ${project.title}`}
      className={`group relative block h-80 w-full overflow-hidden rounded-2xl border bg-panel text-left transition-colors duration-300 hover:border-neon-orange/70 focus-visible:border-neon-orange/70 sm:h-[22rem] ${
        project.featured
          ? "border-neon-orange/50 shadow-[0_0_40px_-12px] shadow-neon-orange/40 lg:col-span-2"
          : "border-line"
      }`}
    >
      {/* Cover image: first screenshot */}
      {cover ? (
        <img
          src={encodeURI(cover)}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center font-mono text-xs uppercase tracking-[0.2em] text-mist/60">
          Preview coming soon
        </div>
      )}

      {project.featured && (
        <span className="absolute top-4 left-4 rounded-full bg-neon-orange px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink">
          Featured
        </span>
      )}

      {/* Slide-up panel: title peeks by default, full details on hover/focus */}
      <div className="absolute inset-x-0 bottom-0 translate-y-[calc(100%-6.5rem)] bg-ink/95 p-5 backdrop-blur-sm transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">
        <h3 className="line-clamp-2 font-display text-xl font-extrabold tracking-tight text-white">
          {project.title}
        </h3>
        <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-neon-green">
          {project.type}
        </p>

        <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-mist">
          {project.role}
        </p>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-mist">
          {project.shortDescription}
        </p>

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[0.7rem] text-mist"
            >
              {tech}
            </li>
          ))}
        </ul>

        <span className="mt-4 inline-block font-mono text-xs uppercase tracking-[0.18em] text-neon-orange">
          View screenshots &rarr;
        </span>
      </div>
    </button>
  );
}

export default ProjectCard;
