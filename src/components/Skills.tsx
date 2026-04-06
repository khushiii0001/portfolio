import { motion } from 'motion/react';
import { portfolioData } from '../data';
import { SectionHeading } from './ui/SectionHeading';
import { Layers, Code2, Cloud } from 'lucide-react';

const categoryConfig: Record<
  string,
  { icon: typeof Layers; color: string; borderClass: string; barClass: string }
> = {
  'GENERATIVE AI & AGENTS': {
    icon: Layers,
    color: 'text-indigo-400',
    borderClass: 'border-l-indigo-500 border-t-indigo-500',
    barClass: 'bg-indigo-500',
  },
  'FULL-STACK ENGINEERING': {
    icon: Code2,
    color: 'text-cyan-400',
    borderClass: 'border-l-cyan-500 border-t-cyan-500',
    barClass: 'bg-cyan-500',
  },
  'CLOUD & DEVOPS': {
    icon: Cloud,
    color: 'text-purple-400',
    borderClass: 'border-l-purple-500 border-t-purple-500',
    barClass: 'bg-purple-500',
  },
};

function simpleIconUrl(slug: string) {
  return `https://cdn.simpleicons.org/${slug}`;
}

export function Skills() {
  const { title, subtitle, icons } = portfolioData.skillShowcase;

  return (
    <section id="skills" className="relative py-24">
      <div className="relative overflow-hidden py-12 md:py-16">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_35%,rgba(139,92,246,0.14),transparent_60%)]"
          aria-hidden
        />
        <div className="bg-skills-grid pointer-events-none absolute inset-0 opacity-80" aria-hidden />
        <div className="bg-skills-stars pointer-events-none absolute inset-0 opacity-70" aria-hidden />

        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <motion.header
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center md:mb-16"
          >
            <h2 className="skills-showcase-title text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-zinc-400 md:text-base">
              {subtitle}
            </p>
          </motion.header>

          <ul className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-5">
            {icons.map((item, index) => (
              <motion.li
                key={item.slug}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ delay: Math.min(index * 0.03, 0.45), duration: 0.35 }}
              >
                <div
                  className="skill-icon-card flex h-[4.25rem] w-[4.25rem] items-center justify-center rounded-xl border border-sky-500/20 bg-zinc-950/85 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-0.5 sm:h-[4.5rem] sm:w-[4.5rem]"
                  title={item.label}
                >
                  <span className="sr-only">{item.label}</span>
                  <img
                    src={simpleIconUrl(item.slug)}
                    alt=""
                    width={36}
                    height={36}
                    className="h-8 w-8 opacity-95 sm:h-9 sm:w-9"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 pt-8">
        <SectionHeading number="02" title="Skills & Technologies" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {Object.entries(portfolioData.skills).map(([category, skills], index) => {
            const config = categoryConfig[category];
            const Icon = config.icon;

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`glass-card border-l-2 border-t-2 bg-[#111111]/80 p-8 ${config.borderClass}`}
              >
                <div className="mb-8 flex items-center gap-3">
                  <Icon className={`h-5 w-5 ${config.color}`} />
                  <h3 className={`text-sm font-bold uppercase tracking-wider ${config.color}`}>
                    {category}
                  </h3>
                </div>

                <div className="space-y-4">
                  {skills.map((skill, i) => (
                    <div
                      key={skill}
                      className="group relative overflow-hidden rounded-md bg-[#1a1a1a] px-4 py-3"
                    >
                      <span className="relative z-10 text-sm text-secondary">{skill}</span>
                      <div
                        className={`absolute bottom-0 left-0 h-[2px] ${config.barClass} opacity-70`}
                        style={{ width: `${85 - i * 5}%` }}
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
