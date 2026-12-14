export type ProjectCategory = 'Pole Barns' | 'Home Additions' | 'Concrete Work';

export type ProjectTypeOption =
  | 'Pole Barn Construction'
  | 'Home Addition'
  | 'Concrete Work'
  | 'Multiple / Other';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  projectType: ProjectTypeOption;
  summary: string;
  details: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface BeforeAfterItem {
  id: string;
  category: ProjectCategory;
  title: string;
  location: string;
  summary: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
  scopeNotes: string[];
}

export interface GalleryProject {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  description: string;
  scopeSummary: string;
  image: string;
  imageAlt: string;
  isPlaceholderPhoto: boolean;
}

export interface ValuePillar {
  index: string;
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'pole-barn-construction',
    index: '01',
    title: 'Pole Barn Construction',
    projectType: 'Pole Barn Construction',
    featured: true,
    summary:
      'Custom post-frame buildings engineered for equipment storage, detached workshops, multi-bay garages, and year-round utility across Western New York properties.',
    details:
      'Built from the ground up around how you use your property—from site layout, engineered trusses, and overhead doors to stone wainscot accents, interior metal liner panels, and concrete aprons.',
    highlights: [
      'Equipment & vehicle storage barns',
      'Heated or unheated workshops & multi-bay garages',
      'Interior ribbed metal liner panels & high-bay lighting prep',
      'Steel siding, stone-accented columns & custom trim packages',
    ],
    image: '/assets/aistudio/image_b894fd12.png',
    imageAlt:
      'Custom blue steel two-bay pole barn constructed by LCM Contracting Services in Western New York',
  },
  {
    id: 'home-additions',
    index: '02',
    title: 'Home Additions',
    projectType: 'Home Addition',
    summary:
      'Practical residential additions that expand living space and tie cleanly into your home’s existing roofline, siding, and foundation.',
    details:
      'Whether you need a family room, mudroom entry, expanded kitchen footprint, or attached garage bay, every transition is framed and finished to match your home.',
    highlights: [
      'Living room, bedroom & mudroom expansions',
      'Attached garages & covered front or side porches',
      'Matched roof tie-ins, siding & exterior trim',
    ],
    image: '/src/assets/images/service_home_addition_1797238434263.jpg',
    imageAlt:
      'Residential two-story home addition with horizontal siding and timber-framed covered porch',
  },
  {
    id: 'concrete-work',
    index: '03',
    title: 'Concrete Work',
    projectType: 'Concrete Work',
    summary:
      'Properly graded, formed, and finished residential concrete built to handle Western New York freeze-thaw cycles.',
    details:
      'Clean formwork, reliable base preparation, and crisp finishing for pole barn slabs, driveways, wide garage aprons, walkways, and backyard patios.',
    highlights: [
      'Pole barn & garage concrete floor slabs',
      'Driveways, wide aprons & front walkways',
      'Backyard patios, stoops & poured steps',
    ],
    image: '/src/assets/images/service_concrete_work_1797238433379.jpg',
    imageAlt:
      'Freshly poured broom-finished concrete residential driveway, wide apron, and walkway',
  },
];

export const VALUE_PILLARS: ValuePillar[] = [
  {
    index: '01',
    title: 'Quality Workmanship',
    description:
      'Solid framing, straight lines, and durable materials chosen for Western New York weather—done right from base prep to final trim.',
  },
  {
    index: '02',
    title: 'Attention to Project Details',
    description:
      'Clean fascia tie-ins, crisp concrete control joints, square door openings, and tidy job sites reflect care in the details you notice every day.',
  },
  {
    index: '03',
    title: 'Practical Homeowner Solutions',
    description:
      'Layouts, door clearances, drainage grading, and structural choices tailored around how you actually park, work, and live on your property.',
  },
  {
    index: '04',
    title: 'Professional Communication',
    description:
      'Clear expectations from your initial estimate walkthrough through scheduling and build progress, so you always know what comes next.',
  },
  {
    index: '05',
    title: 'Built to Be Proud Of',
    description:
      'Every barn, addition, and slab is constructed as a long-term investment in your property—something you will feel confident showing neighbors.',
  },
];

