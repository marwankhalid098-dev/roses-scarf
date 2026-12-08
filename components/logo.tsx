import Link from "next/link";
import { Flower2 } from "lucide-react";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="Roses Scarf">
      <span
        className={`grid h-9 w-9 place-items-center rounded-full border border-gold/70 transition-transform duration-700 group-hover:rotate-[30deg] ${
          light ? "text-gold" : "text-rose"
        }`}
      >
        <Flower2 size={18} strokeWidth={1.5} />
      </span>
      <span
        dir="ltr"
        className={`brand-script text-2xl font-semibold leading-none ${
          light ? "text-white" : "text-charcoal"
        }`}
      >
        Roses <span className="text-rose">Scarf</span>
      </span>
    </Link>
  );
}
