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
      className={`mb-12 flex w-full flex-col md:mb-16 ${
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
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-2xl text-base text-muted sm:text-lg ${
            isCenter ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
