import { Moon, Sun } from 'lucide-react';
import { SITE_PROFILE } from '../content/site';

interface FooterProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Footer({ theme, onToggleTheme }: FooterProps) {
  return (
    <footer className="mt-24 border-t border-[#E5E5E2] dark:border-[#27272A]">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-5 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#66666B] dark:text-[#A1A1AA]">
          <span className="font-medium text-[#18181B] dark:text-[#F4F4F5]">
            {SITE_PROFILE.handle}
          </span>
          <span aria-hidden="true">·</span>
          <span>Spazio personale statico</span>
          {SITE_PROFILE.links.map((link) => (
            <span key={link.label} className="inline-flex items-center gap-3">
              <span aria-hidden="true">·</span>
              <a
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="transition-colors duration-150 hover:text-[#18181B] dark:hover:text-[#F4F4F5]"
              >
                {link.label}
              </a>
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          className="inline-flex h-10 w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#E5E5E2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#52525B] transition-colors duration-150 hover:border-[#D4D4CE] hover:text-[#18181B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#A1A1AA] dark:hover:border-[#3F3F46] dark:hover:text-[#F4F4F5]"
          aria-label={theme === 'dark' ? 'Passa al tema chiaro' : 'Passa al tema scuro'}
        >
          {theme === 'dark' ? (
            <>
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tema chiaro</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tema scuro</span>
            </>
          )}
        </button>
      </div>
    </footer>
  );
}
