import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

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

function useAutoBlink(offsetMs = 0) {
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    let timeoutId: number;
    const schedule = () => {
      const delay = 2600 + Math.random() * 2400 + offsetMs;
      timeoutId = window.setTimeout(() => {
        setBlinking(true);
        window.setTimeout(() => {
          setBlinking(false);
          schedule();
        }, 140);
      }, delay);
    };
    schedule();
    return () => window.clearTimeout(timeoutId);
  }, [offsetMs]);

  return blinking;
}

function MascotPopBurst({ trigger }: { trigger: number }) {
  if (trigger === 0) return null;
  const particles = [
    { angle: -65, dist: 58, color: '#D9381E' },
    { angle: -25, dist: 64, color: '#3046D1' },
    { angle: 25, dist: 62, color: '#0E956A' },
    { angle: 65, dist: 56, color: '#FF785A' },
    { angle: -110, dist: 54, color: '#F7B529' },
    { angle: 110, dist: 54, color: '#6474FF' },
  ];

  return (
    <div key={trigger} className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {particles.map((p, idx) => {
        const rad = (p.angle * Math.PI) / 180;
        const tx = Math.sin(rad) * p.dist;
        const ty = -Math.cos(rad) * p.dist;
        return (
          <motion.span
            key={idx}
            initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
            animate={{ x: tx, y: ty, scale: [0.6, 1.3, 0], opacity: [1, 1, 0] }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{ backgroundColor: p.color }}
            className="absolute h-2.5 w-2.5 rounded-full"
          />
        );
      })}
    </div>
  );
}

/**
 * Findy: Magnifying-glass explorer mascot.
 */
export function FindyMascot({
  look,
  onClick,
  size = 148,
}: {
  look: { x: number; y: number };
  onClick?: () => void;
  size?: number;
}) {
  const [quipIdx, setQuipIdx] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [burst, setBurst] = useState(0);
  const blinking = useAutoBlink(200);
  const quips = [
    'Found 333 reviews!',
    'CE24B027 pinned!',
    'Spin the compass ↑',
    'Scan with the loupe!',
    'HS3002 is trending!',
  ];

  const px = look.x * 3.8;
  const py = look.y * 3.8;

  return (
    <div className="relative inline-flex flex-col items-center">
      <MascotPopBurst trigger={burst} />

      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.85 }}
            transition={{ type: 'spring', stiffness: 440, damping: 20 }}
            className="absolute -top-11 z-20 whitespace-nowrap rounded-full bg-[#181715] px-3.5 py-1.5 font-mono-code text-[11px] font-bold text-[#FAF8F2] shadow-lg"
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
          setBurst((b) => b + 1);
          setTimeout(() => setShowBubble(false), 2400);
          onClick?.();
        }}
        whileHover={{ scale: 1.1, rotate: -6 }}
        whileTap={{ scaleX: 1.16, scaleY: 0.84 }}
        animate={{ y: [0, -7, 0] }}
        transition={{
          y: { duration: 3.1, repeat: Infinity, ease: 'easeInOut' },
          scale: { type: 'spring', stiffness: 450, damping: 14 },
        }}
        className="cursor-pointer focus:outline-none"
        aria-label="Findy the FindIt Mascot"
      >
        <svg width={size} height={size} viewBox="0 0 180 180" fill="none">
          <ellipse cx="90" cy="166" rx="40" ry="7" fill="#181715" fillOpacity="0.14" />
          <rect x="116" y="108" width="18" height="44" rx="9" transform="rotate(-32 116 108)" fill="#7A1B1B" />
          <path d="M68 128 V152" stroke="#181715" strokeWidth="7" strokeLinecap="round" />
          <path d="M98 128 V152" stroke="#181715" strokeWidth="7" strokeLinecap="round" />
          <rect x="54" y="148" width="22" height="12" rx="6" fill="#3046D1" />
          <rect x="92" y="148" width="22" height="12" rx="6" fill="#3046D1" />
          <motion.path
            animate={{ rotate: [0, 16, -6, 0] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '44px', originY: '90px' }}
            d="M44 90 Q20 72 26 52"
            stroke="#181715"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="26" cy="50" r="7" fill="#F7B529" stroke="#181715" strokeWidth="3.5" />
          <circle cx="84" cy="80" r="50" fill="#D9381E" stroke="#181715" strokeWidth="5" />
          <circle cx="84" cy="80" r="37" fill="#FFF0C2" stroke="#181715" strokeWidth="4" />
          <path d="M58 62 Q66 52 78 52" stroke="#FAF8F2" strokeWidth="4.5" strokeLinecap="round" />
          {blinking ? (
            <>
              <path d="M63 78 H79" stroke="#181715" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M89 78 H105" stroke="#181715" strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="71" cy="78" r="9.5" fill="#FAF8F2" stroke="#181715" strokeWidth="3" />
              <circle cx="97" cy="78" r="9.5" fill="#FAF8F2" stroke="#181715" strokeWidth="3" />
              <circle cx={71 + px} cy={78 + py} r="4.5" fill="#181715" />
              <circle cx={97 + px} cy={78 + py} r="4.5" fill="#181715" />
              <circle cx={72.5 + px} cy={76 + py} r="1.6" fill="#FAF8F2" />
              <circle cx={98.5 + px} cy={76 + py} r="1.6" fill="#FAF8F2" />
            </>
          )}
          <circle cx="59" cy="89" r="5" fill="#FF785A" fillOpacity="0.75" />
          <circle cx="109" cy="89" r="5" fill="#FF785A" fillOpacity="0.75" />
          <path d="M74 95 Q84 106 94 95" stroke="#181715" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      </motion.button>
    </div>
  );
}

