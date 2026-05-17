import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Products } from "@/components/Products";
import { Vision } from "@/components/Vision";
import { TechStack } from "@/components/TechStack";
import { Founder } from "@/components/Founder";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center w-full">
      <Hero />
      <About />
      <Products />
      <Vision />
      <TechStack />
      <Founder />
      <Contact />
      <Footer />
    </main>
  );
}
