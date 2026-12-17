import type { ReactNode } from "react";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full relative">
      {/* Colour-morphing background (driven by --bg-color) */}
      <div className="morphing-bg" aria-hidden />
      {/* Static film grain — sits above the background but below content */}
      <div className="grain-overlay" aria-hidden />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
