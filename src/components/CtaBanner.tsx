import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CONTACT_INFO } from '../data/mockData';

export const CtaBanner: React.FC = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 py-12 bg-[#08080a]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-[#121216] border border-zinc-800/80 p-8 sm:p-12 lg:p-16 overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-2xl">
          {/* Generative Red Wave Accent on Right */}
          <div
            aria-hidden="true"
            className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none opacity-40 md:opacity-70 bg-[radial-gradient(ellipse_at_right,_var(--tw-gradient-stops))] from-[#FF3B30]/30 via-transparent to-transparent"
          />

          <div className="relative z-10 max-w-xl">
            <h2
              id="contact-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight font-display"
            >
              Let&apos;s Create Something Impactful Together
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-zinc-300">
              Have a project in mind or want to chat? We&apos;d love to hear from you.
            </p>
          </div>

          <div className="relative z-10">
            <a
              href={CONTACT_INFO.whatsappGreeting}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-[#FF3B30] hover:bg-[#e03026] text-white text-xs sm:text-sm font-semibold pl-6 pr-2 py-2 rounded-full transition-all duration-300 shadow-[0_4px_25px_rgba(255,59,48,0.35)] hover:shadow-[0_6px_30px_rgba(255,59,48,0.5)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Start a Project</span>
              <div
                aria-hidden="true"
                className="w-8 h-8 rounded-full bg-white text-zinc-950 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1"
              >
                <ArrowRight className="w-4 h-4" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
