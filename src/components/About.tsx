"use client";

import { Reveal } from "@/components/ui/Reveal";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { Code2, Target, Zap } from "lucide-react";
import React, { MouseEvent } from "react";

function StoryCard({ children, title, icon, delay }: { children: React.ReactNode, title: string, icon: React.ReactNode, delay: number }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <Reveal delay={delay} width="100%">
      <motion.div 
        onMouseMove={handleMouseMove}
        whileHover={{ scale: 1.02 }}
        className="relative p-7 sm:p-9 rounded-[2rem] bg-neutral-950/40 border border-white/5 hover:border-white/10 transition-all duration-500 overflow-hidden backdrop-blur-xl group h-full flex flex-col cursor-default"
      >
        {/* Spotlight Effect */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-[2rem] opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                350px circle at ${mouseX}px ${mouseY}px,
                rgba(255,255,255,0.06),
                transparent 80%
              )
            `,
          }}
        />
        
        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500 shadow-inner">
          {icon}
        </div>
        
        <h3 className="text-xl sm:text-2xl font-bold mb-3 tracking-tight text-white">{title}</h3>
        <div className="text-neutral-400 text-sm sm:text-base leading-relaxed relative z-10 flex-grow group-hover:text-neutral-300 transition-colors">
          {children}
        </div>
      </motion.div>
    </Reveal>
  );
}

export function About() {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-32" id="about">
      <Reveal>
        <div className="text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-wide text-neutral-300">
            <Code2 className="w-3.5 h-3.5 text-blue-400" /> THE GENESIS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">Our Story</h2>
          <p className="text-neutral-400 max-w-xl mx-auto text-base sm:text-lg">
            The foundation of Galaxy Studio is built entirely on a passion for transformative technology.
          </p>
        </div>
      </Reveal>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        <StoryCard 
          title="The Spark" 
          icon={<Code2 className="w-6 h-6 text-blue-400 group-hover:text-blue-300" />} 
          delay={0.1}
        >
          <p>
            Started by an engineering student with an unwavering passion for artificial intelligence, accessibility, and the future of human-computer interaction.
          </p>
        </StoryCard>
        
        <StoryCard 
          title="Our Focus" 
          icon={<Target className="w-6 h-6 text-purple-400 group-hover:text-purple-300" />} 
          delay={0.2}
        >
          <p>
            We are laser-focused on crafting beautifully designed, AI-powered digital products that redefine the boundaries of what is possible on the web and mobile.
          </p>
        </StoryCard>
        
        <StoryCard 
          title="The Vision" 
          icon={<Zap className="w-6 h-6 text-yellow-400 group-hover:text-yellow-300" />} 
          delay={0.3}
        >
          <p>
            Our ultimate mission is incredibly simple yet completely transformative: <span className="text-white font-medium">to engineer intelligent software ecosystems that genuinely elevate everyday life.</span>
          </p>
        </StoryCard>
      </div>
    </section>
  );
}
