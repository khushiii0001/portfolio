import { motion } from 'motion/react';
import { portfolioData } from '../data';
import { SectionHeading } from './ui/SectionHeading';

export function Achievements() {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading number="06" title="Achievements" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {portfolioData.achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 flex flex-col items-center text-center group hover:bg-white/[0.03] transition-colors"
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">
                {achievement.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
              <p className="text-blue-400 font-medium mb-4">{achievement.subtitle}</p>
              <p className="text-secondary leading-relaxed">
                {achievement.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
