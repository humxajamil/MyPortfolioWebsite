import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projectsData } from '../data/projects';
import { useReveal } from '../hooks/useReveal';

interface ProjectsGalleryProps {
  onOpenProject: (slug: string) => void;
}

const categories = ['All', 'Paid Search', 'Paid Social', 'SEO', 'Analytics', 'Strategy', 'Lifecycle'];

export function ProjectsGallery({ onOpenProject }: ProjectsGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { ref, visible } = useReveal<HTMLElement>();

  const filtered =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      ref={ref}
      aria-labelledby="projects-heading"
      className="bg-[#080808] py-24 text-[#F4F3EF] md:py-32"
    >
      <div className="mx-auto max-w-[1800px] px-6 md:px-10 lg:px-12">
        <div
          className={`flex flex-col justify-between gap-8 border-b border-[#262624] pb-10 lg:flex-row lg:items-end reveal-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="font-mono text-xs text-[#8B1E2D]">04. Selected Work &amp; Case Studies</p>
            <h2
              id="projects-heading"
              className="mt-4 max-w-2xl font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.025em]"
            >
              Strategic work built with honest labeling.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A3A39D]">
            Every entry below is clearly labeled as a practice project, demo campaign,
            conceptual strategy, or simulated framework—no fabricated client metrics or
            invented results.
          </p>
        </div>

        {/* Functional Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-[#262624] pb-5"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`relative pb-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#8B1E2D] after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:bg-[#8B1E2D]'
                    : 'text-[#A3A39D] hover:text-[#F4F3EF]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 2xl:grid-cols-3">
          {filtered.map((project, idx) => {
            const isFeatured = selectedCategory === 'All' && (idx === 0 || idx === 3);
            return (
              <article
                key={project.id}
                className={`group flex flex-col ${
                  isFeatured ? 'md:col-span-2 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12' : ''
                }`}
              >
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenProject(project.slug);
                  }}
                  className={`relative block aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#262624] bg-[#121212] ${
                    isFeatured ? 'lg:col-span-7' : ''
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-30"
                    aria-hidden="true"
                  />
                </a>

                <div className={`${isFeatured ? 'mt-7 lg:col-span-5 lg:mt-0' : 'mt-6'}`}>
                  {/* Clean unboxed metadata row */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#A3A39D] tabular-nums">
                    <span className="text-[#8B1E2D]">{project.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.label}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F4F3EF] transition-colors duration-200 group-hover:text-[#8B1E2D] md:text-[1.85rem] md:leading-[1.15]">
                    <a
                      href={`/projects/${project.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenProject(project.slug);
                      }}
                    >
                      {project.title}
                    </a>
                  </h3>

                  <p className="mt-3.5 text-sm leading-[1.7] text-[#A3A39D] md:text-[0.95rem]">
                    {project.shortSummary}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#262624] pt-4">
                    <span className="text-xs text-[#A3A39D] truncate pr-4">
                      {project.toolsUsed.slice(0, 3).join(' · ')}
                    </span>
                    <a
                      href={`/projects/${project.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenProject(project.slug);
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F3EF] transition-colors hover:text-[#8B1E2D] whitespace-nowrap shrink-0"
                    >
                      Read case study
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
