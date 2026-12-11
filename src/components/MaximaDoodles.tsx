import { AnimatePresence, motion } from 'framer-motion';

/**
 * Kinetic word-by-word reveal inspired by Maxima Therapy's SplitText animation.
 */
export function SplitHeadline({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(' ');
  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden pb-1">
          <motion.span
            initial={{ y: '105%', rotate: 4, opacity: 0 }}
            animate={{ y: '0%', rotate: 0, opacity: 1 }}
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 22,
              delay: idx * 0.04,
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Maxima-inspired dual curved color-fan entrance curtain on load or replay.
 */
export function CurvedCurtainIntro({
  visible,
  onDismiss,
}: {
  visible: boolean;
  onDismiss: () => void;
}) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          onClick={onDismiss}
          className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden bg-[#2668FD]"
        >
          {/* Left curved color fan */}
          <motion.div
            initial={{ x: '-15%', rotate: -10, scale: 1.05 }}
            animate={{ x: '-115%', rotate: -26, scale: 1.15 }}
            transition={{ duration: 0.95, delay: 0.42, ease: [0.76, 0, 0.24, 1] }}
            className="absolute -left-24 -top-24 h-[135vh] w-[70vw] rounded-r-[16rem] bg-[#FDCB40]"
          />
          {/* Right curved color fan */}
          <motion.div
            initial={{ x: '15%', rotate: 10, scale: 1.05 }}
            animate={{ x: '115%', rotate: 26, scale: 1.15 }}
            transition={{ duration: 0.95, delay: 0.42, ease: [0.76, 0, 0.24, 1] }}
            className="absolute -right-24 -bottom-24 h-[135vh] w-[70vw] rounded-l-[16rem] bg-[#FD4401]"
          />

          {/* Center Twin-Arch Mark Pop */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: [0.7, 1.08, 1], opacity: [0, 1, 0] }}
            transition={{ duration: 1.05, times: [0, 0.45, 1] }}
            className="relative z-10 flex flex-col items-center gap-3 text-[#FAF7EE]"
          >
            <svg width="76" height="68" viewBox="0 0 38 34" fill="none">
              <circle cx="9.5" cy="5.5" r="4.5" fill="#FDCB40" />
              <circle cx="24.5" cy="5.5" r="4.5" fill="#FAF7EE" />
              <path
                d="M2 33V21C2 16.5817 5.58172 13 10 13C14.4183 13 18 16.5817 18 21V33H12.5V21C12.5 19.6193 11.3807 18.5 10 18.5C8.61929 18.5 7.5 19.6193 7.5 21V33H2Z"
                fill="#FDCB40"
              />
              <path
                d="M17 33V21C17 16.5817 20.5817 13 25 13C29.4183 13 33 16.5817 33 21V33H27.5V21C27.5 19.6193 26.3807 18.5 25 18.5C23.6193 18.5 22.5 19.6193 22.5 21V33H17Z"
                fill="#FAF7EE"
              />
            </svg>
            <span className="font-display text-[38px] font-extrabold tracking-[-0.04em]">
              FindIt IITM
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Hand-drawn squiggle underline accent that draws itself on mount.
 */
export function DoodleSquiggle({ color = '#FD4401' }: { color?: string }) {
  return (
    <svg viewBox="0 0 240 20" fill="none" className="mt-1 h-4 w-44">
      <motion.path
        d="M4 12 C34 3, 62 18, 92 9 C122 1, 152 17, 184 9 C206 4, 224 12, 236 8"
        stroke={color}
        strokeWidth="4.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/**
 * Playful floating doodle sparkle star.
 */
export function DoodleStar({
  color = '#FDCB40',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <motion.svg
      viewBox="0 0 40 40"
      fill="none"
      animate={{ rotate: [0, 15, -10, 0], scale: [1, 1.12, 1] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      className={`h-8 w-8 ${className}`}
    >
      <path
        d="M20 2 L24 15 L38 20 L24 25 L20 38 L16 25 L2 20 L16 15 Z"
        fill={color}
        stroke="#161614"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

