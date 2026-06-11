import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  BarChart3,
  Brain,
  Network,
  Wrench,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import SectionContainer from "../components/SectionContainer";
import { skillCategories } from "../data/skills";

const iconMap = {
  code: Code2,
  "bar-chart": BarChart3,
  brain: Brain,
  network: Network,
  wrench: Wrench,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].id);
  const active = skillCategories.find((c) => c.id === activeCategory);

  return (
    <section id="skills" className="relative w-full py-20 md:py-28 lg:py-32" aria-label="Skills">
      <SectionContainer>
        <SectionHeading
          label="Expertise"
          title="Skill Constellation"
          description="An interconnected map of technical capabilities across AI, data, networking, and development."
          align="center"
        />

        {/* Mobile category tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-2 xl:hidden">
          {skillCategories.map((cat) => {
            const Icon = iconMap[cat.icon];
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium transition-all"
                style={{
                  backgroundColor: isActive ? `${cat.color}20` : "rgba(17,24,39,0.6)",
                  border: `1px solid ${isActive ? cat.color + "40" : "rgba(255,255,255,0.06)"}`,
                  color: isActive ? cat.color : "#9CA3AF",
                }}
                aria-pressed={isActive}
              >
                <Icon size={14} />
                {cat.name}
              </button>
            );
          })}
        </div>

        <div className="grid w-full items-start gap-10 xl:grid-cols-[minmax(320px,420px)_minmax(0,1fr)] xl:items-center xl:gap-16">
          {/* Constellation — hidden on small screens */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto hidden aspect-square w-full max-w-[340px] xl:block xl:justify-self-center xl:max-w-md"
          >
            <div className="absolute inset-0 rounded-full border border-white/5" />
            <div className="absolute inset-[15%] rounded-full border border-white/[0.03]" />
            <div className="absolute inset-[30%] rounded-full border border-white/[0.02]" />

            <div className="absolute top-1/2 left-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl glass-strong lg:h-16 lg:w-16">
              <span className="font-display text-sm font-bold text-gradient">RP</span>
            </div>

            {skillCategories.map((cat, catIndex) => {
              const angle = (catIndex * 72 - 90) * (Math.PI / 180);
              const radius = 42;
              const x = 50 + radius * Math.cos(angle);
              const y = 50 + radius * Math.sin(angle);
              const Icon = iconMap[cat.icon];
              const isActive = activeCategory === cat.id;

              return (
                <motion.button
                  key={cat.id}
                  className="absolute z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1"
                  style={{ left: `${x}%`, top: `${y}%` }}
                  onClick={() => setActiveCategory(cat.id)}
                  whileHover={{ scale: 1.1 }}
                  animate={{ scale: isActive ? 1.15 : 1 }}
                  aria-label={`View ${cat.name} skills`}
                  aria-pressed={isActive}
                >
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl transition-all lg:h-12 lg:w-12"
                    style={{
                      backgroundColor: isActive ? `${cat.color}20` : "rgba(17,24,39,0.6)",
                      border: `1px solid ${isActive ? cat.color + "40" : "rgba(255,255,255,0.06)"}`,
                      boxShadow: isActive ? `0 0 30px ${cat.color}20` : "none",
                    }}
                  >
                    <Icon size={18} style={{ color: isActive ? cat.color : "#9CA3AF" }} />
                  </div>
                  <span
                    className="max-w-[72px] truncate text-center text-[9px] font-medium lg:max-w-none lg:text-[10px] lg:whitespace-nowrap"
                    style={{ color: isActive ? cat.color : "#9CA3AF" }}
                  >
                    {cat.name}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Skill details panel */}
          <div className="flex w-full flex-col justify-center xl:max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
                className="w-full rounded-2xl glass-strong p-6 sm:p-8"
              >
                <div className="mb-6 flex items-center gap-3">
                  {(() => {
                    const Icon = iconMap[active.icon];
                    return (
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        style={{ backgroundColor: `${active.color}15` }}
                      >
                        <Icon size={20} style={{ color: active.color }} />
                      </div>
                    );
                  })()}
                  <h3 className="font-display text-xl font-bold sm:text-2xl">{active.name}</h3>
                </div>

                <div className="space-y-5">
                  {active.skills.map((skill, i) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex items-center justify-between gap-4 text-sm">
                        <span className="text-text">{skill.name}</span>
                        <span className="shrink-0 font-mono text-muted">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                        <motion.div
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${active.color}, ${active.color}80)`,
                          }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{
                            delay: i * 0.08,
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
