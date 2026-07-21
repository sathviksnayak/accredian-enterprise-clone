import LeadForm from "./LeadForm";

export default function CTASection() {
  return (
    <section className="section-pad bg-white">
      <div className="container-page grid gap-12 md:grid-cols-2 md:items-start">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-brand">
            Get Started
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">
            Let&apos;s design your team&apos;s learning journey
          </h2>
          <p className="mt-4 text-muted max-w-md">
            Share a few details and our enterprise team will reach out to
            understand your goals and recommend the right program.
          </p>

          <ul className="mt-8 space-y-3 text-sm text-foreground/80">
            <li>✔️ Free consultation with our learning strategists</li>
            <li>✔️ Custom curriculum mapped to your tech stack</li>
            <li>✔️ Dedicated success manager throughout the program</li>
          </ul>
        </div>

        <LeadForm />
      </div>
    </section>
  );
}
