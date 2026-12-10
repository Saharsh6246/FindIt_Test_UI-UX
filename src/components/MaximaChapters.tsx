import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bell,
  Check,
  MapPin,
  MessageSquareText,
  Pin,
  RotateCcw,
  TrendingUp,
} from 'lucide-react';
import {
  ALL_DEPARTMENTS,
  CAMPUS_EVENTS,
  CE_SEMESTER_RESOURCES,
  ELECTIVE_COURSES,
  GRADE_POINTS,
  INITIAL_SIM_COURSES,
  PLACEMENT_TRACKS,
  STUDENT,
  WEEK_DAYS,
  type ElectiveCourse,
  type SemesterCourse,
} from '../data/mockData';
import { BounceButton } from './BounceButton';
import { RollingNumber } from './RollingNumber';

interface ChaptersProps {
  onSelectCourse: (course: ElectiveCourse) => void;
  onOpenNotice: (title: string, detail: string) => void;
  onOpenCommand: () => void;
}

const ELECTIVE_FILTERS = ['All', 'Chill Grading', 'Low Attendance', 'HS Slot'] as const;
type ElectiveFilter = (typeof ELECTIVE_FILTERS)[number];
const GRADES: SemesterCourse['grade'][] = ['S', 'A', 'B', 'C', 'D'];
type SemKey = 'Sem 3' | 'Sem 4' | 'Sem 5';

