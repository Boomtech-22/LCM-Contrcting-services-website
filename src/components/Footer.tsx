import {SITE_CONFIG} from '../config/siteConfig';
import type {ProjectTypeOption} from '../data/projects';

interface FooterProps {
  onSelectServiceEstimate: (projectType: ProjectTypeOption) => void;
}

export function Footer({onSelectServiceEstimate}: FooterProps) {
  return (
    <footer className="bg-[#121316] text-neutral-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={SITE_CONFIG.logoPath}
                alt={SITE_CONFIG.logoAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-11 h-11 object-cover rounded-[3px] border border-white/15 bg-[#0D0D0F] shrink-0"
              />
              <div>
                <p className="font-display font-bold text-lg text-white">
                  {SITE_CONFIG.businessName}
                </p>
                <p className="text-xs text-neutral-400">
                  {SITE_CONFIG.serviceCities} · {SITE_CONFIG.serviceRegion}
                </p>
              </div>
            </div>

            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              Pole barn construction, residential home additions, and concrete
              work built for homeowners across Western New York.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-white tracking-wide mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#top" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-white transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="hover:text-white transition-colors"
                >
                  Project Gallery
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-white tracking-wide mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onSelectServiceEstimate('Pole Barn Construction')
                  }
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Pole Barn Construction
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectServiceEstimate('Home Addition')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Home Additions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectServiceEstimate('Concrete Work')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Concrete Work
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Facebook */}
          <div className="lg:col-span-3 space-y-2 text-sm">
            <h3 className="text-xs font-semibold text-white tracking-wide mb-4">
              Contact
            </h3>
            <p>
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-mono text-white hover:text-[#E28A68] transition-colors tabular-nums"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${SITE_CONFIG.primaryEmail}`}
                className="text-neutral-300 hover:text-white transition-colors break-all"
              >
                {SITE_CONFIG.primaryEmail}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${SITE_CONFIG.secondaryEmail}`}
                className="text-neutral-400 hover:text-white transition-colors break-all"
              >
                {SITE_CONFIG.secondaryEmail}
              </a>
            </p>
            <p className="text-neutral-400">{SITE_CONFIG.streetAddress}</p>
            <div className="pt-2">
              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[#E28A68] hover:text-white underline underline-offset-4 transition-colors"
              >
                {SITE_CONFIG.facebookLabel}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-neutral-500">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.businessName}.
            Serving homeowners across {SITE_CONFIG.serviceRegion}.
          </p>
          <p>Pole Barns · Home Additions · Concrete Work</p>
        </div>
      </div>
    </footer>
  );
}
