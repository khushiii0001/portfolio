import { motion } from 'motion/react';
import { portfolioData } from '../data';
import { SectionHeading } from './ui/SectionHeading';
import { Layers, Code2, Cloud } from 'lucide-react';

const categoryConfig: Record<string, { icon: any, color: string, borderClass: string, barClass: string }> = {
  "GENERATIVE AI & AGENTS": { 
    icon: Layers, 
    color: "text-indigo-400", 
    borderClass: "border-l-indigo-500 border-t-indigo-500",
    barClass: "bg-indigo-500"
  },
  "FULL-STACK ENGINEERING": { 
    icon: Code2, 
    color: "text-cyan-400", 
    borderClass: "border-l-cyan-500 border-t-cyan-500",
    barClass: "bg-cyan-500"
  },
  "CLOUD & DEVOPS": { 
    icon: Cloud, 
    color: "text-purple-400", 
    borderClass: "border-l-purple-500 border-t-purple-500",
    barClass: "bg-purple-500"
  }
};

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading number="02" title="Skills & Technologies" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                className={`glass-card p-8 border-l-2 border-t-2 ${config.borderClass} bg-[#111111]/80`}
              >
                <div className="flex items-center gap-3 mb-8">
                  <Icon className={`w-5 h-5 ${config.color}`} />
                  <h3 className={`text-sm font-bold tracking-wider uppercase ${config.color}`}>{category}</h3>
                </div>
                
                <div className="space-y-4">
                  {skills.map((skill, i) => (
                    <div key={skill} className="bg-[#1a1a1a] rounded-md px-4 py-3 relative overflow-hidden group">
                      <span className="text-sm text-secondary relative z-10">{skill}</span>
                      {/* Subtle progress bar effect */}
                      <div className={`absolute bottom-0 left-0 h-[2px] ${config.barClass} opacity-70`} style={{ width: `${85 - (i * 5)}%` }} />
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
