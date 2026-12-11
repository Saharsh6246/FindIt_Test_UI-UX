import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import { STUDENT } from '../data/mockData';
import type { SectionId } from './CornerPlateStage';
import { FindItEmblem } from './MaximaDoodles';

interface MaximaNavProps {
  activeSection: SectionId;
  accentPrimary: string;
  accentSecondary: string;
  onOpenCommand: () => void;
  onNavigate: (section: SectionId) => void;
}

const NAV_TABS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'electives', label: 'Electives' },
  { id: 'cgpa', label: 'CGPA' },
  { id: 'placements', label: 'Placements' },
  { id: 'resources', label: 'Resources' },
  { id: 'events', label: 'Events' },
];

const MENU_ROUTES: {
  id: SectionId;
  label: string;
  tag: string;
  color: string;
  text: string;
}[] = [
  { id: 'home', label: 'Home Playground', tag: 'Compass & Crew', color: '#181715', text: '#FAF8F2' },
  { id: 'electives', label: 'Elective Reviews', tag: '333 reviews', color: '#3046D1', text: '#FAF8F2' },
  { id: 'cgpa', label: 'CGPA Instrument', tag: '8.20 Live', color: '#F7B529', text: '#7A1B1B' },
  { id: 'placements', label: 'Placements & Internships', tag: 'Core & Non-Core', color: '#FF785A', text: '#4E1929' },
  { id: 'resources', label: 'Department Vault', tag: 'CE ’24 Pinned', color: '#0E956A', text: '#FAF8F2' },
  { id: 'events', label: 'Campus Events', tag: 'This Week', color: '#6474FF', text: '#FAF8F2' },
];

export function MaximaNav({
  activeSection,
  accentPrimary,
  accentSecondary,
  onOpenCommand,
  onNavigate,
}: MaximaNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-8">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-3">
          {/* Signature FindIt Compass-Magnifier Emblem */}
          <button
            onClick={() => onNavigate('home')}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#FAF8F2]/92 px-3.5 py-1.5 backdrop-blur-md shadow-[0_6px_24px_rgba(24,23,21,0.08)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <FindItEmblem size={32} ringColor={accentPrimary} needleColor={accentSecondary} />
            <div className="leading-none text-left">
              <span className="font-display text-[19px] font-extrabold tracking-[-0.03em] text-[#181715]">
                FindIt
              </span>
              <span className="ml-1.5 rounded-full bg-[#181715] px-2 py-0.5 font-mono-code text-[9.5px] font-semibold text-[#FAF8F2]">
                IITM
              </span>
            </div>
          </button>

          {/* Center Gliding Section Switcher */}
          <nav className="hidden items-center gap-0.5 rounded-full bg-[#FAF8F2]/92 p-1.5 backdrop-blur-md shadow-[0_6px_24px_rgba(24,23,21,0.08)] lg:flex">
            {NAV_TABS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-bold transition-colors ${
                    isActive ? 'text-[#FAF8F2]' : 'text-[#181715] hover:bg-[#EAE4D5]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="maxima-top-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#181715]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenCommand}
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F2]/92 px-3.5 py-2 text-[12.5px] font-bold text-[#181715] backdrop-blur-md shadow-[0_6px_24px_rgba(24,23,21,0.08)] transition-transform hover:scale-[1.03] active:scale-95"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="rounded-full bg-[#EAE4D5] px-1.5 py-0.5 font-mono-code text-[10px]">
                ⌘K
              </kbd>
            </button>

            <div className="hidden items-center gap-2 rounded-full bg-[#181715] py-1.5 pl-2 pr-3.5 text-[#FAF8F2] shadow-[0_6px_24px_rgba(24,23,21,0.12)] sm:flex">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#D9381E] text-[11px] font-extrabold text-[#FAF8F2]">
                S
              </span>
              <span className="font-mono-code text-[11px] font-semibold">{STUDENT.rollNo}</span>
            </div>

            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D9381E] text-[#FAF8F2] shadow-[0_6px_20px_rgba(217,56,30,0.3)] transition-transform hover:scale-105 active:scale-90"
            >
              {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Swing-Out Tilted Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 bg-[#181715]/45 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, rotate: 8, y: -40, scale: 0.92 }}
              animate={{ opacity: 1, rotate: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 8, y: -30, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              style={{ transformOrigin: 'top right' }}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto mt-20 w-[calc(100%-2rem)] max-w-[780px] rounded-[2.2rem] bg-[#FAF8F2] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4">
                <span className="font-mono-code text-[11px] font-semibold uppercase tracking-widest text-[#181715]/60">
                  Switch Section • {STUDENT.name}
                </span>
                <span className="rounded-full bg-[#F7B529] px-3 py-1 font-mono-code text-[11px] font-bold text-[#7A1B1B]">
                  {STUDENT.branchCode} {STUDENT.batchYear}
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {MENU_ROUTES.map((route, i) => (
                  <motion.button
                    key={route.id}
                    whileHover={{ scale: 1.02, rotate: i % 2 === 0 ? -1 : 1 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      setMenuOpen(false);
                      onNavigate(route.id);
                    }}
                    style={{ backgroundColor: route.color, color: route.text }}
                    className="flex items-center justify-between rounded-[1.5rem] p-5 text-left transition-shadow hover:shadow-lg"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-white/30 px-2.5 py-0.5 font-mono-code text-[10.5px] font-bold">
                        {route.tag}
                      </span>
                      <p className="mt-2 font-display text-[24px] font-bold leading-none">
                        {route.label}
                      </p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