/**
 * Pin & Compass: Original FindIt campus map-pin + compass duo (replaces Maxima twin arches).
 */
export function PinCompassMascot({
  look,
  onClick,
  size = 144,
}: {
  look: { x: number; y: number };
  onClick?: () => void;
  size?: number;
}) {
  const [burst, setBurst] = useState(0);
  const blinking = useAutoBlink(600);
  const px = look.x * 3.2;
  const py = look.y * 3.2;

  return (
    <div className="relative inline-flex items-center justify-center">
      <MascotPopBurst trigger={burst} />
      <motion.button
        type="button"
        onClick={() => {
          setBurst((b) => b + 1);
          onClick?.();
        }}
        whileHover={{ scale: 1.09, y: -6 }}
        whileTap={{ scaleX: 1.15, scaleY: 0.86 }}
        animate={{ y: [0, -5, 0] }}
        transition={{
          y: { duration: 2.8, delay: 0.4, repeat: Infinity, ease: 'easeInOut' },
          scale: { type: 'spring', stiffness: 450, damping: 14 },
        }}
        className="cursor-pointer focus:outline-none"
        aria-label="Pin and Compass Mascots"
      >
        <svg width={size} height={size} viewBox="0 0 185 170" fill="none">
          <ellipse cx="92" cy="156" rx="56" ry="7" fill="#181715" fillOpacity="0.14" />
          {/* Left Character: "Pin" (Map Pin Teardrop in Tangerine Coral) */}
          <path
            d="M62 142 C62 142 26 105 26 75 C26 53 42 36 62 36 C82 36 98 53 98 75 C98 105 62 142 62 142 Z"
            fill="#FF785A"
            stroke="#181715"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {blinking ? (
            <>
              <path d="M44 73 H57" stroke="#181715" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M67 73 H80" stroke="#181715" strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="50.5" cy="73" r="8" fill="#FAF8F2" stroke="#181715" strokeWidth="3" />
              <circle cx="73.5" cy="73" r="8" fill="#FAF8F2" stroke="#181715" strokeWidth="3" />
              <circle cx={50.5 + px} cy={73 + py} r="3.8" fill="#181715" />
              <circle cx={73.5 + px} cy={73 + py} r="3.8" fill="#181715" />
            </>
          )}
          <path d="M54 91 Q62 98 70 91" stroke="#181715" strokeWidth="3.5" strokeLinecap="round" />

          {/* Right Character: "Compass" (Pocket Compass in Drafting Indigo) */}
          <rect x="116" y="34" width="16" height="12" rx="5" fill="#F7B529" stroke="#181715" strokeWidth="3.5" />
          <circle cx="124" cy="92" r="42" fill="#3046D1" stroke="#181715" strokeWidth="4.5" />
          <circle cx="124" cy="92" r="32" fill="#DCE3FF" stroke="#181715" strokeWidth="3" />
          {blinking ? (
            <>
              <path d="M107 88 H119" stroke="#181715" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M129 88 H141" stroke="#181715" strokeWidth="3.2" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="113" cy="88" r="7.5" fill="#FAF8F2" stroke="#181715" strokeWidth="2.8" />
              <circle cx="135" cy="88" r="7.5" fill="#FAF8F2" stroke="#181715" strokeWidth="2.8" />
              <circle cx={113 + px} cy={88 + py} r="3.6" fill="#181715" />
              <circle cx={135 + px} cy={88 + py} r="3.6" fill="#181715" />
            </>
          )}
          <path d="M117 104 Q124 111 131 104" stroke="#181715" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </motion.button>
    </div>
  );
}

