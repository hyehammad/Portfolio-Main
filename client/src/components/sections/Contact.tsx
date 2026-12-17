import { useState, type ReactNode } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal, SectionHeading } from "./SectionHeading";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container mx-auto max-w-4xl text-center">
        <SectionHeading eyebrow="Get In Touch" title="Let's build" accent="something." align="center" />

        <Reveal>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto -mt-6 mb-12 leading-relaxed">
            Open to new opportunities, collaborations and interesting problems in software engineering and
            cybersecurity. The fastest way to reach me is email.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a href={`mailto:${profile.email}?subject=Hello%20Hammad`} className="luxury-button w-64 sm:w-auto">
              <Mail size={14} /> Send an Email
            </a>
            <button onClick={copyEmail} className="ghost-button w-64 sm:w-auto" aria-live="polite">
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied!" : "Copy Address"}
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            <ContactCard icon={<Mail size={18} />} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
            <ContactCard icon={<Phone size={18} />} label="Phone" value={profile.phone} href={profile.phoneHref} />
            <ContactCard icon={<Linkedin size={18} />} label="LinkedIn" value="hammad-akram" href={profile.linkedin} external />
            <ContactCard icon={<Github size={18} />} label="GitHub" value="hyehammad" href={profile.github} external />
          </div>
          <p className="mt-10 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin size={14} className="text-primary" /> {profile.location}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="card card-lift group flex items-center gap-4 p-5"
    >
      <span className="grid place-items-center h-11 w-11 shrink-0 border border-primary/30 bg-primary/10 text-primary">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-mono uppercase tracking-widest text-muted-foreground">{label}</span>
        <span className="block text-ivory truncate group-hover:text-primary transition-colors">{value}</span>
      </span>
      <ArrowUpRight size={16} className="text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
    </a>
  );
}
