import { Hero } from "@/components/sections/hero";
import { Intro } from "@/components/sections/intro";
import { Capabilities } from "@/components/sections/capabilities";
import { FeaturedWork } from "@/components/sections/featured-work";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <FeaturedWork />
      <Capabilities />
    </>
  );
}
