import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Services } from "@/components/site/Services";
import { Atelier } from "@/components/site/Atelier";
import { Team } from "@/components/site/Team";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

const Index = () => {
  return (
    <main className="relative overflow-x-hidden">
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <Atelier />
      <Team />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
