const PROGRAMS = [
  {
    icon: "📊",
    title: "Data Science & Analytics",
    description:
      "Build a data-literate workforce with hands-on training in statistics, Python, SQL, and visualization.",
    duration: "8-12 weeks",
  },
  {
    icon: "🤖",
    title: "AI & Generative AI",
    description:
      "Equip teams with practical skills in machine learning, LLMs, and applied GenAI use cases.",
    duration: "6-10 weeks",
  },
  {
    icon: "📈",
    title: "Product Management",
    description:
      "Sharpen product thinking, roadmapping, and stakeholder management for product teams.",
    duration: "6-8 weeks",
  },
  {
    icon: "☁️",
    title: "Cloud & DevOps",
    description:
      "Train engineering teams on cloud architecture, CI/CD, and modern DevOps practices.",
    duration: "8 weeks",
  },
  {
    icon: "🧩",
    title: "Custom Cohort Design",
    description:
      "Work with our curriculum team to design a fully custom program mapped to your business goals.",
    duration: "Flexible",
  },
  {
    icon: "🎯",
    title: "Leadership & Strategy",
    description:
      "Develop data-driven decision-making and strategic thinking in your leadership pipeline.",
    duration: "4-6 weeks",
  },
];

function ProgramCard({ icon, title, description, duration }) {
  return (
    <div className="group rounded-2xl border border-black/5 bg-white p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all">
      <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-brand-light text-2xl">
        {icon}
      </div>
      <h3 className="mt-5 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted leading-relaxed">{description}</p>
      <div className="mt-5 flex items-center justify-between">
        <span className="text-xs font-semibold text-brand">{duration}</span>
        <a
          href="#contact"
          className="text-xs font-semibold text-foreground/60 group-hover:text-brand transition-colors"
        >
          Learn more →
        </a>
      </div>
    </div>
  );
}

export default function Programs() {
  return (
    <section id="programs" className="section-pad bg-surface">
      <div className="container-page">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand">
            Programs
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">
            Learning tracks built for enterprise teams
          </h2>
          <p className="mt-4 text-muted">
            Every program is curated with industry practitioners and mapped to
            measurable business outcomes.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((program) => (
            <ProgramCard key={program.title} {...program} />
          ))}
        </div>
      </div>
    </section>
  );
}
