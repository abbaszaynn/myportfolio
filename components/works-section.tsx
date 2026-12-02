"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { cormorant, spaceGrotesk } from "@/data/constants/fonts";
import { works } from "@/data/index";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { FrostedFolderLookbook } from "@/components/ui/frosted-folder-lookbook";

type Work = (typeof works)[number];
type FolderWork = Work & { folder: NonNullable<Work["folder"]> };

// Projects with a real link and a folder of screenshots, in the order they appear in data/index.tsx.
const projects = works.filter((w): w is FolderWork => w.link !== "/" && !!w.folder);

const pad = (n: number) => String(n).padStart(2, "0");

function FolderShowcase() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { margin: "-30% 0px -30% 0px" });

  const project = projects[index];
  const total = projects.length;

  const go = useCallback(
    (step: number) => {
      setDir(step);
      setIndex((i) => (i + step + total) % total);
    },
    [total],
  );

  const jump = (i: number) => {
    if (i === index) return;
    setDir(i > index ? 1 : -1);
    setIndex(i);
  };

  // Left and right arrow keys flip through the files while the section is on screen.
  useEffect(() => {
    if (!inView) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inView, go]);

  const sheets = project.folder.sheets.map((s, i) => ({
    ...s,
    code: `Fig ${pad(i + 1)}`,
    alt: `${project.title}: ${s.title}`,
  }));

  return (
    <div ref={sectionRef} className="w-full">
      {/* The folder: a new one slides in from the side each time the file changes */}
      <div className="relative h-[clamp(500px,74svh,700px)] overflow-hidden">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={index}
            className="absolute inset-0"
            custom={dir}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * 90, rotate: d * 3 }),
              center: { opacity: 1, x: 0, rotate: 0 },
              exit: (d: number) => ({ opacity: 0, x: d * -90, rotate: d * -3 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <FrostedFolderLookbook
              title={`File ${pad(index + 1)}`}
              subtitle={project.folder.cover}
              line={project.folder.line}
              footer={project.folder.footer}
              wordmark="Zircon"
              tint={project.folder.tint}
              background="transparent"
              sheets={sheets}
              height="100%"
              openLabel="Open file"
              closeLabel="Close file"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Caption, controls and project link */}
      <div className="max-w-3xl mx-auto px-4 md:px-8 mt-2 flex flex-col items-center text-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <span className={`${spaceGrotesk.className} text-[10px] tracking-[0.3em] uppercase font-semibold mb-3`} style={{ color: project.folder.tint }}>
              {pad(index + 1)} / {pad(total)} — Project
            </span>
            <h3 className={`${cormorant.className} text-3xl md:text-4xl text-white/95 leading-tight mb-3`}>
              {project.title}
            </h3>
            <p className={`${spaceGrotesk.className} text-[#888] text-xs md:text-sm leading-relaxed max-w-xl min-h-[4.5em] line-clamp-4`}>
              {project.description}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-center gap-3 md:gap-5">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous project"
            className={`${spaceGrotesk.className} group inline-flex items-center gap-2 h-11 px-4 md:px-5 rounded-full border border-white/15 text-[10px] tracking-[0.2em] uppercase text-white/70 hover:text-white hover:border-white/40 transition-colors`}
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" strokeWidth={1.5} />
            <span className="hidden sm:inline">Prev</span>
          </button>

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`${spaceGrotesk.className} inline-flex items-center gap-2 h-11 px-5 md:px-6 rounded-full text-[10px] tracking-[0.2em] uppercase font-semibold text-black transition-[filter] hover:brightness-110`}
            style={{ background: project.folder.tint, boxShadow: `0 0 28px -6px ${project.folder.tint}` }}
          >
            Visit project <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next project"
            className={`${spaceGrotesk.className} group inline-flex items-center gap-2 h-11 px-4 md:px-5 rounded-full border border-white/15 text-[10px] tracking-[0.2em] uppercase text-white/70 hover:text-white hover:border-white/40 transition-colors`}
          >
            <span className="hidden sm:inline">Next</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} />
          </button>
        </div>

        {/* File tabs: one notch per project, the open one lit in its folder colour */}
        <div className="mt-6 flex items-center gap-2" role="tablist" aria-label="Projects">
          {projects.map((p, i) => (
            <button
              key={p.link}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={p.title}
              onClick={() => jump(i)}
              className="h-6 flex items-center"
            >
              <span
                className="block h-[3px] rounded-full transition-all duration-500"
                style={{
                  width: i === index ? 28 : 12,
                  background: i === index ? p.folder.tint : "rgba(255,255,255,0.18)",
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Works() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="works" className="py-24 md:py-32 relative">
      <motion.div
        className="w-full max-w-5xl mx-auto px-4 md:px-8 mb-4 md:mb-6 flex flex-col items-center text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p className={`${spaceGrotesk.className} text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] mb-6 font-semibold`}>
          Our Latest Projects
        </p>

        <h2 className={`flex flex-col items-center justify-center text-center leading-[1.1] tracking-tight`}>
          <span className={`${spaceGrotesk.className} uppercase text-2xl md:text-3xl lg:text-4xl font-bold text-white/95`}>
            ARCHITECTING <span className={`${cormorant.className} text-[#D4AF37] font-light italic lowercase text-3xl md:text-4xl lg:text-5xl`}>robust</span>
          </span>
          <span className={`${spaceGrotesk.className} uppercase text-2xl md:text-3xl lg:text-4xl font-bold text-white/70`}>
            SOFTWARE <span className={`${cormorant.className} text-white font-medium uppercase`}>SYSTEMS</span>
          </span>
        </h2>

        <p className={`${spaceGrotesk.className} mt-6 text-[#888] max-w-lg text-xs leading-relaxed uppercase tracking-widest`}>
          Delivering high-performance ML models, scalable architectures, and intelligent automation built to drive impact.
        </p>
      </motion.div>

      <div className="w-full max-w-[1400px] mx-auto">
        <FolderShowcase />
      </div>
    </section>
  );
}
