import React from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/mockData';
import { ProjectFilter } from '../types';

interface FooterProps {
  onFilterPortfolio: (filter: ProjectFilter) => void;
  onInquireService: (serviceTitle: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onFilterPortfolio, onInquireService }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      aria-label="Footer"
      className="bg-[#08080a] border-t border-zinc-900/80 pt-16 pb-12 text-zinc-300 text-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-zinc-900">
          {/* Col 1: Brand & Slogan */}
          <div className="sm:col-span-2 lg:col-span-1 flex flex-col gap-3">
            <a
              href="#home"
              className="flex items-center gap-3 w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30] rounded-lg px-1"
              aria-label="Fluxora Studio Home"
            >
              <div className="relative w-6 h-6 flex items-center justify-center" aria-hidden="true">
                <div className="grid grid-cols-2 gap-0.5 transform rotate-45">
                  <span className="w-2.5 h-2.5 bg-[#FF3B30] rounded-sm" />
                  <span className="w-2.5 h-2.5 bg-[#FF5E00] rounded-sm" />
                  <span className="w-2.5 h-2.5 bg-[#E62E25] rounded-sm" />
                  <span className="w-2.5 h-2.5 bg-[#CC2920] rounded-sm" />
                </div>
              </div>
              <span className="text-lg font-bold tracking-tight text-white font-display">
                Fluxora<span className="text-[10px] align-top ml-0.5 text-zinc-400">®</span>
              </span>
            </a>
            <p className="text-zinc-400 text-xs max-w-xs mt-1 leading-relaxed">
              Crafting human-centered digital experiences that make a measurable impact.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h3 className="text-xs font-semibold text-white mb-4">Navigation</h3>
            <ul className="space-y-2.5">
              <li>
                <a href="#home" className="text-zinc-400 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-zinc-400 hover:text-white transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#services" className="text-zinc-400 hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="text-zinc-400 hover:text-white transition-colors">
                  About
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h3 className="text-xs font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2.5">
              {['UI/UX Design', 'Web Development', 'Brand Identity', 'Product Strategy'].map(
                (service) => (
                  <li key={service}>
                    <button
                      type="button"
                      onClick={() => onInquireService(service)}
                      className="text-zinc-400 hover:text-white transition-colors text-left"
                    >
                      {service}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Col 4: Selected Work */}
          <div>
            <h3 className="text-xs font-semibold text-white mb-4">Explore</h3>
            <ul className="space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => onFilterPortfolio('All')}
                  className="text-zinc-400 hover:text-white transition-colors"
                >
                  All Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onFilterPortfolio('UI/UX & Web')}
                  className="text-zinc-400 hover:text-white transition-colors"
                >
                  UI/UX &amp; Web
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onFilterPortfolio('Brand Identity')}
                  className="text-zinc-400 hover:text-white transition-colors"
                >
                  Brand Identity
                </button>
              </li>
              <li>
                <a href="#contact" className="text-zinc-400 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Let's Connect */}
          <div>
            <h3 className="text-xs font-semibold text-white mb-4">Let&apos;s Connect</h3>
            <div className="flex items-center gap-3 mb-4">
              <a
                href={CONTACT_INFO.whatsappGreeting}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Fluxora Studio on WhatsApp"
                className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                aria-label="Email Fluxora Studio"
                className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30]"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                aria-label="Call Fluxora Studio"
                className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="block text-zinc-200 hover:text-white font-medium transition-colors"
            >
              {CONTACT_INFO.email}
            </a>
            <a
              href={CONTACT_INFO.phoneHref}
              className="block text-zinc-400 hover:text-white mt-1.5 transition-colors"
            >
              {CONTACT_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-zinc-400 text-[11px]">
          <span>© {currentYear} Fluxora® Studio. All rights reserved.</span>
          <span className="hidden sm:inline text-zinc-600" aria-hidden="true">•</span>
          <a
            href="https://araplhn.org/4/8ffdf22c964ef1c50ff135a125d48719"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-white underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30] rounded"
          >
            Sponsored Link
          </a>
        </div>
      </div>
    </footer>
  );
};
