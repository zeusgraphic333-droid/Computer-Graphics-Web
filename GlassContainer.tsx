import { motion } from 'motion/react';
import { ReactNode } from 'react';
import { cn } from '@/src/lib/utils';

interface GlassContainerProps {
  children: ReactNode;
  className?: string;
}

export function GlassContainer({ children, className }: GlassContainerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 2.5,
        ease: [0.16, 1, 0.3, 1], // Custom cubic-bezier for a very smooth, therapeutic ease-out
        delay: 0.2,
      }}
      className={cn(
        "relative w-full max-w-3xl mx-auto p-8 md:p-12",
        "bg-white/5 backdrop-blur-2xl",
        "border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]",
        "rounded-[2rem] overflow-hidden",
        "before:absolute before:inset-0 before:bg-gradient-to-b before:from-white/5 before:to-transparent before:pointer-events-none",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
