import { useRef, useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, RotateCcw, Search, Sparkles } from 'lucide-react';
import { ELECTIVE_COURSES, STUDENT, type ElectiveCourse } from '../data/mockData';
import { BounceButton } from './BounceButton';
import type { SectionId } from './CornerPlateStage';
import {
  BookyMascot,
  CloudyMascot,
  DialyMascot,
  FindyMascot,
  PinCompassMascot,
  StructyMascot,
  useMouseLook,
} from './FindItCharacters';
import { DoodleStar } from './MaximaDoodles';
import { WheelHero } from './WheelHero';

interface StickerItem {
  id: string;
  label: string;
  sub: string;
  bg: string;
  ink: string;
  rotate: number;
  courseId?: string;
  section?: SectionId;
}

const STICKERS: StickerItem[] = [
  { id: 's1', label: 'HS3002', sub: 'Subash S • PoE', bg: '#3046D1', ink: '#FAF8F2', rotate: -4, courseId: 'hs3002' },
  { id: 's2', label: 'Chill Grading', sub: '4.6 / 5', bg: '#0E956A', ink: '#FAF8F2', rotate: 3, courseId: 'mg4010' },
  { id: 's3', label: '8.20 → 8.34', sub: 'Live CGPA', bg: '#F7B529', ink: '#7A1B1B', rotate: -2, section: 'cgpa' },
  { id: 's4', label: 'CE ’24 Vault', sub: 'Sem 5 PYQs', bg: '#D9381E', ink: '#FAF8F2', rotate: 4, section: 'resources' },
  { id: 's5', label: 'No Attendance', sub: 'HS5708', bg: '#FF785A', ink: '#4E1929', rotate: -3, courseId: 'hs5708' },
  { id: 's6', label: 'Consult Decks', sub: '24 Casebooks', bg: '#6474FF', ink: '#FAF8F2', rotate: 2, section: 'placements' },
  { id: 's7', label: 'MA2020', sub: 'Heavy Math', bg: '#181715', ink: '#FAF8F2', rotate: -2, courseId: 'ma2020' },
  { id: 's8', label: 'Saathi Mixer', sub: 'OAT • Today', bg: '#FFF0C2', ink: '#7A1B1B', rotate: 3, section: 'events' },
];

const PORTAL_PLATES: {
  id: SectionId;
  eyebrow: string;
  title: string;
  stat: string;
  bg: string;
  ink: string;
  pillBg: string;
}[] = [
  {
    id: 'electives',
    eyebrow: '01 • REVIEWS',
    title: 'Elective Reviews',
    stat: '333 peer critiques',
    bg: '#3046D1',
    ink: '#FAF8F2',
    pillBg: '#DCE3FF',
  },
  {
    id: 'cgpa',
    eyebrow: '02 • DIAL',
    title: 'CGPA Calculator',
    stat: '8.20 • 96 cr',
    bg: '#F7B529',
    ink: '#7A1B1B',
    pillBg: '#FFF0C2',
  },
  {
    id: 'placements',
    eyebrow: '03 • PREP',
    title: 'Placements & Internships',
    stat: 'Non-Core & Core',
    bg: '#FF785A',
    ink: '#4E1929',
    pillBg: '#FFE1D8',
  },
  {
    id: 'resources',
    eyebrow: '04 • PINNED CE',
    title: 'Department Resources',
    stat: '16 branches • CE24B027',
    bg: '#0E956A',
    ink: '#FAF8F2',
    pillBg: '#BBEFD9',
  },
  {
    id: 'events',
    eyebrow: '05 • TIMELINE',
    title: 'Campus Events',
    stat: '5 this week',
    bg: '#6474FF',
    ink: '#FAF8F2',
    pillBg: '#E0E4FF',
  },
];

interface HomeViewProps {
  heroIdx: number;
  onChangeHeroIdx: (idx: number) => void;
  onNavigate: (section: SectionId) => void;
  onSelectCourse: (course: ElectiveCourse) => void;
  onOpenCommand: () => void;
  onOpenNotice: (title: string, detail: string) => void;
  onReplayIntro: () => void;
}

