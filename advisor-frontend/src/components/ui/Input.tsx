import { useState, forwardRef, InputHTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Check, AlertCircle } from 'lucide-react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  success?: boolean;
  accentColor?: 'blue' | 'green' | 'amber' | 'emerald';
}

const accentColors = {
  blue: { border: '#2563EB', shadow: 'rgba(37,99,235,0.2)' },
  green: { border: '#16A34A', shadow: 'rgba(22,163,74,0.2)' },
  amber: { border: '#D97706', shadow: 'rgba(217,119,6,0.2)' },
  emerald: { border: '#059669', shadow: 'rgba(5,150,105,0.2)' },
};

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, success, type = 'text', accentColor = 'blue', className = '', ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword && showPassword ? 'text' : type;
    const accent = accentColors[accentColor];

    return (
      <div className="w-full">
        <label className="block text-xs font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-400 mb-2">
          {label}
        </label>
        <div className="relative">
          <input
            ref={ref}
            type={inputType}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className={`
              w-full px-4 py-3 rounded-xl
              bg-white
              border border-[#E2E8F0]
              text-[#0F172A]
              placeholder:text-[#94A3B8]
              transition-all duration-200 ease-out
              focus:outline-none
              focus:border-[#2563EB]
              focus:ring-4 focus:ring-blue-50/50
              ${error ? 'border-red-400 focus:border-red-400 focus:ring-red-50/50' : ''}
              ${success ? 'border-emerald-400 focus:border-emerald-400 focus:ring-emerald-50/50' : ''}
              disabled:opacity-50 disabled:cursor-not-allowed
              ${isPassword ? 'pr-12' : ''}
              ${className}
            `}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200 transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={20} strokeWidth={1.5} /> : <Eye size={20} strokeWidth={1.5} />}
            </button>
          )}
          {success && !isPassword && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6BBF8A]">
              <Check size={20} strokeWidth={2} />
            </div>
          )}
        </div>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mt-2 text-sm text-orange-500 dark:text-orange-400"
            role="alert"
            aria-live="polite"
          >
            <AlertCircle size={16} strokeWidth={1.5} />
            <span>{error}</span>
          </motion.div>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
