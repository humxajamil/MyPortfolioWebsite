import { useCallback, useEffect, useState } from 'react';
import { siteConfig } from './config/siteConfig';
import { projectsData } from './data/projects';
import { insightsData } from './data/insights';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Expertise } from './components/Expertise';
import { Services } from './components/Services';
import { ProjectsGallery } from './components/ProjectsGallery';
import { CaseStudyPage } from './components/CaseStudyPage';
import { Experience } from './components/Experience';
import { Credentials } from './components/Credentials';
import { Toolkit } from './components/Toolkit';
import { GrowthPhilosophy } from './components/GrowthPhilosophy';
import { InsightsSection } from './components/InsightsSection';
import { ArticlePage } from './components/ArticlePage';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SeoHead } from './components/SeoHead';

export function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = useCallback((path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setPathname(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateHome = useCallback((sectionId?: string) => {
    const scrollToSection = () => {
      if (!sectionId || sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', sectionId && sectionId !== 'home' ? `/#${sectionId}` : '/');
      setPathname('/');
      requestAnimationFrame(() => {
        setTimeout(scrollToSection, 80);
      });
    } else {
      scrollToSection();
    }
  }, []);

  // Route matching
  const projectMatch = pathname.match(/^\/projects\/([^/]+)\/?$/);
  const matchedProject = projectMatch
    ? projectsData.find((p) => p.slug === projectMatch[1])
    : undefined;

  const articleMatch = pathname.match(/^\/insights\/([^/]+)\/?$/);
  const matchedArticle = articleMatch
    ? insightsData.find((a) => a.slug === articleMatch[1])
    : undefined;

  return (
    <div className="min-h-screen bg-[#080808] text-[#F4F3EF]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-[#8B1E2D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#080808]"
      >
        Skip to main content
      </a>

      <Navbar onNavigateHome={navigateHome} currentPath={pathname} />

      <main id="main-content">
        {matchedProject ? (
          <CaseStudyPage
            project={matchedProject}
            onBackHome={navigateHome}
            onOpenProject={(slug) => navigateTo(`/projects/${slug}`)}
          />
        ) : matchedArticle ? (
          <ArticlePage
            article={matchedArticle}
            onBackHome={navigateHome}
            onOpenArticle={(slug) => navigateTo(`/insights/${slug}`)}
          />
        ) : (
          <>
            <SeoHead
              title={siteConfig.seo.defaultTitle}
              description={siteConfig.seo.defaultDescription}
              path="/"
              type="website"
              includeProfessionalService
            />
            <Hero
              onNavigateSection={(id) => navigateHome(id)}
            />
            <About />
            <Expertise />
            <Services onNavigateContact={() => navigateHome('contact')} />
            <ProjectsGallery onOpenProject={(slug) => navigateTo(`/projects/${slug}`)} />
            <Experience />
            <Credentials />
            <Toolkit />
            <GrowthPhilosophy />
            <InsightsSection onOpenArticle={(slug) => navigateTo(`/insights/${slug}`)} />
            <ContactSection />
          </>
        )}
      </main>

      <Footer onNavigateHome={navigateHome} />
    </div>
  );
}

export default App;
