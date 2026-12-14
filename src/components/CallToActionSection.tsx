import {ArrowRight} from 'lucide-react';

interface CallToActionSectionProps {
  onRequestEstimate: () => void;
}

export function CallToActionSection({
  onRequestEstimate,
}: CallToActionSectionProps) {
  return (
    <section className="py-16 sm:py-20 bg-[#18191C] text-white border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-white text-balance">
            Planning Your Next Project?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-neutral-300 leading-relaxed">
            Let’s talk about what you’re looking to build. Get in touch to
            discuss your project and request an estimate.
          </p>
        </div>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onRequestEstimate}
            className="inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-semibold text-white bg-[#B64D25] hover:bg-[#9E3F1C] rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Request an Estimate</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
