import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("loading");
  const intervalRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          setPhase("exit");
          timeoutRef.current = setTimeout(() => {
            setPhase("done");
            onComplete();
          }, 800);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 120);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [onComplete]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, []);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 mesh-gradient" />
          <div className="absolute inset-0 grid-pattern opacity-30" />

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex flex-col items-center"
          >
            <motion.div
              className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl glass-strong"
              animate={{
                boxShadow: [
                  "0 0 20px rgba(96,165,250,0.1)",
                  "0 0 40px rgba(96,165,250,0.2)",
                  "0 0 20px rgba(96,165,250,0.1)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="font-display text-2xl font-bold text-gradient">
                RP
              </span>
            </motion.div>

            <motion.p
              className="mb-6 font-display text-sm tracking-[0.3em] text-muted uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Initializing Experience
            </motion.p>

            <div className="relative h-[2px] w-48 overflow-hidden rounded-full bg-surface">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{
                  background: "linear-gradient(90deg, #60A5FA, #A78BFA)",
                  width: `${Math.min(progress, 100)}%`,
                }}
                transition={{ ease: "easeOut" }}
              />
            </div>

            <motion.span
              className="mt-3 font-mono text-xs text-muted"
              key={Math.floor(progress)}
            >
              {Math.min(Math.floor(progress), 100)}%
            </motion.span>
          </motion.div>

          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-1 w-1 rounded-full bg-accent/30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
