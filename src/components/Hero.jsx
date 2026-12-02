import { personalInfo } from "../data/personalInfo";

function Hero() {
  const [firstName, ...rest] = personalInfo.name.split(" ");
  const lastName = rest.join(" ");

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24 pb-16"
    >
      {/* Ambient neon lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-neon-orange/30 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-neon-green/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/3 h-64 w-64 rounded-full bg-neon-blue/10 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-green">
          {personalInfo.role}
        </p>

        <h1 className="mt-6 font-display text-6xl leading-[0.95] font-extrabold tracking-tight text-white sm:text-8xl lg:text-9xl">
          {firstName}
          <br />
          <span className="bg-linear-to-r from-neon-orange via-neon-yellow to-neon-green bg-clip-text text-transparent">
            {lastName}
          </span>
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-mist sm:text-xl">
          {personalInfo.tagline}
        </p>

        <p className="mt-6 font-mono text-sm text-mist/80">
          {personalInfo.course}, {personalInfo.yearLevel} &middot;{" "}
          {personalInfo.school}
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-neon-orange px-7 py-3 font-semibold text-ink shadow-[0_0_30px_-4px] shadow-neon-orange/60 transition hover:-translate-y-0.5 hover:shadow-neon-orange"
          >
            View projects
          </a>
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-neon-green/60 px-7 py-3 font-semibold text-neon-green transition hover:-translate-y-0.5 hover:bg-neon-green/10"
          >
            Email me
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
