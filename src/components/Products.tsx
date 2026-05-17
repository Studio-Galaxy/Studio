import { Reveal } from "@/components/ui/Reveal";
import { Sparkles, HeartPulse, BarChart3 } from "lucide-react";
import Link from "next/link";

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
        "AI-powered academic assistance"
      ],
      status: "Currently in development",
      icon: <Sparkles className="w-6 h-6" />,
      delay: 0.1,
    },
    {
      title: "Healthcare AI",
      description: "AI-driven accessibility and healthcare experiences focused on improving real-world usability and assistance.",
      features: [],
      status: "Coming Soon",
      icon: <HeartPulse className="w-6 h-6" />,
      delay: 0.2,
    },
    {
      title: "Business AI Tools",
      description: "Intelligent analytics and automation systems for modern businesses.",
      features: [],
      status: "Coming Soon",
      icon: <BarChart3 className="w-6 h-6" />,
      delay: 0.3,
    },
  ];

  return (
    <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-20 sm:pt-32 pb-16 sm:pb-24" id="products">
      <Reveal>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-center tracking-tight">Products</h2>
        <p className="text-neutral-400 text-center mb-12 sm:mb-16 max-w-xl mx-auto text-base sm:text-lg px-2">
          Intelligent software designed to elevate everyday life and productivity.
        </p>
      </Reveal>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product, i) => (
          <Reveal key={product.title} delay={product.delay}>
            <Link href={`/products/${product.title.toLowerCase().replace(/ /g, '-')}`} className="block h-full group">
              <div className="relative h-full p-6 sm:p-8 rounded-[2rem] bg-neutral-900/30 border border-white/5 hover:border-white/10 hover:bg-neutral-900/50 transition-all duration-500 overflow-hidden backdrop-blur-xl">
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white mb-5 sm:mb-6 group-hover:scale-110 transition-transform duration-500">
                    {product.icon}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 tracking-tight group-hover:text-white transition-colors">{product.title}</h3>
                  <p className="text-sm md:text-base text-neutral-400 mb-6 sm:mb-8 flex-grow leading-relaxed group-hover:text-neutral-300 transition-colors">
                    {product.description}
                  </p>
                  
                  {product.features.length > 0 && (
                    <ul className="mb-8 space-y-3">
                      {product.features.map((feature, j) => (
                        <li key={j} className="text-sm text-neutral-500 flex items-center gap-3">
                          <div className="w-1 h-1 rounded-full bg-neutral-400" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}
                  
                  <div className="mt-auto inline-flex w-max items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 border border-white/5 text-xs font-medium text-neutral-300">
                    {product.status === "Coming Soon" ? (
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-600" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    )}
                    {product.status}
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
