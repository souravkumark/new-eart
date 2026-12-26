import React from 'react';
import { Layout, Code2, Palette, Compass, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/mockData';
import { ServiceItem } from '../types';

interface ServicesProps {
  onInquireService: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onInquireService }) => {
  const renderIcon = (icon: ServiceItem['icon']) => {
    switch (icon) {
      case 'layout':
        return <Layout className="w-5 h-5" aria-hidden="true" />;
      case 'code':
        return <Code2 className="w-5 h-5" aria-hidden="true" />;
      case 'palette':
        return <Palette className="w-5 h-5" aria-hidden="true" />;
      case 'compass':
        return <Compass className="w-5 h-5" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 py-20 bg-[#08080a] border-t border-zinc-900/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-[#FF3B30]" aria-hidden="true" />
              <span>Our Services</span>
            </div>
            <h2
              id="services-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-display"
            >
              Capabilities Built for Growth
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-sm">
            From early product strategy to polished launches, we craft digital experiences end to end.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onInquireService(service.title)}
              className="text-left group bg-[#121216] border border-zinc-800/80 hover:border-zinc-700 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30]"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 group-hover:border-[#FF3B30]/50 text-[#FF3B30] flex items-center justify-center mb-5 transition-colors">
                  {renderIcon(service.icon)}
                </div>
                <h3 className="text-base font-semibold text-white group-hover:text-[#FF3B30] transition-colors font-display">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-800/60 flex items-center justify-between text-xs font-medium text-zinc-300 group-hover:text-white transition-colors">
                <span>Discuss {service.title}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
