import React from 'react';
import { Globe, ArrowRight, BookOpen, Grid, Disc, Infinity as InfinityIcon, Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { HERO_AVATARS, PARTNERS, STUDIO_STATS } from '../data/mockData';

interface HeroProps {
  onViewWork: () => void;
}

const HERO_VIDEO_BASE =
  'https://res.cloudinary.com/maafytru/video/upload/v1785522242/gemini_generated_video_1472aee4_qh1lkm.mp4';
const HERO_VIDEO_OPTIMIZED_MP4 =
  'https://res.cloudinary.com/maafytru/video/upload/f_mp4,q_auto,w_1280/v1785522242/gemini_generated_video_1472aee4_qh1lkm.mp4';
const HERO_VIDEO_OPTIMIZED_WEBM =
  'https://res.cloudinary.com/maafytru/video/upload/f_webm,q_auto,w_1280/v1785522242/gemini_generated_video_1472aee4_qh1lkm.webm';
const HERO_VIDEO_POSTER =
  'https://res.cloudinary.com/maafytru/video/upload/so_0,f_jpg,q_auto,w_1280/v1785522242/gemini_generated_video_1472aee4_qh1lkm.jpg';

export const Hero: React.FC<HeroProps> = ({ onViewWork }) => {
  const prefersReducedMotion = useReducedMotion();

  const renderPartnerIcon = (icon: string) => {
    switch (icon) {
      case 'book':
        return <BookOpen className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />;
      case 'grid':
        return <Grid className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />;
      case 'circle':
        return <Disc className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />;
      case 'infinity':
        return <InfinityIcon className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />;
      default:
        return <Layers className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="home"
      className="scroll-mt-20 relative pt-12 pb-16 lg:pt-20 lg:pb-24 overflow-hidden"
    >
      {/* Background Video Layer (preserved loop & muted, with poster & reduced-motion fallback) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none" aria-hidden="true">
        <video
          autoPlay={!prefersReducedMotion}
          loop
          muted
          playsInline
          preload="metadata"
          poster={HERO_VIDEO_POSTER}
          className="w-full h-full object-cover"
        >
          <source src={HERO_VIDEO_OPTIMIZED_WEBM} type="video/webm" />
          <source src={HERO_VIDEO_OPTIMIZED_MP4} type="video/mp4" />
          <source src={HERO_VIDEO_BASE} type="video/mp4" />
        </video>
        {/* Subtle Vignette Overlay to maintain text contrast while showing full video */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-[#08080a]" />
      </div>

      {/* Subtle Glow Accent */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-0 w-96 h-96 bg-[#FF3B30]/15 rounded-full blur-[140px] pointer-events-none -translate-x-1/2 z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Top Eyebrow Badge */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800/80 text-zinc-200 text-xs font-medium mb-8 backdrop-blur-md shadow-lg"
        >
          <Globe className="w-3.5 h-3.5 text-zinc-300" aria-hidden="true" />
          <span>Human-centered design driven by impact</span>
        </motion.div>

        {/* 2. Main Headline */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[84px] font-bold text-white tracking-[-0.03em] leading-[1.02] font-display drop-shadow-md">
            Technology <br />
            Crafted for All <br />
            Not{' '}
            <span className="font-serif-italic font-normal text-zinc-200 tracking-normal inline-block ml-1">
              Machines
            </span>
          </h1>
        </motion.div>

        {/* 3. Subtitle Paragraph */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 text-base sm:text-lg text-zinc-200 max-w-xl font-normal leading-relaxed drop-shadow"
        >
          We create clear, intuitive, and accessible digital experiences shaped by real human behavior.
        </motion.p>

        {/* 4. Action Button & Social Proof Row */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center gap-6"
        >
          <button
            type="button"
            onClick={onViewWork}
            className="group inline-flex items-center gap-3 bg-[#FF3B30] hover:bg-[#e03026] text-white text-xs sm:text-sm font-semibold pl-6 pr-2 py-2 rounded-full transition-all duration-300 shadow-[0_4px_25px_rgba(255,59,48,0.45)] hover:shadow-[0_6px_35px_rgba(255,59,48,0.6)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>View Our Work</span>
            <div
              aria-hidden="true"
              className="w-8 h-8 rounded-full bg-white text-zinc-950 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1"
            >
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          {/* Overlapping Avatars & Social Proof Text */}
          <div className="flex items-center gap-3 bg-black/45 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-zinc-800/70">
            <div className="flex -space-x-2.5 overflow-hidden" aria-hidden="true">
              {HERO_AVATARS.map((src) => (
                <img
                  key={src}
                  width={36}
                  height={36}
                  decoding="async"
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-[#08080a] object-cover"
                  src={src}
                  alt=""
                />
              ))}
            </div>
            <div className="text-xs text-zinc-300 font-medium leading-tight">
              <span className="font-semibold text-white block">
                {STUDIO_STATS.happyClients} Happy Clients
              </span>
              <span className="text-zinc-300">Worldwide</span>
            </div>
          </div>
        </motion.div>

        {/* 5. Bottom Hero Row: Stat Cards (Left) & Partner Logos (Right) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 pt-8 border-t border-zinc-800/60 flex flex-col lg:flex-row lg:items-end justify-between gap-10"
        >
          {/* Stat Cards Grid (Left) */}
          <div className="grid grid-cols-2 gap-4 max-w-md w-full">
            <div className="bg-[#121216]/85 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-5 hover:border-zinc-700 transition-colors shadow-lg">
              <div className="flex items-start justify-between">
                <span className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-display">
                  {STUDIO_STATS.projectsDelivered}
                </span>
                <span className="text-zinc-400 text-lg font-mono" aria-hidden="true">
                  *
                </span>
              </div>
              <p className="mt-3 text-xs text-zinc-300 font-medium">Projects Delivered</p>
            </div>

            <div className="bg-[#121216]/85 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-5 hover:border-zinc-700 transition-colors shadow-lg">
              <div className="flex items-start justify-between">
                <span className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-display">
                  {STUDIO_STATS.clientSatisfaction}
                </span>
                <span className="text-zinc-400 text-lg font-mono" aria-hidden="true">
                  *
                </span>
              </div>
              <p className="mt-3 text-xs text-zinc-300 font-medium">Client Satisfaction</p>
            </div>
          </div>

          {/* Partner Logos Column (Right) */}
          <div className="flex flex-col items-start lg:items-end gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-300 px-1">
              Our Partners
            </span>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:gap-8 bg-black/40 backdrop-blur-md px-5 py-3 rounded-2xl sm:rounded-full border border-zinc-800/60">
              {PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="flex items-center gap-1.5 text-zinc-200 font-medium text-xs sm:text-sm"
                >
                  {renderPartnerIcon(partner.icon)}
                  <span>{partner.name}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
