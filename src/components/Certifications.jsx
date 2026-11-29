import SectionHeading from "./SectionHeading";
import { certifications } from "../data/certifications";

function Certifications() {
  // Hidden until real certifications are added to certifications.js
  if (certifications.length === 0) return null;

  return (
    <section id="certifications" className="relative scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="Certifications" title="Credentials." />

        <div className="grid gap-6 md:grid-cols-2">
          {certifications.map((cert) => (
            <article
              key={`${cert.title}-${cert.issuer}`}
              className="rounded-2xl border border-line bg-panel/60 p-6"
            >
              <h3 className="font-display text-xl font-extrabold text-white">
                {cert.title}
              </h3>
              <p className="mt-2 text-mist">{cert.issuer}</p>
              {cert.date && (
                <p className="mt-1 font-mono text-xs text-mist/80">
                  {cert.date}
                </p>
              )}
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm font-semibold text-neon-green hover:underline"
                >
                  View certificate
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
