import { ReactNode, useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'neo';
  loading?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  size?: 'sm' | 'md' | 'lg';
}

export default function Button({
  variant = 'primary',
  loading = false,
  icon,
  children,
  disabled,
  fullWidth = false,
  className = '',
  onClick,
  type = 'button',
  size = 'md',
}: ButtonProps) {
  const [isPressed, setIsPressed] = useState(false);

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm rounded-lg',
    md: 'px-6 py-3 text-base rounded-xl',
    lg: 'px-8 py-4 text-lg rounded-2xl',
  };

  const variantStyles = {
    primary: `
      bg-blue-600 text-white
      hover:bg-blue-700
      border-2 border-transparent
    `,
    neo: `
      bg-blue-600 text-white
      border-2 border-slate-900
      hover:bg-blue-700
    `,
    secondary: `
      bg-slate-100 text-slate-900
      hover:bg-slate-200
      border-2 border-transparent
    `,
    outline: `
      bg-transparent text-slate-900
      border-2 border-slate-200
      hover:border-slate-300 hover:bg-slate-50
    `,
    ghost: `
      bg-transparent text-slate-600
      border-2 border-transparent
      hover:bg-slate-100 hover:text-slate-900
    `,
  };

  const isNeo = variant === 'neo';

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`
        relative flex items-center justify-center font-medium
        transition-colors duration-150 ease-out
        focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600
        disabled:opacity-50 disabled:cursor-not-allowed
        ${fullWidth ? 'w-full' : 'w-auto'}
        ${sizeStyles[size]}
        ${variantStyles[variant]}
        ${className}
      `}
      disabled={disabled || loading}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      whileHover={disabled || loading ? undefined : isNeo ? { x: -2, y: -2 } : { scale: 1.02 }}
      whileTap={disabled || loading ? undefined : isNeo ? { x: 1, y: 1 } : { scale: 0.98 }}
      style={
        isNeo && !disabled && !loading
          ? {
              boxShadow: isPressed ? '0px 0px 0px rgba(15, 23, 42, 1)' : '4px 4px 0px rgba(15, 23, 42, 1)',
            }
          : undefined
      }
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