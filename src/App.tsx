/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { portfolioData } from './data';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Achievements } from './components/Achievements';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30 relative">
      <div className="fixed inset-0 z-0 bg-dot-grid pointer-events-none opacity-[0.28]" />
      
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-mono font-bold tracking-wider">
            {portfolioData.basics.name
              .split(/\s+/)
              .map((w) => w[0])
              .join('.')
              .toUpperCase()}
            .
          </span>
          <div className="hidden md:flex items-center gap-6 text-sm font-mono text-secondary">
            <a href="#about" className="hover:text-white transition-colors">01. About</a>
            <a href="#skills" className="hover:text-white transition-colors">02. Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">03. Work</a>
            <a href="#experience" className="hover:text-white transition-colors">04. Experience</a>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-16">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Achievements />
      </main>

      <Footer />
    </div>
  );
}