export function MaximaChapters({
  onSelectCourse,
  onOpenNotice,
  onOpenCommand,
}: ChaptersProps) {
  // Electives state
  const [electiveFilter, setElectiveFilter] = useState<ElectiveFilter>('All');
  const filteredElectives = ELECTIVE_COURSES.filter((course) => {
    if (electiveFilter === 'All') return true;
    if (electiveFilter === 'Chill Grading') return course.gradingScore >= 4.0;
    if (electiveFilter === 'Low Attendance') return course.attendanceStrictness === 'Low';
    if (electiveFilter === 'HS Slot') return course.category === 'HS';
    return true;
  });

  // CGPA state
  const [simCourses, setSimCourses] = useState<SemesterCourse[]>(INITIAL_SIM_COURSES);
  const [targetCgpa, setTargetCgpa] = useState<number>(8.5);
  const gpaStats = useMemo(() => {
    const semCredits = simCourses.reduce((acc, c) => acc + c.credits, 0);
    const semPoints = simCourses.reduce((acc, c) => acc + c.credits * GRADE_POINTS[c.grade], 0);
    const semSgpa = semCredits > 0 ? semPoints / semCredits : 0;
    const totalPoints = STUDENT.currentCgpa * STUDENT.completedCredits + semPoints;
    const totalCredits = STUDENT.completedCredits + semCredits;
    const projectedCgpa = totalCredits > 0 ? totalPoints / totalCredits : STUDENT.currentCgpa;
    const delta = projectedCgpa - STUDENT.currentCgpa;
    const nextSemCredits = 18;
    const neededSgpa =
      (targetCgpa * (STUDENT.completedCredits + nextSemCredits) -
        STUDENT.currentCgpa * STUDENT.completedCredits) /
      nextSemCredits;
    return { semCredits, semSgpa, projectedCgpa, delta, totalCredits, neededSgpa };
  }, [simCourses, targetCgpa]);

  // CE Vault & Placements state
  const [sem, setSem] = useState<SemKey>('Sem 5');
  const [placementTrack, setPlacementTrack] = useState<'Non-Core' | 'Core'>('Non-Core');
  const visiblePlacements = PLACEMENT_TRACKS.filter((p) => p.track === placementTrack);

  // Events state
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [remindedIds, setRemindedIds] = useState<Record<string, boolean>>({});
  const visibleEvents = selectedDay
    ? CAMPUS_EVENTS.filter((ev) => ev.dayNumber === selectedDay)
    : CAMPUS_EVENTS.slice(0, 4);

  return (
    <>
      {/* =====================================================================
          CHAPTER 2: ELECTIVE REVIEWS — ELECTRIC COBALT (#2668FD) & SKY (#CFF2F1)
         ===================================================================== */}
      <section
        id="electives-section"
        className="relative overflow-hidden rounded-t-[2.6rem] bg-[#2668FD] py-20 text-[#FAF7EE] sm:rounded-t-[3.5rem] sm:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Left Editorial Pitch */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <span className="inline-block rounded-full bg-[#CFF2F1] px-3.5 py-1 font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#161614]">
                01 • 333 Reviews Indexed
              </span>
              <h2 className="mt-5 font-display text-[44px] font-extrabold leading-[0.96] tracking-[-0.03em] sm:text-[58px]">
                Electives, without the rumor mill.
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-[#EEF9F8]/90">
                Real grading harshness, workload meters, and professor breakdowns written by IITM seniors. Click any card to slide open the full critique drawer.
              </p>

              {/* Elastic Filter Pills */}
              <div className="mt-7 flex flex-wrap gap-2">
                {ELECTIVE_FILTERS.map((f) => {
                  const active = electiveFilter === f;
                  return (
                    <motion.button
                      key={f}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => setElectiveFilter(f)}
                      className={`rounded-full px-4 py-2 text-[13px] font-bold transition-colors ${
                        active
                          ? 'bg-[#FDCB40] text-[#AE0C36] shadow-[0_5px_0_rgba(22,22,20,0.18)]'
                          : 'bg-white/15 text-[#FAF7EE] hover:bg-white/25'
                      }`}
                    >
                      {f}
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-8">
                <BounceButton
                  onClick={() =>
                    onOpenNotice(
                      'Submit an Elective Review',
                      'Opens a quick 3-step critique form with grading & workload sliders.'
                    )
                  }
                  bg="#FAF7EE"
                  text="#161614"
                  circleBg="#FD4401"
                  circleText="#FAF7EE"
                >
                  Write a Review
                </BounceButton>
              </div>
            </div>

            {/* Right Bold Sculptural Course Deck */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {filteredElectives.map((course, idx) => (
                <motion.button
                  key={course.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -6, rotate: idx % 2 === 0 ? -1 : 1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  onClick={() => onSelectCourse(course)}
                  className="group flex flex-col justify-between rounded-[2rem] bg-[#FAF7EE] p-6 text-left text-[#161614] shadow-[0_14px_34px_rgba(14,25,65,0.22)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#CFF2F1] px-3 py-1 font-mono-code text-[11.5px] font-bold text-[#161614]">
                        {course.code} • {course.slot}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#161614] text-[#FAF7EE] transition-transform group-hover:rotate-45 group-hover:bg-[#FD4401]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-[25px] font-extrabold leading-[1.08] tracking-[-0.02em] group-hover:text-[#2668FD] transition-colors">
                      {course.title}
                    </h3>
                    <p className="mt-1.5 font-mono-code text-[12px] font-semibold text-[#5C5A54]">
                      Prof. {course.prof}
                    </p>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-[#5C5A54]">
                      {course.summary}
                    </p>
                  </div>

                  {/* Color-coded pill metrics */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#161614]/10 pt-4">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono-code text-[11px] font-bold ${
                          course.gradingScore >= 4.2
                            ? 'bg-[#A7EB98] text-[#163F10]'
                            : course.gradingScore >= 3.3
                            ? 'bg-[#FFF2B7] text-[#AE0C36]'
                            : 'bg-[#FFCCCD] text-[#AE0C36]'
                        }`}
                      >
                        Grading {course.gradingScore.toFixed(1)}/5
                      </span>
                      <span className="rounded-full bg-[#EFECE5] px-2.5 py-0.5 font-mono-code text-[11px] font-bold text-[#161614]">
                        {course.attendanceStrictness} Att.
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 font-mono-code text-[11.5px] font-bold text-[#2668FD]">
                      <MessageSquareText className="h-3.5 w-3.5" />
                      {course.reviewCount}
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 3: TACTILE CGPA INSTRUMENT — SUNSHINE YELLOW (#FDCB40)
         ===================================================================== */}
      <section
        id="cgpa-section"
        className="relative -mt-8 overflow-hidden rounded-t-[2.6rem] bg-[#FDCB40] py-20 text-[#AE0C36] sm:rounded-t-[3.5rem] sm:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left: Giant Odometer Readout + Target Slider */}
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-[#FFF2B7] px-3.5 py-1 font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#AE0C36]">
                02 • Interactive GPA Dial
              </span>
              <h2 className="mt-4 font-display text-[42px] font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-[54px]">
                Play with your grades before results drop.
              </h2>

              {/* Giant Cream Instrument Display */}
              <div className="mt-7 rounded-[2.2rem] bg-[#FAF7EE] p-7 text-[#161614] shadow-[0_16px_38px_rgba(174,12,54,0.16)]">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#8C8980]">
                      Projected CGPA
                    </p>
                    <div className="mt-1 flex items-baseline gap-3">
                      <RollingNumber
                        value={gpaStats.projectedCgpa.toFixed(2)}
                        className="font-display text-[64px] font-extrabold leading-none tracking-[-0.04em] text-[#AE0C36]"
                      />
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono-code text-[12px] font-bold ${
                          gpaStats.delta >= 0
                            ? 'bg-[#A7EB98] text-[#163F10]'
                            : 'bg-[#FFCCCD] text-[#AE0C36]'
                        }`}
                      >
                        <TrendingUp className="h-3.5 w-3.5" />
                        {gpaStats.delta >= 0 ? '+' : ''}
                        {gpaStats.delta.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-mono-code text-[10.5px] font-bold uppercase tracking-wider text-[#8C8980]">
                      Sem SGPA
                    </p>
                    <RollingNumber
                      value={gpaStats.semSgpa.toFixed(2)}
                      className="mt-1 font-display text-[30px] font-extrabold text-[#161614]"
                    />
                  </div>
                </div>

                {/* Target Slider */}
                <div className="mt-6 border-t border-[#161614]/10 pt-4">
                  <div className="flex items-center justify-between text-[13px] font-bold">
                    <span>Target CGPA: {targetCgpa.toFixed(2)}</span>
                    <span className="font-mono-code text-[#AE0C36]">
                      Need {gpaStats.neededSgpa > 10 ? '>10.0' : gpaStats.neededSgpa.toFixed(2)} SGPA (18 cr)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={8.0}
                    max={9.2}
                    step={0.05}
                    value={targetCgpa}
                    onChange={(e) => setTargetCgpa(parseFloat(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#EFECE5] accent-[#FD4401]"
                  />
                </div>
              </div>
            </div>

            {/* Right: Chunky Tactile S / A / B / C / D Pads */}
            <div className="lg:col-span-7">
              <div className="rounded-[2.2rem] bg-[#FFF2B7] p-6 text-[#161614] sm:p-8">
                <div className="flex items-center justify-between pb-4">
                  <div>
                    <p className="font-display text-[22px] font-extrabold">
                      Current Semester Simulation
                    </p>
                    <p className="font-mono-code text-[11.5px] text-[#5C5A54]">
                      Base {STUDENT.currentCgpa.toFixed(2)} across {STUDENT.completedCredits} credits • {gpaStats.semCredits} cr active
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ rotate: -18, scale: 1.06 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSimCourses(INITIAL_SIM_COURSES)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7EE] px-3.5 py-2 font-mono-code text-[11.5px] font-bold text-[#161614] shadow-xs"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </motion.button>
                </div>

                <div className="space-y-3">
                  {simCourses.map((course) => (
                    <div
                      key={course.id}
                      className="flex flex-col justify-between gap-3 rounded-[1.4rem] bg-[#FAF7EE] p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-[#FDCB40] px-2.5 py-0.5 font-mono-code text-[11px] font-bold text-[#AE0C36]">
                            {course.code}
                          </span>
                          <span className="font-mono-code text-[11px] font-semibold text-[#8C8980]">
                            {course.credits} credits
                          </span>
                        </div>
                        <p className="mt-1 font-display text-[18px] font-bold text-[#161614]">
                          {course.title}
                        </p>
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
                                setSimCourses((prev) =>
                                  prev.map((c) => (c.id === course.id ? { ...c, grade: g } : c))
                                )
                              }
                              className={`h-10 w-10 rounded-full font-display text-[15px] font-extrabold transition-colors ${
                                selected
                                  ? g === 'S'
                                    ? 'bg-[#00B351] text-[#FAF7EE] shadow-[0_4px_0_#163F10]'
                                    : g === 'A'
                                    ? 'bg-[#2668FD] text-[#FAF7EE] shadow-[0_4px_0_#133482]'
                                    : 'bg-[#FD4401] text-[#FAF7EE] shadow-[0_4px_0_#8E2400]'
                                  : 'bg-[#EFECE5] text-[#161614] hover:bg-[#E2DFD7]'
                              }`}
                            >
                              {g}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 4: CE BRANCH VAULT (GREEN) & PLACEMENTS (PINK) SPLIT WORLDS
         ===================================================================== */}
      <section
        id="vault-section"
        className="relative -mt-8 overflow-hidden rounded-t-[2.6rem] bg-[#F3EFE0] py-20 sm:rounded-t-[3.5rem] sm:py-24"
      >
        <div className="mx-auto grid max-w-[1380px] gap-6 px-5 sm:px-8 lg:grid-cols-12">
          {/* Left World: Lush Green — Civil Engineering Pinned Vault */}
          <div className="rounded-[2.4rem] bg-[#00B351] p-7 text-[#163F10] sm:p-9 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A7EB98] px-3.5 py-1 font-mono-code text-[11px] font-bold uppercase tracking-wider">
                <Pin className="h-3 w-3" />
                Pinned for {STUDENT.rollNo}
              </span>
              <span className="rounded-full bg-[#163F10] px-3 py-1 font-mono-code text-[11px] font-bold text-[#FAF7EE]">
                CE • CV
              </span>
            </div>

            <h2 className="mt-4 font-display text-[36px] font-extrabold leading-[1.0] tracking-[-0.03em] text-[#FAF7EE] sm:text-[44px]">
              Civil Engineering Vault.
            </h2>

            {/* Semester Pills */}
            <div className="mt-5 inline-flex gap-1.5 rounded-full bg-[#163F10]/20 p-1">
              {(['Sem 3', 'Sem 4', 'Sem 5'] as SemKey[]).map((key) => {
                const active = sem === key;
                return (
                  <button
                    key={key}
                    onClick={() => setSem(key)}
                    className={`relative rounded-full px-4 py-1.5 font-mono-code text-[12px] font-bold transition-colors ${
                      active ? 'text-[#163F10]' : 'text-[#FAF7EE] hover:bg-white/10'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="maxima-ce-sem"
                        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[#FAF7EE]"
                      />
                    )}
                    <span className="relative z-10">{key}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 space-y-3">
              {CE_SEMESTER_RESOURCES[sem].map((res) => (
                <motion.button
                  key={res.id}
                  whileHover={{ x: 4, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() =>
                    onOpenNotice(
                      `${res.code} — ${res.title}`,
                      `Opening ${res.filesCount} ${res.type} files for Civil Engineering (${sem}).`
                    )
                  }
                  className="flex w-full items-center justify-between rounded-[1.4rem] bg-[#FAF7EE] px-4 py-3.5 text-left text-[#161614] shadow-sm"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-code text-[12px] font-bold text-[#00B351]">
                        {res.code}
                      </span>
                      <span className="rounded-full bg-[#A7EB98] px-2 py-0.5 font-mono-code text-[10px] font-bold text-[#163F10]">
                        {res.type}
                      </span>
                    </div>
                    <p className="mt-0.5 font-display text-[17px] font-bold">{res.title}</p>
                  </div>
                  <span className="flex items-center gap-1 font-mono-code text-[12px] font-bold text-[#161614]">
                    {res.filesCount}
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </motion.button>
              ))}
            </div>

            {/* All Branches Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-mono-code text-[11px] font-bold uppercase text-[#FAF7EE]/85">
                Other depts:
              </span>
              {ALL_DEPARTMENTS.slice(1, 7).map((d) => (
                <button
                  key={d.code}
                  onClick={() => onOpenNotice(`${d.name} (${d.courses})`, 'Opening branch resource folder.')}
                  className="rounded-full bg-[#A7EB98] px-2.5 py-0.5 font-mono-code text-[11px] font-bold text-[#163F10] transition-transform hover:scale-105"
                >
                  {d.code}
                </button>
              ))}
            </div>
          </div>

          {/* Right World: Playful Pink — Placements & Internships */}
          <div className="rounded-[2.4rem] bg-[#F780D4] p-7 text-[#5D2B75] sm:p-9 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-[#F5CBFF] px-3.5 py-1 font-mono-code text-[11px] font-bold uppercase tracking-wider">
                03 • Placements & Interns
              </span>

              <div className="inline-flex rounded-full bg-[#5D2B75]/15 p-1">
                {(['Non-Core', 'Core'] as const).map((t) => {
                  const active = placementTrack === t;
                  return (
                    <button
                      key={t}
                      onClick={() => setPlacementTrack(t)}
                      className={`relative rounded-full px-3.5 py-1 text-[12px] font-bold transition-colors ${
                        active ? 'text-[#5D2B75]' : 'text-[#FAF7EE]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="maxima-place-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#FAF7EE]"
                        />
                      )}
                      <span className="relative z-10">{t}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <h2 className="mt-4 font-display text-[36px] font-extrabold leading-[1.0] tracking-[-0.03em] text-[#5D2B75] sm:text-[44px]">
              Senior prep decks, unpacked.
            </h2>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {visiblePlacements.map((track, i) => (
                <motion.button
                  key={track.id}
                  whileHover={{ y: -4, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenNotice(`${track.title} (${track.track})`, track.highlightNote)}
                  className="flex flex-col justify-between rounded-[1.5rem] bg-[#FAF7EE] p-4 text-left text-[#161614] shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#F5CBFF] px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-[#5D2B75]">
                        {track.filesCount} files
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#5D2B75]" />
                    </div>
                    <p className="mt-2.5 font-display text-[19px] font-extrabold leading-tight">
                      {track.title}
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {track.topics.slice(0, 2).map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full bg-[#EFECE5] px-2 py-0.5 font-mono-code text-[10px] text-[#5C5A54]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 5: CAMPUS EVENTS — TURQUOISE (#2CD1D0) & CREAM TICKETS
         ===================================================================== */}
      <section
        id="events-section"
        className="relative overflow-hidden rounded-t-[2.6rem] bg-[#2CD1D0] py-20 text-[#161614] sm:rounded-t-[3.5rem] sm:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#B9ECEA] px-3.5 py-1 font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#4A2CD6]">
                04 • Insti Calendar
              </span>
              <h2 className="mt-4 font-display text-[42px] font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-[54px]">
                What’s happening around Gajendra Circle.
              </h2>
            </div>

            {/* 7-Day Interactive Strip */}
            <div className="flex items-center gap-1.5 rounded-full bg-[#FAF7EE] p-1.5 shadow-sm">
              {WEEK_DAYS.map((day) => {
                const selected = selectedDay === day.dayNumber;
                return (
                  <button
                    key={day.dayNumber}
                    onClick={() => setSelectedDay(selected ? null : day.dayNumber)}
                    className={`flex h-12 w-11 flex-col items-center justify-center rounded-full font-mono-code transition-all active:scale-90 ${
                      selected
                        ? 'bg-[#4A2CD6] text-[#FAF7EE]'
                        : day.dayNumber === 10
                        ? 'bg-[#FDCB40] text-[#AE0C36]'
                        : 'text-[#161614] hover:bg-[#EFECE5]'
                    }`}
                  >
                    <span className="text-[9px] font-bold opacity-75">{day.label}</span>
                    <span className="text-[12.5px] font-extrabold">{day.dayNumber}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Event Tickets */}
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {visibleEvents.length === 0 ? (
              <div className="col-span-full rounded-[2rem] bg-[#FAF7EE] p-10 text-center">
                <p className="font-display text-[22px] font-bold">
                  Quiet day on Dec {selectedDay} — nothing logged yet.
                </p>
                <button
                  onClick={() => setSelectedDay(null)}
                  className="mt-3 rounded-full bg-[#161614] px-4 py-2 text-[13px] font-bold text-[#FAF7EE]"
                >
                  Show all this week
                </button>
              </div>
            ) : (
              visibleEvents.map((ev) => {
                const reminded = !!remindedIds[ev.id];
                return (
                  <motion.div
                    key={ev.id}
                    whileHover={{ y: -5 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="flex flex-col justify-between rounded-[1.8rem] bg-[#FAF7EE] p-5 shadow-[0_12px_28px_rgba(16,64,64,0.12)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-bold uppercase ${
                            ev.isUrgent
                              ? 'bg-[#FD4401] text-[#FAF7EE]'
                              : 'bg-[#B9ECEA] text-[#161614]'
                          }`}
                        >
                          {ev.category}
                        </span>
                        <span className="font-mono-code text-[11px] font-bold text-[#5C5A54]">
                          {ev.dayLabel}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-[21px] font-extrabold leading-tight">
                        {ev.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] text-[#5C5A54]">{ev.subtitle}</p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#161614]/10 pt-3.5">
                      <span className="inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold text-[#5C5A54]">
                        <MapPin className="h-3.5 w-3.5 text-[#4A2CD6]" />
                        {ev.venue}
                      </span>

                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() =>
                          setRemindedIds((prev) => ({ ...prev, [ev.id]: !prev[ev.id] }))
                        }
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono-code text-[11px] font-bold transition-colors ${
                          reminded
                            ? 'bg-[#00B351] text-[#FAF7EE]'
                            : 'bg-[#EFECE5] text-[#161614] hover:bg-[#161614] hover:text-[#FAF7EE]'
                        }`}
                      >
                        {reminded ? <Check className="h-3 w-3" /> : <Bell className="h-3 w-3" />}
                        {reminded ? 'Added' : 'Remind'}
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 6: MAXIMA-INSPIRED BOLD CURTAIN FOOTER
         ===================================================================== */}
      <footer className="-mt-8 rounded-t-[2.6rem] bg-[#161614] pt-16 pb-12 text-[#FAF7EE] sm:rounded-t-[3.5rem]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-12 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#FDCB40] px-3 py-1 font-mono-code text-[11px] font-bold text-[#AE0C36]">
                BUILT FOR IIT MADRAS
              </span>
              <h2 className="mt-4 font-display text-[48px] font-extrabold leading-[0.92] tracking-[-0.04em] sm:text-[76px]">
                FindIt<span className="text-[#FD4401]">.</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <BounceButton
                onClick={onOpenCommand}
                bg="#FAF7EE"
                text="#161614"
                circleBg="#2668FD"
                circleText="#FAF7EE"
              >
                Search Everything (⌘K)
              </BounceButton>
              <BounceButton
                onClick={() =>
                  onOpenNotice('Share Feedback', 'Bug reports & ideas go straight to the FindIt Admin Panel.')
                }
                bg="#2C2B27"
                text="#FAF7EE"
                circleBg="#00B351"
                circleText="#FAF7EE"
              >
                Share Feedback
              </BounceButton>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 font-mono-code text-[11.5px] text-white/55 sm:flex-row">
            <span>© 2026 FindIt IITM • Signed in as {STUDENT.name} ({STUDENT.rollNo})</span>
            <span>Wheel-driven editorial prototype</span>
          </div>
        </div>
      </footer>
    </>
  );
}

