import SectionHeading from "./SectionHeading";
import { personalInfo } from "../data/personalInfo";
import { projects } from "../data/projects";

function About() {
  return (
    <section id="about" className="relative scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="About me" title="Building things that work." />

        <div className="grid gap-10 md:grid-cols-5">
          <div className="space-y-6 text-lg leading-relaxed text-mist md:col-span-3">
            <p>
              I'm a {personalInfo.yearLevel.toLowerCase()} {personalInfo.course}{" "}
              student at {personalInfo.school}, working toward becoming a
              developer.
            </p>
            <p>
              So far I've worked on {projects.length} academic projects, from
              web systems to a Flutter mobile app, handling everything from
              UI/UX and frontend to databases, authentication, testing, and
              deployment.
            </p>
          </div>

          <dl className="space-y-5 rounded-2xl border border-line bg-panel/60 p-6 md:col-span-2">
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.2em] text-neon-green">
                Role
              </dt>
              <dd className="mt-1 text-white">{personalInfo.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.2em] text-neon-green">
                Course
              </dt>
              <dd className="mt-1 text-white">
                {personalInfo.course}, {personalInfo.yearLevel}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.2em] text-neon-green">
                School
              </dt>
              <dd className="mt-1 text-white">{personalInfo.school}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export default About;
