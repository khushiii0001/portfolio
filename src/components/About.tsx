import { motion } from 'motion/react';
import { portfolioData } from '../data';
import { SectionHeading } from './ui/SectionHeading';

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading number="01" title="About Me" />
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {portfolioData.aboutStats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 flex flex-col items-center text-center hover:bg-white/[0.03] transition-colors"
            >
              <span className="text-3xl mb-3">{stat.icon}</span>
              <h3 className="text-3xl font-bold text-blue-400 mb-2">{stat.value}</h3>
              <p className="text-xs font-mono text-secondary tracking-widest uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Bio & What I Do */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-6">
              Hi! I'm {portfolioData.basics.name.split(' ')[0]},
            </h3>
            <p className="text-secondary text-lg leading-relaxed mb-8">
              {portfolioData.basics.summary}
            </p>
            <div className="glass-card p-6 border-l-4 border-l-blue-500">
              <p className="font-mono text-sm text-secondary leading-relaxed">
                {portfolioData.basics.exploring}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6">What I Do</h3>
            <ul className="space-y-6">
              {portfolioData.whatIDo.map((item, index) => (
                <li key={index} className="flex gap-4">
                  <span className="font-mono text-blue-500 text-sm mt-1">
                    0{index + 1}
                  </span>
                  <span className="text-secondary leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
