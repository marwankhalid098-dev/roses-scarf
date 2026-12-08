"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { useCart } from "@/components/cart-provider";

const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/shop", label: "المتجر" },
  { href: "/#story", label: "من نحن" },
  { href: "#contact", label: "تواصلي معنا" },
];

export function Navbar() {
  const pathname = usePathname();
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenu(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-700 ${
        scrolled || menu
          ? "bg-cream/90 shadow-[0_1px_0_rgba(212,175,55,0.35)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        {/* Right side in RTL: logo */}
        <Logo />

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l) => {
            const active = l.href === pathname;
            return (
              <Link
                key={l.label}
                href={l.href}
                className={`relative text-[15px] font-medium transition-colors duration-500 hover:text-rose ${
                  active ? "text-rose" : "text-charcoal"
                } after:absolute after:-bottom-1.5 after:right-0 after:h-px after:bg-gold after:transition-all after:duration-500 ${
                  active ? "after:w-full" : "after:w-0 hover:after:w-full"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        {/* Left side in RTL: cart */}
        <div className="flex items-center gap-2">
          <button
            onClick={openCart}
            aria-label="سلة التسوق"
            className="soft-hover relative grid h-11 w-11 place-items-center rounded-full border border-gold/50 bg-white/70 text-charcoal hover:text-rose"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0.4 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -left-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-rose px-1 text-[11px] font-bold text-white"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button
            className="grid h-11 w-11 place-items-center rounded-full text-charcoal md:hidden"
            onClick={() => setMenu((m) => !m)}
            aria-label="القائمة"
          >
            {menu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menu && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 pb-6">
              {links.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={() => setMenu(false)}
                  className="border-b border-gold/20 py-3 text-lg font-medium text-charcoal"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
