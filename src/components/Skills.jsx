import SectionHeading from "./SectionHeading";
import { skills } from "../data/skills";

// Color of each skill, based on its logo.
// The key must match the skill name in skills.js exactly.
const brandColors = {
  // Programming languages
  HTML: "#E34F26",
  CSS: "#2965F1",
  JavaScript: "#F7DF1E",
  PHP: "#8892BF",
  Java: "#ED8B00",
  Python: "#4B8BBE",
  Dart: "#13B9FD",

  // Frameworks and libraries
  "React.js": "#61DAFB",
  "Tailwind CSS": "#38BDF8",
  Flutter: "#42A5F5",

  // Databases and backend services
  SQL: "#F29111",
  MongoDB: "#47A248",
  "IBM Db2": "#4589FF",
  Supabase: "#3ECF8E",
  Firebase: "#FFCA28",
  SQLite: "#0F80CC",

  // Development tools and IDEs
  "Visual Studio Code": "#23A9F2",
  "Android Studio": "#3DDC84",
  XAMPP: "#FB7A24",

  // Design and collaboration
  Figma: "#F24E1E",
  Lucid: "#F97B22",

  // Data integration and business intelligence
  Pentaho: "#1BA3DC",

  // Version control and deployment
  Git: "#F05032",
  GitHub: "#E6EDF3",
  Vercel: "#FFFFFF",
};

// Used when a skill has no color above
const fallbackColor = "#9CA3AF";

function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Skills & technologies"
          title="What I work with."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-line bg-panel/60 p-6"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-mist">
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const color = brandColors[item] ?? fallbackColor;
                  return (
                    <li
                      key={item}
                      style={{
                        borderColor: `${color}99`,
                        backgroundColor: `${color}22`,
                      }}
                      className="rounded-lg border px-4 py-1.5 font-mono text-sm text-white transition hover:brightness-125"
                    >
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;