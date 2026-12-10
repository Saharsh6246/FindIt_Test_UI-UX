import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import { STUDENT } from '../data/mockData';
import type { SectionId } from './CornerPlateStage';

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
  { id: 'home', label: 'Home Playground', tag: 'Wheel & Crew', color: '#161614', text: '#FAF7EE' },
  { id: 'electives', label: 'Elective Reviews', tag: '333 reviews', color: '#2668FD', text: '#FAF7EE' },
  { id: 'cgpa', label: 'CGPA Instrument', tag: '8.20 Live', color: '#FDCB40', text: '#AE0C36' },
  { id: 'placements', label: 'Placements & Internships', tag: 'Core & Non-Core', color: '#F780D4', text: '#5D2B75' },
  { id: 'resources', label: 'Department Vault', tag: 'CE ’24 Pinned', color: '#00B351', text: '#163F10' },
  { id: 'events', label: 'Campus Events', tag: 'This Week', color: '#2CD1D0', text: '#161614' },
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
          {/* Twin-Arch Reactive Emblem */}
          <button
            onClick={() => onNavigate('home')}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#FAF7EE]/92 px-3.5 py-2 backdrop-blur-md shadow-[0_6px_24px_rgba(22,22,20,0.08)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <svg width="32" height="28" viewBox="0 0 38 34" fill="none" className="shrink-0">
              <circle cx="9.5" cy="5.5" r="4.5" fill={accentPrimary} className="transition-colors duration-500" />
              <circle cx="24.5" cy="5.5" r="4.5" fill={accentSecondary} className="transition-colors duration-500" />
              <path
                d="M2 33V21C2 16.5817 5.58172 13 10 13C14.4183 13 18 16.5817 18 21V33H12.5V21C12.5 19.6193 11.3807 18.5 10 18.5C8.61929 18.5 7.5 19.6193 7.5 21V33H2Z"
                fill={accentPrimary}
                className="transition-colors duration-500"
              />
              <path
                d="M17 33V21C17 16.5817 20.5817 13 25 13C29.4183 13 33 16.5817 33 21V33H27.5V21C27.5 19.6193 26.3807 18.5 25 18.5C23.6193 18.5 22.5 19.6193 22.5 21V33H17Z"
                fill={accentSecondary}
                className="transition-colors duration-500"
              />
            </svg>
            <div className="leading-none text-left">
              <span className="font-display text-[19px] font-extrabold tracking-[-0.03em] text-[#161614]">
                FindIt
              </span>
              <span className="ml-1.5 rounded-full bg-[#161614] px-2 py-0.5 font-mono-code text-[9.5px] font-semibold text-[#FAF7EE]">
                IITM
              </span>
            </div>
          </button>

          {/* Center Gliding Section Switcher */}
          <nav className="hidden items-center gap-0.5 rounded-full bg-[#FAF7EE]/92 p-1.5 backdrop-blur-md shadow-[0_6px_24px_rgba(22,22,20,0.08)] lg:flex">
            {NAV_TABS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-bold transition-colors ${
                    isActive ? 'text-[#FAF7EE]' : 'text-[#161614] hover:bg-[#EFECE5]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="maxima-top-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#161614]"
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
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF7EE]/92 px-3.5 py-2 text-[12.5px] font-bold text-[#161614] backdrop-blur-md shadow-[0_6px_24px_rgba(22,22,20,0.08)] transition-transform hover:scale-[1.03] active:scale-95"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="rounded-full bg-[#EFECE5] px-1.5 py-0.5 font-mono-code text-[10px]">
                ⌘K
              </kbd>
            </button>

            <div className="hidden items-center gap-2 rounded-full bg-[#161614] py-1.5 pl-2 pr-3.5 text-[#FAF7EE] shadow-[0_6px_24px_rgba(22,22,20,0.12)] sm:flex">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FD4401] text-[11px] font-extrabold text-[#FAF7EE]">
                S
              </span>
              <span className="font-mono-code text-[11px] font-semibold">{STUDENT.rollNo}</span>
            </div>

            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FD4401] text-[#FAF7EE] shadow-[0_6px_20px_rgba(253,68,1,0.3)] transition-transform hover:scale-105 active:scale-90"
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
            className="fixed inset-0 z-40 bg-[#161614]/45 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, rotate: 8, y: -40, scale: 0.92 }}
              animate={{ opacity: 1, rotate: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 8, y: -30, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              style={{ transformOrigin: 'top right' }}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto mt-20 w-[calc(100%-2rem)] max-w-[780px] rounded-[2.2rem] bg-[#FAF7EE] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4">
                <span className="font-mono-code text-[11px] font-semibold uppercase tracking-widest text-[#161614]/60">
                  Switch Section • {STUDENT.name}
                </span>
                <span className="rounded-full bg-[#FDCB40] px-3 py-1 font-mono-code text-[11px] font-bold text-[#AE0C36]">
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
