import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { STUDENT } from '../data/mockData';
import { BounceButton } from './BounceButton';
import type { SectionId } from './CornerPlateStage';
import { CloudyMascot, useMouseLook } from './FindItCharacters';
import { DoodleSquiggle, DoodleStar, SplitHeadline } from './MaximaDoodles';

export interface HeroPillar {
  id: SectionId;
  indexLabel: string;
  tag: string;
  headline: string;
  subline: string;
  ctaLabel: string;
  bg: string;
  secondary: string;
  ink: string;
  buttonBg: string;
  circleBg: string;
  statBig: string;
  statLabel: string;
  degreeLabel: string;
}

export const HERO_PILLARS: HeroPillar[] = [
  {
    id: 'electives',
    indexLabel: '01 / ELECTIVES',
    tag: '333 Student Reviews',
    headline: 'See IITM electives from a sharper angle.',
    subline:
      'Skip the hostel word-of-mouth roulette. Inspect real grading leniency, attendance chillness, and prof notes before add/drop closes.',
    ctaLabel: 'Open Electives',
    bg: '#F7B529',
    secondary: '#FFF0C2',
    ink: '#7A1B1B',
    buttonBg: '#7A1B1B',
    circleBg: '#D9381E',
    statBig: '333',
    statLabel: 'Verified Reviews',
    degreeLabel: '0° N',
  },
  {
    id: 'cgpa',
    indexLabel: '02 / CGPA LAB',
    tag: 'Live Simulator',
    headline: 'Turn grade anxiety into a playable dial.',
    subline:
      'Tap S, A, or B on this semester’s courses, watch your CGPA update in real time, and solve the exact SGPA needed for your target.',
    ctaLabel: 'Open CGPA Dial',
    bg: '#0E956A',
    secondary: '#BBEFD9',
    ink: '#0A3828',
    buttonBg: '#0A3828',
    circleBg: '#F7B529',
    statBig: '8.20',
    statLabel: 'Your Current CGPA',
    degreeLabel: '90° E',
  },
  {
    id: 'placements',
    indexLabel: '03 / PLACEMENTS',
    tag: 'Core & Non-Core',
    headline: 'Senior prep vaults, cleanly unpacked.',
    subline:
      'Casebooks, OA sheets, Civil core interview transcripts, and LaTeX resume templates — organized by track so nothing hides in messy drives.',
    ctaLabel: 'Open Placements',
    bg: '#FF785A',
    secondary: '#FFE1D8',
    ink: '#4E1929',
    buttonBg: '#4E1929',
    circleBg: '#F7B529',
    statBig: '8',
    statLabel: 'Curated Prep Tracks',
    degreeLabel: '180° S',
  },
  {
    id: 'events',
    indexLabel: '04 / CAMPUS & CE',
    tag: `${STUDENT.rollNo} • Week 11`,
    headline: 'Your branch & insti timeline, in sync.',
    subline:
      'Civil Engineering PYQs pinned for your roll number alongside CFI showcases, Saathi mixers, and academic workflow deadlines.',
    ctaLabel: 'Open Events',
    bg: '#6474FF',
    secondary: '#E0E4FF',
    ink: '#FAF8F2',
    buttonBg: '#181715',
    circleBg: '#F7B529',
    statBig: 'CE',
    statLabel: 'Pinned for You',
    degreeLabel: '270° W',
  },
];

interface WheelHeroProps {
  activeIdx: number;
  onChangeIdx: (idx: number) => void;
  onOpenSection: (section: SectionId) => void;
}

