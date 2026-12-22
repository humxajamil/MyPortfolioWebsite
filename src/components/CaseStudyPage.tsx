import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { projectsData } from '../data/projects';
import { Project } from '../types/portfolio';
import { SeoHead } from './SeoHead';

interface CaseStudyPageProps {
  project: Project;
  onBackHome: (sectionId?: string) => void;
  onOpenProject: (slug: string) => void;
}

export function CaseStudyPage({
  project,
  onBackHome,
  onOpenProject,
}: CaseStudyPageProps) {
  const currentIndex = projectsData.findIndex((p) => p.slug === project.slug);
  const prevProject = projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  const pageUrl = `${siteConfig.websiteUrl}/projects/${project.slug}`;

  return (
    <article className="min-h-screen bg-[#080808] pt-16 text-[#F4F3EF]">
      <SeoHead
        title={`${project.title} – ${siteConfig.brandName}`}
        description={project.shortSummary}
        path={`/projects/${project.slug}`}
        type="article"
        breadcrumbs={[
          { name: 'Home', url: `${siteConfig.websiteUrl}/` },
          { name: 'Projects', url: `${siteConfig.websiteUrl}/#projects` },
          { name: project.title, url: pageUrl },
        ]}
      />

      {/* Dark Editorial Header */}
      <header className="border-b border-[#262624] bg-[#080808] py-14 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          {/* Accessible Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#A3A39D]">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome('home');
              }}
              className="hover:text-[#F4F3EF]"
            >
              Home
            </a>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <a
              href="/#projects"
              onClick={(e) => {
                e.preventDefault();
                onBackHome('projects');
              }}
              className="hover:text-[#F4F3EF]"
            >
              Projects
            </a>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-[#F4F3EF]">{project.title}</span>
          </nav>

          <button
            type="button"
            onClick={() => onBackHome('projects')}
            className="mb-8 inline-flex items-center gap-2 text-sm text-[#A3A39D] transition-colors hover:text-[#8B1E2D]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all projects
          </button>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#A3A39D] tabular-nums">
            <span className="text-[#8B1E2D]">Case Study {project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#F4F3EF]">{project.label}</span>
          </div>

          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.2rem,4.6vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F4F3EF]">
            {project.title}
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-[1.7] text-[#A3A39D] md:text-lg">
            {project.overview}
          </p>

          {/* Hero Media Preview */}
          <div className="mt-12 aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#262624] bg-[#121212]">
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Quick Spec Row */}
          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#262624] pt-8 sm:grid-cols-3">
            <div>
              <p className="font-mono text-xs text-[#A3A39D]">Project Type</p>
              <p className="mt-1.5 text-sm font-medium text-[#F4F3EF]">{project.label}</p>
            </div>
            <div>
              <p className="font-mono text-xs text-[#A3A39D]">Discipline</p>
              <p className="mt-1.5 text-sm font-medium text-[#F4F3EF]">{project.category}</p>
            </div>
            <div>
              <p className="font-mono text-xs text-[#A3A39D]">Tools &amp; Platforms</p>
              <p className="mt-1.5 text-sm font-medium text-[#F4F3EF]">
                {project.toolsUsed.join(', ')}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Light Editorial Body */}
      <div className="surface-light bg-[#F5F4F0] py-16 text-[#141413] md:py-24">
        <div className="mx-auto max-w-[1600px] space-y-14 px-6 md:px-10">
          {/* Authenticity Notice */}
          <div className="border-y border-[#D6D4CC] py-5 text-sm text-[#575652]">
            <span className="font-semibold text-[#141413]">Transparency note: </span>
            This entry is documented as a <span className="font-medium text-[#141413]">{project.label}</span>.
            No fabricated client logos, ad spend figures, ROAS, or revenue claims are included.
          </div>

          <section className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <h2 className="font-mono text-xs text-[#641722] md:col-span-3 md:pt-1">
              01. Business Challenge
            </h2>
            <p className="text-base leading-[1.8] text-[#2B2B28] md:col-span-9">
              {project.businessChallenge}
            </p>
          </section>

          <section className="grid grid-cols-1 gap-8 border-t border-[#D6D4CC] pt-12 md:grid-cols-12">
            <h2 className="font-mono text-xs text-[#641722] md:col-span-3 md:pt-1">
              02. Marketing Objectives
            </h2>
            <ul className="space-y-3 md:col-span-9">
              {project.marketingObjectives.map((obj) => (
                <li key={obj} className="flex items-start gap-3 text-base leading-[1.7] text-[#2B2B28]">
                  <span className="mt-3 h-px w-3.5 shrink-0 bg-[#641722]" aria-hidden="true" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="grid grid-cols-1 gap-8 border-t border-[#D6D4CC] pt-12 md:grid-cols-12">
            <h2 className="font-mono text-xs text-[#641722] md:col-span-3 md:pt-1">
              03. Target Audience
            </h2>
            <p className="text-base leading-[1.8] text-[#2B2B28] md:col-span-9">
              {project.targetAudience}
            </p>
          </section>

          <section className="grid grid-cols-1 gap-8 border-t border-[#D6D4CC] pt-12 md:grid-cols-12">
            <h2 className="font-mono text-xs text-[#641722] md:col-span-3 md:pt-1">
              04. Research
            </h2>
            <p className="text-base leading-[1.8] text-[#2B2B28] md:col-span-9">
              {project.research}
            </p>
          </section>

          <section className="grid grid-cols-1 gap-8 border-t border-[#D6D4CC] pt-12 md:grid-cols-12">
            <h2 className="font-mono text-xs text-[#641722] md:col-span-3 md:pt-1">
              05. Strategic Approach
            </h2>
            <p className="text-base leading-[1.8] text-[#2B2B28] md:col-span-9">
              {project.strategicApproach}
            </p>
          </section>

          <section className="grid grid-cols-1 gap-8 border-t border-[#D6D4CC] pt-12 md:grid-cols-12">
            <h2 className="font-mono text-xs text-[#641722] md:col-span-3 md:pt-1">
              06. Execution Components
            </h2>
            <ol className="space-y-4 md:col-span-9">
              {project.execution.map((step, i) => (
                <li key={step} className="flex items-baseline gap-4 text-base leading-[1.7] text-[#2B2B28]">
                  <span className="font-mono text-xs text-[#575652] tabular-nums shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="grid grid-cols-1 gap-8 border-t border-[#D6D4CC] pt-12 md:grid-cols-12">
            <h2 className="font-mono text-xs text-[#641722] md:col-span-3 md:pt-1">
              07. Outcomes &amp; Status
            </h2>
            <p className="text-base leading-[1.8] text-[#141413] md:col-span-9">
              {project.outcomes}
            </p>
          </section>

          <section className="grid grid-cols-1 gap-8 border-t border-[#D6D4CC] pt-12 md:grid-cols-12">
            <h2 className="font-mono text-xs text-[#641722] md:col-span-3 md:pt-1">
              08. Lessons Learned
            </h2>
            <ul className="space-y-3 md:col-span-9">
              {project.lessonsLearned.map((lesson) => (
                <li key={lesson} className="flex items-start gap-3 text-base leading-[1.7] text-[#2B2B28]">
                  <span className="mt-3 h-px w-3.5 shrink-0 bg-[#141413]" aria-hidden="true" />
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </section>

          {project.externalLinks.length > 0 && (
            <section className="grid grid-cols-1 gap-8 border-t border-[#D6D4CC] pt-12 md:grid-cols-12">
              <h2 className="font-mono text-xs text-[#641722] md:col-span-3 md:pt-1">
                External Links
              </h2>
              <div className="flex flex-wrap gap-6 md:col-span-9">
                {project.externalLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141413] underline underline-offset-4 hover:text-[#641722]"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Previous / Next Case Study Navigation */}
      <nav
        aria-label="Case study pagination"
        className="border-t border-[#262624] bg-[#0C0C0C] py-14"
      >
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-8 px-6 md:grid-cols-2 md:px-10">
          <button
            type="button"
            onClick={() => onOpenProject(prevProject.slug)}
            className="group flex flex-col items-start text-left"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs text-[#A3A39D] group-hover:text-[#8B1E2D]">
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous project
            </span>
            <span className="mt-2 font-display text-xl font-semibold text-[#F4F3EF] transition-colors group-hover:text-[#8B1E2D] md:text-2xl">
              {prevProject.title}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenProject(nextProject.slug)}
            className="group flex flex-col items-start text-left md:items-end md:text-right"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs text-[#A3A39D] group-hover:text-[#8B1E2D]">
              Next project
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <span className="mt-2 font-display text-xl font-semibold text-[#F4F3EF] transition-colors group-hover:text-[#8B1E2D] md:text-2xl">
              {nextProject.title}
            </span>
          </button>
        </div>
      </nav>
    </article>
  );
}
