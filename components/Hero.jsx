export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-brand-light">
      <div className="container-page section-pad grid gap-12 md:grid-cols-2 md:items-center">
        <div>
          <span className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-brand shadow-sm">
            For Enterprises &amp; Teams
          </span>
          <h1 className="mt-5 text-4xl md:text-5xl font-bold leading-tight tracking-tight">
            Upskill Your Workforce for the{" "}
            <span className="text-brand">AI-Driven Future</span>
          </h1>
          <p className="mt-5 text-lg text-muted max-w-lg">
            Accredian Enterprise partners with organizations to design outcome-focused
            learning programs in Data Science, AI, and emerging technologies —
            tailored to your team&apos;s goals.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="rounded-full bg-brand px-7 py-3.5 text-center text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
            >
              Request a Demo
            </a>
            <a
              href="#programs"
              className="rounded-full border border-black/10 bg-white px-7 py-3.5 text-center text-sm font-semibold hover:border-brand hover:text-brand transition-colors"
            >
              Explore Programs
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
            <span>500+ Enterprise Learners</span>
            <span>50+ Corporate Partners</span>
            <span>4.8/5 Avg. Rating</span>
          </div>
        </div>

<div className="relative">
          <div className="aspect-[4/3] w-full rounded-3xl bg-white shadow-xl p-6 sm:p-8 flex flex-col gap-6">
            {/* Fake dashboard header */}
            <div className="flex items-center justify-between">
              <div>
                <div className="h-3 w-28 rounded-full bg-foreground/10" />
                <div className="mt-2 h-2 w-20 rounded-full bg-foreground/5" />
              </div>
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-300" />
              </div>
            </div>

            {/* Fake bar chart */}
            <div className="flex-1 flex items-end gap-3">
              {[45, 70, 55, 90, 65, 80, 50].map((height, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-lg bg-gradient-to-t from-brand to-brand/40"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>

            {/* Fake legend row */}
            <div className="flex items-center justify-between border-t border-black/5 pt-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-brand" />
                <span className="text-xs text-muted">Learner Progress</span>
              </div>
              <span className="text-xs font-semibold text-brand">+18% this month</span>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white shadow-lg px-5 py-4 hidden sm:block">
            <p className="text-2xl font-bold text-brand">92%</p>
            <p className="text-xs text-muted">Program completion rate</p>
          </div>
        </div>
      </div>
    </section>
  );
}
