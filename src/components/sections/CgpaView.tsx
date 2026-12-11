import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, RotateCcw, Sparkles, Trash2, TrendingUp } from 'lucide-react';
import { GRADE_POINTS, INITIAL_SIM_COURSES, STUDENT, type SemesterCourse } from '../../data/mockData';
import { DialyMascot, useMouseLook } from '../FindItCharacters';
import { RollingNumber } from '../RollingNumber';

interface CgpaViewProps {
  onBackHome: () => void;
}

const GRADES: SemesterCourse['grade'][] = ['S', 'A', 'B', 'C', 'D', 'E'];

export function CgpaView({ onBackHome }: CgpaViewProps) {
  const [baseCgpa, setBaseCgpa] = useState(STUDENT.currentCgpa);
  const [completedCredits, setCompletedCredits] = useState(STUDENT.completedCredits);
  const [courses, setCourses] = useState<SemesterCourse[]>(INITIAL_SIM_COURSES);
  const [targetCgpa, setTargetCgpa] = useState(8.5);
  const [sBurst, setSBurst] = useState(0);
  const look = useMouseLook();

  const stats = useMemo(() => {
    const semCredits = courses.reduce((acc, c) => acc + c.credits, 0);
    const semPoints = courses.reduce((acc, c) => acc + c.credits * GRADE_POINTS[c.grade], 0);
    const semSgpa = semCredits > 0 ? semPoints / semCredits : 0;

    const totalPoints = baseCgpa * completedCredits + semPoints;
    const totalCredits = completedCredits + semCredits;
    const projectedCgpa = totalCredits > 0 ? totalPoints / totalCredits : baseCgpa;
    const delta = projectedCgpa - baseCgpa;

    const nextSemCredits = 18;
    const neededSgpa =
      (targetCgpa * (completedCredits + nextSemCredits) - baseCgpa * completedCredits) / nextSemCredits;

    return { semCredits, semSgpa, projectedCgpa, delta, totalCredits, neededSgpa };
  }, [baseCgpa, completedCredits, courses, targetCgpa]);

  const addCourse = () => {
    const nextNum = courses.length + 1;
    setCourses((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        code: `CE30${nextNum}0`,
        title: `New Elective / Core #${nextNum}`,
        credits: 3,
        grade: 'A',
      },
    ]);
  };

  return (
    <div className="min-h-screen bg-[#F7B529] pt-24 pb-20 text-[#7A1B1B]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F2] px-4 py-2 text-[13px] font-bold text-[#181715] shadow-sm transition-transform hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>

          <span className="rounded-full bg-[#FFF0C2] px-3.5 py-1 font-mono-code text-[11px] font-bold text-[#7A1B1B]">
            IITM SLIDE-RULE SCALE (S=10 → E=4)
          </span>
        </div>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
          {/* Left Sticky Slide-Rule Dial */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="flex items-center gap-4">
              <DialyMascot look={look} size={105} />
              <div>
                <h1 className="font-display text-[44px] font-extrabold leading-[0.95] tracking-[-0.03em]">
                  CGPA Instrument.
                </h1>
                <p className="mt-1.5 text-[15px] font-medium text-[#7A1B1B]/85">
                  Tap S, A, or B to watch the engineering slide-rule digits roll.
                </p>
              </div>
            </div>

            <div className="relative mt-6 overflow-hidden rounded-[2.2rem] bg-[#FAF8F2] p-7 text-[#181715] shadow-[0_18px_40px_rgba(122,27,27,0.18)]">
              {/* Top Slide-Rule Ruler Ticks */}
              <div className="ruler-ticks absolute inset-x-0 top-0 h-3 opacity-60" aria-hidden />

              <div className="flex items-end justify-between gap-4 pt-1">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#8C8980]">
                      Projected CGPA
                    </p>
                    {stats.projectedCgpa >= 8.5 && (
                      <motion.span
                        key={sBurst}
                        initial={{ scale: 0.7 }}
                        animate={{ scale: 1 }}
                        className="inline-flex items-center gap-1 rounded-full bg-[#0E956A] px-2 py-0.5 font-mono-code text-[9.5px] font-bold text-[#FAF8F2]"
                      >
                        <Sparkles className="h-2.5 w-2.5" /> 8.5+ Club
                      </motion.span>
                    )}
                  </div>
                  <div className="mt-1 flex items-baseline gap-3">
                    <RollingNumber
                      value={stats.projectedCgpa.toFixed(2)}
                      className="font-display text-[68px] font-extrabold leading-none tracking-[-0.04em] text-[#7A1B1B]"
                    />
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono-code text-[12px] font-bold ${
                        stats.delta >= 0
                          ? 'bg-[#BBEFD9] text-[#0A3828]'
                          : 'bg-[#FFE1D8] text-[#7A1B1B]'
                      }`}
                    >
                      <TrendingUp className="h-3.5 w-3.5" />
                      {stats.delta >= 0 ? '+' : ''}
                      {stats.delta.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-mono-code text-[10.5px] font-bold uppercase text-[#8C8980]">
                    Sem SGPA
                  </p>
                  <RollingNumber
                    value={stats.semSgpa.toFixed(2)}
                    className="mt-1 font-display text-[32px] font-extrabold text-[#181715]"
                  />
                </div>
              </div>

              {/* Editable Base Inputs */}
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#181715]/10 pt-5">
                <label className="block rounded-2xl bg-[#F5F1E6] px-3.5 py-2.5">
                  <span className="font-mono-code text-[10px] font-bold uppercase text-[#8C8980]">
                    Current CGPA
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="10"
                    value={baseCgpa}
                    onChange={(e) => setBaseCgpa(parseFloat(e.target.value) || 0)}
                    className="mt-0.5 w-full bg-transparent font-mono-code text-[18px] font-bold text-[#181715] focus:outline-none"
                  />
                </label>
                <label className="block rounded-2xl bg-[#F5F1E6] px-3.5 py-2.5">
                  <span className="font-mono-code text-[10px] font-bold uppercase text-[#8C8980]">
                    Completed Credits
                  </span>
                  <input
                    type="number"
                    min="0"
                    max="250"
                    value={completedCredits}
                    onChange={(e) => setCompletedCredits(parseInt(e.target.value, 10) || 0)}
                    className="mt-0.5 w-full bg-transparent font-mono-code text-[18px] font-bold text-[#181715] focus:outline-none"
                  />
                </label>
              </div>

              {/* Target Slider + Ruler Ticks */}
              <div className="mt-5 border-t border-[#181715]/10 pt-4">
                <div className="flex items-center justify-between text-[13px] font-bold">
                  <span>Target CGPA: {targetCgpa.toFixed(2)}</span>
                  <span className="font-mono-code text-[#7A1B1B]">
                    Need {stats.neededSgpa > 10 ? '>10.0' : stats.neededSgpa.toFixed(2)} SGPA (18 cr)
                  </span>
                </div>
                <div className="mt-2.5">
                  <input
                    type="range"
                    min={7.5}
                    max={9.5}
                    step={0.05}
                    value={targetCgpa}
                    onChange={(e) => setTargetCgpa(parseFloat(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#EAE4D5] accent-[#D9381E]"
                  />
                  <div className="ruler-ticks mt-1.5 h-2 w-full opacity-55" aria-hidden />
                </div>
              </div>
            </div>
          </div>

          {/* Right Course Matrix */}
          <div className="rounded-[2.2rem] bg-[#FFF0C2] p-6 text-[#181715] sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
              <div>
                <h2 className="font-display text-[26px] font-extrabold">
                  Semester Course Matrix
                </h2>
                <p className="font-mono-code text-[12px] text-[#5C5A54]">
                  {stats.semCredits} active credits • Total {stats.totalCredits} / {STUDENT.targetDegreeCredits} B.Tech cr
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={addCourse}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#181715] px-4 py-2 text-[12.5px] font-bold text-[#FAF8F2] transition-transform hover:scale-105 active:scale-95"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Course
                </button>
                <button
                  onClick={() => {
                    setBaseCgpa(STUDENT.currentCgpa);
                    setCompletedCredits(STUDENT.completedCredits);
                    setCourses(INITIAL_SIM_COURSES);
                  }}
                  className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F2] px-3.5 py-2 font-mono-code text-[11.5px] font-bold text-[#181715]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="flex flex-col justify-between gap-3 rounded-[1.4rem] bg-[#FAF8F2] p-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <input
                        value={course.code}
                        onChange={(e) =>
                          setCourses((prev) =>
                            prev.map((c) => (c.id === course.id ? { ...c, code: e.target.value } : c))
                          )
                        }
                        className="w-24 rounded-full bg-[#F7B529] px-2.5 py-0.5 text-center font-mono-code text-[11.5px] font-bold text-[#7A1B1B] focus:outline-none"
                      />
                      <select
                        value={course.credits}
                        onChange={(e) =>
                          setCourses((prev) =>
                            prev.map((c) =>
                              c.id === course.id ? { ...c, credits: parseInt(e.target.value, 10) } : c
                            )
                          )
                        }
                        className="rounded-full bg-[#EAE4D5] px-2.5 py-0.5 font-mono-code text-[11px] font-bold text-[#181715] focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 9, 12].map((cr) => (
                          <option key={cr} value={cr}>
                            {cr} cr
                          </option>
                        ))}
                      </select>
                    </div>
                    <input
                      value={course.title}
                      onChange={(e) =>
                        setCourses((prev) =>
                          prev.map((c) => (c.id === course.id ? { ...c, title: e.target.value } : c))
                        )
                      }
                      className="mt-1.5 w-full bg-transparent font-display text-[18px] font-bold text-[#181715] focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-1.5">
                    {GRADES.map((g) => {
                      const selected = course.grade === g;
                      return (
                        <motion.button
                          key={g}
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.88 }}
                          onClick={() => {
                            if (g === 'S') setSBurst((b) => b + 1);
                            setCourses((prev) =>
                              prev.map((c) => (c.id === course.id ? { ...c, grade: g } : c))
                            );
                          }}
                          className={`h-9 w-9 rounded-full font-display text-[14px] font-extrabold transition-colors ${
                            selected
                              ? g === 'S'
                                ? 'bg-[#0E956A] text-[#FAF8F2]'
                                : g === 'A'
                                ? 'bg-[#3046D1] text-[#FAF8F2]'
                                : 'bg-[#D9381E] text-[#FAF8F2]'
                              : 'bg-[#EAE4D5] text-[#181715] hover:bg-[#DFD8C6]'
                          }`}
                        >
                          {g}
                        </motion.button>
                      );
                    })}

                    <button
                      onClick={() => setCourses((prev) => prev.filter((c) => c.id !== course.id))}
                      title="Remove course"
                      className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFE1D8] text-[#7A1B1B] hover:bg-[#FFC7B8]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
