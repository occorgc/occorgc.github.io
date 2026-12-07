import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { SECTIONS, SITE_PROFILE } from '../content/site';
import { buildHash } from '../lib/router';

interface HeaderProps {
  activeSection: string;
  onNavigate: (section: string, itemId?: string | null) => void;
  onOpenSearch: () => void;
}

export function Header({ activeSection, onNavigate, onOpenSearch }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navSections = SECTIONS.filter((s) => s.showInNav !== false);

  const handleLinkClick = (section: string) => {
    setMobileOpen(false);
    onNavigate(section);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E5E2] bg-[#F7F7F5]/92 backdrop-blur-md dark:border-[#27272A] dark:bg-[#111113]/92">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href={buildHash('')}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('');
          }}
          className="shrink-0 whitespace-nowrap text-lg font-semibold tracking-tight text-[#18181B] transition-colors duration-150 hover:text-[#2563EB] dark:text-[#F4F4F5] dark:hover:text-[#60A5FA]"
        >
          {SITE_PROFILE.handle}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Sezioni principali" className="hidden items-center gap-7 md:flex">
          {navSections.map((sec) => {
            const isActive = activeSection === sec.slug;
            return (
              <a
                key={sec.slug}
                href={buildHash(sec.slug)}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(sec.slug);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm transition-colors duration-150 ${
                  isActive
                    ? 'font-medium text-[#18181B] after:absolute after:inset-x-0 after:-bottom-[1.15rem] after:h-[1.5px] after:bg-[#2563EB] dark:text-[#F4F4F5] dark:after:bg-[#60A5FA]'
                    : 'text-[#66666B] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]'
                }`}
              >
                {sec.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#E5E5E2] bg-[#FFFFFF] px-3.5 text-sm font-medium text-[#18181B] transition-colors duration-150 hover:border-[#D4D4CE] hover:bg-[#F2F2EE] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#F4F4F5] dark:hover:border-[#3F3F46] dark:hover:bg-[#222226]"
            aria-label="Cerca nei contenuti"
          >
            <Search className="h-4 w-4 text-[#66666B] dark:text-[#A1A1AA]" aria-hidden="true" />
            <span>Cerca</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E5E2] bg-[#FFFFFF] text-[#18181B] transition-colors duration-150 hover:bg-[#F2F2EE] md:hidden dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#F4F4F5] dark:hover:bg-[#222226]"
            aria-label={mobileOpen ? 'Chiudi menu' : 'Apri menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Compact mobile drawer */}
      {mobileOpen && (
        <nav
          aria-label="Menu mobile"
          className="border-t border-[#E5E5E2] bg-[#FFFFFF] px-5 py-3 md:hidden dark:border-[#27272A] dark:bg-[#18181B]"
        >
          <div className="flex flex-col gap-1">
            <a
              href={buildHash('')}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('');
              }}
              className={`rounded-lg px-3 py-2.5 text-sm ${
                activeSection === ''
                  ? 'bg-[#F2F2EE] font-medium text-[#18181B] dark:bg-[#27272A] dark:text-[#F4F4F5]'
                  : 'text-[#66666B] dark:text-[#A1A1AA]'
              }`}
            >
              Home
            </a>
            {navSections.map((sec) => {
              const isActive = activeSection === sec.slug;
              return (
                <a
                  key={sec.slug}
                  href={buildHash(sec.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(sec.slug);
                  }}
                  className={`rounded-lg px-3 py-2.5 text-sm ${
                    isActive
                      ? 'bg-[#F2F2EE] font-medium text-[#18181B] dark:bg-[#27272A] dark:text-[#F4F4F5]'
                      : 'text-[#66666B] dark:text-[#A1A1AA]'
                  }`}
                >
                  {sec.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
