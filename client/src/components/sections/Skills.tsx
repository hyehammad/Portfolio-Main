import { skillGroups } from "@/data/profile";
import { Reveal, SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading eyebrow="Toolkit" title="Skills" accent="& Technologies" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={(i % 3) * 0.08} className="h-full">
              <div className="card card-lift group h-full p-7 md:p-8">
                <div className="flex items-baseline justify-between mb-6">
                  <h3 className="text-lg font-serif text-ivory uppercase tracking-widest">{group.title}</h3>
                  <span className="font-mono text-[11px] text-primary/70">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="tag group-hover:border-primary/30">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
