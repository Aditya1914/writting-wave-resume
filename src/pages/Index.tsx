import { useEffect, useRef, useState, useCallback } from 'react';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { IntroAnimation } from '@/components/IntroAnimation';
import { TechStack } from '@/components/TechStack';
import { Projects } from '@/components/Projects';
import { Experience } from '@/components/Experience';
import { Profiles } from '@/components/Profiles';
import { Contact } from '@/components/Contact';
import { ScrollProgress } from '@/components/ScrollProgress';
import { Github, Linkedin, Twitter } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

const Index = () => {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const [introComplete, setIntroComplete] = useState(false);
  const handleIntroComplete = useCallback(() => setIntroComplete(true), []);

  useEffect(() => {
    if (isMobile) return;
    const el = spotlightRef.current;
    if (!el) return;

    const handleMouse = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      el.style.opacity = '1';
    };
    const handleLeave = () => { el.style.opacity = '0'; };

    window.addEventListener('mousemove', handleMouse, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouse);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isMobile]);

  return (
    <div className="min-h-screen noise-overlay">
      {!introComplete && <IntroAnimation onComplete={handleIntroComplete} />}

      <a href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-lg">
        Skip to content
      </a>

      <ScrollProgress />
      {!isMobile && <div ref={spotlightRef} className="cursor-spotlight opacity-0" />}

      <Navigation />

      <main className="pt-14 sm:pt-16">
        <div className="screen-container">
          <section id="home" aria-label="Introduction">
            <Hero introComplete={introComplete} />
          </section>

          <section id="tech" aria-label="Tech Stack">
            <TechStack />
          </section>

          <section id="experience" aria-label="Work Experience">
            <Experience />
          </section>

          <section id="projects" aria-label="Projects">
            <Projects />
          </section>

          <section id="profiles" aria-label="Professional Profiles">
            <Profiles />
          </section>

          <Contact />

          {/* Compact Footer */}
          <footer className="py-6 border-t border-border/20" role="contentinfo">
            <div className="container mx-auto px-4 sm:px-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-[11px] text-muted-foreground/60">
                  &copy; {new Date().getFullYear()} R Aditya Subramanyam
                </p>

                <div className="flex items-center gap-3">
                  <a href="/resume.pdf" target="_blank" rel="noopener noreferrer"
                    className="text-[11px] text-muted-foreground/60 hover:text-primary transition-colors">
                    Resume
                  </a>
                  <span className="text-muted-foreground/20">|</span>
                  {[
                    { icon: Github, href: "https://github.com/Aditya1914", label: "GitHub" },
                    { icon: Linkedin, href: "https://www.linkedin.com/in/r-aditya-subramanyam/", label: "LinkedIn" },
                    { icon: Twitter, href: "https://x.com/builds_Aditya", label: "Twitter" },
                  ].map(({ icon: Icon, href, label }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                      className="text-muted-foreground/40 hover:text-primary transition-colors" aria-label={label}>
                      <Icon className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default Index;
