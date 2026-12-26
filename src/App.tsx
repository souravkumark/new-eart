import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedWork } from './components/FeaturedWork';
import { Services } from './components/Services';
import { WhyWorkWithMe } from './components/WhyWorkWithMe';
import { Testimonials } from './components/Testimonials';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ContactModal } from './components/ContactModal';
import { Project, ProjectFilter } from './types';

const SECTION_IDS = ['home', 'portfolio', 'services', 'about', 'contact'];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [inquirySubject, setInquirySubject] = useState('');
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleOpenContact = (subject = '') => {
    setInquirySubject(subject);
    setContactModalOpen(true);
  };

  const handleScrollToPortfolio = () => {
    const el = document.getElementById('portfolio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFilterPortfolio = (filter: ProjectFilter) => {
    setActiveFilter(filter);
    handleScrollToPortfolio();
  };

  const handleInquireFromProject = (projectTitle: string) => {
    setSelectedProject(null);
    handleOpenContact(projectTitle);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#08080a] text-white flex flex-col font-sans selection:bg-[#FF3B30] selection:text-white">
        {/* Skip to Main Content Link for Keyboard Users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#FF3B30] focus:text-white focus:text-xs focus:font-semibold focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip to main content
        </a>

        {/* Navigation Header */}
        <Header
          activeSection={activeSection}
          onOpenContact={() => handleOpenContact()}
          onFilterPortfolio={handleFilterPortfolio}
        />

        {/* Main Content Sections */}
        <main id="main-content" className="flex-grow">
          <Hero onViewWork={handleScrollToPortfolio} />

          <FeaturedWork
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            onSelectProject={(proj) => setSelectedProject(proj)}
          />

          <Services onInquireService={(serviceTitle) => handleOpenContact(serviceTitle)} />

          <WhyWorkWithMe onOpenContact={() => handleOpenContact()} />

          <Testimonials />

          <CtaBanner />
        </main>

        {/* Footer */}
        <Footer
          onFilterPortfolio={handleFilterPortfolio}
          onInquireService={(serviceTitle) => handleOpenContact(serviceTitle)}
        />

        {/* Interactive Modals */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onInquire={handleInquireFromProject}
        />

        <ContactModal
          isOpen={contactModalOpen}
          initialSubject={inquirySubject}
          onClose={() => {
            setContactModalOpen(false);
            setInquirySubject('');
          }}
        />
      </div>
    </MotionConfig>
  );
}
