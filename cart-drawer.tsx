"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X, MessageCircle } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { formatPrice } from "@/lib/products";
import { buildOrderMessage, whatsappUrl } from "@/lib/whatsapp";

export function CartDrawer() {
  const { items, total, count, isOpen, closeCart, setQuantity, removeItem } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  const checkout = () => {
    const msg = buildOrderMessage(
      items.map((i) => ({ name: i.name, color: i.color, quantity: i.quantity, price: i.price })),
    );
    window.open(whatsappUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-[2px]"
          />
          <motion.aside
            key="drawer"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
            role="dialog"
            aria-label="سلة التسوق"
          >
            <div className="flex items-center justify-between border-b border-gold/30 px-6 py-5">
              <h2 className="text-xl">
                سلة التسوق <span className="text-sm font-normal text-body">({count})</span>
              </h2>
              <button
                onClick={closeCart}
                aria-label="إغلاق"
                className="soft-hover grid h-10 w-10 place-items-center rounded-full border border-gold/40 text-charcoal"
              >
                <X size={18} />
              </button>
            </div>

            <div data-lenis-prevent className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="grid h-full place-items-center text-center">
                  <div>
                    <ShoppingBag size={48} strokeWidth={1} className="mx-auto text-rose/50" />
                    <p className="mt-4 text-lg font-bold text-charcoal">سلتك فارغة</p>
                    <p className="mt-1 text-sm">اكتشفي مجموعتنا واختاري ما يليق بكِ</p>
                  </div>
                </div>
              ) : (
                <ul className="divide-y divide-gold/20">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.key}
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -40 }}
                        className="flex gap-4 py-5"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.image} alt={item.name} className="h-28 w-22 rounded-xl object-cover" />
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-sm font-bold leading-snug">{item.name}</h3>
                              <button
                                onClick={() => removeItem(item.key)}
                                aria-label="حذف"
                                className="text-body/60 transition-colors hover:text-rose"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                            <p className="mt-1 text-xs">اللون: {item.color}</p>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 rounded-full border border-gold/40 bg-white px-2 py-1">
                              <button
                                onClick={() => setQuantity(item.key, item.quantity - 1)}
                                aria-label="إنقاص"
                                className="grid h-7 w-7 place-items-center rounded-full text-rose hover:bg-blush"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="w-5 text-center text-sm font-bold text-charcoal">{item.quantity}</span>
                              <button
                                onClick={() => setQuantity(item.key, item.quantity + 1)}
                                aria-label="زيادة"
                                className="grid h-7 w-7 place-items-center rounded-full text-rose hover:bg-blush"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            <span className="font-bold text-rose">{formatPrice(item.price * item.quantity)}</span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-gold/30 bg-white/60 px-6 py-5">
                <div className="mb-4 flex items-center justify-between text-lg">
                  <span className="font-medium">الإجمالي</span>
                  <span className="text-2xl font-extrabold text-charcoal">{formatPrice(total)}</span>
                </div>
                <button
                  onClick={checkout}
                  className="soft-hover flex w-full items-center justify-center gap-2 rounded-full bg-[#25a35a] py-4 text-base font-bold text-white hover:bg-[#1f8c4d]"
                >
                  <MessageCircle size={20} /> إتمام الطلب عبر واتساب
                </button>
                <p className="mt-3 text-center text-xs">الشحن يُحسب عند تأكيد الطلب</p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
