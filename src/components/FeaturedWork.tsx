import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/mockData';
import { Project, ProjectFilter } from '../types';

interface FeaturedWorkProps {
  activeFilter: ProjectFilter;
  onFilterChange: (filter: ProjectFilter) => void;
  onSelectProject: (project: Project) => void;
}

const FILTERS: ProjectFilter[] = ['All', 'UI/UX & Web', 'Brand Identity'];

export const FeaturedWork: React.FC<FeaturedWorkProps> = ({
  activeFilter,
  onFilterChange,
  onSelectProject,
}) => {
  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterGroup === activeFilter);

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="scroll-mt-20 py-20 bg-[#08080a] border-t border-zinc-900/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-[#FF3B30]" aria-hidden="true" />
              <span>Our Portfolio</span>
            </div>
            <h2
              id="portfolio-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-display"
            >
              Featured Work
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="text-sm text-zinc-400 max-w-xs">
              Explore selected projects where strategy meets creativity.
            </p>
            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-2"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onFilterChange(filter)}
                    className={`px-3.5 py-2 rounded-full border text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30] ${
                      isActive
                        ? 'bg-[#FF3B30] border-[#FF3B30] text-white'
                        : 'border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 text-zinc-300 hover:text-white'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              aria-label={`View details for ${project.title}`}
              className="text-left group cursor-pointer bg-[#121216] border border-zinc-800/80 rounded-2xl overflow-hidden hover:border-zinc-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30]"
            >
              {/* Card Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-transparent opacity-80" />
              </div>

              {/* Card Meta & Details */}
              <div className="p-5 w-full flex items-center justify-between gap-3 mt-auto">
                <div>
                  <h3 className="text-base font-semibold text-white group-hover:text-[#FF3B30] transition-colors font-display">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">{project.category}</p>
                </div>
                <div
                  aria-hidden="true"
                  className="shrink-0 w-8 h-8 rounded-full border border-zinc-800 group-hover:border-[#FF3B30] group-hover:bg-[#FF3B30] text-zinc-400 group-hover:text-white flex items-center justify-center transition-all duration-300"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
