import { motion } from 'motion/react';
import { portfolioData } from '../data';
import { SectionHeading } from './ui/SectionHeading';

export function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading number="05" title="Education & Leadership" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 flex items-start gap-6 hover:bg-white/[0.02] transition-colors"
            >
              <div className="text-4xl">{item.icon}</div>
              <div>
                <h3 className="text-xl font-bold mb-1">{item.degree}</h3>
                <p className="text-blue-400 font-medium mb-2">{item.institution}</p>
                {item.duration ? (
                  <p className="text-sm font-mono text-secondary">{item.duration}</p>
                ) : null}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
