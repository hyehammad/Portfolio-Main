import { GraduationCap } from "lucide-react";
import { about, education, stats } from "@/data/profile";
import { Reveal, SectionHeading } from "./SectionHeading";
import { CountUp } from "@/components/ui/Effects";

export function About() {
  return (
    <section id="about" className="section">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading eyebrow="About Me" title="Engineer by training," accent="defender by curiosity." />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14 lg:gap-20">
          <div className="lg:col-span-3 space-y-6 text-base md:text-lg text-muted-foreground leading-relaxed">
            {about.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p>{p}</p>
              </Reveal>
            ))}

            <Reveal delay={0.2} className="grid grid-cols-2 gap-px bg-white/5 border border-white/5 mt-10">
              {stats.map((s) => (
                <div key={s.label} className="group/stat bg-[var(--bg-color)] p-6 transition-colors duration-500 hover:bg-white/[0.04]">
                  <div className="font-serif text-3xl md:text-4xl text-primary transition-transform duration-500 group-hover/stat:-translate-y-1">
                    <CountUp value={s.value} />
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </Reveal>
          </div>

          <div className="lg:col-span-2">
            <span className="eyebrow mb-8 flex items-center gap-2">
              <GraduationCap size={14} /> Education
            </span>
            <ol className="space-y-10">
              {education.map((item, i) => (
                <Reveal key={item.school} delay={i * 0.12}>
                  <li className="group relative pl-6 border-l border-white/10 hover:border-primary/60 transition-colors">
                    <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-primary/60 bg-[var(--bg-color)] group-hover:bg-primary transition-colors" />
                    <span className="text-[11px] font-mono text-primary uppercase tracking-widest">{item.period}</span>
                    <h3 className="text-xl font-serif text-ivory mt-2">{item.school}</h3>
                    <p className="text-sm text-ivory/70 mt-1">{item.degree}</p>
                    <p className="text-sm text-muted-foreground mt-1">{item.detail}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
