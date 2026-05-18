"use client";

import { Reveal } from "@/components/ui/Reveal";
import { Sparkles, HeartPulse, BarChart3, ArrowRight } from "lucide-react";
import Link from "next/link";
import React, { MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

function SpotlightCard({ children, link }: { children: React.ReactNode, link: string }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <Link href={link} className="block h-full group">
      <div 
        onMouseMove={handleMouseMove}
        className="relative h-full p-8 rounded-[2rem] bg-neutral-950/40 border border-white/5 hover:border-white/10 transition-colors duration-500 overflow-hidden backdrop-blur-xl"
      >
        {/* Subtle radial mouse spotlight effect */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-[2rem] opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                600px circle at ${mouseX}px ${mouseY}px,
                rgba(255,255,255,0.04),
                transparent 40%
              )
            `,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative z-10 flex flex-col h-full">{children}</div>
      </div>
    </Link>
  );
}

export function Products() {
  const products = [
    {
      title: "Orbit",
      description: "An AI-powered student productivity ecosystem designed for modern learners.",
      features: [
        "AI PDF summarization",
        "AI viva preparation",
        "Smart attendance tracking",
        "Study planning",
      ],
      status: "Currently in development",
      href: "https://orbit-eosin-six.vercel.app/",
      icon: <Sparkles className="w-6 h-6 text-indigo-400 group-hover:text-indigo-300 transition-colors" />,
      delay: 0.1,
    },
    {
      title: "Healthcare AI",
      description: "AI-driven accessibility and healthcare experiences focused on improving real-world usability and assistance.",
      features: [],
      status: "Coming Soon",
      icon: <HeartPulse className="w-6 h-6 text-rose-400 group-hover:text-rose-300 transition-colors" />,
      delay: 0.2,
    },
    {
      title: "Business AI Tools",
      description: "Intelligent analytics and automation systems for modern businesses integrating robust reporting.",
      features: [],
      status: "Coming Soon",
      icon: <BarChart3 className="w-6 h-6 text-emerald-400 group-hover:text-emerald-300 transition-colors" />,
      delay: 0.3,
    },
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-20 sm:pt-32 pb-16 sm:pb-32" id="products">
      <Reveal>
        <div className="flex flex-col items-center mb-16 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-center tracking-tight leading-tight">
            Next-Generation <span className="text-neutral-500">Ecosystem</span>
          </h2>
          <p className="text-neutral-400 text-center max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
            Intelligent software designed from first principles to elevate everyday life and productivity.
          </p>
        </div>
      </Reveal>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <Reveal key={product.title} delay={product.delay}>
            <SpotlightCard link={('href' in product && product.href) ? product.href as string : `/products/${product.title.toLowerCase().replace(/ /g, '-')}`}>
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 shadow-inner shadow-white/5 group-hover:bg-white/10 transition-colors duration-500">
                {product.icon}
              </div>
              
              <h3 className="text-2xl font-bold mb-4 tracking-tight text-white group-hover:text-white transition-colors">
                {product.title}
              </h3>
              
              <p className="text-base text-neutral-400 mb-8 flex-grow leading-relaxed group-hover:text-neutral-300 transition-colors">
                {product.description}
              </p>
              
              {product.features.length > 0 && (
                <ul className="mb-10 space-y-3">
                  {product.features.map((feature, j) => (
                    <li key={j} className="text-sm text-neutral-500 flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/50" />
                      {feature}
                    </li>
                  ))}
                </ul>
              )}
              
              <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-6 group-hover:border-white/10 transition-colors">
                <div className="inline-flex items-center gap-2">
                  {product.status === "Coming Soon" ? (
                    <span className="w-2 h-2 rounded-full bg-neutral-600" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-indigo-500 animate-[pulse_2s_ease-in-out_infinite]" />
                  )}
                  <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">{product.status}</span>
                </div>
                
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white group-hover:text-black text-white transition-all duration-300 transform group-hover:-rotate-45">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
