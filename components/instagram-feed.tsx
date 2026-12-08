"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { InstagramIcon } from "@/components/icons";
import { products } from "@/lib/products";

const photos = products.map((p) => p.image);

export function InstagramFeed() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="@rosesscarf"
          title="تابعينا على إنستغرام"
          subtitle="إطلالات حقيقية من عميلاتنا الأنيقات"
        />
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6"
        >
          {photos.map((src, i) => (
            <motion.a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              variants={{ hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1, transition: { duration: 0.9 } } }}
              className="group relative block aspect-square overflow-hidden rounded-xl bg-sand"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt="إطلالة من Roses Scarf"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110"
              />
              <span className="absolute inset-0 grid place-items-center bg-rose/60 text-white opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                <InstagramIcon size={28} />
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
