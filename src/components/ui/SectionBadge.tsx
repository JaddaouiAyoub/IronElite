import { motion } from 'framer-motion';

interface SectionBadgeProps {
  text: string;
  className?: string;
}

export function SectionBadge({ text, className = '' }: SectionBadgeProps) {
  return (
    <motion.div
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-elite-red/10 border border-elite-red/30 ${className}`}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <span className="w-2 h-2 rounded-full bg-elite-red animate-pulse" />
      <span className="text-sm font-medium text-elite-red uppercase tracking-wider">
        {text}
      </span>
    </motion.div>
  );
}
