function SectionHeading({ label, title }) {
  return (
    <div className="mb-12">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-orange">
        {label}
      </p>
      <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
        {title}
      </h2>
    </div>
  );
}

export default SectionHeading;
