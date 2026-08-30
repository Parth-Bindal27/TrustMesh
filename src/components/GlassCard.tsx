import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

import type { HTMLAttributes } from 'react';

export interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'blue' | 'dark';
  animated?: boolean;
}

export function GlassCard({ className, variant = 'default', animated = false, children, ...props }: GlassCardProps) {
  const baseClasses = "backdrop-blur-md rounded-2xl shadow-[0_8px_32px_0_rgba(37,99,235,0.05)] border";
  
  const variants = {
    default: "bg-glassWhite/70 border-border text-text",
    blue: "bg-glassBlue/60 border-border shadow-[0_8px_32px_0_rgba(37,99,235,0.1)] text-text",
    dark: "bg-navy/90 border-navy shadow-lg text-white"
  };

  const animationProps: any = animated ? {
    whileHover: { y: -5 },
    transition: { type: "spring", stiffness: 300, damping: 20 }
  } : {};

  if (animated) {
    return (
      <motion.div 
        className={cn(baseClasses, variants[variant], className)}
        {...animationProps}
        {...(props as any)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div 
      className={cn(baseClasses, variants[variant], className)}
      {...props}
    >
      {children}
    </div>
  );
}
