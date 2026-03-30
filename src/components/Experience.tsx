import { motion } from 'motion/react';
import { portfolioData } from '../data';
import { SectionHeading } from './ui/SectionHeading';

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading number="04" title="Experience" />
        
        <div className="relative border-l border-white/10 ml-4 md:ml-6 space-y-12 pb-8">
          {portfolioData.experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-blue-500 ring-4 ring-[#0a0a0a]" />
              
              <div className="glass-card p-8 hover:bg-white/[0.02] transition-colors">
                <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 gap-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{exp.role}</h3>
                    <div className="flex items-center gap-3 text-lg">
                      <span className="text-blue-400 font-medium">{exp.company}</span>
                      <span className="w-1 h-1 rounded-full bg-secondary/50" />
                      <span className="text-secondary">{exp.description}</span>
                    </div>
                  </div>
                  <div className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-mono text-secondary w-fit whitespace-nowrap">
                    {exp.duration}
                  </div>
                </div>
                
                <ul className="space-y-4">
                  {exp.highlights.map((highlight, i) => {
                    // Extract numbers/metrics to highlight them
                    const parts = highlight.split(/(\d+(?:x|%|\+)?)/g);
                    
                    return (
                      <li key={i} className="flex items-start gap-4 text-secondary/90 text-base leading-relaxed">
                        <div className="mt-2.5 w-1.5 h-1.5 rounded-full bg-blue-500/50 shrink-0" />
                        <span>
                          {parts.map((part, j) => 
                            /^\d+(?:x|%|\+)?$/.test(part) ? (
                              <span key={j} className="text-white font-semibold bg-white/10 px-1.5 py-0.5 rounded mx-0.5">{part}</span>
                            ) : (
                              part
                            )
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                
                {exp.impact && (
                  <div className="mt-6 pt-6 border-t border-white/5">
                    <p className="text-sm font-mono text-blue-400/80">
                      <span className="text-secondary/50 mr-2">Impact:</span>
                      {exp.impact}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
