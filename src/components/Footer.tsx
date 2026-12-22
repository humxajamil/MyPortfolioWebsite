import { siteConfig } from '../config/siteConfig';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
}

const footerLinks = [
  { label: 'About', sectionId: 'about' },
  { label: 'Expertise', sectionId: 'expertise' },
  { label: 'Services', sectionId: 'services' },
  { label: 'Projects', sectionId: 'projects' },
  { label: 'Experience', sectionId: 'experience' },
  { label: 'Certifications', sectionId: 'credentials' },
  { label: 'Toolkit', sectionId: 'toolkit' },
  { label: 'Philosophy', sectionId: 'philosophy' },
  { label: 'Insights', sectionId: 'insights' },
  { label: 'Contact', sectionId: 'contact' },
];

export function Footer({ onNavigateHome }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#262624] bg-[#060606] py-16 text-[#A3A39D]">
      <div className="mx-auto max-w-[1800px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('home');
              }}
              className="font-display text-2xl font-bold tracking-tight text-[#F4F3EF]"
            >
              {siteConfig.brandName}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A3A39D]">
              {siteConfig.fullName} — {siteConfig.role} based in {siteConfig.location}.
            </p>
            <p className="mt-2 font-mono text-xs text-[#A3A39D]">
              {siteConfig.websiteUrl.replace(/^https?:\/\//, '')}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-2.5 sm:grid-cols-3 lg:col-span-7">
            {footerLinks.map((link) => (
              <a
                key={link.sectionId}
                href={`/#${link.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome(link.sectionId);
                }}
                className="text-sm text-[#A3A39D] transition-colors hover:text-[#F4F3EF]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#262624] pt-8 text-xs sm:flex-row sm:items-center">
          <p>
            &copy; {year} {siteConfig.fullName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5 font-mono text-[11px]">
            <a href="/sitemap.xml" className="hover:text-[#F4F3EF]">
              sitemap.xml
            </a>
            <a href="/robots.txt" className="hover:text-[#F4F3EF]">
              robots.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
