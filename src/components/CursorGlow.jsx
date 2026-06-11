import { motion } from "framer-motion";
import { useMouseGlow } from "../hooks/useMouseGlow";

export default function CursorGlow() {
  const { position, isVisible } = useMouseGlow();

  return (
    <motion.div
      className="pointer-events-none fixed z-[9999] mix-blend-screen"
      animate={{
        x: position.x - 200,
        y: position.y - 200,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ type: "spring", damping: 30, stiffness: 200, mass: 0.5 }}
      aria-hidden="true"
    >
      <div
        className="h-[400px] w-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(96,165,250,0.08) 0%, rgba(167,139,250,0.04) 40%, transparent 70%)",
        }}
      />
    </motion.div>
  );
}
