import { Reveal } from "@/components/ui/Reveal";

export function Founder() {
  return (
    <section className="w-full max-w-3xl mx-auto px-6 py-24">
      <Reveal>
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-neutral-800 to-neutral-700 border border-white/10 mb-6 flex items-center justify-center text-white/50 shadow-inner">
            <span className="font-bold text-xl uppercase">GS</span>
          </div>
          <p className="text-lg md:text-xl text-neutral-400 leading-relaxed italic border-l-2 border-white/10 pl-6 py-2 md:pl-8">
            "Built by a developer focused on creating impactful AI-powered experiences and scalable digital products."
          </p>
        </div>
      </Reveal>
    </section>
  );
}
