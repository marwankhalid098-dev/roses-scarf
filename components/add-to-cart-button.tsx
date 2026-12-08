"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import type { Product } from "@/lib/products";

type Props = {
  product: Product;
  color?: string;
  quantity?: number;
  variant?: "plus" | "full" | "large";
  className?: string;
};

export function GoldCheck() {
  return (
    <motion.span
      initial={{ scale: 0, rotate: -90, opacity: 0 }}
      animate={{ scale: 1, rotate: 0, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 16 }}
      className="grid h-6 w-6 place-items-center rounded-full bg-gold text-white shadow-md"
    >
      <Check size={14} strokeWidth={3} />
    </motion.span>
  );
}

export function AddToCartButton({ product, color, quantity = 1, variant = "plus", className = "" }: Props) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const handle = () => {
    addItem(product, color, quantity);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1800);
  };

  if (variant === "plus") {
    return (
      <button
        onClick={handle}
        aria-label={`أضيفي ${product.name} للسلة`}
        className={`soft-hover relative grid h-11 w-11 shrink-0 place-items-center rounded-full border border-rose/40 bg-white text-rose hover:bg-rose hover:text-white ${className}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {added ? (
            <motion.span key="ok" className="absolute inset-0 grid place-items-center">
              <GoldCheck />
            </motion.span>
          ) : (
            <motion.span
              key="plus"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
            >
              <Plus size={20} strokeWidth={1.6} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    );
  }

  const large = variant === "large";
  return (
    <button
      onClick={handle}
      className={`soft-hover gold-shimmer flex items-center justify-center gap-2 rounded-full bg-rose font-bold text-white hover:bg-rose-dark ${
        large ? "px-8 py-4 text-lg" : "px-5 py-3 text-sm"
      } ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {added ? (
          <motion.span key="ok" className="flex items-center gap-2" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            <GoldCheck /> تمت الإضافة
          </motion.span>
        ) : (
          <motion.span key="add" className="flex items-center gap-2" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            <ShoppingBag size={large ? 20 : 16} strokeWidth={1.8} /> أضيفي للسلة
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