export function WheelHero({ activeIdx, onChangeIdx, onOpenSection }: WheelHeroProps) {
  const [rotationSteps, setRotationSteps] = useState(0);
  const current = HERO_PILLARS[activeIdx];
  const look = useMouseLook();

  const selectSlice = (nextIdx: number) => {
    const diff = nextIdx - activeIdx;
    setRotationSteps((prev) => prev - diff * 90);
    onChangeIdx(nextIdx);
  };

  const stepNext = () => {
    const nextIdx = (activeIdx + 1) % HERO_PILLARS.length;
    setRotationSteps((prev) => prev - 90);
    onChangeIdx(nextIdx);
  };

  const stepPrev = () => {
    const nextIdx = (activeIdx - 1 + HERO_PILLARS.length) % HERO_PILLARS.length;
    setRotationSteps((prev) => prev + 90);
    onChangeIdx(nextIdx);
  };

  // Compass needle always points toward the selected cardinal node
  const needleRotation = activeIdx * 90;

  return (
    <section
      style={{ backgroundColor: current.bg, color: current.ink }}
      className="relative min-h-[88vh] overflow-hidden pt-28 pb-24 transition-colors duration-700 sm:pt-32 sm:pb-32"
    >
      {/* Floating ambient background geometry */}
      <motion.div
        animate={{ y: [0, -14, 0], rotate: [0, 3, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ backgroundColor: current.secondary }}
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full opacity-40 blur-[2px] transition-colors duration-700"
      />
      <motion.div
        animate={{ y: [0, 16, 0], rotate: [0, -4, 0] }}
        transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ backgroundColor: current.secondary }}
        className="pointer-events-none absolute right-[8%] top-16 h-56 w-56 rounded-[3.2rem] opacity-35 transition-colors duration-700"
      />

      {/* Playful Floating Cartoon Cloud */}
      <div className="hidden lg:block absolute right-10 top-24 z-20">
        <CloudyMascot look={look} size={104} fill={current.secondary} onClick={stepNext} />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left: Kinetic Typography */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  style={{ backgroundColor: current.secondary, color: '#181715' }}
                  className="rounded-full px-3.5 py-1 font-mono-code text-[11.5px] font-bold uppercase tracking-[0.08em]"
                >
                  {current.indexLabel}
                </span>
                <span className="rounded-full border border-current/30 px-3 py-1 font-mono-code text-[11px] font-semibold">
                  {STUDENT.rollNo} • Gajendra Circle
                </span>
                <DoodleStar color={current.secondary} className="hidden sm:block" />
              </div>

              <h1 className="mt-5 font-display text-[48px] font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-[66px] xl:text-[76px]">
                <SplitHeadline text={current.headline} />
              </h1>

              <DoodleSquiggle color={current.buttonBg} />

              <p className="mt-4 max-w-[540px] text-[17px] font-medium leading-[1.45] opacity-90 sm:text-[19px]">
                {current.subline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <BounceButton
                  onClick={() => onOpenSection(current.id)}
                  bg={current.buttonBg}
                  text="#FAF8F2"
                  circleBg={current.circleBg}
                  circleText="#181715"
                >
                  {current.ctaLabel}
                </BounceButton>

                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={stepPrev}
                    aria-label="Previous pillar"
                    style={{ backgroundColor: current.secondary, color: '#181715' }}
                    className="flex h-11 w-11 items-center justify-center rounded-full shadow-xs"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={stepNext}
                    aria-label="Next pillar"
                    style={{ backgroundColor: current.secondary, color: '#181715' }}
                    className="flex h-11 w-11 items-center justify-center rounded-full shadow-xs"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Campus Compass-Dial with Precision Degree Ticks & Rotating Needle */}
        <div className="flex flex-col items-center justify-center lg:col-span-5">
          <div className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[420px] sm:w-[420px]">
            {/* Fixed outer degree bezel */}
            <svg viewBox="0 0 420 420" className="pointer-events-none absolute inset-0 h-full w-full">
              <circle
                cx="210"
                cy="210"
                r="196"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.2"
                strokeWidth="1.5"
                strokeDasharray="3 9"
              />
              {/* Cardinal degree labels */}
              <text x="210" y="16" textAnchor="middle" fill="currentColor" fillOpacity="0.65" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">0°</text>
              <text x="404" y="214" textAnchor="middle" fill="currentColor" fillOpacity="0.65" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">90°</text>
              <text x="210" y="413" textAnchor="middle" fill="currentColor" fillOpacity="0.65" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">180°</text>
              <text x="16" y="214" textAnchor="middle" fill="currentColor" fillOpacity="0.65" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">270°</text>
            </svg>

            {/* Rotating Dial Ring + 4 Cardinal Tabs */}
            <motion.div
              animate={{ rotate: rotationSteps }}
              transition={{ type: 'spring', stiffness: 165, damping: 20, mass: 1.05 }}
              className="relative h-[320px] w-[320px] sm:h-[380px] sm:w-[380px]"
            >
              <svg viewBox="0 0 380 380" className="h-full w-full">
                {/* Octagonal inner compass plate */}
                <polygon
                  points="190,48 290,90 332,190 290,290 190,332 90,290 48,190 90,90"
                  fill={current.secondary}
                  fillOpacity="0.52"
                  stroke="currentColor"
                  strokeOpacity="0.22"
                  strokeWidth="2"
                  className="transition-colors duration-500"
                />
                <line x1="190" y1="30" x2="190" y2="350" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.5" />
                <line x1="30" y1="190" x2="350" y2="190" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.5" />
              </svg>

              {HERO_PILLARS.map((pillar, idx) => {
                const posClass =
                  idx === 0
                    ? 'top-0 left-1/2 -translate-x-1/2 -translate-y-2'
                    : idx === 1
                    ? 'right-0 top-1/2 translate-x-2 -translate-y-1/2'
                    : idx === 2
                    ? 'bottom-0 left-1/2 -translate-x-1/2 translate-y-2'
                    : 'left-0 top-1/2 -translate-x-2 -translate-y-1/2';

                const isActive = idx === activeIdx;

                return (
                  <motion.button
                    key={pillar.id}
                    onClick={() => selectSlice(idx)}
                    animate={{ rotate: -rotationSteps, scale: isActive ? 1.12 : 0.96 }}
                    whileHover={{ scale: 1.16 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                    style={{
                      backgroundColor: isActive ? '#181715' : '#FAF8F2',
                      color: isActive ? '#FAF8F2' : '#181715',
                    }}
                    className={`absolute ${posClass} flex h-22 w-26 flex-col items-center justify-center rounded-[1.35rem] border-2 border-[#181715]/10 px-2 py-2 text-center shadow-[0_12px_26px_rgba(24,23,21,0.16)] sm:h-24 sm:w-28`}
                  >
                    <span style={{ backgroundColor: pillar.bg }} className="h-2.5 w-2.5 rounded-full" />
                    <span className="mt-1 font-display text-[14px] font-extrabold leading-tight">
                      {pillar.id === 'electives'
                        ? 'Electives'
                        : pillar.id === 'cgpa'
                        ? 'CGPA'
                        : pillar.id === 'placements'
                        ? 'Placements'
                        : 'Events'}
                    </span>
                    <span className="mt-0.5 font-mono-code text-[9.5px] opacity-75">
                      {pillar.degreeLabel}
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Center Compass Medallion with Live Rotating Needle */}
            <motion.div
              onClick={stepNext}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.93 }}
              className="absolute flex h-36 w-36 cursor-pointer flex-col items-center justify-center rounded-full border-4 border-[#181715]/10 bg-[#FAF8F2] text-center text-[#181715] shadow-[0_14px_34px_rgba(24,23,21,0.16)] sm:h-40 sm:w-40"
            >
              {/* Rotating Compass Pointer Ring */}
              <motion.div
                animate={{ rotate: needleRotation }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                className="pointer-events-none absolute inset-1.5"
              >
                <div className="mx-auto -mt-1 h-3 w-3 rotate-45 bg-[#D9381E]" />
              </motion.div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.85, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="flex flex-col items-center"
                >
                  <span className="font-mono-code text-[9.5px] font-bold uppercase tracking-widest text-[#D9381E]">
                    Compass • Spin
                  </span>
                  <span className="mt-0.5 font-display text-[40px] font-extrabold leading-none tracking-tight">
                    {current.statBig}
                  </span>
                  <span className="mt-1 px-3 text-[11px] font-bold text-[#5C5A54]">
                    {current.statLabel}
                  </span>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stepped Architectural Drafting-Tab Divider into Limestone Paper (#F5F1E6) */}
      <div className="pointer-events-none absolute -bottom-1 left-0 right-0 overflow-hidden leading-none">
        <svg viewBox="0 0 1440 96" preserveAspectRatio="none" className="h-[54px] w-full sm:h-[78px]">
          <path
            d="M0,96 L0,52 L190,52 L230,18 L510,18 L550,52 L890,52 L930,14 L1210,14 L1250,52 L1440,52 L1440,96 Z"
            fill="#F5F1E6"
          />
        </svg>
      </div>
    </section>
  );
}
