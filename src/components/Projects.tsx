import { useState, useRef, useCallback } from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { motion } from 'framer-motion';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string | null;
  liveUrl: string | null;
}

const projects: Project[] = [
  {
    id: 1,
    title: "RetainSight",
    description: "Predictive analytics platform that analyzes customer behavior, identifies churn risk, and recommends data-driven retention strategies with dollar-value ROI estimates.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    technologies: ["Python", "Streamlit", "Scikit-learn", "SQLite", "Plotly", "Pandas"],
    githubUrl: "https://github.com/Aditya1914/RetainSight",
    liveUrl: "https://retainsight.streamlit.app/",
  },
  {
    id: 2,
    title: "Credit Card Fraud Detection",
    description: "Machine learning model for detecting fraudulent credit card transactions using classification algorithms, deployed as an interactive Streamlit dashboard.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
    technologies: ["Python", "Streamlit", "Scikit-learn", "Pandas"],
    githubUrl: "https://github.com/Aditya1914/credit-card-fraud-detection",
    liveUrl: "https://credit-card-fraud-detection-kebatmr5hk8lkhkk7iwd3e.streamlit.app/",
  },
  {
    id: 3,
    title: "Portfolio Website",
    description: "Modern developer portfolio built with React, TypeScript, and Tailwind CSS. Features aurora backgrounds, infinite marquee tech stack, animated counters, and a compact premium design.",
    image: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?w=600&h=400&fit=crop",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/Aditya1914/writting-wave-resume",
    liveUrl: "https://portfolio-aditya-subramanyam.vercel.app/",
  },
  {
    id: 4,
    title: "Sorting Visualizer",
    description: "Interactive tool visualizing 6 sorting algorithms with real-time animations and complexity analysis.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop",
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    githubUrl: "https://github.com/Aditya1914/Sorting_Visualizer",
    liveUrl: "https://sorting-visualizer-lovat-mu.vercel.app/",
  },
];

const TiltCard = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isMobile || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    ref.current.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.01)`;
  }, [isMobile]);

  const handleMouseLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)';
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-transform duration-200 ease-out ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  );
};

export const Projects = () => {
  const isMobile = useIsMobile();

  return (
    <section className="py-10 sm:py-14 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-6 sm:mb-8"
        >
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-heading font-bold gradient-text mb-2">
            Projects
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
            A showcase of my recent work and creative solutions
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <TiltCard>
                <div className="project-card group">
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 items-center">
                    {/* Image */}
                    <div className="sm:col-span-2 relative overflow-hidden rounded-lg">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-36 sm:h-40 object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>

                    {/* Details */}
                    <div className="sm:col-span-3 space-y-2">
                      <h3 className="text-base sm:text-lg font-bold group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="px-2 py-0.5 bg-muted/40 rounded-full text-[10px] font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2 pt-1">
                        {project.githubUrl && (
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-primary transition-colors">
                            <Github className="w-3 h-3" /> Code
                          </a>
                        )}
                        {project.liveUrl && (
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-primary transition-colors">
                            <ExternalLink className="w-3 h-3" /> Live
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
