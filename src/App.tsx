
import { useState } from 'react';
import type { ViewMode } from './types/recipe';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CatalogPage from './pages/CatalogPage';
import BatchesPage from './pages/BatchesPage';
import ProceduresPage from './pages/ProceduresPage';
import QuizPage from './pages/QuizPage';
import SharePage from './pages/SharePage';

export default function App() {
  const { isDarkMode, toggleDarkMode } = useTheme(false);
  const [currentView, setCurrentView] = useState<ViewMode>('catalog');
  const [searchQuery, setSearchQuery] = useState('');

  const handleViewChange = (view: ViewMode) => {
    setCurrentView(view);

    if (view !== 'catalog' && view !== 'batches') {
      setSearchQuery('');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-200">
      <Navbar
        currentView={currentView}
        onViewChange={handleViewChange}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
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
          <QuizPage onBackToCatalog={() => handleViewChange('catalog')} />
        )}

        {currentView === 'share' && <SharePage />}
      </main>

      <Footer />
    </div>
  );
}
