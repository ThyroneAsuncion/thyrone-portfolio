import SectionHeading from "./SectionHeading";
import { personalInfo } from "../data/personalInfo";

function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden px-6 py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-neon-orange/20 blur-[140px]"
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading label="Contact" title="Let's talk." />

        <p className="max-w-xl text-lg leading-relaxed text-mist">
          The best way to reach me is by email. You can also find me on
          LinkedIn or see my code on GitHub.
        </p>

        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block break-all font-display text-2xl font-extrabold tracking-tight text-white transition-colors hover:text-neon-orange sm:text-4xl"
        >
          {personalInfo.email}
        </a>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-neon-blue/60 px-6 py-3 font-semibold text-neon-blue transition hover:-translate-y-0.5 hover:bg-neon-blue/10"
          >
            View my LinkedIn
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-neon-green/60 px-6 py-3 font-semibold text-neon-green transition hover:-translate-y-0.5 hover:bg-neon-green/10"
          >
            View my GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
