import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { philosophyStages } from '../data/credentials';
import { useReveal } from '../hooks/useReveal';

export function GrowthPhilosophy() {
  const [activeStage, setActiveStage] = useState(0);
  const { ref, visible } = useReveal<HTMLElement>();
  const stage = philosophyStages[activeStage];

  return (
    <section
      id="philosophy"
      ref={ref}
      aria-labelledby="philosophy-heading"
      className="bg-[#080808] py-24 text-[#F4F3EF] md:py-32"
    >
      <div className="mx-auto max-w-[1800px] px-6 md:px-10 lg:px-12">
        <div
          className={`flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end reveal-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="font-mono text-xs text-[#8B1E2D]">08. Growth Philosophy</p>
            <h2
              id="philosophy-heading"
              className="mt-4 font-display text-[clamp(2.3rem,4.6vw,4rem)] font-semibold leading-[1.03] tracking-[-0.03em]"
            >
              Growth Is Not Guesswork.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A3A39D] md:text-base">
            A five-stage loop keeping research, strategy, execution, measurement, and
            optimization connected.
          </p>
        </div>

        {/* Interactive 5-Stage Horizontal Process Track */}
        <div
          className={`grid grid-cols-2 gap-0 border-y border-[#262624] sm:grid-cols-5 reveal-up ${
            visible ? 'is-visible' : ''
          }`}
          role="tablist"
          aria-label="Five-stage growth philosophy"
        >
          {philosophyStages.map((item, idx) => {
            const isActive = idx === activeStage;
            const isPast = idx < activeStage;
            return (
              <button
                key={item.index}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStage(idx)}
                className={`relative flex flex-col items-start gap-2 border-b border-[#262624] px-4 py-5 text-left transition-colors duration-200 sm:border-b-0 sm:border-r sm:last:border-r-0 md:px-6 md:py-6 ${
                  isActive
                    ? 'bg-[#121212] text-[#F4F3EF]'
                    : 'bg-transparent text-[#A3A39D] hover:bg-[#101010] hover:text-[#F4F3EF]'
                }`}
              >
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-[#8B1E2D]' : isPast ? 'text-[#F4F3EF]' : 'text-[#A3A39D]'
                  }`}
                >
                  {item.index}
                </span>
                <span className="font-display text-base font-semibold tracking-tight md:text-lg">
                  {item.shortLabel}
                </span>
                {/* Active hairline indicator */}
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] transition-opacity duration-200 ${
                    isActive ? 'bg-[#8B1E2D] opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Active Stage Storytelling Panel */}
        <div
          role="tabpanel"
          aria-label={`Stage ${stage.index}: ${stage.title}`}
          className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          <div className="lg:col-span-5">
            <span className="font-display text-[clamp(3.5rem,7vw,5.5rem)] font-semibold leading-none tracking-[-0.04em] text-[#8B1E2D] tabular-nums">
              {stage.index}
            </span>
            <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#F4F3EF] md:text-4xl">
              {stage.title}
            </h3>
            <p className="mt-3 text-base font-medium leading-relaxed text-[#F4F3EF]">
              {stage.summary}
            </p>

            {/* Step controls */}
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveStage((prev) => (prev - 1 + philosophyStages.length) % philosophyStages.length)
                }
                aria-label="Previous growth stage"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#262624] text-[#F4F3EF] transition-colors hover:border-[#8B1E2D] hover:text-[#8B1E2D]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveStage((prev) => (prev + 1) % philosophyStages.length)}
                aria-label="Next growth stage"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#262624] text-[#F4F3EF] transition-colors hover:border-[#8B1E2D] hover:text-[#8B1E2D]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="ml-2 font-mono text-xs text-[#A3A39D] tabular-nums">
                {activeStage + 1} / {philosophyStages.length}
              </span>
            </div>
          </div>

          <div className="border-t border-[#262624] pt-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-2">
            <p className="text-base leading-[1.8] text-[#A3A39D] md:text-lg">
              {stage.description}
            </p>

            <div className="mt-10 border-t border-[#262624] pt-7">
              <p className="font-mono text-xs text-[#A3A39D]">Questions guiding this stage</p>
              <ul className="mt-4 space-y-3">
                {stage.questions.map((q) => (
                  <li key={q} className="flex items-start gap-3 text-sm leading-relaxed text-[#F4F3EF] md:text-base">
                    <span className="mt-3 h-px w-3.5 shrink-0 bg-[#8B1E2D]" aria-hidden="true" />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
