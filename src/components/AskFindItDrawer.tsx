import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Compass, X } from 'lucide-react';

interface AskFindItDrawerProps {
  open: boolean;
  onToggle: () => void;
}

const STARTER_PROMPTS = [
  {
    q: 'Chill HS electives with lenient grading?',
    a: 'MG4010 (Marketing for Startups, 4.6/5 grading) and HS5708 (Science, Tech & Society, 4.5/5 grading) both have low attendance strictness and light weekly load.',
  },
  {
    q: 'How much SGPA do I need for 8.50?',
    a: 'From 8.20 across 96 credits, scoring ~9.45 SGPA in an 18-credit semester lifts you to 8.40; sustaining ~9.0 across your next two semesters crosses 8.50 comfortably.',
  },
  {
    q: 'Where are CE3010 PYQs?',
    a: 'Pinned directly inside your Civil Engineering Vault under Sem 5 → CE3010 Structural Analysis II (14 verified PYQ & solution files).',
  },
];

export function AskFindItDrawer({ open, onToggle }: AskFindItDrawerProps) {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    {
      role: 'assistant',
      text: 'Hey Share — ask anything about IITM electives, prof grading, CE resources, or GPA targets.',
    },
  ]);
  const [input, setInput] = useState('');

  const sendPrompt = (question: string, presetAnswer?: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const reply =
      presetAnswer ??
      'Prototype preview: in production this queries FindIt’s indexed 333 elective reviews, Civil Engineering vault, and placement archives.';
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: reply },
    ]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="mb-3 flex w-[calc(100vw-2.5rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-[#DED9CD] bg-[#FCFBF8] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E6E2D9] bg-[#F5F3EE] px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#A63429] text-[#FCFBF8]">
                  <Compass className="h-3.5 w-3.5" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#161614]">Ask FindIt</p>
                  <p className="font-mono-code text-[10px] text-[#8C8980]">IITM Insti Copilot</p>
                </div>
              </div>
              <button
                onClick={onToggle}
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E2DFD7] bg-[#FCFBF8] text-[#5C5A54] hover:text-[#161614]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Messages */}
            <div className="max-h-[260px] space-y-2.5 overflow-y-auto p-4">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl px-3.5 py-2.5 text-[12.5px] leading-relaxed ${
                    m.role === 'user'
                      ? 'ml-8 bg-[#161614] text-[#FCFBF8]'
                      : 'mr-4 border border-[#E6E2D9] bg-[#F5F3EE] text-[#161614]'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            {/* Quick Starter Chips */}
            <div className="flex flex-wrap gap-1.5 border-t border-[#ECE8E0] bg-[#FAF8F4] px-3.5 py-2.5">
              {STARTER_PROMPTS.map((item) => (
                <button
                  key={item.q}
                  onClick={() => sendPrompt(item.q, item.a)}
                  className="rounded-lg border border-[#E2DFD7] bg-[#FCFBF8] px-2.5 py-1 text-left text-[11px] font-medium text-[#5C5A54] transition-colors hover:border-[#A63429]/50 hover:text-[#161614]"
                >
                  {item.q}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendPrompt(input);
              }}
              className="flex items-center gap-2 border-t border-[#E6E2D9] bg-[#FCFBF8] p-2.5"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about profs, slots, or PYQs…"
                className="flex-1 bg-transparent px-2 text-[12.5px] text-[#161614] placeholder:text-[#8C8980] focus:outline-none"
              />
              <button
                type="submit"
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#A63429] text-[#FCFBF8] transition-transform hover:bg-[#8E2A20] active:scale-95"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Pill */}
      <button
        onClick={onToggle}
        className="ml-auto flex items-center gap-2 rounded-full border border-[#2C2B27] bg-[#161614] px-4 py-2.5 text-[13px] font-semibold text-[#FCFBF8] shadow-lg transition-all hover:bg-[#2A2925] active:scale-[0.97]"
      >
        <span className="h-2 w-2 rounded-full bg-[#A63429]" />
        <span>Ask FindIt</span>
        <kbd className="rounded bg-[#2C2B27] px-1.5 py-0.5 font-mono-code text-[10px] text-[#B8B3A8]">
          ⌘/
        </kbd>
      </button>
    </div>
  );
}

