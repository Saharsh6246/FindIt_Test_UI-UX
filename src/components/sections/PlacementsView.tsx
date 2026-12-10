import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Circle, FolderKanban } from 'lucide-react';
import { PLACEMENT_TRACKS } from '../../data/mockData';
import { ArchTwinsMascot, useMouseLook } from '../FindItCharacters';

interface PlacementsViewProps {
  onBackHome: () => void;
  onOpenNotice: (title: string, detail: string) => void;
}

export function PlacementsView({ onBackHome, onOpenNotice }: PlacementsViewProps) {
  const [track, setTrack] = useState<'Non-Core' | 'Core'>('Non-Core');
  const [checkedTopics, setCheckedTopics] = useState<Record<string, boolean>>({});
  const look = useMouseLook();

  const items = PLACEMENT_TRACKS.filter((p) => p.track === track);

  return (
    <div className="min-h-screen bg-[#F780D4] pt-24 pb-20 text-[#5D2B75]">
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

          {/* Non-Core / Core Spring Toggle */}
          <div className="inline-flex rounded-full bg-[#5D2B75]/20 p-1">
            {(['Non-Core', 'Core'] as const).map((t) => {
              const active = track === t;
              return (
                <button
                  key={t}
                  onClick={() => setTrack(t)}
                  className={`relative rounded-full px-5 py-1.5 text-[13px] font-bold transition-colors ${
                    active ? 'text-[#5D2B75]' : 'text-[#FAF7EE]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="placements-view-toggle"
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

        {/* Hero Row */}
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="inline-block rounded-full bg-[#F5CBFF] px-3.5 py-1 font-mono-code text-[11px] font-bold uppercase tracking-widest">
              {track} Track • Curated by IITM Seniors
            </span>
            <h1 className="mt-4 font-display text-[46px] font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-[64px]">
              Placements & Internships.
            </h1>
            <p className="mt-3 max-w-[560px] text-[17px] font-medium text-[#5D2B75]/85">
              Preview what’s inside each Drive folder and check off prep topics as you go.
            </p>
          </div>
          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <ArchTwinsMascot look={look} size={130} />
          </div>
        </div>

        {/* Track Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -5 }}
              className="flex flex-col justify-between rounded-[2rem] bg-[#FAF7EE] p-6 text-[#161614] shadow-[0_14px_32px_rgba(93,43,117,0.16)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5CBFF] px-3 py-1 font-mono-code text-[11px] font-bold text-[#5D2B75]">
                    <FolderKanban className="h-3.5 w-3.5" />
                    {item.filesCount} files • Updated {item.updatedAgo}
                  </span>

                  <button
                    onClick={() => onOpenNotice(`${item.title} (${item.track})`, item.highlightNote)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#161614] px-3.5 py-1.5 text-[12px] font-bold text-[#FAF7EE] transition-transform hover:scale-105 active:scale-95"
                  >
                    Open Drive
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <h2 className="mt-4 font-display text-[26px] font-extrabold leading-tight">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-[13.5px] text-[#5C5A54]">{item.highlightNote}</p>

                {/* Interactive Checklist Pills */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.topics.map((topic) => {
                    const key = `${item.id}-${topic}`;
                    const done = !!checkedTopics[key];
                    return (
                      <button
                        key={topic}
                        onClick={() =>
                          setCheckedTopics((prev) => ({ ...prev, [key]: !prev[key] }))
                        }
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono-code text-[11px] font-bold transition-all active:scale-95 ${
                          done
                            ? 'bg-[#00B351] text-[#FAF7EE]'
                            : 'bg-[#EFECE5] text-[#161614] hover:bg-[#E2DFD7]'
                        }`}
                      >
                        {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5 opacity-50" />}
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

