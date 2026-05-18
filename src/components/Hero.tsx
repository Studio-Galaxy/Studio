import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative w-full min-h-[100dvh] flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden text-center px-4 md:px-6" id="home">
      {/* Intense animated core background */}
      <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] md:w-[900px] md:h-[900px] bg-gradient-radial from-white/[0.05] via-white/[0.015] to-transparent rounded-full blur-[80px] md:blur-[140px] pointer-events-none" />
      <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-5xl relative z-10 w-full flex flex-col items-center">
        <Reveal delay={0.1}>
          <div className="group cursor-pointer inline-flex items-center gap-3 px-1.5 py-1 mb-8 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-xs sm:text-sm font-medium text-neutral-300 tracking-wide backdrop-blur-md shadow-2xl">
            <span className="flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full text-white">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              New
            </span>
            <span className="pr-3 text-neutral-400 group-hover:text-white transition-colors flex items-center gap-1">
              Galaxy Studio V1 is Live
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tighter mb-6 md:mb-8 text-transparent bg-clip-text bg-gradient-to-br from-white via-neutral-200 to-neutral-600 py-2 leading-[1.1] md:leading-[1.1]">
            Building intelligent
            <br />
            products for the future.
          </h1>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="text-base sm:text-lg md:text-xl text-neutral-400 mb-10 md:mb-14 max-w-[90%] sm:max-w-xl md:max-w-2xl mx-auto leading-relaxed md:leading-relaxed font-medium">
            Galaxy Studio creates seamless software experiences integrating cutting-edge AI, accessibility, and radical productivity tools.
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full px-4">
            <Link href="/products" className="w-full sm:w-auto">
              <Button size="lg" variant="primary" className="w-full font-semibold shadow-[0_0_40px_rgba(255,255,255,0.2)]">
                Explore Products
              </Button>
            </Link>
            <Link href="/about" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full font-semibold">
                Our Vision
              </Button>
            </Link>
          </div>
        </Reveal>
      </div>
      
      {/* Decorative fade at the bottom to blend with next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
