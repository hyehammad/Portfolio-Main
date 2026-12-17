import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { scrollToSection } from "@/components/layout/Navbar";
import { ease } from "./SectionHeading";
import { Magnetic } from "@/components/ui/Effects";

/** Each letter rises out of a mask, one after another. */
function SplitWord({ word, delay, className = "" }: { word: string; delay: number; className?: string }) {
  return (
    <span className={`inline-flex overflow-hidden pb-[0.08em] ${className}`} aria-label={word}>
      {word.split("").map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, delay: delay + i * 0.05, ease }}
          className="inline-block"
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

const cvHref = `${import.meta.env.BASE_URL}${profile.cv}`;

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden px-6 pt-24 pb-16"
    >
      {/* soft gold glow behind the name */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full bg-primary/10 blur-[120px]"
      />

      <div className="relative z-10 w-full max-w-6xl flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-muted-foreground"
        >
          <MapPin size={12} className="text-primary" />
          {profile.location}
        </motion.div>

        <h1 className="text-[clamp(3.25rem,14vw,10rem)] font-serif text-ivory tracking-tighter leading-[0.9] mb-8 uppercase">
          <SplitWord word="Hammad" delay={0.1} />
          <br />
          <SplitWord word="Akram" delay={0.45} className="italic font-light text-primary pr-[0.05em]" />
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[11px] sm:text-xs uppercase tracking-[0.3em] text-ivory/80 mb-6"
        >
          {profile.roles.map((r, i) => (
            <span key={r} className="flex items-center gap-3">
              {i > 0 && <span className="hidden sm:inline text-primary">·</span>}
              {r}
            </span>
          ))}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="text-base md:text-lg text-muted-foreground mb-12 max-w-2xl leading-relaxed"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8, ease }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Magnetic>
            <button onClick={() => scrollToSection("projects")} className="luxury-button w-56 sm:w-auto">
              View Projects
            </button>
          </Magnetic>
          <Magnetic>
            <a href={cvHref} download className="ghost-button w-56 sm:w-auto">
              <Download size={14} /> Download CV
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 1 }}
          className="mt-10 flex items-center gap-6 text-muted-foreground"
        >
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-primary transition-colors">
            <Github size={20} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-primary transition-colors">
            <Linkedin size={20} />
          </a>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollToSection("about")}
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.5 }, y: { repeat: Infinity, duration: 2, ease: "easeInOut" } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary hidden sm:block"
      >
        <ArrowDown size={18} />
      </motion.button>
    </section>
  );
}
