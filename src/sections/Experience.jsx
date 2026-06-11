import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import SectionContainer from "../components/SectionContainer";
import { experienceJourney } from "../data/personal";

export default function Experience() {
  return (
    <section id="journey" className="relative w-full py-20 md:py-28 lg:py-32" aria-label="Experience Journey">
      <SectionContainer>
        <SectionHeading
          label="Journey"
          title="Experience Roadmap"
          description="A vertical timeline of growth — from foundations to full-stack intelligence."
          align="center"
        />

        <div className="relative mx-auto w-full max-w-6xl">
          {/* Mobile & tablet: left-aligned timeline */}
          <div className="xl:hidden">
            <div className="absolute top-2 bottom-2 left-[15px] w-px bg-gradient-to-b from-accent via-accent-secondary to-transparent" />

            <div className="flex flex-col gap-8">
              {experienceJourney.map((item, i) => (
                <TimelineCard key={item.phase} item={item} index={i} />
              ))}
            </div>
          </div>

          {/* Desktop: centered alternating timeline */}
          <div className="hidden xl:block">
            <div className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-accent via-accent-secondary to-transparent" />

            <div className="flex flex-col gap-14 xl:gap-16">
              {experienceJourney.map((item, i) => {
                const isLeft = i % 2 === 0;
                const isActive = item.status === "active";

                return (
                  <motion.div
                    key={item.phase}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="relative grid grid-cols-2 items-center gap-8"
                  >
                    <div className={isLeft ? "pr-10 text-right" : "order-2 pl-10"}>
                      {isLeft ? (
                        <TimelineMeta item={item} align="right" />
                      ) : (
                        <TimelineContent item={item} isActive={isActive} align="left" />
                      )}
                    </div>

                    <div className="absolute left-1/2 z-10 -translate-x-1/2">
                      <TimelineDot isActive={isActive} />
                    </div>

                    <div className={isLeft ? "order-2 pl-10" : "pr-10 text-right"}>
                      {isLeft ? (
                        <TimelineContent item={item} isActive={isActive} align="left" />
                      ) : (
                        <TimelineMeta item={item} align="right" />
                      )}
                    </div>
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

function TimelineDot({ isActive }) {
  return (
    <motion.div
      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
        isActive ? "glass-strong" : "glass"
      }`}
      animate={
        isActive
          ? {
              boxShadow: [
                "0 0 20px rgba(96,165,250,0.1)",
                "0 0 40px rgba(96,165,250,0.2)",
                "0 0 20px rgba(96,165,250,0.1)",
              ],
            }
          : {}
      }
      transition={{ duration: 3, repeat: Infinity }}
    >
      {isActive ? (
        <Circle size={18} className="text-accent" fill="currentColor" fillOpacity={0.3} />
      ) : (
        <CheckCircle2 size={18} className="text-accent/60" />
      )}
    </motion.div>
  );
}

function TimelineMeta({ item, align }) {
  return (
    <div className={align === "right" ? "text-right" : "text-left"}>
      <span className="font-mono text-xs text-accent">{item.period}</span>
      <h3 className="mt-1 font-display text-lg font-bold lg:text-xl">{item.title}</h3>
    </div>
  );
}

function TimelineContent({ item, isActive, align }) {
  return (
    <div className={`rounded-2xl glass p-5 lg:p-6 ${align === "right" ? "text-right" : "text-left"}`}>
      <span
        className={`inline-block rounded-full px-3 py-0.5 text-[10px] font-semibold tracking-wider uppercase ${
          isActive ? "bg-accent/10 text-accent" : "bg-white/5 text-muted"
        }`}
      >
        {item.phase}
      </span>
      <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
      <div className={`mt-4 flex flex-wrap gap-2 ${align === "right" ? "justify-end" : "justify-start"}`}>
        {item.skills.map((skill) => (
          <span key={skill} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-muted">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function TimelineCard({ item, index }) {
  const isActive = item.status === "active";

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative pl-12"
    >
      <div className="absolute top-5 left-0 z-10 -translate-x-1/2">
        <TimelineDot isActive={isActive} />
      </div>

      <div className="w-full">
        <TimelineMeta item={item} align="left" />
        <div className="mt-4">
          <TimelineContent item={item} isActive={isActive} align="left" />
        </div>
      </div>
    </motion.div>
  );
}
