import { Hero } from "@/components/sections/Hero";
import { Benefits } from "@/components/sections/Benefits";
import { Services } from "@/components/sections/Services";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { About } from "@/components/sections/About";
import { Process } from "@/components/sections/Process";
import { Quote } from "@/components/sections/Quote";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { FAQ } from "@/components/sections/FAQ";
import { getHeroImages } from "@/lib/imageAssets";

export default async function Home() {
  const heroImages = await getHeroImages();

  return (
    <>
      <Hero images={heroImages} />
      <Benefits />
      <Services />
      <BeforeAfter />
      <About />
      <Process />
      <Quote />
      <Testimonials />
      <Contact />
      <FAQ />
    </>
  );
}
