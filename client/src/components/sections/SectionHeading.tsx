import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const ease = [0.77, 0, 0.175, 1] as const;

export function SectionHeading({
  eyebrow,
  title,
  accent,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease }}
      className={`mb-14 md:mb-20 ${align === "center" ? "text-center" : ""}`}
    >
      <span className={`eyebrow mb-4 flex items-center gap-4 ${align === "center" ? "justify-center" : ""}`}>
        <motion.span
          aria-hidden
          initial={{ width: 0 }}
          whileInView={{ width: 32 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="h-px bg-primary"
        />
        {eyebrow}
      </span>
      <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-ivory">
        {title} {accent && <span className="italic text-primary">{accent}</span>}
      </h2>
    </motion.div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
