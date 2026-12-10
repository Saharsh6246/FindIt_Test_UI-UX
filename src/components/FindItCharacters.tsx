import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * Tracks mouse coordinates normalized to [-1, 1] relative to the viewport center
 * so all cartoon characters' pupils follow the cursor playfully.
 */
export function useMouseLook() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      setOffset({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return offset;
}

/**
 * Findy: The magnifying-glass explorer mascot ("FindIt" literally!).
 * Features live cursor-tracking eyes, waving arm, sneakers, and click speech bubbles.
 */
export function FindyMascot({
  look,
  onClick,
  size = 150,
}: {
  look: { x: number; y: number };
  onClick?: () => void;
  size?: number;
}) {
  const [quipIdx, setQuipIdx] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const quips = ['Found 333 reviews!', 'CE24B027 pinned!', 'Spin the wheel ↑', 'Drag those stickers!'];

  const px = look.x * 3.8;
  const py = look.y * 3.8;

  return (
    <div className="relative inline-flex flex-col items-center">
      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.85 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
            className="absolute -top-11 z-20 whitespace-nowrap rounded-full bg-[#161614] px-3.5 py-1.5 font-mono-code text-[11px] font-bold text-[#FAF7EE] shadow-lg"
          >
            {quips[quipIdx]}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => {
          setQuipIdx((prev) => (prev + 1) % quips.length);
          setShowBubble(true);
          setTimeout(() => setShowBubble(false), 2400);
          onClick?.();
        }}
        whileHover={{ scale: 1.09, rotate: -5 }}
        whileTap={{ scale: 0.9, rotate: 6 }}
        animate={{ y: [0, -7, 0] }}
        transition={{
          y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
          scale: { type: 'spring', stiffness: 420, damping: 16 },
        }}
        className="cursor-pointer focus:outline-none"
        aria-label="Findy the FindIt Mascot"
      >
        <svg width={size} height={size} viewBox="0 0 180 180" fill="none">
          {/* Shadow */}
          <ellipse cx="90" cy="166" rx="40" ry="7" fill="#161614" fillOpacity="0.14" />
          {/* Handle / Leg */}
          <rect x="116" y="108" width="18" height="44" rx="9" transform="rotate(-32 116 108)" fill="#AE0C36" />
          {/* Little legs & sneakers */}
          <path d="M68 128 V152" stroke="#161614" strokeWidth="7" strokeLinecap="round" />
          <path d="M98 128 V152" stroke="#161614" strokeWidth="7" strokeLinecap="round" />
          <rect x="54" y="148" width="22" height="12" rx="6" fill="#2668FD" />
          <rect x="92" y="148" width="22" height="12" rx="6" fill="#2668FD" />
          {/* Waving arm */}
          <motion.path
            animate={{ rotate: [0, 14, -6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '44px', originY: '90px' }}
            d="M44 90 Q20 72 26 52"
            stroke="#161614"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="26" cy="50" r="7" fill="#FDCB40" stroke="#161614" strokeWidth="3.5" />
          {/* Outer Magnifier Rim */}
          <circle cx="84" cy="80" r="50" fill="#FD4401" stroke="#161614" strokeWidth="5" />
          {/* Inner Lens Face */}
          <circle cx="84" cy="80" r="37" fill="#FFF2B7" stroke="#161614" strokeWidth="4" />
          {/* Lens Glint */}
          <path d="M58 62 Q66 52 78 52" stroke="#FAF7EE" strokeWidth="4.5" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="71" cy="78" r="9.5" fill="#FAF7EE" stroke="#161614" strokeWidth="3" />
          <circle cx="97" cy="78" r="9.5" fill="#FAF7EE" stroke="#161614" strokeWidth="3" />
          <circle cx={71 + px} cy={78 + py} r="4.5" fill="#161614" />
          <circle cx={97 + px} cy={78 + py} r="4.5" fill="#161614" />
          <circle cx={72.5 + px} cy={76 + py} r="1.6" fill="#FAF7EE" />
          <circle cx={98.5 + px} cy={76 + py} r="1.6" fill="#FAF7EE" />
          {/* Rosy cheeks */}
          <circle cx="59" cy="89" r="5" fill="#F780D4" fillOpacity="0.7" />
          <circle cx="109" cy="89" r="5" fill="#F780D4" fillOpacity="0.7" />
          {/* Cheerful smile */}
          <path d="M74 95 Q84 106 94 95" stroke="#161614" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      </motion.button>
    </div>
  );
}

/**
 * Fin & Dit: The Twin-Arch Mascots inspired directly by Maxima's twin-arch silhouette.
 */
export function ArchTwinsMascot({
  look,
  onClick,
  size = 148,
}: {
  look: { x: number; y: number };
  onClick?: () => void;
  size?: number;
}) {
  const px = look.x * 3.2;
  const py = look.y * 3.2;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.08, y: -5 }}
      whileTap={{ scale: 0.92 }}
      animate={{ y: [0, -5, 0] }}
      transition={{
        y: { duration: 2.8, delay: 0.4, repeat: Infinity, ease: 'easeInOut' },
        scale: { type: 'spring', stiffness: 420, damping: 16 },
      }}
      className="cursor-pointer focus:outline-none"
      aria-label="Fin and Dit Twin-Arch Mascots"
    >
      <svg width={size} height={size} viewBox="0 0 180 170" fill="none">
        <ellipse cx="90" cy="156" rx="54" ry="7" fill="#161614" fillOpacity="0.14" />
        {/* Left Cobalt Arch ("Fin") */}
        <path
          d="M24 148 V86 C24 62 42 44 64 44 C86 44 104 62 104 86 V148 H24 Z"
          fill="#2668FD"
          stroke="#161614"
          strokeWidth="4.5"
        />
        {/* Floating dot hat */}
        <circle cx="64" cy="24" r="10" fill="#FDCB40" stroke="#161614" strokeWidth="4" />
        {/* Eyes on Fin */}
        <circle cx="52" cy="84" r="8.5" fill="#FAF7EE" stroke="#161614" strokeWidth="3" />
        <circle cx="75" cy="84" r="8.5" fill="#FAF7EE" stroke="#161614" strokeWidth="3" />
        <circle cx={52 + px} cy={84 + py} r="4" fill="#161614" />
        <circle cx={75 + px} cy={84 + py} r="4" fill="#161614" />
        <path d="M55 103 Q64 112 73 103" stroke="#FAF7EE" strokeWidth="3.5" strokeLinecap="round" />

        {/* Right Coral Arch ("Dit") */}
        <path
          d="M84 148 V98 C84 78 100 62 120 62 C140 62 156 78 156 98 V148 H84 Z"
          fill="#FD4401"
          stroke="#161614"
          strokeWidth="4.5"
        />
        <circle cx="120" cy="43" r="9" fill="#00B351" stroke="#161614" strokeWidth="4" />
        {/* Eyes on Dit */}
        <circle cx="109" cy="98" r="8" fill="#FAF7EE" stroke="#161614" strokeWidth="3" />
        <circle cx="131" cy="98" r="8" fill="#FAF7EE" stroke="#161614" strokeWidth="3" />
        <circle cx={109 + px} cy={98 + py} r="3.8" fill="#161614" />
        <circle cx={131 + px} cy={98 + py} r="3.8" fill="#161614" />
        <path d="M112 115 Q120 122 128 115" stroke="#161614" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    </motion.button>
  );
}

