import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Zap } from "lucide-react";
import { personal } from "../data/personal";
import { useTypingEffect } from "../hooks/useTypingEffect";
import ParticleBackground from "../components/ParticleBackground";
import FloatingElements from "../components/FloatingElements";

const roles = [
  "AI Enthusiast",
  "Data Analyst",
  "Power BI Developer",
  "Networking Engineer",
];

export default function Hero() {
  const { displayed, isComplete } = useTypingEffect(roles.join(" · "), 60, 1500);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      <div className="absolute inset-0 mesh-gradient" />
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <ParticleBackground density={50} />
      <FloatingElements />

      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[min(600px,80vw)] w-[min(600px,80vw)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(96,165,250,0.15) 0%, rgba(167,139,250,0.1) 50%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-4 pt-24 pb-14 text-center sm:px-6 sm:pt-28 md:pt-32 lg:px-8 lg:pt-36 lg:pb-18 xl:pt-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="mb-6 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full glass px-4 py-2"
        >
          <Sparkles size={14} className="shrink-0 text-accent" />
          <span className="text-xs tracking-wide text-muted">
            Available for opportunities
          </span>
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="w-full font-display text-4xl font-extrabold tracking-tight leading-[0.9] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
        >
          <span className="block text-text">Rohit</span>
          <span className="block text-gradient">Patil</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="mx-auto mt-5 w-full max-w-2xl px-2 sm:mt-6"
        >
          <p className="min-h-[1.5rem] font-mono text-xs leading-relaxed text-accent sm:text-sm md:text-base">
            {displayed}
            {!isComplete && (
              <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-accent align-middle" />
            )}
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="mx-auto mt-6 max-w-xl px-2 text-base leading-relaxed text-muted sm:mt-8 sm:text-lg md:text-xl"
        >
          {personal.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.6 }}
          className="mt-8 flex w-full max-w-md flex-col items-stretch gap-3 px-2 sm:mt-10 sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-4"
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-accent px-6 py-3.5 text-sm font-medium text-background transition-all hover:shadow-[0_0_40px_rgba(96,165,250,0.3)] sm:px-8 sm:py-4"
          >
            <Zap size={18} />
            Explore My Work
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl glass px-6 py-3.5 text-sm font-medium text-text transition-all hover:bg-white/10 sm:px-8 sm:py-4"
          >
            Let's Connect
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8, duration: 0.6 }}
          className="mt-16 sm:mt-20"
        >
          <a
            href="#about"
            className="inline-flex flex-col items-center gap-2 text-muted transition-colors hover:text-accent"
            aria-label="Scroll to about section"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ArrowDown size={18} />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
