import { Reveal } from "@/components/ui/Reveal";
import { Mail } from "lucide-react";

export function Contact() {
  const socials = [
    { name: "GitHub", icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>, href: "https://github.com/Studio-Galaxy" },
    { name: "Instagram", icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>, href: "https://www.instagram.com/galaxy_studio_org" },
    { name: "LinkedIn", icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>, href: "https://www.linkedin.com/in/galaxy-studio-org" },
  ];

  return (
    <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24 pb-24 sm:pb-32 border-t border-white/5">
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 sm:gap-12">
        <div className="flex-1 text-center md:text-left">
          <Reveal>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 tracking-tight">Let's build the future.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-neutral-400 text-base sm:text-lg">
              Interested in our AI products or looking to collaborate? Reach out to&nbsp;us.
            </p>
          </Reveal>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <Reveal delay={0.2} width="100%">
            <a href="mailto:studiogalaxy.org@gmail.com" className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-full bg-white text-black font-medium hover:bg-neutral-200 transition-colors w-full sm:w-auto">
              <Mail className="w-4 h-4" />
              <span>Contact Us</span>
            </a>
          </Reveal>
          <Reveal delay={0.3} width="100%">
            <div className="flex items-center justify-center gap-6 px-8 py-3.5 rounded-full bg-neutral-900 border border-white/10 w-full sm:w-auto">
              {socials.map((social) => (
                <a key={social.name} href={social.href} className="text-neutral-400 hover:text-white transition-colors" aria-label={social.name}>
                  {social.icon}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