export function HomeView({
  heroIdx,
  onChangeHeroIdx,
  onNavigate,
  onSelectCourse,
  onOpenCommand,
  onOpenNotice,
  onReplayIntro,
}: HomeViewProps) {
  const arenaRef = useRef<HTMLDivElement>(null);
  const [stickerSeed, setStickerSeed] = useState(0);
  const [highFiveCount, setHighFiveCount] = useState(0);
  const [loupe, setLoupe] = useState({ x: 0, y: 0, active: false });
  const look = useMouseLook();

  const handleArenaMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!arenaRef.current) return;
    const rect = arenaRef.current.getBoundingClientRect();
    setLoupe({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleStickerClick = (item: StickerItem) => {
    if (item.courseId) {
      const found = ELECTIVE_COURSES.find((c) => c.id === item.courseId);
      if (found) onSelectCourse(found);
      return;
    }
    if (item.section) {
      onNavigate(item.section);
    }
  };

  return (
    <div className="bg-[#F5F1E6]">
      {/* 1. Interactive Campus Compass-Dial Hero */}
      <WheelHero
        activeIdx={heroIdx}
        onChangeIdx={onChangeHeroIdx}
        onOpenSection={onNavigate}
      />

      {/* 2. Meet the 6-Character FindIt Crew + FindIt Loupe Sticker Tray */}
      <section className="bg-[#F5F1E6] py-14 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          {/* Mascot Cast Stage */}
          <div className="relative overflow-hidden rounded-[2.6rem] bg-[#FAF8F2] p-7 sm:p-10 shadow-[0_14px_40px_rgba(24,23,21,0.06)]">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-block rounded-full bg-[#F7B529] px-3.5 py-1 font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#7A1B1B]">
                    Meet the FindIt Crew • Move your cursor!
                  </span>
                  {highFiveCount > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#D9381E] px-3 py-1 font-mono-code text-[11px] font-bold text-[#FAF8F2]">
                      <Sparkles className="h-3 w-3" /> {highFiveCount} High-Fives!
                    </span>
                  )}
                </div>
                <h2 className="mt-3 font-display text-[36px] font-extrabold leading-[1.0] tracking-[-0.03em] text-[#181715] sm:text-[48px]">
                  Every corner of insti, with a friendlier face.
                </h2>
              </div>
              <p className="max-w-[390px] text-[15px] leading-relaxed text-[#5C5A54]">
                Poke <strong>Findy</strong> for insti clues, or click any character to drop straight into their section from the top corner.
              </p>
            </div>

            {/* 6 Interactive Cursor-Tracking & Blinking Cartoon Mascots */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              <div className="flex flex-col items-center rounded-[1.8rem] bg-[#FFF0C2]/80 p-4 text-center">
                <FindyMascot
                  look={look}
                  size={122}
                  onClick={() => setHighFiveCount((c) => c + 1)}
                />
                <span className="mt-1 font-display text-[17px] font-extrabold text-[#181715]">
                  Findy
                </span>
                <span className="font-mono-code text-[10px] font-semibold text-[#7A1B1B]">
                  Tap for clues
                </span>
              </div>

              <div className="flex flex-col items-center rounded-[1.8rem] bg-[#DCE3FF]/80 p-4 text-center">
                <BookyMascot
                  look={look}
                  size={120}
                  onClick={() => {
                    setHighFiveCount((c) => c + 1);
                    onNavigate('electives');
                  }}
                />
                <span className="mt-1 font-display text-[17px] font-extrabold text-[#181715]">
                  Booky
                </span>
                <span className="font-mono-code text-[10px] font-semibold text-[#3046D1]">
                  → Electives
                </span>
              </div>

              <div className="flex flex-col items-center rounded-[1.8rem] bg-[#BBEFD9]/65 p-4 text-center">
                <DialyMascot
                  look={look}
                  size={120}
                  onClick={() => {
                    setHighFiveCount((c) => c + 1);
                    onNavigate('cgpa');
                  }}
                />
                <span className="mt-1 font-display text-[17px] font-extrabold text-[#181715]">
                  Dialy
                </span>
                <span className="font-mono-code text-[10px] font-semibold text-[#0A3828]">
                  → CGPA Dial
                </span>
              </div>

              <div className="flex flex-col items-center rounded-[1.8rem] bg-[#FFE1D8]/75 p-4 text-center">
                <PinCompassMascot
                  look={look}
                  size={122}
                  onClick={() => {
                    setHighFiveCount((c) => c + 1);
                    onNavigate('placements');
                  }}
                />
                <span className="mt-1 font-display text-[17px] font-extrabold text-[#181715]">
                  Pin & Compass
                </span>
                <span className="font-mono-code text-[10px] font-semibold text-[#4E1929]">
                  → Placements
                </span>
              </div>

              <div className="flex flex-col items-center rounded-[1.8rem] bg-[#FFF0C2]/55 p-4 text-center">
                <StructyMascot
                  look={look}
                  size={120}
                  onClick={() => {
                    setHighFiveCount((c) => c + 1);
                    onNavigate('resources');
                  }}
                />
                <span className="mt-1 font-display text-[17px] font-extrabold text-[#181715]">
                  Structy
                </span>
                <span className="font-mono-code text-[10px] font-semibold text-[#0E956A]">
                  → CE Vault
                </span>
              </div>

              <div className="flex flex-col items-center rounded-[1.8rem] bg-[#E0E4FF]/80 p-4 text-center">
                <CloudyMascot
                  look={look}
                  size={122}
                  onClick={() => {
                    setHighFiveCount((c) => c + 1);
                    onNavigate('events');
                  }}
                />
                <span className="mt-1 font-display text-[17px] font-extrabold text-[#181715]">
                  Cloudy
                </span>
                <span className="font-mono-code text-[10px] font-semibold text-[#3046D1]">
                  → Events
                </span>
              </div>
            </div>
          </div>

          {/* Draggable Sticker Tray with FindIt Loupe Spotlight */}
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#181715] px-3 py-1 font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#FAF8F2]">
                  <Search className="h-3 w-3 text-[#F7B529]" />
                  FindIt Loupe • Toss & Click
                </span>
                <DoodleStar color="#D9381E" className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-[34px] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#181715] sm:text-[42px]">
                Scan the tray or drop a page from the corner.
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5C5A54]">
                Sweep your cursor across the sticker desk to illuminate hidden insti gems, toss them around, or click any card below.
              </p>

              <button
                onClick={() => setStickerSeed((s) => s + 1)}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F2] px-4 py-2 font-mono-code text-[11.5px] font-bold text-[#181715] shadow-xs transition-transform hover:scale-105 active:scale-95"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Sticker Tray
              </button>
            </div>

            <div
              ref={arenaRef}
              key={stickerSeed}
              onMouseMove={handleArenaMove}
              onMouseLeave={() => setLoupe((prev) => ({ ...prev, active: false }))}
              className="relative min-h-[250px] overflow-hidden rounded-[2.25rem] border-2 border-[#181715]/10 bg-[#FAF8F2] p-6 lg:col-span-7"
            >
              {/* Cursor-following FindIt Loupe Spotlight */}
              <div
                aria-hidden
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#D9381E]/35 transition-opacity duration-200"
                style={{
                  left: loupe.x,
                  top: loupe.y,
                  width: 150,
                  height: 150,
                  opacity: loupe.active ? 1 : 0,
                  background: 'radial-gradient(circle, rgba(247, 181, 41, 0.18) 0%, transparent 72%)',
                }}
              />

              <div className="relative z-10 flex flex-wrap items-center justify-center gap-3">
                {STICKERS.map((sticker, idx) => (
                  <motion.button
                    key={sticker.id}
                    drag
                    dragConstraints={arenaRef}
                    dragElastic={0.35}
                    whileHover={{ scale: 1.08, rotate: 0, zIndex: 20 }}
                    whileDrag={{ scale: 1.14, rotate: sticker.rotate * 1.8, zIndex: 30, cursor: 'grabbing' }}
                    whileTap={{ scale: 0.94 }}
                    initial={{ opacity: 0, y: -24, rotate: sticker.rotate * 2 }}
                    animate={{ opacity: 1, y: 0, rotate: sticker.rotate }}
                    transition={{ type: 'spring', stiffness: 320, damping: 16, delay: idx * 0.035 }}
                    onClick={() => handleStickerClick(sticker)}
                    style={{ backgroundColor: sticker.bg, color: sticker.ink }}
                    className="cursor-grab rounded-full px-4.5 py-2.5 text-left shadow-[0_7px_0_rgba(24,23,21,0.12)] select-none"
                  >
                    <div className="font-display text-[16px] font-extrabold leading-none">
                      {sticker.label}
                    </div>
                    <div className="mt-1 font-mono-code text-[10px] font-semibold opacity-85">
                      {sticker.sub}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* 5 Color-Blocked Section Portal Plates */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PORTAL_PLATES.map((plate, i) => (
              <motion.button
                key={plate.id}
                onClick={() => onNavigate(plate.id)}
                whileHover={{ y: -9, rotate: i % 2 === 0 ? -1.8 : 1.8 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 340, damping: 18 }}
                style={{ backgroundColor: plate.bg, color: plate.ink }}
                className="group relative flex min-h-[180px] flex-col justify-between overflow-hidden rounded-[1.9rem] p-5 text-left shadow-[0_12px_26px_rgba(24,23,21,0.1)]"
              >
                <div
                  style={{ backgroundColor: plate.pillBg }}
                  className="pointer-events-none absolute -bottom-5 -right-5 h-16 w-16 rounded-full opacity-45 transition-transform duration-300 group-hover:scale-150"
                />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span
                    style={{ backgroundColor: plate.pillBg, color: '#181715' }}
                    className="rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-bold"
                  >
                    {plate.eyebrow}
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#181715] text-[#FAF8F2] transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="relative z-10">
                  <h4 className="font-display text-[22px] font-extrabold leading-[1.05]">
                    {plate.title}
                  </h4>
                  <p className="mt-1.5 font-mono-code text-[11px] font-semibold opacity-85">
                    {plate.stat}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Bold Curtain Footer */}
      <footer className="rounded-t-[2.6rem] bg-[#181715] pt-14 pb-10 text-[#FAF8F2] sm:rounded-t-[3.5rem]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#F7B529] px-3 py-1 font-mono-code text-[11px] font-bold text-[#7A1B1B]">
                BUILT FOR IIT MADRAS
              </span>
              <h2 className="mt-4 font-display text-[48px] font-extrabold leading-[0.92] tracking-[-0.04em] sm:text-[72px]">
                FindIt<span className="text-[#D9381E]">.</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <BounceButton
                onClick={onOpenCommand}
                bg="#FAF8F2"
                text="#181715"
                circleBg="#3046D1"
                circleText="#FAF8F2"
              >
                Search Everything (⌘K)
              </BounceButton>
              <BounceButton
                onClick={onReplayIntro}
                bg="#D9381E"
                text="#FAF8F2"
                circleBg="#F7B529"
                circleText="#181715"
              >
                Replay Curtain Intro
              </BounceButton>
              <BounceButton
                onClick={() =>
                  onOpenNotice('Share Feedback', 'Bug reports & ideas go straight to the FindIt Admin Panel.')
                }
                bg="#2C2A27"
                text="#FAF8F2"
                circleBg="#0E956A"
                circleText="#FAF8F2"
              >
                Share Feedback
              </BounceButton>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 font-mono-code text-[11.5px] text-white/55 sm:flex-row">
            <span>© 2026 FindIt IITM • Signed in as {STUDENT.name} ({STUDENT.rollNo})</span>
            <span>IITM Sunset & Canopy Edition</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
