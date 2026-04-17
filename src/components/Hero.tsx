import { useState, useEffect } from 'react';
import { TypingAnimation } from './TypingAnimation';
import { CyclingText } from './CyclingText';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

const PROFILE_IMAGE = "https://github.com/Aditya1914.png";

interface HeroProps {
  introComplete?: boolean;
}

export const Hero = ({ introComplete = true }: HeroProps) => {
  const [showDesignation, setShowDesignation] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [nameTypingComplete, setNameTypingComplete] = useState(false);
  const [started, setStarted] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!introComplete) return;
    const kickoff = setTimeout(() => setStarted(true), 100);
    return () => clearTimeout(kickoff);
  }, [introComplete]);

  useEffect(() => {
    if (!started) return;

    const nameText = "R Aditya Subramanyam";
    const typingSpeed = isMobile ? 70 : 90;
    const nameTypingDuration = nameText.length * typingSpeed + 400;

    const designationTimer = setTimeout(() => {
      setNameTypingComplete(true);
      setShowDesignation(true);
    }, nameTypingDuration);
    const contentTimer = setTimeout(() => setShowContent(true), nameTypingDuration + 800);

    return () => { clearTimeout(designationTimer); clearTimeout(contentTimer); };
  }, [started, isMobile]);

  return (
    <section className="min-h-[85vh] flex items-center justify-center relative overflow-hidden py-12 sm:py-16">
      <div className="aurora-bg" aria-hidden="true" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          {/* Profile Image */}
          <div className={`mb-6 transition-all duration-700 ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <div className="relative inline-block">
              <div className="absolute -inset-1 bg-gradient-to-r from-foreground/20 to-foreground/10 rounded-full blur-md opacity-40" />
              <img
                src={PROFILE_IMAGE}
                alt="R Aditya Subramanyam"
                className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover ring-2 ring-border/50"
                loading="eager"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="112" height="112" viewBox="0 0 112 112"><rect fill="#1a1a2e" width="112" height="112" rx="56"/><text x="56" y="56" text-anchor="middle" dominant-baseline="central" font-family="system-ui" font-size="36" fill="#888">A</text></svg>')}`;
                }}
              />
            </div>
          </div>

          {/* Greeting */}
          <div className={`transition-all duration-700 mb-2 ${showContent ? 'opacity-100' : 'opacity-0 translate-y-4'}`}>
            <p className="text-muted-foreground font-medium text-xs sm:text-sm tracking-widest uppercase">Hello, I'm</p>
          </div>

          {/* Name */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold leading-tight mb-3">
            {started ? (
              <TypingAnimation
                text="R Aditya Subramanyam"
                className="gradient-text"
                delay={400}
                speed={isMobile ? 70 : 90}
              />
            ) : (
              <span className="opacity-0">R Aditya Subramanyam</span>
            )}
          </h1>

          {/* Designation */}
          {showDesignation && (
            <div className={`transition-all duration-700 mb-5 ${nameTypingComplete ? 'opacity-100' : 'opacity-0 translate-y-3'}`}>
              <div className="text-sm sm:text-base lg:text-lg text-muted-foreground font-light min-h-[1.5rem]">
                <CyclingText
                  texts={[
                    "Senior Software Developer @Pyvision Technologies",
                    "AI Engineer",
                    "Prompt Engineer",
                    "Building SaaS",
                    "Algorithms",
                    "AI/ML",
                    "Data Science"
                  ]}
                  delay={200}
                  typingSpeed={isMobile ? 35 : 45}
                  pauseDuration={isMobile ? 1800 : 2200}
                />
              </div>
            </div>
          )}

          {/* Description */}
          {showContent && (
            <div className="slide-up mb-5" style={{ animationDelay: '0.3s' }}>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md leading-relaxed">
                Passionate about creating innovative digital solutions and building
                amazing user experiences with modern technologies.
              </p>
            </div>
          )}

          {/* Social Links */}
          {showContent && (
            <div className="slide-up flex gap-2 mb-5" style={{ animationDelay: '0.5s' }}>
              {[
                { icon: Github, href: "https://github.com/Aditya1914", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/r-aditya-subramanyam/", label: "LinkedIn" },
                { icon: Twitter, href: "https://x.com/builds_Aditya", label: "Twitter" },
                { icon: Mail, href: "mailto:aditya75871@gmail.com", label: "Email" }
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="glass-card p-2 rounded-lg hover:glow-effect transition-all duration-300 group"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4 group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          )}

          {/* CTA */}
          {showContent && (
            <div className="slide-up" style={{ animationDelay: '0.7s' }}>
              <button
                className="btn-sleek-primary px-5 py-2 text-xs font-semibold"
                onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View My Work
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
