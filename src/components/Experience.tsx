import { experienceData } from '../data/credentials';
import { useReveal } from '../hooks/useReveal';

export function Experience() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="experience"
      ref={ref}
      aria-labelledby="experience-heading"
      className="surface-light bg-[#F5F4F0] py-24 text-[#141413] md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-12">
        <div
          className={`grid grid-cols-1 gap-8 border-b border-[#D6D4CC] pb-10 lg:grid-cols-12 lg:items-end reveal-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#641722]">05. Professional Experience</p>
            <h2
              id="experience-heading"
              className="mt-4 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.025em]"
            >
              A technical foundation built on accuracy and structured thinking.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#575652] lg:col-span-5 lg:pl-6 md:text-base">
            My professional history reflects technical content, documentation, and
            information management—skills that transfer directly into campaign clarity,
            data hygiene, and systematic growth workflows.
          </p>
        </div>

        <div className={`divide-y divide-[#D6D4CC] reveal-up ${visible ? 'is-visible' : ''}`}>
          {experienceData.map((role) => (
            <article
              key={role.id}
              className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-[#575652] tabular-nums">
                  {role.period}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#141413]">
                  {role.role}
                </h3>
                <p className="mt-1 text-base font-medium text-[#641722]">
                  {role.company}
                </p>
                <p className="mt-1 text-xs text-[#575652]">{role.location}</p>
              </div>

              <div className="lg:col-span-8">
                <p className="text-base leading-[1.75] text-[#2B2B28]">
                  {role.summary}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {role.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-[1.7] text-[#2B2B28] md:text-[0.95rem]"
                    >
                      <span
                        className="mt-3 h-px w-3.5 shrink-0 bg-[#141413]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 border-t border-[#D6D4CC] pt-4 text-xs text-[#575652]">
                  <span className="font-semibold text-[#141413]">
                    Transferable capabilities:{' '}
                  </span>
                  {role.transferableSkills.join(' · ')}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
