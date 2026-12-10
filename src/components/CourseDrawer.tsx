import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ThumbsUp, X, Flag } from 'lucide-react';
import type { ElectiveCourse } from '../data/mockData';

interface CourseDrawerProps {
  course: ElectiveCourse | null;
  onClose: () => void;
}

export function CourseDrawer({ course, onClose }: CourseDrawerProps) {
  const [helpfulMap, setHelpfulMap] = useState<Record<string, boolean>>({});

  return (
    <AnimatePresence>
      {course && (
        <>
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#161614]/35 backdrop-blur-[2px]"
          />

          {/* Slide-over Architectural Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="fixed inset-y-3 right-3 z-50 flex w-[calc(100%-1.5rem)] max-w-[520px] flex-col overflow-hidden rounded-2xl border border-[#DED9CD] bg-[#FCFBF8] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[#E6E2D9] bg-[#F5F3EE] px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-[#D8D3C7] bg-[#FCFBF8] px-2 py-0.5 font-mono-code text-[11.5px] font-semibold text-[#161614]">
                    {course.code}
                  </span>
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-[#8C8980]">
                    {course.slot} • {course.category} Elective
                  </span>
                </div>
                <h2 className="mt-2 font-serif-display text-[30px] leading-tight text-[#161614]">
                  {course.title}
                </h2>
                <p className="mt-1 text-[13px] text-[#5C5A54]">
                  Instructor: <span className="font-semibold text-[#161614]">{course.prof}</span>
                </p>
              </div>

              <button
                onClick={onClose}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#DED9CD] bg-[#FCFBF8] text-[#5C5A54] transition-colors hover:text-[#161614] active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {/* Metrics Strip */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-[#E6E2D9] bg-[#F5F3EE]/70 p-3">
                  <p className="font-mono-code text-[10px] uppercase tracking-wider text-[#8C8980]">
                    Grading
                  </p>
                  <p className="mt-1 font-serif-display text-[26px] leading-none text-[#1B6B52]">
                    {course.gradingScore.toFixed(1)}
                    <span className="font-mono-code text-[12px] text-[#8C8980]">/5</span>
                  </p>
                </div>
                <div className="rounded-xl border border-[#E6E2D9] bg-[#F5F3EE]/70 p-3">
                  <p className="font-mono-code text-[10px] uppercase tracking-wider text-[#8C8980]">
                    Workload
                  </p>
                  <p className="mt-1 font-serif-display text-[26px] leading-none text-[#161614]">
                    {course.workloadScore.toFixed(1)}
                    <span className="font-mono-code text-[12px] text-[#8C8980]">/5</span>
                  </p>
                </div>
                <div className="rounded-xl border border-[#E6E2D9] bg-[#F5F3EE]/70 p-3">
                  <p className="font-mono-code text-[10px] uppercase tracking-wider text-[#8C8980]">
                    Attendance
                  </p>
                  <p className="mt-1.5 font-mono-code text-[13px] font-semibold text-[#161614]">
                    {course.attendanceStrictness}
                  </p>
                </div>
              </div>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {course.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#E2DFD7] bg-[#F5F3EE] px-2.5 py-0.5 text-[11.5px] font-medium text-[#5C5A54]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Reviews Feed */}
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C8980]">
                    Student Critiques ({course.reviewCount} total)
                  </h3>
                </div>

                <div className="mt-3 space-y-3">
                  {course.reviews.map((rev) => {
                    const upvoted = !!helpfulMap[rev.id];
                    return (
                      <div
                        key={rev.id}
                        className="rounded-xl border border-[#E6E2D9] bg-[#FCFBF8] p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="rounded bg-[#EFECE5] px-2 py-0.5 font-mono-code text-[10.5px] font-semibold text-[#161614]">
                              {rev.authorBatch}
                            </span>
                            <span className="font-mono-code text-[11px] text-[#8C8980]">
                              {rev.semester} • Prof. {rev.prof}
                            </span>
                          </div>
                          <span className="rounded-md bg-[#E3F0EB] px-2 py-0.5 font-mono-code text-[10.5px] font-semibold text-[#1B6B52]">
                            Grade: {rev.gradeReceived}
                          </span>
                        </div>

                        <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#161614]">
                          {rev.comment}
                        </p>

                        <div className="mt-3 flex items-center justify-between border-t border-[#F0ECE4] pt-2.5">
                          <button
                            onClick={() =>
                              setHelpfulMap((prev) => ({ ...prev, [rev.id]: !prev[rev.id] }))
                            }
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono-code text-[11px] font-medium transition-all active:scale-95 ${
                              upvoted
                                ? 'border-[#1B6B52]/40 bg-[#E3F0EB] text-[#1B6B52]'
                                : 'border-[#E2DFD7] bg-[#F5F3EE] text-[#5C5A54] hover:text-[#161614]'
                            }`}
                          >
                            <ThumbsUp className="h-3 w-3" />
                            Helpful ({rev.helpfulCount + (upvoted ? 1 : 0)})
                          </button>

                          <button className="inline-flex items-center gap-1 font-mono-code text-[10.5px] text-[#8C8980] hover:text-[#A63429]">
                            <Flag className="h-3 w-3" />
                            Report
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-[#E6E2D9] bg-[#F5F3EE] px-6 py-3.5 flex items-center justify-between">
              <span className="text-[12px] text-[#5C5A54]">Took {course.code} recently?</span>
              <button
                onClick={onClose}
                className="rounded-xl bg-[#A63429] px-4 py-2 text-[12.5px] font-semibold text-[#FCFBF8] transition-transform hover:bg-[#8E2A20] active:scale-[0.98]"
              >
                Write a Review
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

