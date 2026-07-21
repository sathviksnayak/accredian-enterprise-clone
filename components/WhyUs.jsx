const STATS = [
  { value: "50+", label: "Enterprise Partners" },
  { value: "500+", label: "Professionals Trained" },
  { value: "92%", label: "Completion Rate" },
  { value: "4.8/5", label: "Avg. Learner Rating" },
];

const REASONS = [
  {
    title: "Industry-Aligned Curriculum",
    description:
      "Every module is designed with practitioners and updated for current tools and workflows.",
  },
  {
    title: "Cohort-Based Learning",
    description:
      "Teams learn together with live sessions, peer projects, and mentor support.",
  },
  {
    title: "Outcome Tracking",
    description:
      "Dashboards for L&D teams to track progress, completion, and skill growth in real time.",
  },
  {
    title: "Flexible Delivery",
    description:
      "Choose online, hybrid, or on-site delivery based on what works for your team.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="section-pad bg-white">
      <div className="container-page">
        <div className="grid gap-4 sm:grid-cols-4 mb-16">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-brand">{stat.value}</p>
              <p className="mt-1 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-brand">
              Why Accredian Enterprise
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">
              A learning partner, not just a vendor
            </h2>
            <p className="mt-4 text-muted max-w-md">
              We work closely with your L&amp;D and leadership teams to design
              programs that move the needle on real business metrics.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {REASONS.map((reason) => (
              <div key={reason.title} className="rounded-xl border border-black/5 p-5">
                <h3 className="font-semibold">{reason.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
