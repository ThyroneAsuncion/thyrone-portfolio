function ProjectCard({ project, onOpen }) {
  const cover = project.screenshots[0];
  const count = project.screenshots.length;
  const shownTech = project.technologies.slice(0, 3);
  const extraTech = project.technologies.length - shownTech.length;

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      aria-label={`View details and screenshots for ${project.title}`}
      className="group relative block w-full pt-9 text-left"
    >
      {/* Folder tab */}
      <span className="absolute top-0 left-0 z-10 flex h-10 w-40 items-center whitespace-nowrap rounded-t-xl border border-b-0 border-line bg-panel px-4 font-mono text-xs tracking-wide text-neon-green transition-colors duration-300 group-hover:border-neon-orange/70 group-focus-visible:border-neon-orange/70">
        {count === 0
          ? "Coming soon"
          : `${count} screenshot${count === 1 ? "" : "s"}`}
      </span>

      {/* Folder body */}
      <div className="relative h-[23rem] rounded-tr-2xl rounded-b-2xl border border-line bg-panel transition-colors duration-300 group-hover:border-neon-orange/70 group-focus-visible:border-neon-orange/70">
        {/* Paper sticking out of the folder: first screenshot */}
        <div className="absolute inset-x-4 top-4 h-52 overflow-hidden rounded-t-lg border border-line bg-black/40 transition-transform duration-300 group-hover:-translate-y-2 group-focus-visible:-translate-y-2">
          {cover ? (
            <img
              src={encodeURI(cover)}
              alt=""
              loading="lazy"
              draggable="false"
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full items-center justify-center font-mono text-xs uppercase tracking-[0.2em] text-mist/60">
              Preview coming soon
            </div>
          )}
        </div>

        {/* Front flap of the folder */}
        <div className="absolute inset-x-0 bottom-0 h-44 overflow-hidden rounded-b-2xl border-t border-line bg-ink p-5">
          <h3 className="line-clamp-2 font-display text-xl font-extrabold tracking-tight text-white">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-neon-green">
            {project.type}
          </p>

          <ul className="mt-3 flex flex-wrap gap-1.5">
            {shownTech.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[0.7rem] text-mist"
              >
                {tech}
              </li>
            ))}
            {extraTech > 0 && (
              <li className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[0.7rem] text-neon-orange">
                +{extraTech}
              </li>
            )}
          </ul>
        </div>
      </div>
    </button>
  );
}

export default ProjectCard;