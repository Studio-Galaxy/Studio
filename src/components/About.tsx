import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24" id="about">
      <div className="p-6 sm:p-8 md:p-12 rounded-[1.75rem] md:rounded-[2rem] bg-neutral-900/20 border border-white/5 backdrop-blur-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 bg-white/[0.02] rounded-full blur-[60px] sm:blur-[80px]" />
        
        <Reveal>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 tracking-tight">Our Story</h2>
        </Reveal>
        <div className="space-y-4 sm:space-y-6 text-neutral-300 text-base sm:text-lg md:text-xl leading-relaxed relative z-10">
          <Reveal delay={0.1}>
            <p>
              Started by an engineering student passionate about AI, accessibility, productivity, and future technology.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p>
              We are focused on building modern AI-powered digital products that redefine the boundaries of what is possible.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p>
              Our vision is simple: <span className="text-white font-medium">to create intelligent software that genuinely improves everyday life.</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
