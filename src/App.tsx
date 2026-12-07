import { useCallback, useEffect, useMemo, useState } from 'react';
import { BlockRenderer } from './components/BlockRenderer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Lightbox, type LightboxImage } from './components/Lightbox';
import { SearchModal } from './components/SearchModal';
import { SECTIONS, SITE_PROFILE } from './content/site';
import { useHashRoute } from './lib/router';
import { GalleryView } from './views/GalleryView';
import { HomeView } from './views/HomeView';
import { ProjectsView } from './views/ProjectsView';
import { WritingView } from './views/WritingView';

export function App() {
  const { route, navigate } = useHashRoute();
  const [searchOpen, setSearchOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{
    images: LightboxImage[];
    index: number;
  } | null>(null);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return 'dark';
    }
    return 'light';
  });

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      try {
        localStorage.setItem('occor-theme', next);
      } catch {
        // localStorage unavailable
      }
      return next;
    });
  }, []);

  const currentSection = useMemo(
    () => (route.section ? SECTIONS.find((s) => s.slug === route.section) || null : null),
    [route.section]
  );

  // Sync page title cleanly on navigation
  useEffect(() => {
    if (!currentSection) {
      document.title = `${SITE_PROFILE.handle} — spazio personale`;
    } else {
      document.title = `${currentSection.label} · ${SITE_PROFILE.handle}`;
    }
  }, [currentSection]);

  // Global Cmd+K / Ctrl+K shortcut for search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleOpenLightbox = useCallback((images: LightboxImage[], index: number) => {
    setLightbox({ images, index });
  }, []);

  const renderMainContent = () => {
    if (!route.section) {
      return <HomeView onNavigate={navigate} onOpenLightbox={handleOpenLightbox} />;
    }

    if (!currentSection) {
      return (
        <div className="space-y-4 py-16">
          <h1 className="text-2xl font-semibold text-[#18181B] dark:text-[#F4F4F5]">
            Sezione non trovata
          </h1>
          <p className="text-sm text-[#52525B] dark:text-[#A1A1AA]">
            Questa pagina non esiste nel registro delle sezioni.
          </p>
          <button
            type="button"
            onClick={() => navigate('')}
            className="inline-flex h-10 items-center rounded-lg bg-[#18181B] px-4 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] dark:bg-[#F4F4F5] dark:text-[#111113] dark:hover:bg-[#60A5FA]"
          >
            Torna alla Home
          </button>
        </div>
      );
    }

    switch (currentSection.template) {
      case 'writing':
        return (
          <WritingView
            section={currentSection}
            itemId={route.itemId}
            onNavigate={navigate}
          />
        );
      case 'gallery':
        return <GalleryView section={currentSection} onOpenLightbox={handleOpenLightbox} />;
      case 'projects':
        return (
          <ProjectsView
            section={currentSection}
            itemId={route.itemId}
            onNavigate={navigate}
            onOpenLightbox={handleOpenLightbox}
          />
        );
      case 'blocks':
        return (
          <div className="mx-auto max-w-[820px] space-y-10 pt-2">
            <header className="space-y-2 border-b border-[#E5E5E2] pb-8 dark:border-[#27272A]">
              <h1 className="text-3xl font-semibold tracking-tight text-[#18181B] dark:text-[#F4F4F5]">
                {currentSection.title}
              </h1>
              <p className="max-w-[60ch] text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {currentSection.description}
              </p>
            </header>
            <BlockRenderer
              blocks={currentSection.blocks || []}
              onOpenLightbox={handleOpenLightbox}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        activeSection={route.section}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="mx-auto w-full max-w-[1120px] flex-1 px-5 pt-10 sm:px-8 sm:pt-14">
        {renderMainContent()}
      </main>

      <Footer theme={theme} onToggleTheme={toggleTheme} />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
        onOpenLightbox={handleOpenLightbox}
      />

      {lightbox && (
        <Lightbox
          images={lightbox.images}
          activeIndex={lightbox.index}
          onClose={() => setLightbox(null)}
          onChangeIndex={(next) =>
            setLightbox((prev) => (prev ? { ...prev, index: next } : null))
          }
        />
      )}
    </div>
  );
}

export default App;
