import { motion } from "framer-motion";
import {
  GraduationCap,
  Brain,
  BarChart3,
  Network,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import SectionContainer from "../components/SectionContainer";
import AnimatedCounter from "../components/AnimatedCounter";
import { personal, stats, timeline } from "../data/personal";

const iconMap = {
  graduation: GraduationCap,
  brain: Brain,
  chart: BarChart3,
  network: Network,
};

export default function About() {
  return (
    <section id="about" className="relative w-full py-20 md:py-28 lg:py-32" aria-label="About">
      <div className="absolute inset-0 mesh-gradient opacity-50" />

      <SectionContainer className="relative">
        <SectionHeading
          label="About"
          title="Crafting Intelligence"
          description="Where data meets design, and networks power innovation."
        />

        <div className="grid w-full items-start gap-12 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] xl:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <p className="max-w-none text-base leading-relaxed text-muted sm:text-lg xl:max-w-xl">
              {personal.about}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 xl:max-w-xl">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="rounded-2xl glass p-4 sm:p-6"
                >
                  <p className="font-display text-2xl font-bold text-gradient sm:text-3xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="relative w-full pl-2 sm:pl-0 xl:justify-self-stretch">
            <div className="absolute top-0 bottom-0 left-[11px] w-px bg-gradient-to-b from-accent/50 via-accent-secondary/30 to-transparent sm:left-6" />

            <div className="flex w-full flex-col gap-8 sm:gap-10 xl:max-w-none">
              {timeline.map((item, i) => {
                const Icon = iconMap[item.icon];
                return (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.5 }}
                    className="relative pl-10 sm:pl-16"
                  >
                    <div className="absolute top-0.5 left-0 flex h-6 w-6 items-center justify-center rounded-lg glass sm:left-3 sm:h-7 sm:w-7">
                      <Icon size={14} className="text-accent" />
                    </div>

                    <span className="font-mono text-xs text-accent">{item.year}</span>
                    <h3 className="mt-1 font-display text-base font-semibold sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
