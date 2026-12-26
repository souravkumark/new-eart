import React, { useEffect, useRef } from 'react';
import { X, ArrowRight, Tag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onInquire: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onInquire,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (project) {
      previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
      const timer = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    } else {
      previouslyFocusedRef.current?.focus();
    }
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#121216] border border-zinc-800 rounded-3xl shadow-2xl text-white"
          >
            {/* Close Button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details dialog"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-zinc-900/90 border border-zinc-700 text-zinc-200 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Modal Image */}
            <div className="relative aspect-video w-full bg-zinc-950 overflow-hidden">
              <img
                src={project.image}
                alt={project.imageAlt}
                width={800}
                height={450}
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-transparent" />
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-[#FF3B30] uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h3 id="project-modal-title" className="text-2xl font-bold font-display mt-1">
                    {project.title}
                  </h3>
                </div>
                {project.stats && (
                  <div className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 font-mono">
                    {project.stats}
                  </div>
                )}
              </div>

              <p className="mt-4 text-sm text-zinc-300 leading-relaxed">{project.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-300"
                  >
                    <Tag className="w-3 h-3 text-zinc-400" aria-hidden="true" />
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-end gap-3 pt-6 border-t border-zinc-800/80">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full border border-zinc-700 text-xs text-zinc-200 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => onInquire(project.title)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF3B30] hover:bg-[#e03026] text-white text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Inquire About This Project</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