export const BEFORE_AFTER_COMPARISONS: BeforeAfterItem[] = [
  {
    id: 'ba-pole-barn-exterior',
    category: 'Pole Barns',
    title: 'Post-Frame Framing to Completed Charcoal & Stone Pole Barn',
    location: 'Western New York · LCM Project Transformation',
    summary:
      'From bare post-frame timber walls and roof trusses to a weather-tight charcoal steel workshop with black wainscot, stone column accents, and a full poured concrete apron.',
    beforeLabel: 'Before · Post-Frame & Trusses',
    afterLabel: 'After · Finished Barn & Apron',
    beforeImage: '/assets/aistudio/image_24d87279.png',
    beforeAlt: 'Timber post-frame pole barn walls and engineered roof trusses during framing',
    afterImage: '/assets/aistudio/image_97019afc.png',
    afterAlt: 'Completed charcoal steel two-bay pole barn with stone column accents and poured concrete apron',
    scopeNotes: [
      'Post-frame timber framing & engineered trusses',
      'Charcoal & black steel siding with stone accents',
      'Poured concrete garage apron & service slab',
    ],
  },
  {
    id: 'ba-home-addition',
    category: 'Home Additions',
    title: 'Side Yard Excavation to Seamless Home Addition & Porch',
    location: 'Western New York · Representative Example',
    summary:
      'Expanding an existing side wall into a full two-story living space with matching roofline, siding, and a timber-framed covered entry porch.',
    beforeLabel: 'Before · Pre-Build Side Yard',
    afterLabel: 'After · Completed Addition',
    beforeImage: '/src/assets/images/before_home_addition_site_1797238453983.jpg',
    beforeAlt: 'Existing house exterior wall and marked excavation area before home addition',
    afterImage: '/src/assets/images/service_home_addition_1797238434263.jpg',
    afterAlt: 'Completed home addition with matching siding, shingle roof, and timber covered porch',
    scopeNotes: [
      'Foundation excavation & tie-in',
      'Matched roof pitch & exterior siding',
      'Custom timber-framed porch & walkway',
    ],
  },
  {
    id: 'ba-concrete-drive',
    category: 'Concrete Work',
    title: 'Gravel & Formwork to Broom-Finished Driveway',
    location: 'Western New York · Representative Example',
    summary:
      'Replacing an uneven gravel drive with cleanly formed, properly sloped, broom-finished residential concrete and crisp control joints.',
    beforeLabel: 'Before · Formwork & Base',
    afterLabel: 'After · Finished Concrete',
    beforeImage: '/src/assets/images/before_concrete_site_1797238454072.jpg',
    beforeAlt: 'Gravel driveway with wooden concrete formwork stakes prior to pouring',
    afterImage: '/src/assets/images/service_concrete_work_1797238433379.jpg',
    afterAlt: 'Completed broom-finished residential concrete driveway and walkway',
    scopeNotes: [
      'Grade correction & edge formwork',
      'Consistent slab pour & broom finish',
      'Tooled edges & clean control joints',
    ],
  },
];

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: 'lcm-charcoal-barn-front',
    title: 'Charcoal & Stone-Accent Two-Bay Pole Barn',
    category: 'Pole Barns',
    location: 'Western New York',
    description:
      'Two-bay post-frame building finished in charcoal and black steel siding with stacked stone bay pillars, side windows, entry door, and a wide poured concrete apron.',
    scopeSummary: 'Post-frame build · Stone accents · Concrete apron',
    image: '/assets/aistudio/image_97019afc.png',
    imageAlt: 'Completed charcoal and black pole barn with two tall bays and poured concrete apron',
    isPlaceholderPhoto: false,
  },
  {
    id: 'lcm-barn-interior',
    title: 'Finished Pole Barn Interior & Poured Shop Floor',
    category: 'Pole Barns',
    location: 'Western New York',
    description:
      'Bright white ribbed metal wall and ceiling liner finish paired with high-bay LED fixtures, service entry, electrical panel prep, and a smooth poured concrete slab.',
    scopeSummary: 'Interior metal liner · High-bay lighting · Concrete slab',
    image: '/assets/aistudio/image_8c554d59.png',
    imageAlt: 'Interior of completed pole barn with white ribbed steel liner and poured concrete floor',
    isPlaceholderPhoto: false,
  },
  {
    id: 'lcm-charcoal-barn-sunset',
    title: 'Two-Bay Workshop & Concrete Apron Elevation',
    category: 'Pole Barns',
    location: 'Western New York',
    description:
      'Clean gable roofline, tall overhead openings trimmed with stone-look columns, and a broad concrete approach built for heavy vehicles and equipment.',
    scopeSummary: 'Heavy-duty slab · Custom trim · Dual overhead bays',
    image: '/assets/aistudio/image_ac90330b.png',
    imageAlt: 'Alternate sunset angle of completed charcoal pole barn and wide concrete apron',
    isPlaceholderPhoto: false,
  },
  {
    id: 'lcm-barn-rear-slab',
    title: 'Rear Service Bay & Concrete Pad',
    category: 'Pole Barns',
    location: 'Western New York',
    description:
      'Two-tone charcoal and black metal cladding running down the side wall to a dedicated rear access bay and poured concrete pad.',
    scopeSummary: 'Two-tone steel siding · Rear bay · Poured pad',
    image: '/assets/aistudio/image_105c79b7.png',
    imageAlt: 'Side and rear view of charcoal pole barn with black wainscot and concrete pad',
    isPlaceholderPhoto: false,
  },
  {
    id: 'lcm-blue-barn-front',
    title: 'Blue Steel Two-Bay Pole Barn',
    category: 'Pole Barns',
    location: 'Western New York',
    description:
      'Custom blue steel post-frame shop featuring contrasting white corner and wainscot trim, black fascia, side service door, and dual tall garage openings.',
    scopeSummary: 'Post-frame structure · Blue steel cladding · Dual tall bays',
    image: '/assets/aistudio/image_b894fd12.png',
    imageAlt: 'Completed blue steel pole barn with white trim and two tall front bays',
    isPlaceholderPhoto: false,
  },
  {
    id: 'lcm-blue-barn-side',
    title: 'Blue Steel Barn Side & Clerestory Elevation',
    category: 'Pole Barns',
    location: 'Western New York',
    description:
      'Full-length view highlighting high horizontal clerestory windows for natural shop daylighting and clean white horizontal trim lines.',
    scopeSummary: 'Clerestory daylight windows · Full-length post framing',
    image: '/assets/aistudio/image_422d78d9.png',
    imageAlt: 'Side elevation of blue steel pole barn with upper clerestory windows',
    isPlaceholderPhoto: false,
  },
  {
    id: 'lcm-timber-truss-framing',
    title: 'Post-Frame Timber & Roof Truss Framing',
    category: 'Pole Barns',
    location: 'Western New York',
    description:
      'Structural framing stage showing pressure-treated posts, wall girts, diagonal bracing, and engineered wood roof trusses set square on a prepared gravel pad.',
    scopeSummary: 'Post setting · Wall girts · Engineered roof trusses',
    image: '/assets/aistudio/image_24d87279.png',
    imageAlt: 'Pole barn timber framing and engineered roof trusses under construction',
    isPlaceholderPhoto: false,
  },
  {
    id: 'lcm-elevated-framing',
    title: 'Multi-Level Post & Beam Framing',
    category: 'Pole Barns',
    location: 'Western New York',
    description:
      'Custom elevated two-level timber structure built by the LCM crew with heavy framing members, temporary bracing, and upper platform decking.',
    scopeSummary: 'Custom timber framing · Elevated deck · Site build',
    image: '/assets/aistudio/image_0acddf9c.png',
    imageAlt: 'LCM Contracting Services crew framing a custom two-level timber structure',
    isPlaceholderPhoto: false,
  },
  {
    id: 'lcm-field-structure-framing',
    title: 'Custom Field Structure Framing Progress',
    category: 'Pole Barns',
    location: 'Western New York',
    description:
      'Side-profile framing progress on a custom multi-tier timber build alongside athletic grounds in Western New York.',
    scopeSummary: 'Custom framing · Multi-tier post structure',
    image: '/assets/aistudio/image_e2341ba5.png',
    imageAlt: 'Wide view of custom elevated timber framing structure in Western New York',
    isPlaceholderPhoto: false,
  },
  {
    id: 'proj-porch-addition',
    title: 'Two-Story Living Addition & Entry Porch',
    category: 'Home Additions',
    location: 'Western New York',
    description:
      'Seamless residential expansion matching existing clapboard siding and roof pitch, anchored by a heavy-timber covered porch.',
    scopeSummary: 'Full structural tie-in · Exterior siding · Timber porch',
    image: '/src/assets/images/service_home_addition_1797238434263.jpg',
    imageAlt: 'Residential home addition with covered timber porch and walkway',
    isPlaceholderPhoto: true,
  },
  {
    id: 'proj-driveway-apron',
    title: 'Full Concrete Driveway & Front Walkway',
    category: 'Concrete Work',
    location: 'Western New York',
    description:
      'Wide multi-vehicle residential driveway and connected front entry walkway poured with crisp expansion joints and clean lawn transitions.',
    scopeSummary: 'Base prep · Driveway pour · Integrated walkway',
    image: '/src/assets/images/service_concrete_work_1797238433379.jpg',
    imageAlt: 'Broom-finished concrete residential driveway and sidewalk',
    isPlaceholderPhoto: true,
  },
  {
    id: 'proj-backyard-patio',
    title: 'Bordered Concrete Patio & Poured Steps',
    category: 'Concrete Work',
    location: 'Western New York',
    description:
      'Rear entertaining patio with picture-frame edge finishing, wide poured concrete steps, and clean river-stone perimeter drainage.',
    scopeSummary: 'Patio slab · Concrete steps · Perimeter border',
    image: '/src/assets/images/gallery_concrete_patio_1797238434352.jpg',
    imageAlt: 'Backyard concrete patio with poured steps leading to rear sliding door',
    isPlaceholderPhoto: true,
  },
];
