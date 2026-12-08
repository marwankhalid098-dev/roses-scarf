import type { Metadata } from "next";
import { ShopView } from "@/components/shop/shop-view";
import { PageIntro } from "@/components/shop/page-intro";

export const metadata: Metadata = {
  title: "كل التصاميم | Roses Scarf",
  description: "تصفحي مجموعة Roses Scarf الكاملة من الطرح الصيفية والشتوية والمطبوعات والألوان السادة.",
};

export default function ShopPage() {
  return (
    <section className="bg-cream pb-10 pt-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <PageIntro
          eyebrow="The Collection"
          title="كل التصاميم"
          subtitle="اختاري طرحتك المفضلة من تشكيلة صُنعت بحب وعناية"
        />
        <ShopView />
      </div>
    </section>
  );
}
