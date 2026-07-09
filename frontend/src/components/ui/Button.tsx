import { ReactNode, useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  loading?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export default function Button({
  variant = 'primary',
  loading = false,
  icon,
  children,
  disabled,
  fullWidth = true,
  className = '',
  onClick,
  type = 'button',
}: ButtonProps) {
  const [isPressed, setIsPressed] = useState(false);

  const variantStyles = {
    primary: `
      bg-neutral-900 dark:bg-neutral-100
      text-white dark:text-neutral-900
      border-neutral-900 dark:border-neutral-100
      hover:bg-neutral-800 dark:hover:bg-neutral-200
    `,
    secondary: `
      bg-[#F4C430] dark:bg-[#D4A820]
      text-neutral-900
      border-[#F4C430] dark:border-[#D4A820]
      hover:bg-[#E5B820] dark:hover:bg-[#C49A10]
    `,
    outline: `
      bg-transparent
      text-neutral-900 dark:text-neutral-100
      border-neutral-900 dark:border-neutral-100
      hover:bg-neutral-100 dark:hover:bg-neutral-800
    `,
    ghost: `
      bg-transparent
      text-neutral-600 dark:text-neutral-400
      border-transparent
      hover:bg-neutral-100 dark:hover:bg-neutral-800
      hover:text-neutral-900 dark:hover:text-neutral-100
    `,
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`
        relative ${fullWidth ? 'w-full' : 'w-auto'} px-6 py-3 rounded-lg font-medium text-base
        border-2
        transition-colors duration-180 ease-out
        focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F4C430]
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variantStyles[variant]}
        ${className}
      `}
      disabled={disabled || loading}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      whileHover={disabled || loading ? undefined : { x: -2, y: -2 }}
      whileTap={disabled || loading ? undefined : { x: 1, y: 1 }}
      style={{
        boxShadow: isPressed ? '2px 2px 0px #0A0A0A' : '4px 4px 0px #0A0A0A',
      }}
    >
      <span className="flex items-center justify-center gap-2">
        {loading ? (
          <Loader2 size={20} className="animate-spin" strokeWidth={2} />
        ) : (
          <>
            {icon && <span className="flex-shrink-0">{icon}</span>}
            {children}
          </>
        )}
      </span>
    </motion.button>
  );
}