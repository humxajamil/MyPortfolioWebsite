import { useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { servicesData } from '../data/credentials';
import { useReveal } from '../hooks/useReveal';

interface ServicesProps {
  onNavigateContact: () => void;
}

export function Services({ onNavigateContact }: ServicesProps) {
  const [expandedIndex, setExpandedIndex] = useState<string>('01');
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="services"
      ref={ref}
      aria-labelledby="services-heading"
      className="surface-light bg-[#F5F4F0] py-24 text-[#141413] md:py-32"
    >
      <div className="mx-auto max-w-[1800px] px-6 md:px-10 lg:px-12">
        <div
          className={`grid grid-cols-1 gap-8 border-b border-[#D6D4CC] pb-10 lg:grid-cols-12 lg:items-end reveal-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#641722]">03. Services</p>
            <h2
              id="services-heading"
              className="mt-4 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#141413]"
            >
              Practical support across strategy, acquisition, and optimization.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pl-6">
            <p className="text-sm leading-relaxed text-[#575652] md:text-base">
              Straightforward engagements built around careful research, honest scoping,
              and clear documentation—without exaggerated claims.
            </p>
          </div>
        </div>

        <div className={`divide-y divide-[#D6D4CC] reveal-up ${visible ? 'is-visible' : ''}`}>
          {servicesData.map((service) => {
            const isOpen = expandedIndex === service.index;
            return (
              <div key={service.index} className="py-6 md:py-8">
                <button
                  type="button"
                  onClick={() => setExpandedIndex(isOpen ? '' : service.index)}
                  aria-expanded={isOpen}
                  className="grid w-full grid-cols-1 items-baseline gap-4 text-left md:grid-cols-12 md:gap-8"
                >
                  <span className="font-mono text-xs text-[#575652] tabular-nums md:col-span-1">
                    {service.index}.
                  </span>
                  <span className="font-display text-xl font-semibold tracking-tight text-[#141413] md:col-span-4 md:text-2xl">
                    {service.title}
                  </span>
                  <span className="text-sm text-[#575652] md:col-span-6 md:text-base">
                    {service.headline}
                  </span>
                  <span className="hidden justify-end md:col-span-1 md:flex">
                    <ChevronDown
                      className={`h-5 w-5 text-[#141413] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
                    <div className="hidden md:col-span-1 md:block" />
                    <div className="md:col-span-5">
                      <p className="text-sm leading-[1.75] text-[#2B2B28] md:text-base">
                        {service.description}
                      </p>
                      <button
                        type="button"
                        onClick={onNavigateContact}
                        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#141413] underline decoration-[#641722] underline-offset-4 transition-colors hover:text-[#641722]"
                      >
                        Discuss this service
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="md:col-span-6">
                      <p className="font-mono text-xs text-[#575652]">Included Scope</p>
                      <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {service.focusAreas.map((area) => (
                          <li
                            key={area}
                            className="flex items-center gap-2.5 text-sm text-[#141413]"
                          >
                            <span
                              className="h-px w-3 shrink-0 bg-[#641722]"
                              aria-hidden="true"
                            />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