/**
 * Booky: Nerdy Pink/Cream Elective Reviewer Buddy with big round glasses.
 */
export function BookyMascot({
  look,
  onClick,
  size = 138,
}: {
  look: { x: number; y: number };
  onClick?: () => void;
  size?: number;
}) {
  const px = look.x * 3;
  const py = look.y * 3;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.09, rotate: 5 }}
      whileTap={{ scale: 0.92 }}
      animate={{ y: [0, -6, 0] }}
      transition={{
        y: { duration: 3.4, delay: 0.8, repeat: Infinity, ease: 'easeInOut' },
        scale: { type: 'spring', stiffness: 420, damping: 16 },
      }}
      className="cursor-pointer focus:outline-none"
      aria-label="Booky Elective Mascot"
    >
      <svg width={size} height={size} viewBox="0 0 170 170" fill="none">
        <ellipse cx="85" cy="156" rx="44" ry="7" fill="#161614" fillOpacity="0.14" />
        {/* Book stack base */}
        <rect x="38" y="130" width="94" height="18" rx="6" fill="#2CD1D0" stroke="#161614" strokeWidth="4" />
        <rect x="44" y="114" width="82" height="17" rx="6" fill="#FDCB40" stroke="#161614" strokeWidth="4" />
        {/* Round character sitting on books */}
        <rect x="44" y="38" width="82" height="78" rx="38" fill="#F780D4" stroke="#161614" strokeWidth="4.5" />
        {/* Big geeky glasses */}
        <circle cx="69" cy="72" r="14" fill="#FAF7EE" stroke="#161614" strokeWidth="4" />
        <circle cx="101" cy="72" r="14" fill="#FAF7EE" stroke="#161614" strokeWidth="4" />
        <path d="M83 72 H87" stroke="#161614" strokeWidth="4" />
        <circle cx={69 + px} cy={72 + py} r="5" fill="#161614" />
        <circle cx={101 + px} cy={72 + py} r="5" fill="#161614" />
        <path d="M77 95 Q85 102 93 95" stroke="#161614" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    </motion.button>
  );
}