/**
 * Booky: Elective Reviewer Buddy with big round glasses.
 */
export function BookyMascot({
  look,
  onClick,
  size = 136,
}: {
  look: { x: number; y: number };
  onClick?: () => void;
  size?: number;
}) {
  const [burst, setBurst] = useState(0);
  const blinking = useAutoBlink(1100);
  const px = look.x * 3;
  const py = look.y * 3;

  return (
    <div className="relative inline-flex items-center justify-center">
      <MascotPopBurst trigger={burst} />
      <motion.button
        type="button"
        onClick={() => {
          setBurst((b) => b + 1);
          onClick?.();
        }}
        whileHover={{ scale: 1.09, rotate: 5 }}
        whileTap={{ scaleX: 1.15, scaleY: 0.85 }}
        animate={{ y: [0, -6, 0] }}
        transition={{
          y: { duration: 3.4, delay: 0.8, repeat: Infinity, ease: 'easeInOut' },
          scale: { type: 'spring', stiffness: 450, damping: 14 },
        }}
        className="cursor-pointer focus:outline-none"
        aria-label="Booky Elective Mascot"
      >
        <svg width={size} height={size} viewBox="0 0 170 170" fill="none">
          <ellipse cx="85" cy="156" rx="44" ry="7" fill="#181715" fillOpacity="0.14" />
          <rect x="38" y="130" width="94" height="18" rx="6" fill="#6474FF" stroke="#181715" strokeWidth="4" />
          <rect x="44" y="114" width="82" height="17" rx="6" fill="#F7B529" stroke="#181715" strokeWidth="4" />
          <rect x="44" y="38" width="82" height="78" rx="38" fill="#FF785A" stroke="#181715" strokeWidth="4.5" />
          <circle cx="69" cy="72" r="14" fill="#FAF8F2" stroke="#181715" strokeWidth="4" />
          <circle cx="101" cy="72" r="14" fill="#FAF8F2" stroke="#181715" strokeWidth="4" />
          <path d="M83 72 H87" stroke="#181715" strokeWidth="4" />
          {blinking ? (
            <>
              <path d="M61 72 H77" stroke="#181715" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M93 72 H109" stroke="#181715" strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx={69 + px} cy={72 + py} r="5" fill="#181715" />
              <circle cx={101 + px} cy={72 + py} r="5" fill="#181715" />
            </>
          )}
          <path d="M77 95 Q85 102 93 95" stroke="#181715" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </motion.button>
    </div>
  );
}

/**
 * Dialy: Canopy-Green CGPA Bot with spring antenna.
 */
