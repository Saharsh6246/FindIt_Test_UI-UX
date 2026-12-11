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
    bg: '#FDCB40',
    secondary: '#FFF2B7',
    ink: '#AE0C36',
    buttonBg: '#AE0C36',
    circleBg: '#FD4401',
    statBig: '333',
    statLabel: 'Verified Reviews',
  },
  {
    id: 'cgpa',
    indexLabel: '02 / CGPA LAB',
    tag: 'Live Simulator',
    headline: 'Turn grade anxiety into a playable dial.',
    subline:
      'Tap S, A, or B on this semester’s courses, watch your CGPA update in real time, and solve the exact SGPA needed for your target.',
    ctaLabel: 'Open CGPA Dial',
    bg: '#00B351',
    secondary: '#A7EB98',
    ink: '#163F10',
    buttonBg: '#163F10',
    circleBg: '#FDCB40',
    statBig: '8.20',
    statLabel: 'Your Current CGPA',
  },
  {
    id: 'placements',
    indexLabel: '03 / PLACEMENTS',
    tag: 'Core & Non-Core',
    headline: 'Senior prep vaults, cleanly unpacked.',
    subline:
      'Casebooks, OA sheets, Civil core interview transcripts, and LaTeX resume templates — organized by track so nothing hides in messy drives.',
    ctaLabel: 'Open Placements',
    bg: '#F780D4',
    secondary: '#F5CBFF',
    ink: '#5D2B75',
    buttonBg: '#5D2B75',
    circleBg: '#FDCB40',
    statBig: '8',
    statLabel: 'Curated Prep Tracks',
  },
  {
    id: 'events',
    indexLabel: '04 / CAMPUS & CE',
    tag: `${STUDENT.rollNo} • Week 11`,
    headline: 'Your branch & insti timeline, in sync.',
    subline:
      'Civil Engineering PYQs pinned for your roll number alongside CFI showcases, Saathi mixers, and academic workflow deadlines.',
    ctaLabel: 'Open Events',
    bg: '#2CD1D0',
    secondary: '#B9ECEA',
    ink: '#161614',
    buttonBg: '#4A2CD6',
    circleBg: '#FDCB40',
    statBig: 'CE',
    statLabel: 'Pinned for You',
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
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full opacity-45 blur-[2px] transition-colors duration-700"
      />
      <motion.div
        animate={{ y: [0, 16, 0], rotate: [0, -4, 0] }}
        transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ backgroundColor: current.secondary }}
        className="pointer-events-none absolute right-[8%] top-16 h-56 w-56 rounded-[4rem] opacity-40 transition-colors duration-700"
      />

      {/* Playful Floating Cartoon Cloud Peeking in Sky */}
      <div className="hidden lg:block absolute right-10 top-24 z-20">
        <CloudyMascot look={look} size={105} fill={current.secondary} onClick={stepNext} />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left: Kinetic Word-by-Word Typography + Doodle + Bounce CTA */}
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
                  style={{ backgroundColor: current.secondary, color: current.ink }}
                  className="rounded-full px-3.5 py-1 font-mono-code text-[11.5px] font-bold uppercase tracking-[0.08em]"
                >
                  {current.indexLabel}
                </span>
                <span className="rounded-full border border-current/25 px-3 py-1 font-mono-code text-[11px] font-semibold">
                  Hey {STUDENT.firstName} • {STUDENT.rollNo}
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
                  text="#FAF7EE"
                  circleBg={current.circleBg}
                  circleText="#161614"
                >
                  {current.ctaLabel}
                </BounceButton>

                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={stepPrev}
                    aria-label="Previous pillar"
                    style={{ backgroundColor: current.secondary, color: current.ink }}
                    className="flex h-11 w-11 items-center justify-center rounded-full shadow-xs"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={stepNext}
                    aria-label="Next pillar"
                    style={{ backgroundColor: current.secondary, color: current.ink }}
                    className="flex h-11 w-11 items-center justify-center rounded-full shadow-xs"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Interactive Rotating Wheel */}
        <div className="flex flex-col items-center justify-center lg:col-span-5">
          <div className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[410px] sm:w-[410px]">
            <motion.div
              animate={{ rotate: rotationSteps }}
              transition={{ type: 'spring', stiffness: 160, damping: 20, mass: 1.1 }}
              className="relative h-full w-full"
            >
              <svg viewBox="0 0 400 400" className="h-full w-full">
                <circle
                  cx="200"
                  cy="200"
                  r="172"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.22"
                  strokeWidth="2"
                  strokeDasharray="8 10"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="128"
                  fill={current.secondary}
                  fillOpacity="0.55"
                  className="transition-colors duration-500"
                />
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
                      backgroundColor: isActive ? '#161614' : '#FAF7EE',
                      color: isActive ? '#FAF7EE' : '#161614',
                    }}
                    className={`absolute ${posClass} flex h-24 w-24 flex-col items-center justify-center rounded-[1.6rem] p-2 text-center shadow-[0_12px_28px_rgba(22,22,20,0.16)] sm:h-28 sm:w-28`}
                  >
                    <span style={{ backgroundColor: pillar.bg }} className="h-3 w-3 rounded-full" />
                    <span className="mt-1.5 font-display text-[14px] font-bold leading-tight sm:text-[15px]">
                      {pillar.id === 'electives'
                        ? 'Electives'
                        : pillar.id === 'cgpa'
                        ? 'CGPA'
                        : pillar.id === 'placements'
                        ? 'Placements'
                        : 'Events'}
                    </span>
                    <span className="mt-0.5 font-mono-code text-[9.5px] opacity-70">
                      {pillar.statBig}
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Center Medallion */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ scale: 0.84, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.84, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                onClick={stepNext}
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.93 }}
                className="absolute flex h-36 w-36 cursor-pointer flex-col items-center justify-center rounded-full bg-[#FAF7EE] text-center text-[#161614] shadow-[0_14px_34px_rgba(22,22,20,0.15)] sm:h-40 sm:w-40"
              >
                <span className="font-mono-code text-[10px] font-bold uppercase tracking-widest text-[#FD4401]">
                  Spin • Next
                </span>
                <span className="mt-1 font-display text-[42px] font-extrabold leading-none tracking-tight">
                  {current.statBig}
                </span>
                <span className="mt-1 px-3 text-[11px] font-bold text-[#5C5A54]">
                  {current.statLabel}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Organic Wave Transition */}
      <div className="pointer-events-none absolute -bottom-1 left-0 right-0 overflow-hidden leading-none">
        <svg viewBox="0 0 1440 110" preserveAspectRatio="none" className="h-[64px] w-full sm:h-[96px]">
          <path
            d="M0,45 C180,110 340,0 540,55 C740,110 920,5 1120,55 C1280,95 1380,45 1440,30 L1440,110 L0,110 Z"
            fill="#F3EFE0"
          />
        </svg>
      </div>
    </section>
  );
}
