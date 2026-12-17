import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

const SEEN_KEY = "ha-preloader-seen";

/** Show the intro once per browser session, and never for reduced-motion users. */
export function shouldShowPreloader(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (sessionStorage.getItem(SEEN_KEY)) return false;
  } catch {
    /* storage blocked: fall through */
  }
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Preloader({ onComplete }: { onComplete: () => void }) {
  // Keep the latest callback without restarting the timer on every parent render.
  const done = useRef(onComplete);
  done.current = onComplete;

  useEffect(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
    const t = setTimeout(() => done.current(), 1700);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-noir flex flex-col items-center justify-center overflow-hidden cursor-pointer"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
      onClick={() => done.current()}
      role="presentation"
    >
      <div className="overflow-hidden mb-5">
        <motion.h1
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
          className="text-3xl md:text-5xl font-serif tracking-[0.3em] uppercase text-ivory"
        >
          Hammad <span className="italic text-primary tracking-[0.15em]">Akram</span>
        </motion.h1>
      </div>

      <div className="w-48 h-px bg-white/10 relative overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-primary"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}
