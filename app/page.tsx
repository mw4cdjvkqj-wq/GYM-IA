const featureHighlights = [
  {
    title: "Workout planning",
    description:
      "Build personalized training plans and keep every session focused on progress.",
  },
  {
    title: "Smart tracking",
    description:
      "Log sets, reps, and recovery with a clean timeline designed for consistency.",
  },
  {
    title: "Insights & coaching",
    description:
      "Use AI-powered insights to adjust intensity and hit your next milestone.",
  },
];

export default function HomePage() {
  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">GYM-IA</p>
        <h1>Train smarter with an AI-powered gym companion.</h1>
        <p className="subtitle">
          Keep your training focused with structured planning, real-time tracking,
          and adaptive insights.
        </p>
        <div className="cta-row">
          <button className="primary">Get early access</button>
          <button className="secondary">View demo</button>
        </div>
      </header>

      <section className="features">
        {featureHighlights.map((feature) => (
          <article key={feature.title} className="card">
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
