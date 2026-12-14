import {ArrowRight, Phone} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';

interface AboutSectionProps {
  onRequestEstimate: () => void;
}

export function AboutSection({onRequestEstimate}: AboutSectionProps) {
  return (
    <section id="about" className="py-20 sm:py-24 bg-white border-b border-[#DDD9D0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Brand Crest Showcase featuring the supplied emblem */}
          <div className="lg:col-span-5 bg-[#0F1012] border border-[#26282E] rounded-[4px] p-8 sm:p-10 flex flex-col items-center justify-between text-center">
            <div className="w-full flex-1 flex items-center justify-center py-4">
              <img
                src={SITE_CONFIG.logoPath}
                alt={SITE_CONFIG.logoAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-full max-w-[300px] h-auto object-contain rounded-[4px]"
              />
            </div>

            <div className="w-full pt-6 mt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
              <span className="text-neutral-400">
                Serving {SITE_CONFIG.serviceRegion}
              </span>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 font-mono text-white hover:text-[#E28A68] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#E28A68]" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Grounded About Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#9E3F1C] mb-2">
              About {SITE_CONFIG.businessName}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#18191C] text-balance">
              Local construction built for Western New York homeowners
            </h2>

            <div className="mt-6 space-y-4 text-base text-[#4B4E54] leading-relaxed">
              <p>
                {SITE_CONFIG.businessName} is a local construction service led by{' '}
                {SITE_CONFIG.ownerName}, working directly with homeowners across{' '}
                {SITE_CONFIG.serviceRegion} on pole barn construction, home
                additions, and concrete work.
              </p>
              <p>
                Every project starts with a straightforward conversation about
                what you need on your property—whether that means putting up a
                custom post-frame workshop, expanding your home’s living space,
                or pouring a clean, properly sloped driveway, patio, or barn
                slab.
              </p>
              <p>
                Homeowners work directly with the crew building their project,
                with practical planning, clear scheduling, and steady attention
                to detail from site preparation through final cleanup.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#EAE7DF] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs font-medium text-[#6B6E75]">
                  Service Area
                </p>
                <p className="mt-1 text-sm font-semibold text-[#18191C]">
                  {SITE_CONFIG.serviceCities}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#6B6E75]">
                  Based In
                </p>
                <p className="mt-1 text-sm font-semibold text-[#18191C]">
                  Medina, NY
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#6B6E75]">
                  Direct Contact
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[#18191C] tabular-nums">
                  {SITE_CONFIG.phoneDisplay}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onRequestEstimate}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#18191C] hover:bg-[#B64D25] rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Talk With {SITE_CONFIG.ownerName} About Your Build</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
