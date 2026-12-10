import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, RotateCcw, Trash2, TrendingUp } from 'lucide-react';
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
    <div className="min-h-screen bg-[#FDCB40] pt-24 pb-20 text-[#AE0C36]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full bg-[#FAF7EE] px-4 py-2 text-[13px] font-bold text-[#161614] shadow-sm transition-transform hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>

          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#FFF2B7] px-3.5 py-1 font-mono-code text-[11px] font-bold text-[#AE0C36]">
              IITM 10-POINT SCALE (S=10 → E=4)
            </span>
          </div>
        </div>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
          {/* Left Sticky Dial */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="flex items-center gap-4">
              <DialyMascot look={look} size={105} />
              <div>
                <h1 className="font-display text-[44px] font-extrabold leading-[0.95] tracking-[-0.03em]">
                  CGPA Instrument.
                </h1>
                <p className="mt-1.5 text-[15px] font-medium text-[#AE0C36]/85">
                  Dial your expected grades and watch digits roll live.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-[2.2rem] bg-[#FAF7EE] p-7 text-[#161614] shadow-[0_18px_40px_rgba(174,12,54,0.18)]">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#8C8980]">
                    Projected CGPA
                  </p>
                  <div className="mt-1 flex items-baseline gap-3">
                    <RollingNumber
                      value={stats.projectedCgpa.toFixed(2)}
                      className="font-display text-[68px] font-extrabold leading-none tracking-[-0.04em] text-[#AE0C36]"
                    />
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono-code text-[12px] font-bold ${
                        stats.delta >= 0
                          ? 'bg-[#A7EB98] text-[#163F10]'
                          : 'bg-[#FFCCCD] text-[#AE0C36]'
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
                    className="mt-1 font-display text-[32px] font-extrabold text-[#161614]"
                  />
                </div>
              </div>

              {/* Editable Base Inputs */}
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#161614]/10 pt-5">
                <label className="block rounded-2xl bg-[#F3EFE0] px-3.5 py-2.5">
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
                    className="mt-0.5 w-full bg-transparent font-mono-code text-[18px] font-bold text-[#161614] focus:outline-none"
                  />
                </label>
                <label className="block rounded-2xl bg-[#F3EFE0] px-3.5 py-2.5">
                  <span className="font-mono-code text-[10px] font-bold uppercase text-[#8C8980]">
                    Completed Credits
                  </span>
                  <input
                    type="number"
                    min="0"
                    max="250"
                    value={completedCredits}
                    onChange={(e) => setCompletedCredits(parseInt(e.target.value, 10) || 0)}
                    className="mt-0.5 w-full bg-transparent font-mono-code text-[18px] font-bold text-[#161614] focus:outline-none"
                  />
                </label>
              </div>

              {/* Target Slider */}
              <div className="mt-5 border-t border-[#161614]/10 pt-4">
                <div className="flex items-center justify-between text-[13px] font-bold">
                  <span>Target CGPA: {targetCgpa.toFixed(2)}</span>
                  <span className="font-mono-code text-[#AE0C36]">
                    Need {stats.neededSgpa > 10 ? '>10.0' : stats.neededSgpa.toFixed(2)} SGPA (18 cr)
                  </span>
                </div>
                <input
                  type="range"
                  min={7.5}
                  max={9.5}
                  step={0.05}
                  value={targetCgpa}
                  onChange={(e) => setTargetCgpa(parseFloat(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#EFECE5] accent-[#FD4401]"
                />
              </div>
            </div>
          </div>

          {/* Right Course Matrix */}
          <div className="rounded-[2.2rem] bg-[#FFF2B7] p-6 text-[#161614] sm:p-8 lg:col-span-7">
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
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#161614] px-4 py-2 text-[12.5px] font-bold text-[#FAF7EE] transition-transform hover:scale-105 active:scale-95"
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
                  className="inline-flex items-center gap-1 rounded-full bg-[#FAF7EE] px-3.5 py-2 font-mono-code text-[11.5px] font-bold text-[#161614]"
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
                  className="flex flex-col justify-between gap-3 rounded-[1.4rem] bg-[#FAF7EE] p-4 sm:flex-row sm:items-center"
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
                        className="w-24 rounded-full bg-[#FDCB40] px-2.5 py-0.5 text-center font-mono-code text-[11.5px] font-bold text-[#AE0C36] focus:outline-none"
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
                        className="rounded-full bg-[#EFECE5] px-2.5 py-0.5 font-mono-code text-[11px] font-bold text-[#161614] focus:outline-none"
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
                      className="mt-1.5 w-full bg-transparent font-display text-[18px] font-bold text-[#161614] focus:outline-none"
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
                          onClick={() =>
                            setCourses((prev) =>
                              prev.map((c) => (c.id === course.id ? { ...c, grade: g } : c))
                            )
                          }
                          className={`h-9 w-9 rounded-full font-display text-[14px] font-extrabold transition-colors ${
                            selected
                              ? g === 'S'
                                ? 'bg-[#00B351] text-[#FAF7EE]'
                                : g === 'A'
                                ? 'bg-[#2668FD] text-[#FAF7EE]'
                                : 'bg-[#FD4401] text-[#FAF7EE]'
                              : 'bg-[#EFECE5] text-[#161614] hover:bg-[#E2DFD7]'
                          }`}
                        >
                          {g}
                        </motion.button>
                      );
                    })}

                    <button
                      onClick={() => setCourses((prev) => prev.filter((c) => c.id !== course.id))}
                      title="Remove course"
                      className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFCCCD]/70 text-[#AE0C36] hover:bg-[#FFCCCD]"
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

