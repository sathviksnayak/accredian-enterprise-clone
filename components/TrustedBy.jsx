const COMPANIES = ["Nexora", "Bluewave", "Fintorq", "Cloudera Labs", "Pinnacle Tech", "Vertex Systems"];

export default function TrustedBy() {
  return (
    <section className="border-y border-black/5 bg-white">
      <div className="container-page py-10">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-muted">
          Trusted by teams at
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {COMPANIES.map((name) => (
            <span
              key={name}
              className="text-lg font-semibold text-foreground/30 select-none"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
