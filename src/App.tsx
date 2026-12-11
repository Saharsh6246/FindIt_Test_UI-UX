import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AskFindItDrawer } from './components/AskFindItDrawer';
import { CommandPalette } from './components/CommandPalette';
import { CornerPlateStage, type SectionId } from './components/CornerPlateStage';
import { CourseDrawer } from './components/CourseDrawer';
import { HomeView } from './components/HomeView';
import { CurvedCurtainIntro } from './components/MaximaDoodles';
import { MaximaNav } from './components/MaximaNav';
import { CgpaView } from './components/sections/CgpaView';
import { ElectivesView } from './components/sections/ElectivesView';
import { EventsView } from './components/sections/EventsView';
import { PlacementsView } from './components/sections/PlacementsView';
import { ResourcesView } from './components/sections/ResourcesView';
import { HERO_PILLARS } from './components/WheelHero';
import type { ElectiveCourse } from './data/mockData';

interface NoticeToast {
  title: string;
  detail: string;
}

const SECTION_ACCENTS: Record<SectionId, { primary: string; secondary: string }> = {
  home: { primary: '#AE0C36', secondary: '#FD4401' },
  electives: { primary: '#2668FD', secondary: '#FDCB40' },
  cgpa: { primary: '#AE0C36', secondary: '#00B351' },
  placements: { primary: '#5D2B75', secondary: '#F780D4' },
  resources: { primary: '#163F10', secondary: '#00B351' },
  events: { primary: '#4A2CD6', secondary: '#2CD1D0' },
};

export function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [heroIdx, setHeroIdx] = useState(0);
  const [selectedCourse, setSelectedCourse] = useState<ElectiveCourse | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [notice, setNotice] = useState<NoticeToast | null>(null);

  useEffect(() => {
    if (!introVisible) return;
    const t = setTimeout(() => setIntroVisible(false), 1350);
    return () => clearTimeout(t);
  }, [introVisible]);

  const navigateTo = (section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const showNotice = (title: string, detail: string) => {
    setNotice({ title, detail });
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

  const currentHero = HERO_PILLARS[heroIdx];
  const navAccent =
    activeSection === 'home'
      ? { primary: currentHero.buttonBg, secondary: currentHero.circleBg }
      : SECTION_ACCENTS[activeSection];

  const hasDrawerOpen = selectedCourse !== null;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#161614] text-[#161614]">
      <CurvedCurtainIntro visible={introVisible} onDismiss={() => setIntroVisible(false)} />

      <MaximaNav
        activeSection={activeSection}
        accentPrimary={navAccent.primary}
        accentSecondary={navAccent.secondary}
        onOpenCommand={() => setCommandOpen(true)}
        onNavigate={navigateTo}
      />

      {/* Corner-Falling Section Stage */}
      <motion.main
        animate={{
          scale: hasDrawerOpen ? 0.985 : 1,
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 34 }}
        className="origin-top"
      >
        <CornerPlateStage sectionKey={activeSection}>
          {activeSection === 'home' && (
            <HomeView
              heroIdx={heroIdx}
              onChangeHeroIdx={setHeroIdx}
              onNavigate={navigateTo}
              onSelectCourse={(course) => setSelectedCourse(course)}
              onOpenCommand={() => setCommandOpen(true)}
              onOpenNotice={showNotice}
              onReplayIntro={() => setIntroVisible(true)}
            />
          )}

          {activeSection === 'electives' && (
            <ElectivesView
              onBackHome={() => navigateTo('home')}
              onSelectCourse={(course) => setSelectedCourse(course)}
              onOpenNotice={showNotice}
            />
          )}

          {activeSection === 'cgpa' && <CgpaView onBackHome={() => navigateTo('home')} />}

          {activeSection === 'placements' && (
            <PlacementsView
              onBackHome={() => navigateTo('home')}
              onOpenNotice={showNotice}
            />
          )}

          {activeSection === 'resources' && (
            <ResourcesView
              onBackHome={() => navigateTo('home')}
              onOpenNotice={showNotice}
            />
          )}

          {activeSection === 'events' && <EventsView onBackHome={() => navigateTo('home')} />}
        </CornerPlateStage>
      </motion.main>

      {/* Slide-Over Course Inspector Drawer */}
      <CourseDrawer course={selectedCourse} onClose={() => setSelectedCourse(null)} />

      {/* Command Palette (⌘K) */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectCourse={(course) => setSelectedCourse(course)}
        onNavigate={navigateTo}
        onOpenAsk={() => setAskOpen(true)}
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
