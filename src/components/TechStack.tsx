"use client";

import { Reveal } from "@/components/ui/Reveal";
import { Cloud, Smartphone, Brain, Globe, Database, Bot, Cpu, Code2, Server, Layers, Zap } from "lucide-react";
import { motion } from "framer-motion";

export function TechStack() {
  const tech = [
    { name: "Kotlin", icon: <Smartphone className="w-5 h-5" /> },
    { name: "Android", icon: <Cpu className="w-5 h-5" /> },
    { name: "FastAPI", icon: <Zap className="w-5 h-5" /> },
    { name: "Next.js", icon: <Globe className="w-5 h-5" /> },
    { name: "TypeScript", icon: <Code2 className="w-5 h-5" /> },
    { name: "Tailwind CSS", icon: <Layers className="w-5 h-5" /> },
    { name: "Node.js", icon: <Server className="w-5 h-5" /> },
    { name: "OpenAI", icon: <Bot className="w-5 h-5" /> },
    { name: "Machine Learning", icon: <Brain className="w-5 h-5" /> },
    { name: "Firebase", icon: <Database className="w-5 h-5" /> },
    { name: "Vercel", icon: <Cloud className="w-5 h-5" /> },
  ];

  return (
    <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-24 sm:py-32 border-t border-white/5 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      
      <Reveal>
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-wide text-neutral-300">
            <Zap className="w-3.5 h-3.5 text-emerald-400" /> POWERED BY
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Engineered for Scale.
          </h2>
          <p className="text-neutral-400 max-w-2xl text-base sm:text-lg leading-relaxed">
            We leverage industry-leading frameworks and robust cloud infrastructure to deliver lightning-fast, highly-reliable AI solutions.
          </p>
        </div>
      </Reveal>
      
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 lg:gap-5 max-w-4xl mx-auto relative z-10">
        {tech.map((item, i) => (
          <Reveal key={item.name} delay={i * 0.04} width="fit-content">
            <motion.div 
              whileHover={{ y: -5, scale: 1.05 }}
              className="group flex items-center gap-3 px-5 py-3 rounded-2xl bg-neutral-900/40 border border-white/5 text-neutral-400 hover:text-white hover:border-white/20 hover:bg-neutral-800/80 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all ease-out cursor-default backdrop-blur-md"
            >
              <div className="text-neutral-500 group-hover:text-white transition-colors">
                {item.icon}
              </div>
              <span className="text-sm font-semibold tracking-wide">{item.name}</span>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
