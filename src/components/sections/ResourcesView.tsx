import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, FileText, Pin } from 'lucide-react';
import { ALL_DEPARTMENTS, CE_SEMESTER_RESOURCES, STUDENT } from '../../data/mockData';
import { StructyMascot, useMouseLook } from '../FindItCharacters';

interface ResourcesViewProps {
  onBackHome: () => void;
  onOpenNotice: (title: string, detail: string) => void;
}

type SemKey = 'Sem 3' | 'Sem 4' | 'Sem 5';

export function ResourcesView({ onBackHome, onOpenNotice }: ResourcesViewProps) {
  const [sem, setSem] = useState<SemKey>('Sem 5');
  const [selectedDept, setSelectedDept] = useState(ALL_DEPARTMENTS[0]);
  const look = useMouseLook();

  return (
    <div className="min-h-screen bg-[#00B351] pt-24 pb-20 text-[#163F10]">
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

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A7EB98] px-4 py-1.5 font-mono-code text-[11px] font-bold uppercase tracking-wider">
            <Pin className="h-3.5 w-3.5" />
            Auto-Pinned for {STUDENT.rollNo}
          </span>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <h1 className="font-display text-[46px] font-extrabold leading-[0.95] tracking-[-0.035em] text-[#FAF7EE] sm:text-[64px]">
            Department Resources.
          </h1>
          <StructyMascot look={look} size={115} />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Featured Pinned Branch Card */}
          <div className="rounded-[2.4rem] bg-[#FAF7EE] p-7 text-[#161614] shadow-[0_16px_38px_rgba(22,63,16,0.2)] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="rounded-full bg-[#A7EB98] px-3 py-1 font-mono-code text-[11px] font-bold text-[#163F10]">
                  {selectedDept.code} • {selectedDept.courses}
                </span>
                <h2 className="mt-2 font-display text-[32px] font-extrabold leading-tight">
                  {selectedDept.name}
                </h2>
              </div>

              <div className="inline-flex rounded-full bg-[#EFECE5] p-1">
                {(['Sem 3', 'Sem 4', 'Sem 5'] as SemKey[]).map((key) => {
                  const active = sem === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setSem(key)}
                      className={`relative rounded-full px-3.5 py-1.5 font-mono-code text-[12px] font-bold transition-colors ${
                        active ? 'text-[#FAF7EE]' : 'text-[#161614]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="res-view-sem"
                          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#161614]"
                        />
                      )}
                      <span className="relative z-10">{key}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {CE_SEMESTER_RESOURCES[sem].map((res) => (
                <motion.button
                  key={res.id}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() =>
                    onOpenNotice(
                      `${res.code} — ${res.title}`,
                      `Opening ${res.filesCount} ${res.type} files inside ${selectedDept.name} (${sem}).`
                    )
                  }
                  className="flex w-full items-center justify-between rounded-[1.4rem] bg-[#F3EFE0] px-5 py-4 text-left transition-colors hover:bg-[#EFECE5]"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A7EB98] text-[#163F10]">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono-code text-[12px] font-bold text-[#00B351]">
                          {res.code}
                        </span>
                        <span className="rounded-full bg-[#FAF7EE] px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-[#161614]">
                          {res.type}
                        </span>
                      </div>
                      <p className="mt-0.5 font-display text-[19px] font-bold">{res.title}</p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 font-mono-code text-[12px] font-bold">
                    {res.filesCount} files
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Interactive Branch Directory */}
          <div className="rounded-[2.4rem] bg-[#A7EB98] p-7 text-[#163F10] lg:col-span-5">
            <h3 className="font-display text-[26px] font-extrabold">All Branches</h3>
            <p className="mt-1 text-[13.5px] font-medium">
              Tap any department to preview its semester vault.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {ALL_DEPARTMENTS.map((dept) => {
                const active = selectedDept.code === dept.code;
                return (
                  <button
                    key={dept.code}
                    onClick={() => setSelectedDept(dept)}
                    className={`rounded-[1.2rem] p-3.5 text-left transition-all active:scale-95 ${
                      active
                        ? 'bg-[#161614] text-[#FAF7EE] shadow-md'
                        : 'bg-[#FAF7EE]/85 text-[#161614] hover:bg-[#FAF7EE]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-code text-[12px] font-extrabold">{dept.code}</span>
                      {dept.pinned && (
                        <span className="rounded-full bg-[#FDCB40] px-2 py-0.5 font-mono-code text-[9px] font-bold text-[#AE0C36]">
                          YOU
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-display text-[16px] font-bold leading-tight">
                      {dept.name}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
