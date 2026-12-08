"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, Gem, MessageCircle, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { formatPrice, products, type Product } from "@/lib/products";
import { buildOrderMessage, whatsappUrl } from "@/lib/whatsapp";

const ease = [0.22, 1, 0.36, 1] as const;

export function ProductDetail({ product }: { product: Product }) {
  const [color, setColor] = useState(product.colors[0].name);
  const [qty, setQty] = useState(1);
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  const buyNow = () => {
    const msg = buildOrderMessage([{ name: product.name, color, quantity: qty, price: product.price }]);
    window.open(whatsappUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <section className="pb-10 pt-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <nav className="mb-8 flex items-center gap-2 text-sm">
            <Link href="/" className="hover:text-rose">الرئيسية</Link>
            <ChevronLeft size={14} />
            <Link href="/shop" className="hover:text-rose">المتجر</Link>
            <ChevronLeft size={14} />
            <span className="text-charcoal">{product.name}</span>
          </nav>

          <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
            {/* Image (right in RTL) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-sand shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
              </div>
              <div className="absolute -bottom-3 -left-3 -z-10 h-full w-full rounded-3xl border border-gold/60" />
            </motion.div>

            {/* Details (left in RTL) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease }}
              className="flex flex-col justify-center"
            >
              <p dir="ltr" className="brand-script text-right text-lg text-rose">Roses Scarf</p>
              <h1 className="mt-1 text-3xl md:text-4xl">{product.name}</h1>
              <p className="mt-4 text-3xl font-extrabold text-rose">{formatPrice(product.price)}</p>
              <div className="my-6 h-px w-full bg-gradient-to-l from-gold/60 to-transparent" />
              <p className="text-lg leading-9">{product.description}</p>

              <div className="mt-8">
                <p className="mb-3 font-bold text-charcoal">
                  اللون: <span className="font-medium text-body">{color}</span>
                </p>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((c) => {
                    const sel = c.name === color;
                    return (
                      <button
                        key={c.name}
                        title={c.name}
                        aria-label={c.name}
                        onClick={() => setColor(c.name)}
                        className={`grid h-11 w-11 place-items-center rounded-full border-2 transition-all duration-500 hover:scale-110 ${
                          sel ? "border-gold" : "border-transparent"
                        }`}
                      >
                        <span className="h-8 w-8 rounded-full border border-black/10" style={{ background: c.hex }} />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8">
                <p className="mb-3 font-bold text-charcoal">الكمية</p>
                <div className="inline-flex items-center gap-5 rounded-full border border-gold/50 bg-white px-3 py-2">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="إنقاص"
                    className="grid h-9 w-9 place-items-center rounded-full text-rose hover:bg-blush"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-6 text-center text-lg font-bold text-charcoal">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="زيادة"
                    className="grid h-9 w-9 place-items-center rounded-full text-rose hover:bg-blush"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <AddToCartButton product={product} color={color} quantity={qty} variant="large" className="flex-1" />
                <button
                  onClick={buyNow}
                  className="soft-hover flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25a35a] px-8 py-4 text-lg font-bold text-white hover:bg-[#1f8c4d]"
                >
                  <MessageCircle size={20} /> اشتري الآن عبر واتساب
                </button>
              </div>

              <ul className="mt-9 grid gap-3 text-sm sm:grid-cols-3">
                {[
                  [Truck, "شحن سريع"],
                  [ShieldCheck, "دفع آمن"],
                  [Gem, "خامات فاخرة"],
                ].map(([Icon, label]) => {
                  const I = Icon as typeof Truck;
                  return (
                    <li key={label as string} className="flex items-center gap-2">
                      <I size={18} className="text-gold" strokeWidth={1.5} /> {label as string}
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-blush py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="You May Also Like" title="قد يعجبكِ أيضًا" />
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
            className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6"
          >
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} variant="hover" />
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
