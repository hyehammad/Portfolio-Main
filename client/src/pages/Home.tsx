import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Navbar, navItems, scrollToSection } from "@/components/layout/Navbar";
import { Preloader, shouldShowPreloader } from "@/components/sections/Preloader";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Credentials } from "@/components/sections/Credentials";
import { Contact } from "@/components/sections/Contact";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { profile, skillGroups } from "@/data/profile";
import { BackToTop, Marquee, ScrollProgress, useCardSpotlight } from "@/components/ui/Effects";

const marqueeItems = skillGroups
  .filter((g) => g.title !== "Languages Spoken")
  .flatMap((g) => g.items)
  .filter((v, i, a) => a.indexOf(v) === i)
  .slice(0, 22);

const sectionColors: Record<string, string> = {
  home: "#1a1412", // Espresso
  about: "#1f1d17", // Warm olive
  experience: "#221b18", // Sepia
  projects: "#13161a", // Navy
  skills: "#1d1a16",
  credentials: "#201a17",
  contact: "#1a1412",
};

const sectionIds = ["home", ...navItems.map((n) => n.id)];

export default function Home() {
  const [loading, setLoading] = useState(shouldShowPreloader);
  const [active, setActive] = useState("home");
  useCardSpotlight();

  // Scroll-spy: a section is "active" when it crosses the middle of the viewport.
  // (The old 50%-visible threshold never fired for sections taller than 2x the viewport.)
  useEffect(() => {
    if (loading) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          setActive(id);
          const color = sectionColors[id];
          if (color) document.documentElement.style.setProperty("--bg-color", color);
        }
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [loading]);

  // Honour deep links like /#projects once content has mounted.
  useEffect(() => {
    if (loading) return;
    const hash = window.location.hash.slice(1);
    if (hash) requestAnimationFrame(() => scrollToSection(hash));
  }, [loading]);

  return (
    <>
      <CustomCursor />
      <AnimatePresence>
        {loading && <Preloader key="preloader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <Layout>
        <ScrollProgress />
        <BackToTop />
        <Navbar activeSection={active} />
        <main>
          <Hero />
          <Marquee items={marqueeItems} />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Credentials />
          <Contact />
        </main>

        <footer className="py-10 px-6 border-t border-white/5">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <span className="uppercase tracking-[0.3em] text-[10px]">Built with React · TypeScript · Tailwind</span>
          </div>
        </footer>
      </Layout>
    </>
  );
}
