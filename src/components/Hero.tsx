import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { PortraitImage } from './PortraitImage';

interface HeroProps {
  onNavigateSection: (sectionId: string) => void;
}

export function Hero({ onNavigateSection }: HeroProps) {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden bg-[#080808] pt-24 text-[#F4F3EF] md:pt-28"
    >
      {/* Subtle architectural hairline coordinate background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(to right, #F4F3EF 1px, transparent 1px), linear-gradient(to bottom, #F4F3EF 1px, transparent 1px)',
          backgroundSize: '96px 96px',
        }}
      />

      <div className="relative mx-auto max-w-[1800px] px-6 pb-16 md:px-10 md:pb-24 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left Typographic Column */}
          <div className="lg:col-span-8">
            <p className="hero-enter font-mono text-xs tracking-wide text-[#8B1E2D]">
              Growth &amp; Performance Marketing
            </p>

            <h1 className="hero-enter-delay-1 mt-6 max-w-4xl font-display text-[clamp(2.4rem,5.2vw,4.65rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-[#F4F3EF]">
              Turning Marketing Intelligence Into Sustainable Business Growth.
            </h1>

            <p className="hero-enter-delay-2 mt-7 max-w-2xl text-base leading-[1.7] text-[#A3A39D] md:text-lg">
              I explore the intersection of performance marketing, digital strategy,
              analytics and technology to develop smarter approaches to business growth.
            </p>

            {/* Primary Identity Lockup */}
            <div className="hero-enter-delay-2 mt-10 flex flex-col gap-1.5 border-t border-[#262624] pt-6 sm:flex-row sm:items-baseline sm:gap-4">
              <span className="font-display text-lg font-semibold tracking-tight text-[#F4F3EF]">
                {siteConfig.fullName}
              </span>
              <span className="hidden text-[#A3A39D] sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="text-sm text-[#A3A39D]">{siteConfig.role}</span>
            </div>

            <p className="hero-enter-delay-3 mt-2 font-mono text-xs leading-relaxed text-[#A3A39D]">
              {siteConfig.expertiseLine}
            </p>

            {/* Single primary CTA + restrained secondary link */}
            <div className="hero-enter-delay-3 mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('projects');
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[#8B1E2D] px-7 py-3 text-sm font-semibold text-[#080808] transition-colors duration-200 hover:bg-[#A63846] whitespace-nowrap shrink-0"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('contact');
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-[#262624] bg-transparent px-7 py-3 text-sm font-medium text-[#F4F3EF] transition-colors duration-200 hover:border-[#8B1E2D] hover:text-[#8B1E2D] whitespace-nowrap shrink-0"
              >
                Let&apos;s Connect
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Architectural Portrait Column */}
          <div className="hero-enter-delay-2 mx-auto w-full max-w-[340px] lg:col-span-4 lg:ml-auto lg:mr-0 lg:max-w-none">
            <PortraitImage variant="hero" />
          </div>
        </div>

        {/* Clean full-width metadata baseline below split */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#262624] pt-7 md:mt-20 md:grid-cols-4 md:gap-8">
          <div>
            <p className="text-xs text-[#A3A39D]">Base</p>
            <p className="mt-1 text-sm font-medium text-[#F4F3EF]">{siteConfig.location}</p>
          </div>
          <div>
            <p className="text-xs text-[#A3A39D]">Focus</p>
            <p className="mt-1 text-sm font-medium text-[#F4F3EF]">Paid Media &amp; SEO</p>
          </div>
          <div>
            <p className="text-xs text-[#A3A39D]">Discipline</p>
            <p className="mt-1 text-sm font-medium text-[#F4F3EF]">Analytics &amp; CRO</p>
          </div>
          <div>
            <p className="text-xs text-[#A3A39D]">Workflows</p>
            <p className="mt-1 text-sm font-medium text-[#F4F3EF]">AI Marketing Automation</p>
          </div>
        </div>
      </div>
    </section>
  );
}
