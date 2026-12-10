import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface BounceButtonProps {
  children: ReactNode;
  onClick?: () => void;
  bg?: string;
  text?: string;
  circleBg?: string;
  circleText?: string;
  className?: string;
  showArrow?: boolean;
}

/**
 * Tactile spring-physics pill button inspired by Maxima Therapy's BounceButton.
 */
export function BounceButton({
  children,
  onClick,
  bg = '#161614',
  text = '#FAF7EE',
  circleBg = '#FD4401',
  circleText = '#FAF7EE',
  className = '',
  showArrow = true,
}: BounceButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.035, y: -2 }}
      whileTap={{ scale: 0.94, y: 1 }}
      transition={{ type: 'spring', stiffness: 480, damping: 18, mass: 0.7 }}
      style={{ backgroundColor: bg, color: text }}
      className={`group inline-flex items-center gap-3 rounded-full py-2.5 pl-5 pr-2.5 text-[14px] font-bold tracking-[-0.01em] shadow-[0_6px_0_rgba(22,22,20,0.14)] transition-shadow hover:shadow-[0_9px_0_rgba(22,22,20,0.16)] ${className}`}
    >
      <span>{children}</span>
      {showArrow && (
        <span
          style={{ backgroundColor: circleBg, color: circleText }}
          className="flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-[-18deg] group-hover:scale-105"
        >
          <ArrowRight className="h-4 w-4" />
        </span>
      )}
    </motion.button>
  );
}