/**
 * Dialy: The Green CGPA Bot with a spring antenna and happy screen face.
 */
export function DialyMascot({
  look,
  onClick,
  size = 138,
}: {
  look: { x: number; y: number };
  onClick?: () => void;
  size?: number;
}) {
  const px = look.x * 3;
  const py = look.y * 3;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.09, rotate: -4 }}
      whileTap={{ scale: 0.92 }}
      animate={{ y: [0, -6, 0] }}
      transition={{
        y: { duration: 2.9, delay: 0.2, repeat: Infinity, ease: 'easeInOut' },
        scale: { type: 'spring', stiffness: 420, damping: 16 },
      }}
      className="cursor-pointer focus:outline-none"
      aria-label="Dialy CGPA Mascot"
    >
      <svg width={size} height={size} viewBox="0 0 170 170" fill="none">
        <ellipse cx="85" cy="156" rx="42" ry="7" fill="#161614" fillOpacity="0.14" />
        {/* Antenna */}
        <path d="M85 40 V22" stroke="#161614" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="85" cy="17" r="7" fill="#FD4401" stroke="#161614" strokeWidth="3.5" />
        {/* Body */}
        <rect x="40" y="40" width="90" height="98" rx="26" fill="#00B351" stroke="#161614" strokeWidth="4.5" />
        {/* Screen */}
        <rect x="52" y="54" width="66" height="44" rx="14" fill="#A7EB98" stroke="#161614" strokeWidth="3.5" />
        {/* Eyes */}
        <circle cx="71" cy="73" r="6.5" fill="#FAF7EE" stroke="#161614" strokeWidth="2.5" />
        <circle cx="99" cy="73" r="6.5" fill="#FAF7EE" stroke="#161614" strokeWidth="2.5" />
        <circle cx={71 + px} cy={73 + py} r="3" fill="#161614" />
        <circle cx={99 + px} cy={73 + py} r="3" fill="#161614" />
        <path d="M77 86 Q85 92 93 86" stroke="#161614" strokeWidth="3" strokeLinecap="round" />
        {/* Button keys */}
        <circle cx="64" cy="116" r="7" fill="#FDCB40" stroke="#161614" strokeWidth="3" />
        <circle cx="85" cy="116" r="7" fill="#FAF7EE" stroke="#161614" strokeWidth="3" />
        <circle cx="106" cy="116" r="7" fill="#F780D4" stroke="#161614" strokeWidth="3" />
      </svg>
    </motion.button>
  );
}

