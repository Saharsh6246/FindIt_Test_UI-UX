import { AnimatePresence, motion } from 'framer-motion';

interface RollingNumberProps {
  value: string;
  className?: string;
}

/**
 * Renders each character with an odometer-like vertical spring transition
 * whenever numeric digits change, mimicking precision mechanical counters.
 */
export function RollingNumber({ value, className = '' }: RollingNumberProps) {
  const chars = value.split('');

  return (
    <span className={`inline-flex items-baseline overflow-hidden tabular-nums ${className}`}>
      {chars.map((char, idx) => {
        const isDigit = /\d/.test(char);
        if (!isDigit) {
          return (
            <span key={`sep-${idx}`} className="inline-block">
              {char}
            </span>
          );
        }

        return (
          <span key={`slot-${idx}`} className="relative inline-flex h-[1.08em] w-[0.54em] justify-center overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={`${idx}-${char}`}
                initial={{ y: '70%', opacity: 0, filter: 'blur(2px)' }}
                animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                exit={{ y: '-70%', opacity: 0, filter: 'blur(2px)' }}
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 30,
                  mass: 0.8,
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            </AnimatePresence>
          </span>
        );
      })}
    </span>
  );
}

