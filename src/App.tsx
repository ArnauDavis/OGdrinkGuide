import { useEffect, useRef, useState } from 'react';
import type { ViewMode } from './types/recipe';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CatalogPage from './pages/CatalogPage';
import BatchesPage from './pages/BatchesPage';
import ProceduresPage from './pages/ProceduresPage';
import QuizPage from './pages/QuizPage';

export default function App() {
  const { isDarkMode, toggleDarkMode } = useTheme(false);

  const [currentView, setCurrentView] = useState<ViewMode>('catalog');
  const [searchQuery, setSearchQuery] = useState('');

  const [navbarBottomOffset, setNavbarBottomOffset] = useState(0);
  const [navbarHeight, setNavbarHeight] = useState(0);

  const navbarRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  const handleViewChange = (view: ViewMode) => {
    setCurrentView(view);

    if (view !== 'catalog' && view !== 'batches') {
      setSearchQuery('');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    let frame = 0;

    const updatePosition = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const navbar = navbarRef.current;
        const footer = footerRef.current;

        if (!navbar || !footer) return;

        const navbarHeight = navbar.offsetHeight;
        const footerTop = footer.getBoundingClientRect().top;

        // The navbar's bottom edge normally sits at the viewport bottom.
        // Once the footer approaches, move the navbar above it.
        const navbarTop = window.innerHeight - navbarHeight;

        const offset = Math.max(
          0,
          navbarTop + navbarHeight - footerTop
        );

        setNavbarHeight((previous) =>
          Math.abs(previous - navbarHeight) > 1
            ? navbarHeight
            : previous
        );

        setNavbarBottomOffset((previous) =>
          Math.abs(previous - offset) > 1 ? offset : previous
        );
      });
    };

    updatePosition();

    window.addEventListener('scroll', updatePosition, {
      passive: true,
    });

    window.addEventListener('resize', updatePosition);

    const observer = new ResizeObserver(updatePosition);

    if (navbarRef.current) observer.observe(navbarRef.current);
    if (footerRef.current) observer.observe(footerRef.current);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
      observer.disconnect();
    };
  }, [currentView]);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-200">

      <Navbar
        ref={navbarRef}
        currentView={currentView}
        onViewChange={handleViewChange}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        bottomOffset={navbarBottomOffset}
      />

      <main
        className="flex-1"
        style={{
          paddingBottom: `${navbarHeight}px`,
        }}
      >
        {currentView === 'catalog' && (
          <CatalogPage
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        )}

        {currentView === 'batches' && (
          <BatchesPage
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        )}

        {currentView === 'procedures' && <ProceduresPage />}

        {currentView === 'quiz' && (
          <QuizPage
            onBackToCatalog={() => handleViewChange('catalog')}
          />
        )}
      </main>

      <div ref={footerRef}>
        <Footer />
      </div>

    </div>
  );
}
