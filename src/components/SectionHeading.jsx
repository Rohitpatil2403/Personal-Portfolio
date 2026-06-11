import { motion } from "framer-motion";

export default function SectionHeading({
  label,
  title,
  description,
  align = "left",
}) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={`mb-10 flex w-full flex-col md:mb-12 lg:mb-14 ${
        isCenter ? "items-center text-center" : "items-start text-left"
      }`}
    >
      <span
        className={`mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-accent uppercase ${
          isCenter ? "justify-center" : ""
        }`}
      >
        {!isCenter && <span className="h-px w-8 bg-accent/50" />}
        {label}
        {isCenter && <span className="h-px w-8 bg-accent/50" />}
      </span>
      <h2 className="max-w-4xl font-display text-2xl font-bold tracking-tight leading-tight sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base md:text-lg ${
            isCenter ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
