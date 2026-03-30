import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { portfolioData } from '../data';
import { SectionHeading } from './ui/SectionHeading';

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading number="03" title="Featured Projects" />
        
        <div className="space-y-12">
          {portfolioData.projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="glass-card overflow-hidden bg-[#111111]"
            >
              {/* Browser Top Bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#16161a]">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="ml-4 text-xs font-mono text-secondary/50">
                  {project.url}
                </div>
              </div>
              
              <div className="p-8 md:p-10">
                <div className="flex items-baseline gap-4 mb-4">
                  <span className="text-blue-500 font-mono text-sm">0{index + 1}</span>
                  <h3 className="text-2xl md:text-3xl font-bold">{project.name}</h3>
                </div>
                
                <p className="text-secondary text-lg mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-3 mb-8">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-4 py-1.5 text-sm rounded-md border border-blue-500/20 bg-blue-500/10 text-blue-400">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 rounded-xl bg-white/[0.02] border border-white/5 mb-8">
                  {project.stats.map((stat, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <span className="text-2xl">{stat.icon}</span>
                      <div>
                        <div className="text-xl font-bold text-white">{stat.value}</div>
                        <div className="text-xs font-mono text-secondary uppercase tracking-wider">{stat.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map(t => (
                    <span key={t} className="px-3 py-1 text-sm rounded-md border border-white/10 bg-white/5 text-secondary">
                      {t}
                    </span>
                  ))}
                </div>
                
                {/* Links */}
                <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                  <a href={project.links.live} className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 transition-colors text-sm font-medium text-white">
                    <ExternalLink className="w-4 h-4" /> Live
                  </a>
                  <a href={project.links.code} className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-sm font-medium">
                    <Github className="w-4 h-4" /> Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
