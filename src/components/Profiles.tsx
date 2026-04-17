import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { SiGithub, SiLeetcode } from 'react-icons/si';

const useCountUp = (end: number, isVisible: boolean, duration = 1500) => {
  const [count, setCount] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!isVisible || hasRun.current) return;
    hasRun.current = true;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [end, isVisible, duration]);

  return count;
};

const profiles = [
  {
    platform: "GitHub",
    icon: SiGithub,
    color: "from-gray-600 to-gray-800",
    url: "https://github.com/Aditya1914",
    stats: [
      { label: "Repos", value: 30, suffix: "+" },
      { label: "Contributions", value: 250, suffix: "+" },
    ],
  },
  {
    platform: "LeetCode",
    icon: SiLeetcode,
    color: "from-neutral-700 to-neutral-900",
    url: "https://leetcode.com/u/adityaleo1411/",
    stats: [
      { label: "Solved", value: 900, suffix: "+" },
      { label: "Contests", value: 35, suffix: "+" },
    ],
  },
];

const StatValue = ({ value, suffix, isVisible }: { value: number; suffix: string; isVisible: boolean }) => {
  const count = useCountUp(value, isVisible);
  const display = value >= 1000 ? `${(count / 1000).toFixed(count >= 1000 ? 1 : 0)}k` : count;
  return <span>{display}{suffix}</span>;
};

export const Profiles = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-10 sm:py-14 relative" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-6 sm:mb-8"
        >
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-heading font-bold gradient-text mb-2">
            Profiles
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
            Connect with me across different platforms
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-2xl mx-auto">
          {profiles.map((profile, index) => (
            <motion.a
              key={profile.platform}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="neuro-card p-4 rounded-xl group cursor-pointer hover:border-primary/20 transition-all duration-300"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <div className={`w-8 h-8 bg-gradient-to-r ${profile.color} rounded-lg flex items-center justify-center`}>
                  <profile.icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-bold">{profile.platform}</span>
                <ExternalLink className="w-3 h-3 text-muted-foreground/40 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                {profile.stats.map(({ label, value, suffix }) => (
                  <div key={label}>
                    <div className="text-base font-bold gradient-text font-heading">
                      <StatValue value={value} suffix={suffix} isVisible={isVisible} />
                    </div>
                    <div className="text-[10px] text-muted-foreground">{label}</div>
                  </div>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
