import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { Logo } from "@/components/ui/Logo";

export const navItems = [
  { name: "About", id: "about" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
  { name: "Skills", id: "skills" },
  { name: "Credentials", id: "credentials" },
  { name: "Contact", id: "contact" },
];

export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export function Navbar({ activeSection }: { activeSection: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape and lock background scroll while it's open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,height] duration-300 border-b ${
        scrolled
          ? "h-16 bg-[rgba(20,16,14,0.82)] backdrop-blur-md border-white/5"
          : "h-20 bg-transparent border-transparent"
      }`}
    >
      <nav className="h-full max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10" aria-label="Main">
        <button
          onClick={() => go("home")}
          className="shrink-0 transition-transform duration-300 hover:scale-105"
          aria-label="Hammad Akram, back to top"
        >
          <Logo size={scrolled ? 36 : 42} className="transition-all duration-300" />
        </button>

        <ul className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(item.id);
                  }}
                  aria-current={active ? "true" : undefined}
                  className={`group relative text-sm transition-colors duration-300 ${
                    active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px bg-primary transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:flex items-center gap-5">
          <SocialLink href={profile.github} label="GitHub" icon={<Github size={18} />} />
          <SocialLink href={profile.linkedin} label="LinkedIn" icon={<Linkedin size={18} />} />
          <SocialLink href={`mailto:${profile.email}`} label="Email" icon={<Mail size={18} />} />
        </div>

        <button
          className="lg:hidden p-2 -mr-2 text-foreground"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-[#14100e]/97 backdrop-blur-lg px-6 py-10 flex flex-col"
          >
            <ul className="space-y-2">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(item.id);
                    }}
                    className={`block py-3 font-serif text-3xl ${
                      activeSection === item.id ? "text-primary" : "text-ivory"
                    }`}
                  >
                    {item.name}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto flex gap-6 text-muted-foreground">
              <SocialLink href={profile.github} label="GitHub" icon={<Github size={22} />} />
              <SocialLink href={profile.linkedin} label="LinkedIn" icon={<Linkedin size={22} />} />
              <SocialLink href={`mailto:${profile.email}`} label="Email" icon={<Mail size={22} />} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: ReactNode; label: string }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="text-muted-foreground hover:text-primary transition-colors duration-300"
    >
      {icon}
    </a>
  );
}
