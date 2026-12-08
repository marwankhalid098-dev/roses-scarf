"use client";

import { motion } from "framer-motion";
import { Flower2 } from "lucide-react";
import { img } from "@/lib/products";

const ease = [0.22, 1, 0.36, 1] as const;

export function OurStory() {
  return (
    <section id="story" className="scroll-mt-24 bg-blush py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:grid-cols-2 md:px-8">
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.3, ease }}
        >
          <p dir="ltr" className="brand-script text-right text-lg text-rose">Our Story</p>
          <h2 className="mt-1 text-3xl md:text-4xl">حكاية وردة سودانية</h2>
          <div className="mt-4 flex items-center gap-3">
            <span className="h-px w-12 bg-gold" />
            <Flower2 size={18} className="text-gold" strokeWidth={1.4} />
          </div>
          <p className="mt-6 text-lg leading-10">
            وُلدت <span dir="ltr" className="brand-script font-semibold text-rose">Roses Scarf</span> من حبٍّ
            قديم للقماش حين يلمس الضوء، وللألوان حين تحكي ما تعجز عنه الكلمات. من قلب
            السودان، بين أنامل تعرف سرّ الحرير، نختار كل خامة كما تُختار الوردة من بستان؛
            بعناية، وبحنين، وبذوقٍ لا يُجامَل.
          </p>
          <p className="mt-4 text-lg leading-10">
            نؤمن أن الطرحة ليست قطعة قماش فحسب، بل لمسة أخيرة تُكمل شخصيتك، وتمنحك ثقة
            تسبق خطواتك. لذلك نصمم لكِ أنتِ؛ الأنيقة، الهادئة، المختلفة.
          </p>
          <p className="brand-script mt-6 text-2xl text-rose" dir="ltr">
            — Elegance, woven with love.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease }}
          className="relative mx-auto w-full max-w-md md:max-w-none"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img(26617660, 1000, 1250)}
              alt="أيدٍ تطوي طرحة حريرية فاخرة"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-4 hidden h-40 w-40 overflow-hidden rounded-2xl border-4 border-cream shadow-xl md:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(35962173, 400, 400)} alt="أقمشة حرير ملونة" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -right-3 -top-3 -z-10 h-full w-full rounded-3xl border border-gold/60" />
        </motion.div>
      </div>
    </section>
  );
}
