import { Briefcase, Users } from "lucide-react";
import type { ReactNode } from "react";
import { experience, leadership, type Experience as Item } from "@/data/profile";
import { Reveal, SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading eyebrow="Career Path" title="Experience" accent="& Leadership" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16">
          <Column icon={<Briefcase size={14} />} label="Professional" items={experience} />
          <Column icon={<Users size={14} />} label="Leadership & Volunteering" items={leadership} />
        </div>
      </div>
    </section>
  );
}

function Column({ icon, label, items }: { icon: ReactNode; label: string; items: Item[] }) {
  return (
    <div>
      <span className="eyebrow mb-8 flex items-center gap-2">
        {icon} {label}
      </span>
      <div className="space-y-6">
        {items.map((item, i) => (
          <Reveal key={item.org + item.role} delay={i * 0.1}>
            <article className="card card-lift p-7 md:p-8">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-1">
                <h3 className="text-xl font-serif text-ivory">{item.role}</h3>
                {item.period && (
                  <span className="shrink-0 text-[11px] font-mono uppercase tracking-widest text-primary sm:pt-1.5">
                    {item.period}
                  </span>
                )}
              </div>
              <p className="text-sm text-ivory/70">
                {item.org} <span className="text-muted-foreground">· {item.orgNote}</span>
              </p>
              <ul className="mt-5 space-y-2.5">
                {item.bullets.map((b) => (
                  <li key={b} className="bullet text-sm text-muted-foreground leading-relaxed">
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
