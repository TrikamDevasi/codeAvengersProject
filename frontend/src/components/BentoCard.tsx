import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ReactNode, useEffect, useRef } from 'react';

interface BentoCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  accent: 'mustard' | 'mint' | 'sky' | 'pink';
  className?: string;
}

const accentStyles = {
  mustard: {
    bg: 'bg-[#F4C430]/20 dark:bg-[#F4C430]/10',
    border: 'border-[#F4C430]',
    icon: 'text-[#D4A820] dark:text-[#F4C430]',
  },
  mint: {
    bg: 'bg-[#A8E6CF]/20 dark:bg-[#A8E6CF]/10',
    border: 'border-[#A8E6CF]',
    icon: 'text-[#6BBF8A] dark:text-[#A8E6CF]',
  },
  sky: {
    bg: 'bg-[#A7D8F0]/20 dark:bg-[#A7D8F0]/10',
    border: 'border-[#A7D8F0]',
    icon: 'text-[#5BA8C8] dark:text-[#A7D8F0]',
  },
  pink: {
    bg: 'bg-[#F7C6D9]/20 dark:bg-[#F7C6D9]/10',
    border: 'border-[#F7C6D9]',
    icon: 'text-[#D99FB2] dark:text-[#F7C6D9]',
  },
};

export default function BentoCard({ title, description, icon, accent, className = '' }: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const rotateX = useTransform(y, [-50, 50], [4, -4]);
  const rotateY = useTransform(x, [-50, 50], [-4, 4]);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set((e.clientX - centerX) / 20);
      mouseY.set((e.clientY - centerY) / 20);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY]);

  const styles = accentStyles[accent];

  return (
    <motion.div
      ref={cardRef}
      className={`
        relative p-6 rounded-xl
        ${styles.bg}
        border-2 ${styles.border}
        bg-white dark:bg-neutral-900
        transition-shadow duration-180
        ${className}
      `}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        boxShadow: '4px 4px 0px #0A0A0A',
      }}
      whileHover={{
        y: -4,
        boxShadow: '6px 6px 0px #0A0A0A',
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      <div className={`mb-4 ${styles.icon}`}>
        {icon}
      </div>
      <h3 className="font-serif text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-2">
        {title}
      </h3>
      <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
