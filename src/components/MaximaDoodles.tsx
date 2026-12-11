import { AnimatePresence, motion } from 'framer-motion';

/**
 * Signature FindIt Compass-Magnifier emblem (replaces generic twin arches).
 */
export function FindItEmblem({
  size = 34,
  ringColor = '#3046D1',
  needleColor = '#D9381E',
}: {
  size?: number;
  ringColor?: string;
  needleColor?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className="shrink-0">
      {/* Magnifier handle */}
      <rect
        x="26"
        y="25"
        width="6"
        height="13"
        rx="3"
        transform="rotate(-45 26 25)"
        fill="#181715"
      />
      {/* Outer Loupe Ring */}
      <circle
        cx="17.5"
        cy="17.5"
        r="12.5"
        fill="#FAF8F2"
        stroke={ringColor}
        strokeWidth="4.5"
        className="transition-colors duration-500"
      />
      {/* Compass Needle inside the lens */}
      <path d="M22.5 12.5 L19.2 19.2 L12.5 22.5 L15.8 15.8 Z" fill={needleColor} className="transition-colors duration-500" />
      <circle cx="17.5" cy="17.5" r="2" fill="#181715" />
    </svg>
  );
}

/**
 * Kinetic word-by-word reveal.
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
 * Dual curved color-fan entrance curtain in IITM Sunset & Canopy palette.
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
          className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden bg-[#3046D1]"
        >
          <motion.div
            initial={{ x: '-15%', rotate: -10, scale: 1.05 }}
            animate={{ x: '-115%', rotate: -26, scale: 1.15 }}
            transition={{ duration: 0.95, delay: 0.42, ease: [0.76, 0, 0.24, 1] }}
            className="absolute -left-24 -top-24 h-[135vh] w-[70vw] rounded-r-[16rem] bg-[#F7B529]"
          />
          <motion.div
            initial={{ x: '15%', rotate: 10, scale: 1.05 }}
            animate={{ x: '115%', rotate: 26, scale: 1.15 }}
            transition={{ duration: 0.95, delay: 0.42, ease: [0.76, 0, 0.24, 1] }}
            className="absolute -right-24 -bottom-24 h-[135vh] w-[70vw] rounded-l-[16rem] bg-[#D9381E]"
          />

          <motion.div
            initial={{ scale: 0.72, opacity: 0 }}
            animate={{ scale: [0.72, 1.08, 1], opacity: [0, 1, 0] }}
            transition={{ duration: 1.05, times: [0, 0.45, 1] }}
            className="relative z-10 flex flex-col items-center gap-3 text-[#FAF8F2]"
          >
            <FindItEmblem size={68} ringColor="#F7B529" needleColor="#D9381E" />
            <span className="font-display text-[38px] font-extrabold tracking-[-0.04em]">
              FindIt IITM
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function DoodleSquiggle({ color = '#D9381E' }: { color?: string }) {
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

export function DoodleStar({
  color = '#F7B529',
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
        stroke="#181715"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}
