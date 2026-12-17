import { Award, BadgeCheck, Trophy } from "lucide-react";
import { awards, certifications } from "@/data/profile";
import { Reveal, SectionHeading } from "./SectionHeading";

export function Credentials() {
  const [featured, ...rest] = certifications;

  return (
    <section id="credentials" className="section">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading eyebrow="Recognition" title="Certifications" accent="& Awards" />

        <Reveal>
          <div className="card relative overflow-hidden p-8 md:p-10 mb-6 border-primary/30">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-transparent pointer-events-none" />
            <div className="relative flex flex-col md:flex-row md:items-center gap-6">
              <span className="grid place-items-center h-14 w-14 shrink-0 border border-primary/40 bg-primary/10 text-primary">
                <BadgeCheck size={26} />
              </span>
              <div className="flex-1">
                <span className="eyebrow">Professional Certification</span>
                <h3 className="text-2xl md:text-3xl font-serif text-ivory mt-2">{featured.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{featured.issuer}</p>
              </div>
              <span className="font-mono text-xs uppercase tracking-widest text-primary">{featured.date}</span>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Reveal className="h-full">
            <div className="card h-full p-7 md:p-8">
              <span className="eyebrow mb-6 flex items-center gap-2">
                <Award size={14} /> Training & Tests
              </span>
              <ul className="divide-y divide-white/5">
                {rest.map((c) => (
                  <li key={c.title} className="py-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-ivory">{c.title}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">{c.issuer}</p>
                    </div>
                    {c.date && (
                      <span className="shrink-0 font-mono text-[11px] uppercase tracking-widest text-primary pt-1">
                        {c.date}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <div className="card h-full p-7 md:p-8">
              <span className="eyebrow mb-6 flex items-center gap-2">
                <Trophy size={14} /> Scholarships & Awards
              </span>
              <ul className="divide-y divide-white/5">
                {awards.map((a) => (
                  <li key={a} className="py-4 text-ivory/90">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
