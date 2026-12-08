import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { WHATSAPP_NUMBER, whatsappUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer id="contact" className="mt-24 bg-charcoal text-white/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-5 max-w-md leading-8">
            علامة سودانية تؤمن أن الأناقة تبدأ من التفاصيل. نصمم طرحًا فاخرة بخامات راقية
            لتكوني أنتِ الأجمل في كل إطلالة.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="soft-hover grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-gold hover:bg-gold hover:text-charcoal"
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href={whatsappUrl("مرحبًا Roses Scarf 🌹")}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="soft-hover grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-gold hover:bg-gold hover:text-charcoal"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-5 text-lg text-white">روابط سريعة</h4>
          <ul className="space-y-3">
            {[
              ["الرئيسية", "/"],
              ["المتجر", "/shop"],
              ["من نحن", "/#story"],
              ["طرح صيفية", "/shop"],
            ].map(([label, href]) => (
              <li key={label}>
                <Link href={href} className="transition-colors duration-500 hover:text-gold">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-lg text-white">تواصلي معنا</h4>
          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-gold" />
              <a href={whatsappUrl("مرحبًا Roses Scarf 🌹")} dir="ltr" className="hover:text-gold">
                +{WHATSAPP_NUMBER}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-gold" />
              <span dir="ltr">hello@rosesscarf.com</span>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={16} className="text-gold" />
              <span>الخرطوم، السودان · شحن لمصر والسودان</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-white/50">
        © {new Date().getFullYear()} <span dir="ltr" className="brand-script text-gold">Roses Scarf</span>. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
