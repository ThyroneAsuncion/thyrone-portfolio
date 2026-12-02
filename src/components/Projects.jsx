import { useCallback, useState } from "react";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { projects } from "../data/projects";

function Projects() {
  const [selected, setSelected] = useState(null);
  const handleClose = useCallback(() => setSelected(null), []);

  return (
    <section id="projects" className="relative scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="Projects" title="Things I've built." />

        <div className="projects-scroll flex snap-x snap-mandatory gap-6 overflow-x-auto px-1 pt-3 pb-5">
          {projects.map((project) => (
            <div
              key={project.id}
              className="w-[17.5rem] shrink-0 snap-start sm:w-[21rem]"
            >
              <ProjectCard project={project} onOpen={setSelected} />
            </div>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={handleClose} />
    </section>
  );
}

export default Projects;