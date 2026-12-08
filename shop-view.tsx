"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProductCard } from "@/components/product-card";
import { FILTERS, products, type CategoryId } from "@/lib/products";

export function ShopView() {
  const [active, setActive] = useState<"all" | CategoryId>("all");

  const visible = useMemo(
    () => (active === "all" ? products : products.filter((p) => p.categories.includes(active))),
    [active],
  );

  return (
    <>
      <div className="no-scrollbar -mx-5 mt-10 flex gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:justify-center md:px-0">
        {FILTERS.map((f) => {
          const isActive = f.id === active;
          return (
            <button
              key={f.id}
              onClick={() => setActive(f.id)}
              className={`soft-hover relative shrink-0 rounded-full border px-6 py-2.5 text-[15px] font-medium ${
                isActive
                  ? "border-rose bg-rose text-white"
                  : "border-gold/50 bg-white text-charcoal hover:border-rose hover:text-rose"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-center text-sm">{visible.length} تصميم</p>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial="hidden"
          animate="show"
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-7 md:gap-y-14"
        >
          {visible.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} variant="hover" />
          ))}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
