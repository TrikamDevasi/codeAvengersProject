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

  const isNeo = variant === 'neo';

  const variantStyle = (): React.CSSProperties => {
    switch (variant) {
      case 'neo':
        return {
          backgroundColor: 'var(--theme-brand)',
          color: 'white',
          borderColor: 'var(--theme-ink)',
          boxShadow: isPressed ? '0px 0px 0px var(--theme-ink)' : '2px 2px 0px var(--theme-ink)',
        };
      case 'primary':
        return {
          backgroundColor: 'var(--theme-brand)',
          color: 'white',
          borderColor: 'transparent',
        };
      case 'secondary':
        return {
          backgroundColor: 'var(--theme-bg)',
          color: 'var(--theme-text)',
          borderColor: 'var(--theme-border)',
        };
      case 'outline':
        return {
          backgroundColor: 'var(--theme-surface)',
          color: 'var(--theme-text)',
          borderColor: 'var(--theme-border)',
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent',
          color: 'var(--theme-text-muted)',
          borderColor: 'transparent',
        };
      default:
        return {};
    }
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`
        relative flex items-center justify-center font-medium border
        transition-colors duration-150 ease-out
        focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${fullWidth ? 'w-full' : 'w-auto'}
        ${sizeStyles[size]}
        ${className}
      `}
      style={variantStyle()}
      disabled={disabled || loading}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      whileHover={disabled || loading ? undefined : isNeo ? { x: -1, y: -1 } : { scale: 1.01 }}
      whileTap={disabled || loading ? undefined : isNeo ? { x: 1, y: 1 } : { scale: 0.98 }}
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