import {useEffect, useState} from 'react';
import {ArrowUpRight, ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {
  BEFORE_AFTER_COMPARISONS,
  GALLERY_PROJECTS,
  type GalleryProject,
  type ProjectCategory,
  type ProjectTypeOption,
} from '../data/projects';
import {BeforeAfterSlider} from './BeforeAfterSlider';

interface ProjectGallerySectionProps {
  onRequestSimilarEstimate: (projectType: ProjectTypeOption) => void;
}

type FilterCategory = 'All' | ProjectCategory;

const FILTER_TABS: {label: string; value: FilterCategory}[] = [
  {label: 'All Projects', value: 'All'},
  {label: 'Pole Barns', value: 'Pole Barns'},
  {label: 'Home Additions', value: 'Home Additions'},
  {label: 'Concrete Work', value: 'Concrete Work'},
];

function categoryToProjectType(category: ProjectCategory): ProjectTypeOption {
  if (category === 'Pole Barns') return 'Pole Barn Construction';
  if (category === 'Home Additions') return 'Home Addition';
  return 'Concrete Work';
}

export function ProjectGallerySection({
  onRequestSimilarEstimate,
}: ProjectGallerySectionProps) {
  const [activeComparisonId, setActiveComparisonId] = useState<string>(
    BEFORE_AFTER_COMPARISONS[0].id,
  );
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [lightboxProject, setLightboxProject] = useState<GalleryProject | null>(null);

  const activeComparison =
    BEFORE_AFTER_COMPARISONS.find((item) => item.id === activeComparisonId) ??
    BEFORE_AFTER_COMPARISONS[0];

  const filteredProjects =
    activeFilter === 'All'
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((project) => project.category === activeFilter);

  useEffect(() => {
    if (!lightboxProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxProject(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filteredProjects.findIndex((p) => p.id === lightboxProject.id);
        if (idx !== -1) {
          setLightboxProject(filteredProjects[(idx + 1) % filteredProjects.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = filteredProjects.findIndex((p) => p.id === lightboxProject.id);
        if (idx !== -1) {
          setLightboxProject(
            filteredProjects[
              (idx - 1 + filteredProjects.length) % filteredProjects.length
            ],
          );
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxProject, filteredProjects]);

  const navigateLightbox = (direction: 1 | -1) => {
    if (!lightboxProject || filteredProjects.length === 0) return;
    const idx = filteredProjects.findIndex((p) => p.id === lightboxProject.id);
    if (idx === -1) return;
    const nextIndex =
      (idx + direction + filteredProjects.length) % filteredProjects.length;
    setLightboxProject(filteredProjects[nextIndex]);
  };

  return (
    <section id="projects" className="py-20 sm:py-24 bg-[#F6F5F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#9E3F1C] mb-2">
              Project Showcase
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#18191C] text-balance">
              Built from raw ground up to finished workmanship
            </h2>
            <p className="mt-4 text-base text-[#4B4E54] leading-relaxed">
              Explore recent LCM Contracting Services pole barn builds—from
              post-frame timber framing to finished steel exteriors and poured
              concrete floors—alongside representative home addition and
              driveway examples.
            </p>
          </div>
        </div>

        {/* Part A: Interactive Before-and-After Comparison Showcase */}
        <div className="mt-12 bg-white border border-[#DDD9D0] rounded-[4px] p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-[#EAE7DF]">
            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#18191C]">
                Before &amp; After Site Transformation
              </h3>
              <p className="mt-1 text-sm text-[#5C6068]">
                Select a trade below and drag the slider to compare pre-build
                site prep against the completed project.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Before and after project categories"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#ECEAE4] border border-[#DDD9D0] rounded-[4px] shrink-0"
            >
              {BEFORE_AFTER_COMPARISONS.map((item) => {
                const isSelected = item.id === activeComparison.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveComparisonId(item.id)}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#18191C] text-white'
                        : 'text-[#4B4E54] hover:text-[#18191C]'
                    }`}
                  >
                    {item.category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <BeforeAfterSlider
                key={activeComparison.id}
                beforeImage={activeComparison.beforeImage}
                beforeAlt={activeComparison.beforeAlt}
                beforeLabel={activeComparison.beforeLabel}
                afterImage={activeComparison.afterImage}
                afterAlt={activeComparison.afterAlt}
                afterLabel={activeComparison.afterLabel}
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#6B6E75] font-medium">
                  <span>{activeComparison.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeComparison.location}</span>
                </div>

                <h4 className="mt-2 font-display font-bold text-2xl text-[#18191C] tracking-tight">
                  {activeComparison.title}
                </h4>

                <p className="mt-3 text-base text-[#4B4E54] leading-relaxed">
                  {activeComparison.summary}
                </p>

                <div className="mt-6 pt-5 border-t border-[#EAE7DF]">
                  <p className="text-xs font-semibold text-[#6B6E75] tracking-wide mb-3">
                    Scope Illustrated
                  </p>
                  <ul className="space-y-2.5 text-sm text-[#2A2C30]">
                    {activeComparison.scopeNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 bg-[#B64D25] shrink-0"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onRequestSimilarEstimate(
                      categoryToProjectType(activeComparison.category),
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#B64D25] hover:bg-[#9E3F1C] rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18191C]"
                >
                  <span>Estimate a Similar Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Part B: Completed Project Gallery with Category Filters */}
        <div className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-2xl text-[#18191C]">
                Completed Project Gallery
              </h3>
              <p className="mt-1 text-sm text-[#5C6068]">
                Browse sample builds by category or click any photo to inspect
                details.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#ECEAE4] border border-[#DDD9D0] rounded-[4px]"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setActiveFilter(tab.value)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#18191C] shadow-xs'
                        : 'text-[#4B4E54] hover:text-[#18191C]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="bg-white border border-[#DDD9D0] rounded-[4px] overflow-hidden flex flex-col group"
              >
                <button
                  type="button"
                  onClick={() => setLightboxProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="block relative aspect-[4/3] w-full overflow-hidden bg-[#212328] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B64D25]"
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute bottom-3 right-3 w-9 h-9 rounded-[4px] bg-[#141518]/80 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-[#B64D25] transition-colors">
                    <Expand className="w-4 h-4" />
                  </div>
                </button>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#6B6E75] font-medium">
                      <span className="text-[#9E3F1C]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                    </div>

                    <h4 className="mt-2 font-display font-semibold text-lg text-[#18191C]">
                      {project.title}
                    </h4>

                    <p className="mt-2 text-sm text-[#4B4E54] leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <p className="mt-4 pt-3 border-t border-[#EAE7DF] text-xs text-[#6B6E75]">
                    {project.scopeSummary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Project Lightbox Modal */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxProject.title}
          onClick={() => setLightboxProject(null)}
          className="fixed inset-0 z-50 bg-[#101114]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-[#DDD9D0] rounded-[4px] max-w-4xl w-full overflow-hidden shadow-2xl"
          >
            <div className="relative aspect-[16/10] w-full bg-[#18191C] overflow-hidden">
              <img
                src={lightboxProject.image}
                alt={lightboxProject.imageAlt}
                referrerPolicy="no-referrer"
                decoding="async"
                className="absolute inset-0 w-full h-full object-contain bg-[#121316]"
              />

              <button
                type="button"
                aria-label="Close photo viewer"
                onClick={() => setLightboxProject(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-[4px] bg-[#141518]/85 hover:bg-[#B64D25] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {filteredProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous project photo"
                    onClick={() => navigateLightbox(-1)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[4px] bg-[#141518]/85 hover:bg-[#B64D25] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project photo"
                    onClick={() => navigateLightbox(1)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[4px] bg-[#141518]/85 hover:bg-[#B64D25] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#6B6E75] font-medium">
                  <span className="text-[#9E3F1C]">{lightboxProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lightboxProject.location}</span>
                  {lightboxProject.isPlaceholderPhoto && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Sample Photo Placeholder</span>
                    </>
                  )}
                </div>
                <h4 className="mt-1 font-display font-bold text-xl text-[#18191C]">
                  {lightboxProject.title}
                </h4>
                <p className="mt-1.5 text-sm text-[#4B4E54] max-w-2xl">
                  {lightboxProject.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const type = categoryToProjectType(lightboxProject.category);
                  setLightboxProject(null);
                  onRequestSimilarEstimate(type);
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#B64D25] hover:bg-[#9E3F1C] rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request Similar Estimate</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
