import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import { GitHubIcon } from "./SocialIcons";

export default function ProjectModal({ project, isOpen, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-end justify-center p-0 sm:items-center sm:p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

          <motion.div
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl glass-strong p-6 sm:rounded-2xl sm:p-8"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 rounded-lg p-2 text-muted transition-colors hover:bg-white/5 hover:text-text sm:top-6 sm:right-6"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <span
              className="mb-4 inline-block rounded-full px-3 py-1 text-xs font-medium"
              style={{
                backgroundColor: `${project.accentColor}15`,
                color: project.accentColor,
              }}
            >
              {project.category}
            </span>

            <h3
              id="modal-title"
              className="pr-10 font-display text-2xl font-bold tracking-tight sm:text-3xl"
            >
              {project.title}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {project.longDescription}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-muted"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/5 px-5 py-3 text-sm font-medium transition-all hover:bg-white/10"
              >
                <GitHubIcon size={16} />
                View Code
              </a>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent/10 px-5 py-3 text-sm font-medium text-accent transition-all hover:bg-accent/20"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
