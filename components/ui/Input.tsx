'use client';

import { cn } from '@/lib/utils';
import { InputHTMLAttributes, forwardRef, useState } from 'react';
import { motion } from 'framer-motion';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, type = 'text', ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
      <div className="relative">
        <motion.input
          ref={ref}
          type={type}
          className={cn(
            'w-full px-4 py-3 rounded-lg border-2 transition-all duration-300',
            'bg-white dark:bg-gray-900',
            'text-gray-900 dark:text-white',
            'placeholder:text-gray-400 dark:placeholder:text-gray-500',
            error
              ? 'border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-500/20'
              : 'border-gray-300 dark:border-gray-700 focus:border-transparent',
            !error && 'focus:ring-2 focus:ring-purple-500/20',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            className
          )}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
        {!error && isFocused && (
          <motion.div
            className="absolute inset-0 rounded-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 -z-10"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            style={{ padding: '2px', margin: '-2px' }}
          />
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };
