import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import { PortraitImage } from './PortraitImage';

const focusPillars = [
  {
    label: 'Analytical clarity',
    note: 'Shaped by structured technical content, documentation discipline, and careful review habits.',
  },
  {
    label: 'Customer understanding',
    note: 'Grounded in real search intent, buyer questions, and friction-free digital experiences.',
  },
  {
    label: 'Modern execution',
    note: 'Pairing core marketing principles with clean measurement and practical AI workflows.',
  },
];

export function About() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="about-heading"
      className="surface-light bg-[#F5F4F0] py-24 text-[#141413] md:py-32"
    >
      <div className="mx-auto max-w-[1800px] px-6 md:px-10 lg:px-12">
        <div
          className={`grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 reveal-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          {/* Left Label & Reserved Editorial Visual Slot */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-[#641722]">01. About</p>
            <h2
              id="about-heading"
              className="mt-4 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#141413]"
            >
              Thoughtful marketing starts with curiosity and discipline.
            </h2>

            <div className="mt-10 hidden max-w-[290px] lg:block">
              <PortraitImage variant="editorial" />
            </div>
          </div>

          {/* Right Authentic Personal Story */}
          <div className="lg:col-span-8 lg:pl-8">
            <div className="max-w-[75ch] space-y-6 text-base leading-[1.75] text-[#2B2B28] md:text-[1.125rem] md:leading-[1.78]">
              {siteConfig.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'font-display text-xl font-medium leading-[1.45] text-[#141413] md:text-2xl'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Horizontal Editorial Principles Row */}
            <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#D6D4CC] pt-10 md:grid-cols-3">
              {focusPillars.map((pillar) => (
                <div key={pillar.label}>
                  <h3 className="font-display text-base font-semibold tracking-tight text-[#141413]">
                    {pillar.label}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#575652]">
                    {pillar.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
