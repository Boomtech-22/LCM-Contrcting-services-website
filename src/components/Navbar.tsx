import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';

interface NavbarProps {
  onRequestEstimate: () => void;
}

const NAV_LINKS = [
  {label: 'Services', href: '#services'},
  {label: 'Projects', href: '#projects'},
  {label: 'About', href: '#about'},
  {label: 'Contact', href: '#contact'},
];

export function Navbar({onRequestEstimate}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#16171A]/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#top"
          className="flex items-center gap-3 text-white font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C95B31]"
        >
          <img
            src={SITE_CONFIG.logoPath}
            alt={SITE_CONFIG.logoAlt}
            referrerPolicy="no-referrer"
            className="w-9 h-9 object-cover rounded-[3px] border border-white/15 bg-[#0D0D0F] shrink-0"
          />
          <span className="font-display text-base sm:text-lg tracking-tight">
            {SITE_CONFIG.businessName}
          </span>
        </a>

        {/* Zone 2: Single-line primary navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 whitespace-nowrap shrink-0 hover:text-white transition-colors duration-150 border-b border-transparent hover:border-[#C95B31] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C95B31]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestEstimate}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#B64D25] hover:bg-[#9E3F1C] rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Request Estimate
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-neutral-200 hover:text-white hover:bg-white/10 rounded-[4px] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1B1D21] border-t border-white/10 px-4 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileNavClick}
                className="px-3 py-3 text-base font-medium text-neutral-200 hover:text-white hover:bg-white/5 rounded-[4px] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestEstimate();
              }}
              className="mt-2 w-full px-4 py-3 text-sm font-semibold text-white bg-[#B64D25] hover:bg-[#9E3F1C] rounded-[4px] transition-colors text-center cursor-pointer"
            >
              Request a Free Estimate
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
