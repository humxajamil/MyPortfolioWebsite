import { credentialsData } from '../data/credentials';
import { useReveal } from '../hooks/useReveal';

export function Credentials() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="credentials"
      ref={ref}
      aria-labelledby="credentials-heading"
      className="bg-[#0C0C0C] py-24 text-[#F4F3EF] md:py-32"
    >
      <div className="mx-auto max-w-[1800px] px-6 md:px-10 lg:px-12">
        <div
          className={`flex flex-col justify-between gap-6 border-b border-[#262624] pb-10 lg:flex-row lg:items-end reveal-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="font-mono text-xs text-[#8B1E2D]">
              06. Education &amp; Certifications
            </p>
            <h2
              id="credentials-heading"
              className="mt-4 max-w-2xl font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.025em]"
            >
              Continuous learning across marketing, strategy, and AI.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A3A39D]">
            Professional certifications and specialized training in digital marketing,
            performance advertising, and emerging AI technologies.
          </p>
        </div>

        <div className={`divide-y divide-[#262624] reveal-up ${visible ? 'is-visible' : ''}`}>
          {credentialsData.map((cred, idx) => (
            <div
              key={cred.id}
              className="grid grid-cols-1 items-start gap-4 py-7 md:grid-cols-12 md:gap-6"
            >
              <span className="font-mono text-xs text-[#A3A39D] tabular-nums md:col-span-1 md:pt-1">
                {String(idx + 1).padStart(2, '0')}
              </span>

              <div className="md:col-span-6">
                <h3 className="font-display text-lg font-medium tracking-tight text-[#F4F3EF] md:text-xl">
                  {cred.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A3A39D]">
                  {cred.note}
                </p>
                {cred.imageUrl && (
                  <div className="mt-4 max-w-[220px] overflow-hidden rounded-sm border border-[#262624] bg-[#121212]">
                    <img
                      src={cred.imageUrl}
                      alt={`${cred.title} certificate from ${cred.issuer}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="text-sm text-[#A3A39D] md:col-span-3 md:pt-1">
                <p className="text-[#F4F3EF]">{cred.issuer}</p>
                <p className="mt-1 text-xs">{cred.type}</p>
              </div>

              <div className="flex flex-col items-start gap-1.5 md:col-span-2 md:items-end md:pt-1 md:text-right">
                <a
                  href={cred.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[#8B1E2D] underline underline-offset-4"
                >
                  {cred.status}
                </a>
                {cred.date && (
                  <span className="font-mono text-xs text-[#A3A39D] tabular-nums">
                    {cred.date}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