export function DialyMascot({
  look,
  onClick,
  size = 136,
}: {
  look: { x: number; y: number };
  onClick?: () => void;
  size?: number;
}) {
  const [burst, setBurst] = useState(0);
  const blinking = useAutoBlink(1600);
  const px = look.x * 3;
  const py = look.y * 3;

  return (
    <div className="relative inline-flex items-center justify-center">
      <MascotPopBurst trigger={burst} />
      <motion.button
        type="button"
        onClick={() => {
          setBurst((b) => b + 1);
          onClick?.();
        }}
        whileHover={{ scale: 1.09, rotate: -4 }}
        whileTap={{ scaleX: 1.15, scaleY: 0.85 }}
        animate={{ y: [0, -6, 0] }}
        transition={{
          y: { duration: 2.9, delay: 0.2, repeat: Infinity, ease: 'easeInOut' },
          scale: { type: 'spring', stiffness: 450, damping: 14 },
        }}
        className="cursor-pointer focus:outline-none"
        aria-label="Dialy CGPA Mascot"
      >
        <svg width={size} height={size} viewBox="0 0 170 170" fill="none">
          <ellipse cx="85" cy="156" rx="42" ry="7" fill="#181715" fillOpacity="0.14" />
          <path d="M85 40 V22" stroke="#181715" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="85" cy="17" r="7" fill="#D9381E" stroke="#181715" strokeWidth="3.5" />
          <rect x="40" y="40" width="90" height="98" rx="26" fill="#0E956A" stroke="#181715" strokeWidth="4.5" />
          <rect x="52" y="54" width="66" height="44" rx="14" fill="#BBEFD9" stroke="#181715" strokeWidth="3.5" />
          {blinking ? (
            <>
              <path d="M65 73 H77" stroke="#181715" strokeWidth="3" strokeLinecap="round" />
              <path d="M93 73 H105" stroke="#181715" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="71" cy="73" r="6.5" fill="#FAF8F2" stroke="#181715" strokeWidth="2.5" />
              <circle cx="99" cy="73" r="6.5" fill="#FAF8F2" stroke="#181715" strokeWidth="2.5" />
              <circle cx={71 + px} cy={73 + py} r="3" fill="#181715" />
              <circle cx={99 + px} cy={73 + py} r="3" fill="#181715" />
            </>
          )}
          <path d="M77 86 Q85 92 93 86" stroke="#181715" strokeWidth="3" strokeLinecap="round" />
          <circle cx="64" cy="116" r="7" fill="#F7B529" stroke="#181715" strokeWidth="3" />
          <circle cx="85" cy="116" r="7" fill="#FAF8F2" stroke="#181715" strokeWidth="3" />
          <circle cx="106" cy="116" r="7" fill="#FF785A" stroke="#181715" strokeWidth="3" />
        </svg>
      </motion.button>
    </div>
  );
}

/**
 * Cloudy: Fluffy campus events mascot.
 */
export function CloudyMascot({
  look,
  onClick,
  size = 136,
  fill = '#E0E4FF',
}: {
  look: { x: number; y: number };
  onClick?: () => void;
  size?: number;
  fill?: string;
}) {
  const [burst, setBurst] = useState(0);
  const blinking = useAutoBlink(400);
  const px = look.x * 3.2;
  const py = look.y * 3.2;

  return (
    <div className="relative inline-flex items-center justify-center">
      <MascotPopBurst trigger={burst} />
      <motion.button
        type="button"
        onClick={() => {
          setBurst((b) => b + 1);
          onClick?.();
        }}
        whileHover={{ scale: 1.1, y: -6 }}
        whileTap={{ scaleX: 1.15, scaleY: 0.85 }}
        animate={{ y: [0, -8, 0], rotate: [-1.5, 1.5, -1.5] }}
        transition={{
          y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
          scale: { type: 'spring', stiffness: 440, damping: 15 },
        }}
        className="cursor-pointer focus:outline-none"
        aria-label="Cloudy Campus Events Mascot"
      >
        <svg width={size} height={size} viewBox="0 0 180 165" fill="none">
          <ellipse cx="90" cy="152" rx="44" ry="6.5" fill="#181715" fillOpacity="0.13" />
          <path d="M72 118 V140" stroke="#181715" strokeWidth="6" strokeLinecap="round" />
          <path d="M108 118 V140" stroke="#181715" strokeWidth="6" strokeLinecap="round" />
          <rect x="59" y="136" width="20" height="11" rx="5.5" fill="#D9381E" />
          <rect x="101" y="136" width="20" height="11" rx="5.5" fill="#D9381E" />
          <path
            d="M44 120 C26 120 16 106 18 90 C20 76 31 67 44 67 C48 45 67 32 89 34 C108 35 123 48 128 65 C144 64 159 75 161 92 C163 108 150 120 133 120 H44 Z"
            fill={fill}
            stroke="#181715"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {blinking ? (
            <>
              <path d="M64 83 H78" stroke="#181715" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M98 83 H112" stroke="#181715" strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="71" cy="83" r="8.5" fill="#FAF8F2" stroke="#181715" strokeWidth="3" />
              <circle cx="105" cy="83" r="8.5" fill="#FAF8F2" stroke="#181715" strokeWidth="3" />
              <circle cx={71 + px} cy={83 + py} r="4" fill="#181715" />
              <circle cx={105 + px} cy={83 + py} r="4" fill="#181715" />
            </>
          )}
          <circle cx="57" cy="95" r="4.5" fill="#FF785A" fillOpacity="0.8" />
          <circle cx="119" cy="95" r="4.5" fill="#FF785A" fillOpacity="0.8" />
          <path d="M80 96 Q88 104 96 96" stroke="#181715" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </motion.button>
    </div>
  );
}

