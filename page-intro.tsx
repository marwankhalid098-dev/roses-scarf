"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";

export function PageIntro(props: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
      <SectionHeading {...props} />
    </motion.div>
  );
}
