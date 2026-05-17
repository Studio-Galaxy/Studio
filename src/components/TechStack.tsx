import { Reveal } from "@/components/ui/Reveal";
import { Cloud, Smartphone, Brain, Globe, Database, Bot, Cpu } from "lucide-react";

export function TechStack() {
  const tech = [
    { name: "Kotlin", icon: <Smartphone className="w-4 h-4 md:w-5 md:h-5" /> },
    { name: "Android", icon: <Cpu className="w-4 h-4 md:w-5 md:h-5" /> },
    { name: "AI", icon: <Brain className="w-4 h-4 md:w-5 md:h-5" /> },
    { name: "Firebase", icon: <Database className="w-4 h-4 md:w-5 md:h-5" /> },
    { name: "OpenAI", icon: <Bot className="w-4 h-4 md:w-5 md:h-5" /> },
    { name: "Next.js", icon: <Globe className="w-4 h-4 md:w-5 md:h-5" /> },
    { name: "Cloud Infrastructure", icon: <Cloud className="w-4 h-4 md:w-5 md:h-5" /> },
  ];

  return (
    <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <Reveal>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-8 sm:mb-10 text-center tracking-tight">Technologies We Leverage</h2>
      </Reveal>
      <div className="flex flex-wrap justify-center gap-3 md:gap-4">
        {tech.map((item, i) => (
          <Reveal key={item.name} delay={i * 0.05} width="fit-content">
            <div className="flex items-center gap-2 md:gap-3 px-4 py-2 md:px-5 md:py-3 rounded-full bg-neutral-900/30 border border-white/5 text-neutral-400 hover:text-white hover:border-white/20 hover:bg-neutral-800/80 transition-colors backdrop-blur-md cursor-default">
              {item.icon}
              <span className="text-xs md:text-sm font-medium">{item.name}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
