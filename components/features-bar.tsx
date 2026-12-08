"use client";

import { motion } from "framer-motion";
import { Gem, ShieldCheck, Truck } from "lucide-react";

const features = [
  { icon: Truck, title: "شحن سريع", text: "توصيل إلى باب بيتك خلال أيام قليلة" },
  { icon: ShieldCheck, title: "دفع آمن", text: "ادفعي بأمان عند الاستلام أو عبر واتساب" },
  { icon: Gem, title: "خامات فاخرة", text: "حرير وساتان وشيفون مختارة بعناية" },
];

export function FeaturesBar() {
  return (
    <section className="border-y border-gold/30 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-3 md:px-8">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: i * 0.15 }}
            className="flex items-center justify-center gap-4"
          >
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-gold/60 text-gold">
              <f.icon size={24} strokeWidth={1.4} />
            </span>
            <div>
              <h3 className="text-lg">{f.title}</h3>
              <p className="text-sm">{f.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
