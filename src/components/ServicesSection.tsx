import {ArrowUpRight} from 'lucide-react';
import {SERVICES, type ProjectTypeOption} from '../data/projects';

interface ServicesSectionProps {
  onSelectServiceEstimate: (projectType: ProjectTypeOption) => void;
}

export function ServicesSection({onSelectServiceEstimate}: ServicesSectionProps) {
  const [primaryService, ...secondaryServices] = SERVICES;

  return (
    <section id="services" className="py-20 sm:py-24 bg-[#F6F5F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#9E3F1C] mb-2">
            Core Services
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#18191C] text-balance">
            Three core trades, executed with steady craftsmanship
          </h2>
          <p className="mt-4 text-base text-[#4B4E54] leading-relaxed">
            Whether you are adding equipment storage on acreage, expanding your
            home’s living space, or pouring durable concrete, every build is
            planned around practical homeowner needs.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Primary Service: Pole Barn Construction given larger visual prominence */}
          {primaryService && (
            <article className="lg:col-span-12 bg-white border border-[#DDD9D0] rounded-[4px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[380px] bg-[#212328] overflow-hidden">
                <img
                  src={primaryService.image}
                  alt={primaryService.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6B6E75] font-medium">
                    <span className="font-mono tabular-nums text-[#9E3F1C]">
                      {primaryService.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Primary Specialty</span>
                  </div>

                  <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#18191C]">
                    {primaryService.title}
                  </h3>

                  <p className="mt-4 text-base text-[#4B4E54] leading-relaxed">
                    {primaryService.summary}
                  </p>
                  <p className="mt-3 text-sm text-[#5C6068] leading-relaxed">
                    {primaryService.details}
                  </p>

                  <ul className="mt-6 pt-5 border-t border-[#EAE7DF] space-y-2.5 text-sm text-[#2A2C30]">
                    {primaryService.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 bg-[#B64D25] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-[#EAE7DF]">
                  <button
                    type="button"
                    onClick={() => onSelectServiceEstimate(primaryService.projectType)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#18191C] hover:bg-[#B64D25] rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18191C]"
                  >
                    <span>Request Pole Barn Estimate</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Secondary Services: Home Additions & Concrete Work */}
          {secondaryServices.map((service) => (
            <article
              key={service.id}
              className="lg:col-span-6 bg-white border border-[#DDD9D0] rounded-[4px] overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full bg-[#212328] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6B6E75] font-medium">
                    <span className="font-mono tabular-nums text-[#9E3F1C]">
                      {service.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Residential Construction</span>
                  </div>

                  <h3 className="mt-2 font-display font-bold text-2xl tracking-tight text-[#18191C]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-base text-[#4B4E54] leading-relaxed">
                    {service.summary}
                  </p>
                  <p className="mt-2.5 text-sm text-[#5C6068] leading-relaxed">
                    {service.details}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-[#EAE7DF] space-y-2 text-sm text-[#2A2C30]">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 bg-[#B64D25] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-[#EAE7DF]">
                  <button
                    type="button"
                    onClick={() => onSelectServiceEstimate(service.projectType)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#18191C] bg-[#ECEAE4] hover:bg-[#18191C] hover:text-white rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18191C]"
                  >
                    <span>Estimate {service.title}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
