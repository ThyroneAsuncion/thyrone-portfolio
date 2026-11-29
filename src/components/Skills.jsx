import SectionHeading from "./SectionHeading";
import { skills } from "../data/skills";

// Full class names so Tailwind can detect them
const accents = [
  "border-neon-orange/50 text-neon-orange hover:bg-neon-orange/10",
  "border-neon-green/50 text-neon-green hover:bg-neon-green/10",
  "border-neon-yellow/50 text-neon-yellow hover:bg-neon-yellow/10",
  "border-neon-blue/50 text-neon-blue hover:bg-neon-blue/10",
];

function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Skills & technologies"
          title="What I work with."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((group, i) => (
            <div
              key={group.category}
              className="rounded-2xl border border-line bg-panel/60 p-6"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-mist">
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className={`rounded-full border px-3 py-1 font-mono text-sm transition-colors ${
                      accents[i % accents.length]
                    }`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
