import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Hammer } from "lucide-react";

export default async function UnderConstruction({ params }: { params: Promise<{ slug: string[] }> }) {
  const resolvedParams = await params;
  const path = resolvedParams.slug.join('/');
  const title = resolvedParams.slug[resolvedParams.slug.length - 1].replace(/-/g, ' ');
  
  return (
    <main className="flex min-h-screen flex-col items-center justify-center w-full px-6 text-center">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none fixed" />
      
      <div className="relative z-10 max-w-2xl flex flex-col items-center w-full">
        <Reveal delay={0.1}>
          <div className="w-16 h-16 rounded-3xl bg-neutral-900/30 border border-white/10 flex items-center justify-center text-neutral-400 mb-8 mx-auto hover:text-white hover:border-white/20 transition-all duration-300">
            <Hammer className="w-7 h-7" />
          </div>
        </Reveal>
        
        <Reveal delay={0.2}>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-white capitalize text-gradient">
            {title}
          </h1>
        </Reveal>
        
        <Reveal delay={0.3}>
          <h2 className="text-xl md:text-2xl font-medium mb-6 text-neutral-400 tracking-tight">
            Currently in development
          </h2>
        </Reveal>
        
        <Reveal delay={0.4}>
          <p className="text-neutral-500 mb-12 leading-relaxed max-w-lg mx-auto text-sm md:text-base">
            We are working hard to build out these intelligent experiences. The <span className="font-semibold text-neutral-300">/{path}</span> ecosystem feature will be available soon.
          </p>
        </Reveal>
        
        <Reveal delay={0.5}>
          <Link href="/">
            <Button variant="primary" size="md" className="px-8 font-semibold">
              Return Home
            </Button>
          </Link>
        </Reveal>
      </div>
    </main>
  );
}
