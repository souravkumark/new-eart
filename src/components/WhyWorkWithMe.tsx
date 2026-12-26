import React from 'react';
import { Rocket, Users, Clock, Award, RotateCw } from 'lucide-react';
import { CREATIVE_DIRECTOR_IMAGE, STUDIO_STATS } from '../data/mockData';

interface WhyWorkWithMeProps {
  onOpenContact: () => void;
}

export const WhyWorkWithMe: React.FC<WhyWorkWithMeProps> = ({ onOpenContact }) => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 py-20 bg-[#08080a] border-t border-zinc-900/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Fiery Red Portrait Image */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-zinc-800/80 bg-zinc-900 aspect-square shadow-2xl group">
              <img
                src={CREATIVE_DIRECTOR_IMAGE}
                alt="Portrait of Fluxora Studio's creative director"
                width={800}
                height={800}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90 saturate-125"
              />
              {/* Fiery Red Ambient Overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-transparent to-[#FF3B30]/20 mix-blend-color-dodge opacity-80"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-transparent to-transparent"
              />
            </div>
          </div>

          {/* Right Text & 2x2 Stats Grid */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-[#FF3B30]" aria-hidden="true" />
              <span>Why Work With Us</span>
            </div>

            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] font-display"
            >
              Designing Solutions <br />
              That Drive <span className="text-[#FF3B30]">Real Impact</span>
            </h2>

            <p className="mt-6 text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl">
              At Fluxora® Studio, we bring together designers, strategists, and engineers to craft bold, thoughtful digital experiences made with care and curiosity.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800 text-xs font-semibold text-white transition-all duration-200 group hover:border-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30]"
              >
                <span>Let&apos;s Talk</span>
                <div
                  aria-hidden="true"
                  className="w-6 h-6 rounded-full border border-zinc-700 group-hover:border-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-180"
                >
                  <RotateCw className="w-3 h-3 text-zinc-300 group-hover:text-white" />
                </div>
              </button>
            </div>

            {/* 2x2 Stats Grid Container */}
            <div className="mt-12 grid grid-cols-2 gap-px bg-zinc-800/60 border border-zinc-800/80 rounded-2xl overflow-hidden">
              <div className="bg-[#121216] p-6 flex flex-col justify-between">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4 text-zinc-300">
                  <Rocket className="w-4 h-4 text-zinc-300" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-2xl sm:text-3xl font-bold text-white font-display">
                    {STUDIO_STATS.projectsDelivered}
                  </span>
                  <p className="text-xs text-zinc-400 mt-1">Successful Projects</p>
                </div>
              </div>

              <div className="bg-[#121216] p-6 flex flex-col justify-between">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4 text-[#FF3B30]">
                  <Users className="w-4 h-4 text-[#FF3B30]" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-2xl sm:text-3xl font-bold text-[#FF3B30] font-display">
                    {STUDIO_STATS.happyClients}
                  </span>
                  <p className="text-xs text-zinc-400 mt-1">Happy Clients</p>
                </div>
              </div>

              <div className="bg-[#121216] p-6 flex flex-col justify-between">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4 text-zinc-300">
                  <Clock className="w-4 h-4 text-zinc-300" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-2xl sm:text-3xl font-bold text-white font-display">
                    {STUDIO_STATS.yearsExperience}
                  </span>
                  <p className="text-xs text-zinc-400 mt-1">Years of Experience</p>
                </div>
              </div>

              <div className="bg-[#121216] p-6 flex flex-col justify-between">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4 text-zinc-300">
                  <Award className="w-4 h-4 text-zinc-300" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-2xl sm:text-3xl font-bold text-white font-display">
                    {STUDIO_STATS.awardsWon}
                  </span>
                  <p className="text-xs text-zinc-400 mt-1">Awards Won</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
