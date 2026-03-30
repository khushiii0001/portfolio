import { motion } from 'motion/react';

export function SectionHeading({ number, title }: { number: string, title: string }) {
  return (
    <div className="mb-12">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex items-baseline gap-4"
      >
        <span className="text-blue-500 font-mono text-xl md:text-2xl font-medium">{number}</span>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">{title}</h2>
      </motion.div>
    </div>
  );
}
