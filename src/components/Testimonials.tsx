import React from 'react';
import { TESTIMONIALS, HAPPY_CLIENT_BRANDS } from '../data/mockData';
import { Grid, Disc, Layers, Infinity as InfinityIcon, BookOpen, Sparkles } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const getBrandIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'zantic':
        return <Grid className="w-3.5 h-3.5" aria-hidden="true" />;
      case 'crona':
        return <Disc className="w-3.5 h-3.5" aria-hidden="true" />;
      case 'wagmi':
        return <Layers className="w-3.5 h-3.5" aria-hidden="true" />;
      case 'mercury':
        return <InfinityIcon className="w-3.5 h-3.5" aria-hidden="true" />;
      case 'bookstore':
        return <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />;
      default:
        return <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />;
    }
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="py-20 bg-[#08080a] border-t border-zinc-900/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">
            <span className="w-2 h-2 rounded-full bg-[#FF3B30]" aria-hidden="true" />
            <span>What Clients Say</span>
          </div>
          <h2
            id="testimonials-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-display"
          >
            Trusted by Brands, Loved by Clients
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.id}
              className="bg-[#121216] border border-zinc-800/80 rounded-2xl p-6 flex flex-col justify-between hover:border-zinc-700 transition-colors"
            >
              <blockquote className="text-xs sm:text-sm text-zinc-300 leading-relaxed italic">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-8 flex items-center gap-3 pt-4 border-t border-zinc-800/60">
                <img
                  src={t.avatar}
                  alt={t.author}
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  className="w-9 h-9 rounded-full object-cover ring-1 ring-zinc-700"
                />
                <div>
                  <h3 className="text-xs font-bold text-white">{t.author}</h3>
                  <p className="text-[11px] text-zinc-400">
                    {t.role}, {t.company}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}

          {/* Card 4: Our Happy Clients Logo Cloud */}
          <div className="bg-[#121216] border border-zinc-800/80 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-semibold text-zinc-300 block mb-4">
                Our Happy Clients
              </h3>
              <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-xs text-zinc-300">
                {HAPPY_CLIENT_BRANDS.map((brand) => (
                  <div
                    key={brand}
                    className="flex items-center gap-1.5 font-medium hover:text-white transition-colors"
                  >
                    <span className="text-zinc-400">{getBrandIcon(brand)}</span>
                    <span>{brand}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
