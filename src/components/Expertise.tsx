import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { expertiseData } from '../data/credentials';
import { useReveal } from '../hooks/useReveal';

export function Expertise() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, visible } = useReveal<HTMLElement>();
  const activeItem = expertiseData[activeIndex];

  return (
    <section
      id="expertise"
      ref={ref}
      aria-labelledby="expertise-heading"
      className="bg-[#0C0C0C] py-24 text-[#F4F3EF] md:py-32"
    >
      <div className="mx-auto max-w-[1800px] px-6 md:px-10 lg:px-12">
        <div
          className={`flex flex-col justify-between gap-6 border-b border-[#262624] pb-10 lg:flex-row lg:items-end reveal-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="font-mono text-xs text-[#8B1E2D]">02. Core Expertise</p>
            <h2
              id="expertise-heading"
              className="mt-4 max-w-2xl font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.025em]"
            >
              Eight connected disciplines behind modern growth.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A3A39D]">
            Select a focus area to see how research, execution, and measurement fit
            together in practice.
          </p>
        </div>

        <div
          className={`mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 reveal-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          {/* Interactive Index List */}
          <div
            className="divide-y divide-[#262624] lg:col-span-6"
            role="tablist"
            aria-label="Core expertise areas"
          >
            {expertiseData.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex w-full items-center justify-between gap-4 py-4 text-left transition-colors duration-200 md:py-5 ${
                    isActive ? 'text-[#8B1E2D]' : 'text-[#F4F3EF] hover:text-[#8B1E2D]'
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isActive ? 'text-[#8B1E2D]' : 'text-[#A3A39D]'
                      }`}
                    >
                      {item.index}
                    </span>
                    <span className="font-display text-lg font-medium tracking-tight md:text-2xl">
                      {item.title}
                    </span>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isActive
                        ? 'translate-x-1 text-[#8B1E2D]'
                        : 'text-[#A3A39D] opacity-60 group-hover:translate-x-1 group-hover:text-[#8B1E2D] group-hover:opacity-100'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Focused Detail Panel */}
          <div className="lg:col-span-6">
            <div
              role="tabpanel"
              aria-label={activeItem.title}
              className="flex h-full flex-col justify-between rounded-sm border border-[#262624] bg-[#121212] p-8 md:p-10 lg:sticky lg:top-24"
            >
              <div>
                <p className="font-mono text-xs text-[#8B1E2D] tabular-nums">
                  {activeItem.index}. Focus Area
                </p>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#F4F3EF] md:text-3xl">
                  {activeItem.title}
                </h3>
                <p className="mt-5 text-base font-medium leading-relaxed text-[#F4F3EF]">
                  {activeItem.summary}
                </p>
                <p className="mt-4 text-sm leading-[1.75] text-[#A3A39D] md:text-base">
                  {activeItem.detail}
                </p>
              </div>

              <div className="mt-10 border-t border-[#262624] pt-6">
                <p className="font-mono text-xs text-[#A3A39D]">Core Areas Included</p>
                <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {activeItem.disciplines.map((disc) => (
                    <li
                      key={disc}
                      className="flex items-center gap-2.5 text-sm text-[#F4F3EF]"
                    >
                      <span
                        className="h-px w-3 shrink-0 bg-[#8B1E2D]"
                        aria-hidden="true"
                      />
                      <span>{disc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
