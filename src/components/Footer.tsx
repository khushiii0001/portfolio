import { portfolioData } from '../data';

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/10 text-center">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-secondary font-mono text-sm">
          © {new Date().getFullYear()} {portfolioData.basics.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
