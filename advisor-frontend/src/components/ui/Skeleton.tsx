import { motion } from 'framer-motion';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'input' | 'button' | 'card';
}

export default function Skeleton({ className = '', variant = 'text' }: SkeletonProps) {
  const baseStyles = `
    bg-neutral-200 dark:bg-neutral-800
    border-2 border-neutral-300 dark:border-neutral-700
  `;

  const variantStyles = {
    text: 'h-4 rounded',
    input: 'h-12 rounded-xl',
    button: 'h-12 rounded-lg',
    card: 'h-48 rounded-xl',
  };

  return (
    <motion.div
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      initial={{ opacity: 0.5 }}
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}
