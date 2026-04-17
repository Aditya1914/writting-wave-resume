import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  DATA — edit this array to add/change jobs                          */
/* ------------------------------------------------------------------ */

interface Role {
  title: string;
  period: string;
  duration: string;
  location?: string;
  bullets: string[];
  skills?: string[];
}

interface Company {
  company: string;
  logo?: string;
  type: string;
  totalDuration: string;
  location: string;
  roles: Role[];
}

const experience: Company[] = [
  {
    company: "Pyvision Technologies",
    type: "Full-time",
    totalDuration: "1 yr 2 mos",
    location: "India",
    roles: [
      {
        title: "Senior Software Developer",
        period: "Jan 2026 – Present",
        duration: "4 mos",
        bullets: [
          "Built a trading and backtesting platform using Python, FastAPI, Supabase, and NSE APIs",
          "Implemented scalable backtesting pipelines using backtesting.py",
          "Integrated vector databases and developed AI orchestration layers using MCP frameworks",
          "Worked on LLM evaluation pipelines including SWE-bench style workflows, contributing to dataset creation and validation systems",
          "Promoted to Team Lead, conducted reviews and handled QA processes to ensure quality and consistency across tasks",
        ],
        skills: ["Python", "FastAPI", "Supabase", "Docker", "Vector DBs", "MCP", "LLM Evaluation"],
      },
      {
        title: "Software Developer",
        period: "Mar 2025 – Jan 2026",
        duration: "11 mos",
        location: "Remote",
        bullets: [
          "Built production-grade frontend systems for Shopify platforms using Next.js and TypeScript",
          "Developed backend systems and APIs using Python and FastAPI",
          "Worked with Docker-based environments for development and testing workflows",
          "Contributed to agent environments such as OSWorld and terminal-bench based setups, focusing on real-world task execution across GUI and CLI workflows",
          "Worked with repository-level tasks and multi-step execution workflows",
        ],
        skills: ["TypeScript", "Next.js", "Python", "FastAPI", "Docker", "OSWorld"],
      },
    ],
  },
  {
    company: "Revino",
    type: "Internship",
    totalDuration: "3 mos",
    location: "Delhi, India · Remote",
    roles: [
      {
        title: "Software Developer Intern",
        period: "Jan 2025 – Mar 2025",
        duration: "3 mos",
        bullets: [
          "Built core frontend and backend features for a full-stack product using React, Node.js, Express, and MongoDB",
          "Developed REST APIs and worked on integration between frontend and backend modules",
          "Contributed in an agile team environment with Git-based workflows, testing, and feature delivery",
          "Worked on bug fixes, feature improvements, and overall product development",
        ],
        skills: ["React", "Node.js", "Express", "MongoDB", "REST APIs", "Git"],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */

export const Experience = () => {
  return (
    <section className="py-10 sm:py-14 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-6 sm:mb-8"
        >
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-heading font-bold gradient-text mb-2">
            Experience
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
            Professional journey and key contributions
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {experience.map((company, ci) => (
            <motion.div
              key={company.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              className="neuro-card rounded-xl overflow-hidden"
            >
              {/* Company header */}
              <div className="px-4 pt-4 pb-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-foreground flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-4 h-4 text-background" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold leading-tight">{company.company}</h3>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-muted-foreground mt-0.5">
                    <span>{company.type} · {company.totalDuration}</span>
                    <span className="hidden sm:inline">·</span>
                    <span className="flex items-center gap-0.5">
                      <MapPin className="w-2.5 h-2.5" />
                      {company.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Roles timeline */}
              <div className="px-4 pb-4">
                {company.roles.map((role, ri) => (
                  <div key={role.title} className="relative pl-5">
                    {/* Timeline line */}
                    {company.roles.length > 1 && (
                      <div className="absolute left-[7px] top-2 bottom-0 w-px bg-border/40" />
                    )}
                    {/* Timeline dot */}
                    <div className="absolute left-0 top-[7px] w-[15px] h-[15px] rounded-full border-2 border-foreground/30 bg-background flex items-center justify-center">
                      <div className={`w-1.5 h-1.5 rounded-full ${ri === 0 ? 'bg-foreground' : 'bg-muted-foreground/40'}`} />
                    </div>

                    <div className={`${ri < company.roles.length - 1 ? 'pb-4' : ''}`}>
                      <h4 className="text-xs font-bold leading-tight">{role.title}</h4>
                      <div className="flex flex-wrap items-center gap-x-2 text-[10px] text-muted-foreground mt-0.5">
                        <span className="flex items-center gap-0.5">
                          <Calendar className="w-2.5 h-2.5" />
                          {role.period}
                        </span>
                        <span>· {role.duration}</span>
                        {role.location && (
                          <>
                            <span>·</span>
                            <span>{role.location}</span>
                          </>
                        )}
                      </div>

                      {/* Bullets */}
                      <ul className="mt-2 space-y-1">
                        {role.bullets.map((bullet, bi) => (
                          <li key={bi} className="text-[11px] text-muted-foreground leading-relaxed flex gap-1.5">
                            <span className="text-foreground/30 mt-[3px] flex-shrink-0">▸</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Skills */}
                      {role.skills && role.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {role.skills.map((skill) => (
                            <span key={skill} className="px-2 py-0.5 bg-muted/40 rounded-full text-[9px] font-medium">
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
