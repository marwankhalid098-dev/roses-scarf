"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { formatPrice, type Product } from "@/lib/products";
import { buildOrderMessage, whatsappUrl } from "@/lib/whatsapp";

type Props = {
  product: Product;
  index?: number;
  /** "plus": round + button beside the price. "hover": "اطلبي الآن" slides up on hover. */
  variant?: "plus" | "hover";
  className?: string;
};

export const cardItem = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
};

export function ProductCard({ product, variant = "hover", className = "" }: Props) {
  const orderUrl = whatsappUrl(
    buildOrderMessage([
      { name: product.name, color: product.colors[0].name, quantity: 1, price: product.price },
    ]),
  );

  return (
    <motion.article
      variants={cardItem}
      className={`group transition-transform duration-700 ease-out hover:-translate-y-1.5 ${className}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand transition-shadow duration-700 group-hover:shadow-[0_30px_60px_-15px_rgba(183,110,121,0.45)]">
        <Link href={`/product/${product.id}`} className="block h-full w-full" aria-label={product.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
        </Link>
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-gold/0 transition duration-700 group-hover:ring-gold/60" />
        {product.bestSeller && (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-rose backdrop-blur">
            الأكثر طلبًا
          </span>
        )}
        {variant === "hover" && (
          <div className="absolute inset-x-4 bottom-4 translate-y-0 opacity-100 transition-all duration-700 ease-out md:translate-y-20 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
            <a
              href={orderUrl}
              target="_blank"
              rel="noreferrer"
              className="gold-shimmer flex w-full items-center justify-center gap-2 rounded-full bg-[#25a35a] py-3 text-sm font-bold text-white transition-colors duration-500 hover:bg-[#1f8c4d]"
            >
              <MessageCircle size={16} /> اطلبي الآن
            </a>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-bold leading-snug text-charcoal transition-colors group-hover:text-rose">
            <Link href={`/product/${product.id}`}>{product.name}</Link>
          </h3>
          <p className="mt-1.5 text-lg font-bold text-rose">{formatPrice(product.price)}</p>
          <div className="mt-2 flex gap-1.5">
            {product.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="h-3.5 w-3.5 rounded-full border border-black/10"
                style={{ background: c.hex }}
              />
            ))}
          </div>
        </div>
        {variant === "plus" && <AddToCartButton product={product} variant="plus" />}
      </div>
    </motion.article>
  );
}
