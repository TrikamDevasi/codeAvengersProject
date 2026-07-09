import { useState, forwardRef, InputHTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Check, AlertCircle } from 'lucide-react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  success?: boolean;
  accentColor?: 'mustard' | 'mint' | 'sky' | 'pink';
}

const accentColors = {
  mustard: { border: '#F4C430', shadow: '#F4C430' },
  mint: { border: '#A8E6CF', shadow: '#A8E6CF' },
  sky: { border: '#A7D8F0', shadow: '#A7D8F0' },
  pink: { border: '#F7C6D9', shadow: '#F7C6D9' },
};

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, success, type = 'text', accentColor = 'mustard', className = '', ...props }, ref) => {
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
              bg-white dark:bg-neutral-900
              border-2 border-neutral-900 dark:border-neutral-100
              text-neutral-900 dark:text-neutral-100
              placeholder:text-neutral-400 dark:placeholder:text-neutral-500
              transition-all duration-180 ease-out
              focus:outline-none
              ${error ? 'border-orange-500 dark:border-orange-400' : ''}
              ${success ? 'border-[#A8E6CF]' : ''}
              ${isFocused && !error && !success ? `border-[${accent.border}]` : ''}
              disabled:opacity-50 disabled:cursor-not-allowed
              ${isPassword ? 'pr-12' : ''}
              ${className}
            `}
            style={isFocused && !error && !success ? {
              boxShadow: `4px 4px 0px ${accent.shadow}`,
              borderColor: accent.border,
            } : error ? {
              boxShadow: '4px 4px 0px #F97316',
            } : success ? {
              boxShadow: '4px 4px 0px #A8E6CF',
            } : undefined}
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
