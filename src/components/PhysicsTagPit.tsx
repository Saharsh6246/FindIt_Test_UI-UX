import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ELECTIVE_COURSES, type ElectiveCourse } from '../data/mockData';

interface StickerItem {
  id: string;
  label: string;
  sub: string;
  bg: string;
  ink: string;
  rotate: number;
  courseId?: string;
  targetSection?: string;
}

const STICKERS: StickerItem[] = [
  { id: 's1', label: 'HS3002', sub: 'Subash S • PoE', bg: '#2668FD', ink: '#FAF7EE', rotate: -4, courseId: 'hs3002' },
  { id: 's2', label: 'Chill Grading', sub: '4.6 / 5', bg: '#00B351', ink: '#FAF7EE', rotate: 3, courseId: 'mg4010' },
  { id: 's3', label: '8.20 → 8.34', sub: 'Live CGPA', bg: '#FDCB40', ink: '#AE0C36', rotate: -2, targetSection: 'cgpa-section' },
  { id: 's4', label: 'CE ’24 Vault', sub: 'Sem 5 PYQs', bg: '#FD4401', ink: '#FAF7EE', rotate: 4, targetSection: 'vault-section' },
  { id: 's5', label: 'No Attendance', sub: 'HS5708', bg: '#F780D4', ink: '#5D2B75', rotate: -3, courseId: 'hs5708' },
  { id: 's6', label: 'Consult Decks', sub: '24 Casebooks', bg: '#2CD1D0', ink: '#161614', rotate: 2, targetSection: 'vault-section' },
  { id: 's7', label: 'MA2020', sub: 'Heavy Math', bg: '#161614', ink: '#FAF7EE', rotate: -2, courseId: 'ma2020' },
  { id: 's8', label: 'Saathi Mixer', sub: 'OAT • Today', bg: '#FFF2B7', ink: '#AE0C36', rotate: 3, targetSection: 'events-section' },
];

interface PhysicsTagPitProps {
  onSelectCourse: (course: ElectiveCourse) => void;
  onJumpSection: (id: string) => void;
}

/**
 * Tactile draggable playground on the warm cream (#F3EFE0) band:
 * Students can drag, toss, and click course & campus pills.
 */
export function PhysicsTagPit({ onSelectCourse, onJumpSection }: PhysicsTagPitProps) {
  const arenaRef = useRef<HTMLDivElement>(null);

  const handleStickerClick = (item: StickerItem) => {
    if (item.courseId) {
      const found = ELECTIVE_COURSES.find((c) => c.id === item.courseId);
      if (found) onSelectCourse(found);
      return;
    }
    if (item.targetSection) {
      onJumpSection(item.targetSection);
    }
  };

  return (
    <section className="bg-[#F3EFE0] py-16 sm:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Editorial Left Copy */}
          <div className="lg:col-span-5">
            <span className="inline-block rounded-full bg-[#161614] px-3 py-1 font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#FAF7EE]">
              Drag • Toss • Click
            </span>
            <h2 className="mt-4 font-display text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#161614] sm:text-[50px]">
              Built for real IITM choices, not sterile portals.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#5C5A54]">
              Grab any insti badge in the tray—or click one to jump straight into a course breakdown, your Civil Engineering PYQs, or the live GPA dial.
            </p>
          </div>

          {/* Interactive Draggable Tray */}
          <div
            ref={arenaRef}
            className="relative min-h-[280px] overflow-hidden rounded-[2.25rem] border-2 border-[#161614]/10 bg-[#FAF7EE] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
              {STICKERS.map((sticker) => (
                <motion.button
                  key={sticker.id}
                  drag
                  dragConstraints={arenaRef}
                  dragElastic={0.35}
                  whileHover={{ scale: 1.07, rotate: 0, zIndex: 20 }}
                  whileDrag={{ scale: 1.12, rotate: sticker.rotate * 1.5, zIndex: 30, cursor: 'grabbing' }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ rotate: sticker.rotate }}
                  transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                  onClick={() => handleStickerClick(sticker)}
                  style={{ backgroundColor: sticker.bg, color: sticker.ink }}
                  className="cursor-grab rounded-full px-5 py-3 text-left shadow-[0_8px_0_rgba(22,22,20,0.12)] select-none"
                >
                  <div className="font-display text-[17px] font-extrabold leading-none">
                    {sticker.label}
                  </div>
                  <div className="mt-1 font-mono-code text-[10.5px] font-semibold opacity-85">
                    {sticker.sub}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Playful Marquee Ticker Band */}
        <div className="mt-14 overflow-hidden rounded-full bg-[#161614] py-3 text-[#FAF7EE]">
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap font-display text-[15px] font-bold tracking-wide">
            {[
              '333 ELECTIVE REVIEWS',
              '•',
              'HS3002 PRINCIPLES OF ECONOMICS',
              '•',
              'LIVE CGPA SIMULATOR',
              '•',
              'CE24B027 BRANCH VAULT',
              '•',
              'NON-CORE & CORE PLACEMENT DECKS',
              '•',
              'SAATHI & CFI CAMPUS TIMELINE',
              '•',
              '333 ELECTIVE REVIEWS',
              '•',
              'HS3002 PRINCIPLES OF ECONOMICS',
              '•',
              'LIVE CGPA SIMULATOR',
              '•',
              'CE24B027 BRANCH VAULT',
              '•',
              'NON-CORE & CORE PLACEMENT DECKS',
              '•',
              'SAATHI & CFI CAMPUS TIMELINE',
            ].map((item, idx) => (
              <span
                key={idx}
                className={item === '•' ? 'text-[#FD4401]' : ''}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

