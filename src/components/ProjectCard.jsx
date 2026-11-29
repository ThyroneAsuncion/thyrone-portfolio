function ProjectCard({ project, onOpen }) {
  return (
    <article
      className={`group flex flex-col rounded-2xl border bg-panel/60 p-6 transition-colors hover:border-neon-orange/60 ${
        project.featured
          ? "border-neon-orange/50 shadow-[0_0_40px_-12px] shadow-neon-orange/40 md:col-span-2"
          : "border-line"
      }`}
    >
      <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
        {project.featured && (
          <span className="rounded-full bg-neon-orange px-3 py-1 font-semibold text-ink">
            Featured
          </span>
        )}
        <span className="text-neon-green">{project.type}</span>
        <span className="text-mist">{project.role}</span>
      </div>

      <h3
        className={`mt-4 font-display font-extrabold tracking-tight text-white ${
          project.featured ? "text-3xl sm:text-4xl" : "text-2xl"
        }`}
      >
        {project.title}
      </h3>

      <p className="mt-3 max-w-2xl leading-relaxed text-mist">
        {project.shortDescription}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-line px-3 py-1 font-mono text-xs text-mist"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-6 pt-2">
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="rounded-full border border-neon-orange/60 px-5 py-2 text-sm font-semibold text-neon-orange transition hover:bg-neon-orange/10"
        >
          View details
        </button>
      </div>
    </article>
  );
}

export default ProjectCard;
