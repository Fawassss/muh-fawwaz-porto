import Hero from "@/components/sections/hero/page";
import About from "@/components/sections/about/page";
import Journey from "@/components/sections/journey/page";
import Philosophy from "@/components/sections/philosophy/page";
import Works from "@/components/sections/works/page";
import Services from "@/components/sections/services/page";
import PhilosophyWave from "@/components/sections/philosophy/PhilosophyWave";
import ServicesCards from "@/components/sections/services/ServicesCards";
import Footer from "@/components/sections/footer/page";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Hero />
      <About />
      {/* <Journey /> */}
      {/* <Philosophy /> */}
      <PhilosophyWave />
      {/* <Services /> */}
      <ServicesCards />
      <Works />
      <Footer />
    </main>
  );
}
