import {ArrowRight} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';

interface HeroSectionProps {
  onRequestEstimate: () => void;
  onExploreWork: () => void;
}

export function HeroSection({onRequestEstimate, onExploreWork}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative bg-[#16171A] text-white overflow-hidden"
    >
      {/* Background photograph + measured high-contrast scrim */}
      <div className="absolute inset-0">
        <img
          src="/assets/aistudio/image_97019afc.png"
          alt="Custom charcoal and black steel pole barn with poured concrete apron built by LCM Contracting Services in Western New York"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#121316]/92 via-[#121316]/72 to-[#121316]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#121316]/70 via-transparent to-transparent"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-[#E28A68] mb-4">
            {SITE_CONFIG.serviceCities} · {SITE_CONFIG.serviceRegion}
          </p>

          <h1 className="font-display font-bold tracking-tight text-white text-[clamp(2.25rem,4.4vw,3.85rem)] leading-[1.08] text-balance">
            Quality Construction. Built Around Your Needs.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-neutral-200 leading-relaxed max-w-xl">
            From custom pole barns to home additions and concrete work, we help
            homeowners across Western New York bring their projects to life.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onRequestEstimate}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#B64D25] hover:bg-[#9E3F1C] rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Request a Free Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onExploreWork}
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer backdrop-blur-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Our Work
            </button>
          </div>
        </div>
      </div>

      {/* Grounded capability strip along bottom edge of hero */}
      <div className="relative border-t border-white/15 bg-[#121316]/85 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 text-sm">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-[#E28A68] tabular-nums">01</span>
            <span className="text-neutral-200 font-medium">Custom Post-Frame Pole Barns</span>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-[#E28A68] tabular-nums">02</span>
            <span className="text-neutral-200 font-medium">Residential Home Additions</span>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-[#E28A68] tabular-nums">03</span>
            <span className="text-neutral-200 font-medium">Slabs, Driveways &amp; Concrete</span>
          </div>
        </div>
      </div>
    </section>
  );
}
