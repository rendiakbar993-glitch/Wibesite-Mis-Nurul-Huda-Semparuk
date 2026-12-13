import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { LiteracyCornerPage } from './pages/LiteracyCornerPage';
import { NumeracyArenaPage } from './pages/NumeracyArenaPage';
import { ParentAdmissionsPage } from './pages/ParentAdmissionsPage';
import { SchoolProfilePage } from './pages/SchoolProfilePage';
import { PageId } from './types/school';

const VALID_PAGES: PageId[] = [
  'beranda',
  'literasi',
  'numerasi',
  'profil',
  'orang-tua',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'beranda';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(hash)) {
        setCurrentPage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((page: PageId, sectionId?: string) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBF9] text-[#16241D]">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'beranda' && (
          <HomePage onNavigate={handleNavigate} />
        )}
        {currentPage === 'literasi' && <LiteracyCornerPage />}
        {currentPage === 'numerasi' && <NumeracyArenaPage />}
        {currentPage === 'profil' && <SchoolProfilePage />}
        {currentPage === 'orang-tua' && <ParentAdmissionsPage />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
