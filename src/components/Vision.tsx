import { Reveal } from "@/components/ui/Reveal";

export function Vision() {
  return (
    <section className="w-full max-w-4xl mx-auto px-6 py-32 text-center" id="vision">
      <Reveal>
        <span className="text-sm font-medium tracking-widest text-neutral-500 uppercase mb-8 block">Our Vision</span>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="text-3xl md:text-5xl font-medium leading-tight text-neutral-400">
          Galaxy Studio aims to build a <span className="text-white font-bold">connected ecosystem</span> of intelligent software experiences spanning education, healthcare, productivity, and accessibility.
        </h2>
      </Reveal>
    </section>
  );
}
