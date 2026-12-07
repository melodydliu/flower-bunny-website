import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/marquee";
import { Intro } from "@/components/sections/intro";
import { Gallery } from "@/components/sections/gallery";
import { Services } from "@/components/sections/services";
import { Projects } from "@/components/sections/projects";
import { Testimonials } from "@/components/sections/testimonials";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Intro />
      <Marquee />
      <Gallery />
      <Services />
      <Projects />
      <Testimonials />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
