import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ProjectFilter } from '../types';

interface HeaderProps {
  activeSection: string;
  onOpenContact: () => void;
  onFilterPortfolio: (filter: ProjectFilter) => void;
}

const FILTER_OPTIONS: { label: string; value: ProjectFilter }[] = [
  { label: 'All Projects', value: 'All' },
  { label: 'UI/UX & Web', value: 'UI/UX & Web' },
  { label: 'Brand Identity', value: 'Brand Identity' },
];

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onOpenContact,
  onFilterPortfolio,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portfolioDropdown, setPortfolioDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setPortfolioDropdown(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPortfolioDropdown(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navLinkClass = (sectionId: string) =>
    `transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30] rounded-md px-1 py-0.5 ${
      activeSection === sectionId ? 'text-white font-semibold' : 'text-zinc-300 hover:text-white'
    }`;

  const handleSelectFilter = (filter: ProjectFilter) => {
    onFilterPortfolio(filter);
    setPortfolioDropdown(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#08080a]/85 backdrop-blur-md border-b border-zinc-900/70 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30] rounded-lg px-1"
          aria-label="Fluxora Studio Home"
        >
          <div className="relative w-8 h-8 flex items-center justify-center" aria-hidden="true">
            <div className="grid grid-cols-2 gap-0.5 transform rotate-45 transition-transform duration-300 group-hover:rotate-90">
              <span className="w-3.5 h-3.5 bg-[#FF3B30] rounded-sm shadow-[0_0_8px_rgba(255,59,48,0.5)]" />
              <span className="w-3.5 h-3.5 bg-[#FF5E00] rounded-sm" />
              <span className="w-3.5 h-3.5 bg-[#E62E25] rounded-sm" />
              <span className="w-3.5 h-3.5 bg-[#CC2920] rounded-sm" />
            </div>
          </div>
          <span className="text-xl font-bold tracking-tight text-white font-display">
            Fluxora<span className="text-xs align-top ml-0.5 text-zinc-400">®</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium">
          <a href="#home" className={navLinkClass('home')}>
            Home
          </a>

          <div
            ref={dropdownRef}
            className="relative flex items-center"
            onMouseEnter={() => setPortfolioDropdown(true)}
            onMouseLeave={() => setPortfolioDropdown(false)}
          >
            <a href="#portfolio" className={navLinkClass('portfolio')}>
              Portfolio
            </a>
            <button
              type="button"
              onClick={() => setPortfolioDropdown((prev) => !prev)}
              aria-label="Toggle portfolio filters menu"
              aria-expanded={portfolioDropdown}
              aria-haspopup="menu"
              className="ml-1 p-1 text-zinc-400 hover:text-white transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30]"
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  portfolioDropdown ? 'rotate-180 text-white' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {portfolioDropdown && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 w-48 bg-[#121216] border border-zinc-800 rounded-xl shadow-2xl py-2 mt-1 z-50"
                >
                  {FILTER_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      role="menuitem"
                      onClick={() => handleSelectFilter(option.value)}
                      className="w-full text-left block px-4 py-2 text-xs text-zinc-300 hover:text-white hover:bg-zinc-800/70 transition-colors focus-visible:outline-none focus-visible:bg-zinc-800/70 focus-visible:text-white"
                    >
                      {option.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a href="#services" className={navLinkClass('services')}>
            Services
          </a>

          <a href="#about" className={navLinkClass('about')}>
            About
          </a>

          <a href="#contact" className={navLinkClass('contact')}>
            Contact
          </a>
        </nav>

        {/* Right CTA Button */}
        <div className="hidden md:flex items-center">
          <button
            type="button"
            onClick={onOpenContact}
            className="bg-white hover:bg-zinc-200 text-zinc-950 font-semibold px-5 py-2.5 rounded-full text-xs transition-all duration-200 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30]"
          >
            Let&apos;s Work Together
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 text-zinc-300 hover:text-white transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30]"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-[#0c0c0e] border-b border-zinc-800"
          >
            <div className="px-6 py-6 flex flex-col gap-3">
              {[
                { id: 'home', label: 'Home' },
                { id: 'portfolio', label: 'Portfolio' },
                { id: 'services', label: 'Services' },
                { id: 'about', label: 'About' },
                { id: 'contact', label: 'Contact' },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-medium py-1.5 transition-colors ${
                    activeSection === item.id
                      ? 'text-[#FF3B30]'
                      : 'text-zinc-200 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              ))}

              <div className="pt-2 border-t border-zinc-800/80 flex flex-wrap gap-2">
                {FILTER_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleSelectFilter(option.value)}
                    className="px-3 py-1.5 rounded-full text-xs bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors"
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="mt-3 w-full bg-white hover:bg-zinc-200 text-zinc-950 font-semibold py-3 rounded-full text-sm flex items-center justify-center gap-2 transition-colors"
              >
                Let&apos;s Work Together
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
