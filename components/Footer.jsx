const FOOTER_COLUMNS = [
  {
    title: "Solutions",
    links: ["Data Science Training", "AI & GenAI Upskilling", "Product Management", "Custom Cohorts"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Blog", "Contact"],
  },
  {
    title: "Resources",
    links: ["Case Studies", "Enterprise Guide", "Partner With Us", "FAQs"],
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="mt-auto bg-[#10121a] text-white/80">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg text-white">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white text-sm">
                A
              </span>
              Accredian Enterprise
            </div>
            <p className="mt-4 text-sm leading-relaxed max-w-xs">
              Helping organizations build future-ready teams through outcome-driven
              training in Data Science, AI, and emerging technologies.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white mb-4">{col.title}</h4>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>&copy; {new Date().getFullYear()} Accredian Enterprise. All rights reserved.</p>
          <p>Built with Next.js &amp; Tailwind CSS — Assignment clone project.</p>
        </div>
      </div>
    </footer>
  );
}
