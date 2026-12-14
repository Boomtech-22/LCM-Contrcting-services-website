import {VALUE_PILLARS} from '../data/projects';

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="py-20 sm:py-24 bg-[#ECEAE4] border-y border-[#DDD9D0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#9E3F1C] mb-2">
              Why Work With Us
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#18191C] text-balance">
              Straightforward construction built to stand up to Western New York
            </h2>
            <p className="mt-4 text-base text-[#4B4E54] leading-relaxed">
              Hiring a contractor for your home or property comes down to trust,
              clear communication, and steady follow-through on the job site.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {VALUE_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.index}
                className={`bg-white border border-[#DDD9D0] rounded-[4px] p-6 sm:p-7 ${
                  idx === VALUE_PILLARS.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-medium text-[#9E3F1C] tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="font-display font-semibold text-lg text-[#18191C]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm sm:text-base text-[#4B4E54] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
