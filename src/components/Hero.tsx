import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative w-full min-h-[100dvh] flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden text-center px-4 md:px-6" id="home">
      {/* Background glowing orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] md:w-[800px] md:h-[800px] bg-white/[0.02] rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />
      
      <div className="max-w-5xl relative z-10 w-full flex flex-col items-center">
        <Reveal delay={0.1}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full bg-white/5 border border-white/10 text-xs md:text-sm font-medium text-neutral-300 tracking-wide backdrop-blur-md">
            <span className="flex h-1.5 w-1.5 rounded-full bg-blue-500 animate-[pulse_3s_ease-in-out_infinite]"></span>
            Welcome to the future
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 md:mb-8 text-gradient py-2 leading-[1.1] md:leading-tight">
            Building AI-powered<br />products for the future.
          </h1>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="text-base sm:text-lg md:text-xl text-neutral-400 mb-10 md:mb-12 max-w-[90%] sm:max-w-xl md:max-w-2xl mx-auto leading-relaxed md:leading-relaxed">
            Galaxy Studio creates intelligent software experiences focused on productivity, accessibility, and next-generation AI tools.
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full px-4">
            <Link href="/products" className="w-full sm:w-auto">
              <Button size="lg" variant="primary" className="w-full">
                Explore Products
              </Button>
            </Link>
            <Link href="/about" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full">
                About Us
              </Button>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
