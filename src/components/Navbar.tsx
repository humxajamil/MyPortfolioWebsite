import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface NavbarProps {
  onNavigateHome: (sectionId?: string) => void;
  currentPath: string;
}

const primaryNavLinks = [
  { label: 'Work', sectionId: 'projects' },
  { label: 'About', sectionId: 'about' },
  { label: 'Services', sectionId: 'services' },
  { label: 'Experience', sectionId: 'experience' },
  { label: 'Insights', sectionId: 'insights' },
];

const mobileFullLinks = [
  { label: 'Home', sectionId: 'home' },
  { label: 'About', sectionId: 'about' },
  { label: 'Expertise', sectionId: 'expertise' },
  { label: 'Services', sectionId: 'services' },
  { label: 'Projects & Case Studies', sectionId: 'projects' },
  { label: 'Experience', sectionId: 'experience' },
  { label: 'Education & Certifications', sectionId: 'credentials' },
  { label: 'Marketing Toolkit', sectionId: 'toolkit' },
  { label: 'Growth Philosophy', sectionId: 'philosophy' },
  { label: 'Insights', sectionId: 'insights' },
  { label: 'Contact', sectionId: 'contact' },
];

export function Navbar({ onNavigateHome, currentPath }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (sectionId?: string) => {
    setMobileOpen(false);
    onNavigateHome(sectionId);
  };

  const isDetailPage = currentPath !== '/';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-200 ${
          scrolled || isDetailPage || mobileOpen
            ? 'border-b border-[#262624] bg-[#080808]/95 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1800px] items-center justify-between gap-8 px-6 md:px-10 lg:px-12">
          {/* Zone 1: Single clean wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="font-display text-lg font-bold tracking-tight text-[#F4F3EF] transition-colors hover:text-[#8B1E2D] whitespace-nowrap shrink-0"
            aria-label={`${siteConfig.fullName} home`}
          >
            {siteConfig.brandName}
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {primaryNavLinks.map((link) => (
              <a
                key={link.sectionId}
                href={`/#${link.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.sectionId);
                }}
                className="relative text-sm font-medium text-[#A3A39D] transition-colors duration-200 hover:text-[#F4F3EF] whitespace-nowrap shrink-0 after:absolute after:bottom-[-4px] after:left-0 after:h-px after:w-0 after:bg-[#8B1E2D] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="hidden rounded-sm bg-[#8B1E2D] px-5 py-2 text-xs font-semibold tracking-wide text-[#080808] transition-colors duration-200 hover:bg-[#A63846] md:inline-flex whitespace-nowrap shrink-0"
            >
              Connect
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#262624] text-[#F4F3EF] transition-colors hover:border-[#8B1E2D] hover:text-[#8B1E2D] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#080808] px-6 pb-10 pt-24 md:hidden"
        >
          <nav className="flex flex-col divide-y divide-[#262624]" aria-label="Mobile sections">
            {mobileFullLinks.map((item, idx) => (
              <a
                key={item.sectionId}
                href={`/#${item.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.sectionId);
                }}
                className="flex items-baseline justify-between py-3.5 text-[#F4F3EF] transition-colors hover:text-[#8B1E2D]"
              >
                <span className="font-display text-xl font-medium tracking-tight">
                  {item.label}
                </span>
                <span className="font-mono text-xs text-[#A3A39D] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-8 border-t border-[#262624] pt-6">
            <p className="text-xs text-[#A3A39D]">
              {siteConfig.fullName} · {siteConfig.location}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
