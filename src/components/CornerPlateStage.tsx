import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export type SectionId = 'home' | 'electives' | 'cgpa' | 'placements' | 'resources' | 'events';

interface CornerPlateStageProps {
  sectionKey: SectionId;
  children: ReactNode;
}

/**
 * Animates each page switch like a pinned sticky note / number plate
 * swinging & falling down from the top corner with spring overshoot.
 */
export function CornerPlateStage({ sectionKey, children }: CornerPlateStageProps) {
  const fromLeft = sectionKey === 'cgpa' || sectionKey === 'resources';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={sectionKey}
        style={{
          transformOrigin: fromLeft ? 'top left' : 'top right',
        }}
        initial={{
          opacity: 0,
          rotate: fromLeft ? -16 : 16,
          x: fromLeft ? -90 : 90,
          y: -110,
          scale: 0.93,
        }}
        animate={{
          opacity: 1,
          rotate: 0,
          x: 0,
          y: 0,
          scale: 1,
        }}
        exit={{
          opacity: 0,
          rotate: fromLeft ? 9 : -9,
          y: 120,
          scale: 0.95,
          transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
        }}
        transition={{
          type: 'spring',
          stiffness: 185,
          damping: 16,
          mass: 1.05,
        }}
        className="w-full will-change-transform"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

