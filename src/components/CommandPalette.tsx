import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Briefcase, Calendar, FolderOpen, Search, Sparkles } from 'lucide-react';
import {
  ALL_DEPARTMENTS,
  CAMPUS_EVENTS,
  ELECTIVE_COURSES,
  PLACEMENT_TRACKS,
  type ElectiveCourse,
} from '../data/mockData';
import type { SectionId } from './CornerPlateStage';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectCourse: (course: ElectiveCourse) => void;
  onNavigate: (section: SectionId) => void;
  onOpenAsk: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectCourse,
  onNavigate,
  onOpenAsk,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const courses = ELECTIVE_COURSES.filter(
      (c) =>
        !q ||
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.prof.toLowerCase().includes(q)
    ).map((c) => ({
      id: `course-${c.id}`,
      group: 'Electives',
      title: `${c.code} — ${c.title}`,
      meta: `${c.prof} • ${c.reviewCount} reviews`,
      icon: BookOpen,
      action: () => {
        onClose();
        onSelectCourse(c);
      },
    }));

    const placements = PLACEMENT_TRACKS.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.topics.some((t) => t.toLowerCase().includes(q))
    ).map((p) => ({
      id: `place-${p.id}`,
      group: 'Placements',
      title: p.title,
      meta: `${p.track} • ${p.filesCount} files`,
      icon: Briefcase,
      action: () => {
        onClose();
        onNavigate('placements');
      },
    }));

    const depts = ALL_DEPARTMENTS.filter(
      (d) =>
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q)
    ).map((d) => ({
      id: `dept-${d.code}`,
      group: 'Resources',
      title: `${d.name} (${d.courses})`,
      meta: d.pinned ? 'Pinned for your roll no.' : 'PYQs & Notes',
      icon: FolderOpen,
      action: () => {
        onClose();
        onNavigate('resources');
      },
    }));

    const events = CAMPUS_EVENTS.filter(
      (e) => !q || e.title.toLowerCase().includes(q) || e.venue.toLowerCase().includes(q)
    ).map((e) => ({
      id: `ev-${e.id}`,
      group: 'Events',
      title: e.title,
      meta: `${e.dayLabel} • ${e.venue}`,
      icon: Calendar,
      action: () => {
        onClose();
        onNavigate('events');
      },
    }));

    return [...courses.slice(0, 3), ...placements.slice(0, 2), ...depts.slice(0, 2), ...events.slice(0, 2)];
  }, [query, onClose, onSelectCourse, onNavigate]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#161614]/35 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="fixed left-1/2 top-[14%] z-50 w-[calc(100%-2rem)] max-w-[600px] -translate-x-1/2 overflow-hidden rounded-[1.8rem] border border-[#DED9CD] bg-[#FAF7EE] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#E6E2D9] px-5 py-4">
              <Search className="h-4 w-4 text-[#8C8980]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to HS3002, Civil PYQs, Consult casebooks, events…"
                className="w-full bg-transparent text-[14px] font-medium text-[#161614] placeholder:text-[#8C8980] focus:outline-none"
              />
              <kbd className="rounded-full border border-[#DED9CD] bg-[#F3EFE0] px-2 py-0.5 font-mono-code text-[10px] text-[#8C8980]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="px-4 py-8 text-center">
                  <p className="text-[13px] text-[#5C5A54]">No direct matches for "{query}".</p>
                  <button
                    onClick={() => {
                      onClose();
                      onOpenAsk();
                    }}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#FD4401] px-4 py-1.5 text-[12px] font-bold text-[#FAF7EE]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Ask FindIt Copilot
                  </button>
                </div>
              ) : (
                results.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={item.action}
                      className="flex w-full items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-colors hover:bg-[#F3EFE0]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EFECE5] text-[#161614]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-[13.5px] font-bold text-[#161614]">
                            {item.title}
                          </p>
                          <p className="truncate font-mono-code text-[11px] text-[#8C8980]">
                            {item.meta}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#EFECE5] px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-[#5C5A54]">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
