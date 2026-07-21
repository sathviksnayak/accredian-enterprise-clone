const TESTIMONIALS = [
  {
    quote:
      "The program gave our engineering team a shared vocabulary and practical skills in AI that we use every week.",
    name: "Ananya Rao",
    role: "Head of L&D, Nexora",
  },
  {
    quote:
      "Accredian's cohort model kept our team engaged far more than any self-paced course we tried before.",
    name: "Michael Fernandes",
    role: "VP Engineering, Bluewave",
  },
  {
    quote:
      "The reporting dashboard made it easy to show leadership real progress on our upskilling initiative.",
    name: "Priya Menon",
    role: "People Ops Lead, Fintorq",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad bg-brand-light">
      <div className="container-page">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand">
            Success Stories
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">
            What our partners say
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="rounded-2xl bg-white p-7 shadow-sm">
              <p className="text-sm leading-relaxed text-foreground/80">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5">
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
