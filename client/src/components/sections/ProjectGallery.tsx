import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { ProjectImage } from "@/data/profile";

const src = (path: string) => `${import.meta.env.BASE_URL}${path}`;

/** Browser-framed screenshot viewer with thumbnails and a full-screen lightbox. */
export function ProjectGallery({ images, title }: { images: ProjectImage[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const current = images[index];

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + images.length) % images.length);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [zoomed]);

  return (
    <div>
      {/* Browser chrome frame */}
      <div className="media-frame border border-white/10 bg-black/40 shadow-2xl shadow-black/40 overflow-hidden">
        <div className="flex items-center gap-3 px-3 py-2 border-b border-white/10 bg-white/[0.03]">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <span className="flex-1 truncate text-center font-mono text-[10px] text-muted-foreground">{current.url}</span>
        </div>
        <button
          onClick={() => setZoomed(true)}
          className="group/img relative block w-full aspect-[16/10] overflow-hidden"
          aria-label={`Enlarge screenshot: ${current.caption}`}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={current.src}
              src={src(current.src)}
              alt={current.alt}
              loading="lazy"
              decoding="async"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover/img:scale-[1.03]"
            />
          </AnimatePresence>
          <span className="absolute right-3 bottom-3 grid place-items-center h-8 w-8 bg-black/60 text-ivory opacity-0 group-hover/img:opacity-100 transition-opacity">
            <Maximize2 size={14} />
          </span>
        </button>
      </div>

      <p className="mt-3 text-xs text-muted-foreground">{current.caption}</p>

      <div className="mt-3 grid grid-cols-4 gap-2">
        {images.map((img, i) => (
          <button
            key={img.src}
            onClick={() => setIndex(i)}
            aria-label={`Show ${img.caption}`}
            aria-current={i === index}
            className={`relative aspect-[16/10] overflow-hidden border transition-all ${
              i === index ? "border-primary" : "border-white/10 opacity-50 hover:opacity-100"
            }`}
          >
            <img src={src(img.src)} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
          </button>
        ))}
      </div>

      {/* Portal to <body>: the card's backdrop-filter would otherwise trap position:fixed inside it. */}
      {createPortal(
      <AnimatePresence>
        {zoomed && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} screenshots`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-12"
            onClick={() => setZoomed(false)}
          >
            <button className="absolute top-5 right-5 text-ivory/80 hover:text-ivory p-2" aria-label="Close">
              <X size={24} />
            </button>
            <button
              className="absolute left-2 md:left-6 text-ivory/70 hover:text-primary p-2"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              aria-label="Previous screenshot"
            >
              <ChevronLeft size={32} />
            </button>
            <figure className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
              <img src={src(current.src)} alt={current.alt} className="w-full h-auto max-h-[80vh] object-contain border border-white/10" />
              <figcaption className="mt-4 text-center text-sm text-ivory/70">
                {current.caption} <span className="text-muted-foreground">({index + 1} / {images.length})</span>
              </figcaption>
            </figure>
            <button
              className="absolute right-2 md:right-6 text-ivory/70 hover:text-primary p-2"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              aria-label="Next screenshot"
            >
              <ChevronRight size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body,
      )}
    </div>
  );
}
