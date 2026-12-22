import { toolkitData } from '../data/credentials';
import { ToolkitItem } from '../types/portfolio';
import { useReveal } from '../hooks/useReveal';

const groupOrder: ToolkitItem['category'][] = [
  'Paid Acquisition',
  'Search & Visibility',
  'Analytics & Tagging',
  'Creative & Reporting',
  'AI & Workflow Automation',
];

export function Toolkit() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="toolkit"
      ref={ref}
      aria-labelledby="toolkit-heading"
      className="surface-light bg-[#F5F4F0] py-24 text-[#141413] md:py-32"
    >
      <div className="mx-auto max-w-[1800px] px-6 md:px-10 lg:px-12">
        <div
          className={`grid grid-cols-1 gap-8 border-b border-[#D6D4CC] pb-10 lg:grid-cols-12 lg:items-end reveal-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#641722]">07. Marketing Toolkit</p>
            <h2
              id="toolkit-heading"
              className="mt-4 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.025em]"
            >
              Platforms organized by the job they do.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#575652] lg:col-span-5 lg:pl-6 md:text-base">
            Every tool entry is grouped around its real marketing purpose—acquisition,
            visibility, measurement, communication, or workflow speed.
          </p>
        </div>

        <div className={`mt-12 space-y-14 reveal-up ${visible ? 'is-visible' : ''}`}>
          {groupOrder.map((group) => {
            const items = toolkitData.filter((tool) => tool.category === group);
            return (
              <div
                key={group}
                className="grid grid-cols-1 gap-8 border-b border-[#D6D4CC] pb-12 last:border-b-0 last:pb-0 lg:grid-cols-12"
              >
                <div className="lg:col-span-3">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-[#141413]">
                    {group}
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-3">
                  {items.map((tool) => (
                    <div key={tool.name} className="flex flex-col">
                      <div className="flex items-center gap-3">
                        <span
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#D6D4CC] bg-[#EBEAE4] font-mono text-xs font-medium text-[#141413]"
                          aria-hidden="true"
                        >
                          {tool.mark}
                        </span>
                        <span className="font-display text-base font-semibold text-[#141413]">
                          {tool.name}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#575652]">
                        {tool.purpose}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
