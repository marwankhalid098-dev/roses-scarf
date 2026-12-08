"use client";

import { motion } from "framer-motion";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className={align === "center" ? "text-center" : "text-start"}
    >
      <p dir="ltr" className={`brand-script text-lg text-rose ${align === "center" ? "" : "text-right"}`}>
        {eyebrow}
      </p>
      <h2 className="mt-1 text-3xl md:text-4xl">{title}</h2>
      <div className={`mt-4 flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
        <span className="h-px w-12 bg-gold" />
        <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
        <span className="h-px w-12 bg-gold" />
      </div>
      {subtitle && <p className="mx-auto mt-4 max-w-xl leading-8">{subtitle}</p>}
    </motion.div>
  );
}
