"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

function WordReveal({
  text,
  delay = 0,
  stagger = 0.12,
}: {
  text: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="inline-block"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: delay + i * stagger, ease }}
        >
          {word}
          {i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blush via-cream to-cream pt-20">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:px-8">
        <div className="order-2 md:order-1">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.2, ease }}
            dir="ltr"
            className="brand-script mb-4 inline-flex items-center gap-2 text-xl text-rose"
          >
            <Sparkles size={16} className="text-gold" /> Roses Scarf · Sudanese Luxury
          </motion.p>
          <h1 className="text-4xl leading-[1.5] md:text-6xl md:leading-[1.45]">
            <WordReveal text="أناقة تليق بكِ.." delay={0.35} stagger={0.12} />
            <br />
            <span className="text-rose">
              <WordReveal text="ولمسة تروي قصتك" delay={0.8} stagger={0.12} />
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-9">
            <WordReveal
              text="طُرح مصنوعة من أجود الخامات، بألوان هادئة وتفاصيل راقية، صُممت لتمنحك حضورًا لا يُنسى في كل مناسبة، وفي كل يوم."
              delay={1.3}
              stagger={0.03}
            />
          </p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, delay: 1.9, ease }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/shop"
              className="soft-hover gold-shimmer inline-flex items-center gap-3 rounded-full bg-rose px-9 py-4 text-lg font-bold text-white hover:bg-rose-dark"
            >
              اكتشفي المجموعة <ArrowLeft size={20} />
            </Link>
            <Link
              href="/#story"
              className="soft-hover rounded-full border border-gold px-8 py-4 text-lg font-medium text-charcoal hover:bg-gold/10"
            >
              قصتنا
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.1 }}
          className="relative order-1 mx-auto w-full max-w-md md:order-2 md:max-w-none"
        >
          <div className="absolute -inset-3 translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-3xl border border-gold/70" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-sand shadow-2xl">
            <motion.img
              src="https://i.postimg.cc/7LYTHKk3/file-00000000660c82108456c6e47b7b4718.png"
              alt="امرأة سودانية أنيقة ترتدي طرحة فاخرة من Roses Scarf"
              initial={{ scale: 1.3 }}
              animate={{ scale: 1 }}
              transition={{ duration: 4.5, ease }}
              className="h-full w-full object-cover"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 2.2, ease }}
            className="absolute -bottom-4 right-4 rounded-2xl border border-gold/40 bg-white/90 px-5 py-3 shadow-xl backdrop-blur md:-right-6"
          >
            <p className="text-xs">مجموعة جديدة</p>
            <p dir="ltr" className="brand-script text-lg text-charcoal">
              Summer <span className="text-rose">Collection</span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
