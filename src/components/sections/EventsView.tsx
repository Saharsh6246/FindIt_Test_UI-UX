import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Bell, Check, MapPin, Plus } from 'lucide-react';
import { CAMPUS_EVENTS, WEEK_DAYS, type CampusEvent } from '../../data/mockData';
import { CloudyMascot, FindyMascot, useMouseLook } from '../FindItCharacters';

interface EventsViewProps {
  onBackHome: () => void;
}

const CATEGORIES = ['All', 'Campus Life', 'Deadline', 'CFI & Tech', 'Clubs'] as const;

export function EventsView({ onBackHome }: EventsViewProps) {
  const [events, setEvents] = useState<CampusEvent[]>(CAMPUS_EVENTS);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [remindedIds, setRemindedIds] = useState<Record<string, boolean>>({});
  const [adding, setAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newVenue, setNewVenue] = useState('');
  const look = useMouseLook();

  const filtered = events.filter((ev) => {
    if (selectedDay !== null && ev.dayNumber !== selectedDay) return false;
    if (category !== 'All' && ev.category !== category) return false;
    return true;
  });

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setEvents((prev) => [
      {
        id: `ev-${Date.now()}`,
        dayNumber: selectedDay ?? 10,
        dayLabel: `Dec ${selectedDay ?? 10} • 6:00 PM`,
        category: 'Campus Life',
        title: newTitle.trim(),
        subtitle: 'Student-submitted campus listing',
        venue: newVenue.trim() || 'Gajendra Circle',
        time: '18:00',
      },
      ...prev,
    ]);
    setNewTitle('');
    setNewVenue('');
    setAdding(false);
  };

  return (
    <div className="min-h-screen bg-[#6474FF] pt-24 pb-20 text-[#FAF8F2]">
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

          <button
            onClick={() => setAdding((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F7B529] px-4 py-2 text-[13px] font-bold text-[#7A1B1B] shadow-sm transition-transform hover:scale-105 active:scale-95"
          >
            <Plus className="h-4 w-4" />
            {adding ? 'Close Form' : 'Add Event'}
          </button>
        </div>

        {/* Hero Row with Findy + Cloudy */}
        <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex items-center gap-4">
            <div className="flex items-center -space-x-4">
              <FindyMascot look={look} size={105} />
              <CloudyMascot look={look} size={105} fill="#E0E4FF" />
            </div>
            <div>
              <span className="inline-block rounded-full bg-[#E0E4FF] px-3.5 py-1 font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#3046D1]">
                Insti Passes • Dec Week
              </span>
              <h1 className="mt-2 font-display text-[44px] font-extrabold leading-[0.95] tracking-[-0.03em] sm:text-[60px]">
                Campus Events.
              </h1>
            </div>
          </div>

          {/* 7-Day Strip */}
          <div className="flex items-center gap-1.5 rounded-full bg-[#FAF8F2] p-1.5 text-[#181715] shadow-sm">
            {WEEK_DAYS.map((day) => {
              const selected = selectedDay === day.dayNumber;
              return (
                <button
                  key={day.dayNumber}
                  onClick={() => setSelectedDay(selected ? null : day.dayNumber)}
                  className={`flex h-12 w-11 flex-col items-center justify-center rounded-full font-mono-code transition-all active:scale-90 ${
                    selected
                      ? 'bg-[#3046D1] text-[#FAF8F2]'
                      : day.dayNumber === 10
                      ? 'bg-[#F7B529] text-[#7A1B1B]'
                      : 'text-[#181715] hover:bg-[#EAE4D5]'
                  }`}
                >
                  <span className="text-[9px] font-bold opacity-75">{day.label}</span>
                  <span className="text-[12.5px] font-extrabold">{day.dayNumber}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Add Event Form */}
        {adding && (
          <form
            onSubmit={handleAddEvent}
            className="mt-6 flex flex-col gap-3 rounded-[1.8rem] bg-[#FAF8F2] p-5 text-[#181715] shadow-md sm:flex-row sm:items-center"
          >
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Event title (e.g. Shaastra Robotics Demo)"
              className="flex-1 rounded-full bg-[#F5F1E6] px-4 py-2.5 text-[14px] font-medium focus:outline-none"
            />
            <input
              value={newVenue}
              onChange={(e) => setNewVenue(e.target.value)}
              placeholder="Venue (e.g. CLT / OAT)"
              className="rounded-full bg-[#F5F1E6] px-4 py-2.5 text-[14px] font-medium focus:outline-none sm:w-56"
            />
            <button
              type="submit"
              className="rounded-full bg-[#D9381E] px-5 py-2.5 text-[13px] font-bold text-[#FAF8F2]"
            >
              Post Event
            </button>
          </form>
        )}

        {/* Category Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-[12.5px] font-bold transition-colors ${
                category === cat
                  ? 'bg-[#181715] text-[#FAF8F2]'
                  : 'bg-[#E0E4FF] text-[#181715] hover:bg-[#FAF8F2]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Perforated Fest-Pass Event Tickets */}
        <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.length === 0 ? (
            <div className="col-span-full rounded-[2rem] bg-[#FAF8F2] p-10 text-center text-[#181715]">
              <p className="font-display text-[22px] font-bold">
                No events match that filter yet.
              </p>
              <button
                onClick={() => {
                  setSelectedDay(null);
                  setCategory('All');
                }}
                className="mt-3 rounded-full bg-[#181715] px-4 py-2 text-[13px] font-bold text-[#FAF8F2]"
              >
                Show all events
              </button>
            </div>
          ) : (
            filtered.map((ev) => {
              const reminded = !!remindedIds[ev.id];
              return (
                <motion.div
                  key={ev.id}
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="relative flex flex-col justify-between overflow-hidden rounded-[1.8rem] bg-[#FAF8F2] p-6 text-[#181715] shadow-[0_12px_28px_rgba(24,23,21,0.16)]"
                >
                  {/* Perforated Ticket Notches (matching section bg #6474FF) */}
                  <span
                    aria-hidden
                    className="absolute -left-3 top-[62%] h-6 w-6 -translate-y-1/2 rounded-full bg-[#6474FF]"
                  />
                  <span
                    aria-hidden
                    className="absolute -right-3 top-[62%] h-6 w-6 -translate-y-1/2 rounded-full bg-[#6474FF]"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-bold uppercase ${
                          ev.isUrgent
                            ? 'bg-[#D9381E] text-[#FAF8F2]'
                            : 'bg-[#E0E4FF] text-[#3046D1]'
                        }`}
                      >
                        {ev.category}
                      </span>
                      <span className="font-mono-code text-[11px] font-bold text-[#5C5A54]">
                        {ev.dayLabel}
                      </span>
                    </div>

                    <h2 className="mt-3 font-display text-[23px] font-extrabold leading-tight">
                      {ev.title}
                    </h2>
                    <p className="mt-1.5 text-[13.5px] text-[#5C5A54]">{ev.subtitle}</p>
                  </div>

                  {/* Dashed Ticket Tear Line */}
                  <div className="mt-5 flex items-center justify-between border-t-2 border-dashed border-[#181715]/15 pt-4">
                    <span className="inline-flex items-center gap-1 font-mono-code text-[11.5px] font-semibold text-[#5C5A54]">
                      <MapPin className="h-3.5 w-3.5 text-[#3046D1]" />
                      {ev.venue}
                    </span>

                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() =>
                        setRemindedIds((prev) => ({ ...prev, [ev.id]: !prev[ev.id] }))
                      }
                      className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 font-mono-code text-[11px] font-bold transition-colors ${
                        reminded
                          ? 'bg-[#0E956A] text-[#FAF8F2]'
                          : 'bg-[#EAE4D5] text-[#181715] hover:bg-[#181715] hover:text-[#FAF8F2]'
                      }`}
                    >
                      {reminded ? <Check className="h-3.5 w-3.5" /> : <Bell className="h-3.5 w-3.5" />}
                      {reminded ? 'Added' : 'Remind'}
                    </motion.button>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
