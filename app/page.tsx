import { Hero } from "@/components/home/hero";
import { FeaturesBar } from "@/components/home/features-bar";
import { BestSellers } from "@/components/home/best-sellers";
import { OurStory } from "@/components/home/our-story";
import { InstagramFeed } from "@/components/home/instagram-feed";
import { Marquee } from "@/components/marquee";
import { Reveal } from "@/components/reveal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Reveal y={24}>
        <Marquee />
      </Reveal>
      <Reveal>
        <FeaturesBar />
      </Reveal>
      <Reveal>
        <BestSellers />
      </Reveal>
      <Reveal>
        <OurStory />
      </Reveal>
      <Reveal>
        <InstagramFeed />
      </Reveal>
      <Reveal y={24}>
        <Marquee />
      </Reveal>
    </>
  );
}
