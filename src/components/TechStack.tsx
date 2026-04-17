import { motion } from 'framer-motion';

const allTech = [
  // Languages
  { name: "Python", cat: "lang" },
  { name: "JavaScript", cat: "lang" },
  { name: "TypeScript", cat: "lang" },
  { name: "Java", cat: "lang" },
  { name: "C++", cat: "lang" },

  // Frontend
  { name: "React", cat: "fe" },
  { name: "Next.js", cat: "fe" },
  { name: "HTML", cat: "fe" },
  { name: "Tailwind CSS", cat: "fe" },

  // Backend & Databases
  { name: "Node.js", cat: "be" },
  { name: "FastAPI", cat: "be" },
  { name: "REST APIs", cat: "be" },
  { name: "MongoDB", cat: "be" },
  { name: "MySQL", cat: "be" },
  { name: "Supabase", cat: "be" },
  { name: "Redis", cat: "be" },
  { name: "Vector DBs", cat: "be" },

  // AI / ML
  { name: "Prompt Engineering", cat: "ai" },
  { name: "LLM Evaluation", cat: "ai" },
  { name: "SFT", cat: "ai" },
  { name: "RLHF", cat: "ai" },
  { name: "Scikit-learn", cat: "ai" },
  { name: "Pandas", cat: "ai" },
  { name: "Streamlit", cat: "ai" },

  // Tools & DevOps
  { name: "Git", cat: "tools" },
  { name: "Docker", cat: "tools" },
  { name: "Linux", cat: "tools" },
  { name: "Bash", cat: "tools" },
  { name: "GCP", cat: "tools" },
];

const catColors: Record<string, string> = {
  lang: "bg-neutral-300",
  fe: "bg-sky-300",
  be: "bg-emerald-300",
  ai: "bg-amber-300",
  tools: "bg-rose-300",
};

const row1 = allTech.slice(0, 12);
const row2 = allTech.slice(12, 24);
const row3 = allTech.slice(24);

const MarqueePill = ({ name, cat }: { name: string; cat: string }) => (
  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-border/40 bg-card/50 backdrop-blur-sm whitespace-nowrap hover:border-foreground/20 transition-colors">
    <span className={`w-1.5 h-1.5 rounded-full ${catColors[cat]}`} />
    {name}
  </span>
);

const MarqueeRow = ({ items, direction }: { items: typeof row1; direction: 'left' | 'right' }) => {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden py-1">
      <div className={`marquee-track ${direction === 'left' ? 'marquee-left' : 'marquee-right'}`}>
        {doubled.map((t, i) => (
          <MarqueePill key={`${t.name}-${i}`} name={t.name} cat={t.cat} />
        ))}
      </div>
    </div>
  );
};

export const TechStack = () => {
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
            Tech Stack
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-2 max-w-4xl mx-auto"
        >
          <MarqueeRow items={row1} direction="left" />
          <MarqueeRow items={row2} direction="right" />
          <MarqueeRow items={row3} direction="left" />
        </motion.div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-5 text-[10px] text-muted-foreground">
          {[
            { label: "Languages", color: "bg-neutral-300" },
            { label: "Frontend", color: "bg-sky-300" },
            { label: "Backend & DB", color: "bg-emerald-300" },
            { label: "AI/ML", color: "bg-amber-300" },
            { label: "Tools", color: "bg-rose-300" },
          ].map(({ label, color }) => (
            <span key={label} className="inline-flex items-center gap-1">
              <span className={`w-1.5 h-1.5 rounded-full ${color}`} />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
