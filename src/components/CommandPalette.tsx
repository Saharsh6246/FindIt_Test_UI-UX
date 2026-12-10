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

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectCourse: (course: ElectiveCourse) => void;
  onOpenAsk: () => void;
  onOpenNotice: (title: string, detail: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectCourse,
  onOpenAsk,
  onOpenNotice,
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
      group: 'Elective Courses',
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
      group: 'Placements & Internships',
      title: p.title,
      meta: `${p.track} • ${p.filesCount} files`,
      icon: Briefcase,
      action: () => {
        onClose();
        onOpenNotice(p.title, p.highlightNote);
      },
    }));

    const depts = ALL_DEPARTMENTS.filter(
      (d) =>
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q)
    ).map((d) => ({
      id: `dept-${d.code}`,
      group: 'Department Resources',
      title: `${d.name} (${d.courses})`,
      meta: d.pinned ? 'Pinned for your roll no.' : 'PYQs & Notes',
      icon: FolderOpen,
      action: () => {
        onClose();
        onOpenNotice(`${d.name} Resources`, `Opening ${d.courses} course archive.`);
      },
    }));

    const events = CAMPUS_EVENTS.filter(
      (e) => !q || e.title.toLowerCase().includes(q) || e.venue.toLowerCase().includes(q)
    ).map((e) => ({
      id: `ev-${e.id}`,
      group: 'Campus Events',
      title: e.title,
      meta: `${e.dayLabel} • ${e.venue}`,
      icon: Calendar,
      action: () => {
        onClose();
        onOpenNotice(e.title, `${e.subtitle} (${e.venue})`);
      },
    }));

    return [...courses.slice(0, 3), ...placements.slice(0, 2), ...depts.slice(0, 2), ...events.slice(0, 2)];
  }, [query, onClose, onSelectCourse, onOpenNotice]);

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
            className="fixed left-1/2 top-[14%] z-50 w-[calc(100%-2rem)] max-w-[600px] -translate-x-1/2 overflow-hidden rounded-2xl border border-[#DED9CD] bg-[#FCFBF8] shadow-2xl"
          >
            {/* Input */}
            <div className="flex items-center gap-3 border-b border-[#E6E2D9] px-4 py-3.5">
              <Search className="h-4 w-4 text-[#8C8980]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to HS3002, Civil PYQs, Consult casebooks, events…"
                className="w-full bg-transparent text-[14px] text-[#161614] placeholder:text-[#8C8980] focus:outline-none"
              />
              <kbd className="rounded border border-[#DED9CD] bg-[#F5F3EE] px-1.5 py-0.5 font-mono-code text-[10px] text-[#8C8980]">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[340px] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="px-4 py-8 text-center">
                  <p className="text-[13px] text-[#5C5A54]">No direct matches for "{query}".</p>
                  <button
                    onClick={() => {
                      onClose();
                      onOpenAsk();
                    }}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#A63429] px-3 py-1.5 text-[12px] font-semibold text-[#FCFBF8]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Ask FindIt Copilot instead
                  </button>
                </div>
              ) : (
                results.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={item.action}
                      className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[#F5F3EE]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E6E2D9] bg-[#F5F3EE] text-[#5C5A54]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-[13.5px] font-semibold text-[#161614]">
                            {item.title}
                          </p>
                          <p className="truncate font-mono-code text-[11px] text-[#8C8980]">
                            {item.meta}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded bg-[#EFECE5] px-2 py-0.5 font-mono-code text-[10px] text-[#5C5A54]">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-[#E6E2D9] bg-[#F5F3EE] px-4 py-2 font-mono-code text-[10.5px] text-[#8C8980]">
              <span>IITM FindIt Quick Switcher</span>
              <span>Click or press ESC</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

