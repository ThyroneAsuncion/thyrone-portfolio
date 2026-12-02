import SectionHeading from "./SectionHeading";
import { education } from "../data/education";

function Education() {
  return (
    <section id="education" className="relative scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="Education" title="Where I study." />

        <div className="space-y-6">
          {education.map((item) => (
            <article
              key={`${item.school}-${item.degree}`}
              className="overflow-hidden rounded-2xl border border-line bg-panel/60 sm:flex"
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={`${item.school} campus`}
                  loading="lazy"
                  className="h-48 w-full object-cover sm:h-auto sm:w-80 sm:shrink-0"
                />
              )}
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-neon-green">
                  {item.level}
                </p>
                <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {item.school}
                </h3>
                <p className="mt-2 text-lg text-mist">{item.degree}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
