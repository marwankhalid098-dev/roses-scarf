"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { products } from "@/lib/products";

export function BestSellers() {
  const best = products.filter((p) => p.bestSeller).slice(0, 4);
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Best Sellers"
          title="الأكثر طلبًا"
          subtitle="تصاميم أحبّتها عميلاتنا، ورجعن لها مرة بعد مرة"
        />
      </div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.18 } } }}
        className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 md:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        {best.map((p, i) => (
          <div key={p.id} className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-[calc((100%-4.5rem)/4)] md:min-w-[260px]">
            <ProductCard product={p} index={i} variant="plus" />
          </div>
        ))}
      </motion.div>

      <div className="mt-12 text-center">
        <Link
          href="/shop"
          className="soft-hover inline-flex items-center gap-3 rounded-full border border-rose px-8 py-3.5 font-bold text-rose hover:bg-rose hover:text-white"
        >
          عرض كل التصاميم <ArrowLeft size={18} />
        </Link>
      </div>
    </section>
  );
}