/**
 * Structy: Civil Engineering Hardhat Mascot ("CE24B027") with blueprint roll!
 */
export function StructyMascot({
  look,
  onClick,
  size = 136,
}: {
  look: { x: number; y: number };
  onClick?: () => void;
  size?: number;
}) {
  const [burst, setBurst] = useState(0);
  const blinking = useAutoBlink(900);
  const px = look.x * 3;
  const py = look.y * 3;

  return (
    <div className="relative inline-flex items-center justify-center">
      <MascotPopBurst trigger={burst} />
      <motion.button
        type="button"
        onClick={() => {
          setBurst((b) => b + 1);
          onClick?.();
        }}
        whileHover={{ scale: 1.09, rotate: 4 }}
        whileTap={{ scaleX: 1.15, scaleY: 0.85 }}
        animate={{ y: [0, -6, 0] }}
        transition={{
          y: { duration: 3.0, delay: 0.5, repeat: Infinity, ease: 'easeInOut' },
          scale: { type: 'spring', stiffness: 440, damping: 15 },
        }}
        className="cursor-pointer focus:outline-none"
        aria-label="Structy Civil Engineering Mascot"
      >
        <svg width={size} height={size} viewBox="0 0 170 170" fill="none">
          <ellipse cx="85" cy="156" rx="42" ry="7" fill="#181715" fillOpacity="0.14" />
          <rect x="44" y="64" width="82" height="76" rx="34" fill="#FAF8F2" stroke="#181715" strokeWidth="4.5" />
          <path d="M36 72 C36 42 58 26 85 26 C112 26 134 42 134 72 H36 Z" fill="#F7B529" stroke="#181715" strokeWidth="4.5" />
          <rect x="28" y="67" width="114" height="11" rx="5.5" fill="#D9381E" stroke="#181715" strokeWidth="4" />
          <rect x="78" y="22" width="14" height="22" rx="6" fill="#FFF0C2" stroke="#181715" strokeWidth="3.5" />
          {blinking ? (
            <>
              <path d="M62 96 H75" stroke="#181715" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M95 96 H108" stroke="#181715" strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="68.5" cy="96" r="8" fill="#FAF8F2" stroke="#181715" strokeWidth="3" />
              <circle cx="101.5" cy="96" r="8" fill="#FAF8F2" stroke="#181715" strokeWidth="3" />
              <circle cx={68.5 + px} cy={96 + py} r="3.8" fill="#181715" />
              <circle cx={101.5 + px} cy={96 + py} r="3.8" fill="#181715" />
            </>
          )}
          <path d="M77 114 Q85 121 93 114" stroke="#181715" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="114" y="96" width="32" height="16" rx="8" transform="rotate(-18 114 96)" fill="#3046D1" stroke="#181715" strokeWidth="3.5" />
        </svg>
      </motion.button>
    </div>
  );
}
