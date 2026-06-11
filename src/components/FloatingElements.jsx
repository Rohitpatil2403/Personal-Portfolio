import { motion } from "framer-motion";
import {
  Brain,
  BarChart3,
  Network,
  Code2,
  Database,
  Cpu,
} from "lucide-react";

const elements = [
  { Icon: Brain, x: "10%", y: "22%", delay: 0, size: 24 },
  { Icon: BarChart3, x: "88%", y: "18%", delay: 0.5, size: 22 },
  { Icon: Network, x: "82%", y: "68%", delay: 1, size: 22 },
  { Icon: Code2, x: "6%", y: "72%", delay: 1.5, size: 20 },
  { Icon: Database, x: "90%", y: "42%", delay: 0.8, size: 18 },
  { Icon: Cpu, x: "18%", y: "48%", delay: 1.2, size: 20 },
];

export default function FloatingElements() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[1] hidden overflow-hidden sm:block"
      aria-hidden="true"
    >
      {elements.map(({ Icon, x, y, delay, size }, i) => (
        <motion.div
          key={i}
          className="absolute flex items-center justify-center rounded-xl glass p-2.5 text-accent/40 sm:p-3"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.25, 0.5, 0.25],
            scale: [1, 1.05, 1],
            y: [0, -12, 0],
          }}
          transition={{
            opacity: { duration: 4, repeat: Infinity, delay },
            scale: { duration: 4, repeat: Infinity, delay },
            y: { duration: 6, repeat: Infinity, delay, ease: "easeInOut" },
          }}
        >
          <Icon size={size} strokeWidth={1.5} />
        </motion.div>
      ))}
    </div>
  );
}
