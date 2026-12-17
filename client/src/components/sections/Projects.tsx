import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project, type ProjectCategory } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";
import { ProjectGallery } from "./ProjectGallery";
import { ProjectVisualFrame } from "./ProjectVisuals";

const filters: ("All" | ProjectCategory)[] = ["All", "Development", "Security"];

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading eyebrow="Selected Work" title="Projects" />
          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2 -mt-6 md:mt-0 mb-10 md:mb-20">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.2em] border transition-colors ${
                  filter === f
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-white/10 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => {
              const featured = p.featured && filter === "All";
              const media = p.images?.length ? (
                <ProjectGallery images={p.images} title={p.title} />
              ) : p.visual ? (
                <ProjectVisualFrame visual={p.visual} />
              ) : null;
              // Alternate featured layouts: media left, then media right.
              const flip = featured && i > 0;
              return (
                <motion.article
                  layout
                  key={p.title}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                  className={featured ? "md:col-span-2" : ""}
                >
                  {/* inner wrapper: framer's inline transform on the article would cancel the CSS hover lift */}
                  <div
                    className={`card card-lift group h-full p-6 md:p-8 ${
                      featured ? "grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start" : "flex flex-col gap-7"
                    }`}
                  >
                    {media && <div className={flip ? "lg:order-2" : ""}>{media}</div>}
                    <ProjectBody p={p} />
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectBody({ p }: { p: Project }) {
  return (
    <div className="flex flex-col h-full">
      <div className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground mb-5">
        {p.org}
        {p.year && <span className="text-primary"> / {p.year}</span>}
        {p.links?.some((l) => l.label !== "Source") && (
          <span className="ml-3 inline-flex items-center gap-1.5 text-[#9fe870]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9fe870] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#9fe870]" />
            </span>
            Live
          </span>
        )}
      </div>

      <h3 className="text-2xl md:text-3xl font-serif text-ivory group-hover:text-primary transition-colors">
        {p.title}
      </h3>
      <p className="text-xs uppercase tracking-[0.2em] text-ivory/60 mt-2">{p.role}</p>
      <p className="text-muted-foreground mt-4 leading-relaxed">{p.summary}</p>

      <ul className="mt-5 space-y-2">
        {p.highlights.map((h) => (
          <li key={h} className="bullet text-sm text-muted-foreground/90 leading-relaxed">
            {h}
          </li>
        ))}
      </ul>

      {p.links && (
        <div className="mt-6 flex flex-wrap gap-3">
          {p.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-primary/40 bg-primary/10 px-3.5 py-2 text-xs uppercase tracking-[0.15em] text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              {l.label} <ArrowUpRight size={14} />
            </a>
          ))}
        </div>
      )}

      <div className="mt-auto pt-7 flex flex-wrap gap-2">
        {p.tech.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
