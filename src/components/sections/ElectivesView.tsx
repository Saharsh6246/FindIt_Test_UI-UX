import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, MessageSquareText, Plus, Search } from 'lucide-react';
import { ELECTIVE_COURSES, type ElectiveCourse } from '../../data/mockData';
import { BounceButton } from '../BounceButton';
import { BookyMascot, useMouseLook } from '../FindItCharacters';

interface ElectivesViewProps {
  onBackHome: () => void;
  onSelectCourse: (course: ElectiveCourse) => void;
  onOpenNotice: (title: string, detail: string) => void;
}

const FILTERS = ['All', 'Chill Grading', 'Low Attendance', 'HS Slot', 'MG Slot'] as const;
type FilterType = (typeof FILTERS)[number];

export function ElectivesView({
  onBackHome,
  onSelectCourse,
  onOpenNotice,
}: ElectivesViewProps) {
  const [filter, setFilter] = useState<FilterType>('All');
  const [query, setQuery] = useState('');
  const look = useMouseLook();

  const courses = ELECTIVE_COURSES.filter((c) => {
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      c.code.toLowerCase().includes(q) ||
      c.title.toLowerCase().includes(q) ||
      c.prof.toLowerCase().includes(q);
    if (!matchesSearch) return false;
    if (filter === 'Chill Grading') return c.gradingScore >= 4.0;
    if (filter === 'Low Attendance') return c.attendanceStrictness === 'Low';
    if (filter === 'HS Slot') return c.category === 'HS';
    if (filter === 'MG Slot') return c.category === 'MG';
    return true;
  });

  return (
    <div className="min-h-screen bg-[#3046D1] pt-24 pb-20 text-[#FAF8F2]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Corner Pin + Back Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F2] px-4 py-2 text-[13px] font-bold text-[#181715] shadow-sm transition-transform hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>

          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#DCE3FF] px-3.5 py-1 font-mono-code text-[11px] font-bold text-[#181715]">
              333 PEER REVIEWS INDEXED
            </span>
            <span className="hidden h-4 w-4 rounded-full border-4 border-[#181715] bg-[#F7B529] sm:inline-block" title="Corner rivet" />
          </div>
        </div>

        {/* Hero Row with Booky Mascot */}
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="font-display text-[46px] font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-[64px]">
              Electives, decoded by seniors.
            </h1>
            <p className="mt-3 max-w-[560px] text-[17px] text-[#DCE3FF]">
              Filter by grading leniency, attendance chillness, or search any IITM course code & professor.
            </p>
          </div>
          <div className="flex items-center justify-start gap-4 lg:col-span-4 lg:justify-end">
            <BookyMascot look={look} size={115} />
            <BounceButton
              onClick={() =>
                onOpenNotice('Write a Review', 'Interactive 3-step critique form opens here.')
              }
              bg="#F7B529"
              text="#7A1B1B"
              circleBg="#D9381E"
              circleText="#FAF8F2"
            >
              <span className="inline-flex items-center gap-1.5">
                <Plus className="h-4 w-4" /> Add Review
              </span>
            </BounceButton>
          </div>
        </div>

        {/* Search + Filter Strip */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-[2rem] bg-[#FAF8F2]/14 p-4 backdrop-blur-xs md:flex-row md:items-center">
          <div className="flex flex-1 items-center gap-2.5 rounded-full bg-[#FAF8F2] px-4 py-2.5 text-[#181715]">
            <Search className="h-4 w-4 text-[#8C8980]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search HS3002, Subash S, Economics, Startups…"
              className="w-full bg-transparent text-[14px] font-medium placeholder:text-[#8C8980] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-4 py-2 text-[12.5px] font-bold transition-all active:scale-95 ${
                    active
                      ? 'bg-[#F7B529] text-[#7A1B1B]'
                      : 'bg-white/15 text-[#FAF8F2] hover:bg-white/25'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sculptural Course Grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {courses.map((course, idx) => (
            <motion.button
              key={course.id}
              layout
              whileHover={{ y: -6, rotate: idx % 2 === 0 ? -0.8 : 0.8 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              onClick={() => onSelectCourse(course)}
              className="group flex flex-col justify-between rounded-[2rem] bg-[#FAF8F2] p-6 text-left text-[#181715] shadow-[0_14px_34px_rgba(14,25,65,0.22)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#DCE3FF] px-3 py-1 font-mono-code text-[11.5px] font-bold text-[#3046D1]">
                    {course.code} • {course.slot}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#181715] text-[#FAF8F2] transition-transform group-hover:rotate-45 group-hover:bg-[#D9381E]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <h2 className="mt-4 font-display text-[28px] font-extrabold leading-[1.06] group-hover:text-[#3046D1]">
                  {course.title}
                </h2>
                <p className="mt-1 font-mono-code text-[12px] font-semibold text-[#5C5A54]">
                  Prof. {course.prof}
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-[#5C5A54]">
                  {course.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#181715]/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  <span
                    className={`rounded-full px-3 py-0.5 font-mono-code text-[11px] font-bold ${
                      course.gradingScore >= 4.2
                        ? 'bg-[#BBEFD9] text-[#0A3828]'
                        : course.gradingScore >= 3.3
                        ? 'bg-[#FFF0C2] text-[#7A1B1B]'
                        : 'bg-[#FFE1D8] text-[#7A1B1B]'
                    }`}
                  >
                    Grading {course.gradingScore.toFixed(1)}/5
                  </span>
                  <span className="rounded-full bg-[#EAE4D5] px-3 py-0.5 font-mono-code text-[11px] font-bold">
                    Load {course.workloadScore.toFixed(1)}/5
                  </span>
                  <span className="rounded-full bg-[#EAE4D5] px-3 py-0.5 font-mono-code text-[11px] font-bold">
                    {course.attendanceStrictness} Att.
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 font-mono-code text-[12px] font-bold text-[#3046D1]">
                  <MessageSquareText className="h-3.5 w-3.5" />
                  {course.reviewCount}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
