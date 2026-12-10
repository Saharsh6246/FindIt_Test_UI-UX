import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AskFindItDrawer } from './components/AskFindItDrawer';
import { CommandPalette } from './components/CommandPalette';
import { CourseDrawer } from './components/CourseDrawer';
import { MaximaChapters } from './components/MaximaChapters';
import { MaximaNav } from './components/MaximaNav';
import { PhysicsTagPit } from './components/PhysicsTagPit';
import { HERO_PILLARS, WheelHero } from './components/WheelHero';
import type { ElectiveCourse } from './data/mockData';

interface NoticeToast {
  title: string;
  detail: string;
}

export function App() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [selectedCourse, setSelectedCourse] = useState<ElectiveCourse | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [notice, setNotice] = useState<NoticeToast | null>(null);

  const currentHero = HERO_PILLARS[heroIdx];

  const showNotice = (title: string, detail: string) => {
    setNotice({ title, detail });
  };

  const jumpToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key === '/') {
        e.preventDefault();
        setAskOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
        setSelectedCourse(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const hasDrawerOpen = selectedCourse !== null;

  return (
    <div className="relative min-h-screen bg-[#F3EFE0] text-[#161614]">
      <MaximaNav
        accentPrimary={currentHero.buttonBg}
        accentSecondary={currentHero.circleBg}
        onOpenCommand={() => setCommandOpen(true)}
        onJumpSection={jumpToSection}
      />

      {/* Main Page scales back subtly when CourseDrawer opens */}
      <motion.main
        animate={{
          scale: hasDrawerOpen ? 0.985 : 1,
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 34 }}
        className="origin-top"
      >
        <WheelHero
          activeIdx={heroIdx}
          onChangeIdx={setHeroIdx}
          onJumpSection={jumpToSection}
        />

        <PhysicsTagPit
          onSelectCourse={(course) => setSelectedCourse(course)}
          onJumpSection={jumpToSection}
        />

        <MaximaChapters
          onSelectCourse={(course) => setSelectedCourse(course)}
          onOpenNotice={showNotice}
          onOpenCommand={() => setCommandOpen(true)}
        />
      </motion.main>

      {/* Slide-Over Course Inspector Drawer */}
      <CourseDrawer course={selectedCourse} onClose={() => setSelectedCourse(null)} />

      {/* Command Palette (⌘K) */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectCourse={(course) => setSelectedCourse(course)}
        onOpenAsk={() => setAskOpen(true)}
        onOpenNotice={showNotice}
      />

      {/* Ask FindIt Copilot (⌘/) */}
      <AskFindItDrawer open={askOpen} onToggle={() => setAskOpen((prev) => !prev)} />

      {/* Toast Feedback */}
      <AnimatePresence>
        {notice && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 26 }}
            className="fixed bottom-5 left-5 z-50 max-w-[360px] rounded-[1.4rem] bg-[#161614] px-5 py-3.5 text-[#FAF7EE] shadow-2xl"
          >
            <p className="font-display text-[15px] font-bold">{notice.title}</p>
            <p className="mt-0.5 text-[12.5px] text-white/75">{notice.detail}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
