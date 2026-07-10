import { ReactNode, ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface CheckboxProps {
  label: ReactNode;
  checked: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  disabled?: boolean;
}

export default function Checkbox({ label, checked, onChange, className = '', disabled }: CheckboxProps) {
  return (
    <label className={`flex items-center gap-3 cursor-pointer group ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}>
      <div className="relative flex-shrink-0">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="sr-only"
        />
        <motion.div
          className={`
            w-5 h-5 rounded-md
            border-2 border-neutral-900 dark:border-neutral-100
            bg-white dark:bg-neutral-900
            transition-colors duration-180
            flex items-center justify-center
            ${checked ? 'bg-[#A8E6CF] border-[#A8E6CF]' : ''}
          `}
          whileHover={disabled ? undefined : { scale: 1.05 }}
          whileTap={disabled ? undefined : { scale: 0.95 }}
        >
          {checked && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-neutral-900"
            >
              <Check size={14} strokeWidth={3} />
            </motion.div>
          )}
        </motion.div>
      </div>
      <span className="text-sm text-neutral-700 dark:text-neutral-300 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition-colors">
        {label}
      </span>
    </label>
  );
}