import {useEffect, useRef, useState} from 'react';
import {CheckCircle2, ChevronDown, ExternalLink, Mail, MapPin, Phone} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import type {ProjectTypeOption} from '../data/projects';

interface ContactSectionProps {
  selectedProjectType: ProjectTypeOption;
  onProjectTypeChange: (type: ProjectTypeOption) => void;
  focusTrigger: number;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  projectType: ProjectTypeOption;
  projectDetails: string;
}

interface SubmissionSuccess {
  referenceId: string;
  name: string;
  projectType: string;
}

const PROJECT_TYPES: ProjectTypeOption[] = [
  'Pole Barn Construction',
  'Home Addition',
  'Concrete Work',
  'Multiple / Other',
];

export function ContactSection({
  selectedProjectType,
  onProjectTypeChange,
  focusTrigger,
}: ContactSectionProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    projectType: selectedProjectType,
    projectDetails: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  useEffect(() => {
    setForm((prev) => ({...prev, projectType: selectedProjectType}));
  }, [selectedProjectType]);

  useEffect(() => {
    if (focusTrigger > 0) {
      nameInputRef.current?.focus({preventScroll: true});
    }
  }, [focusTrigger]);

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.phone.replace(/\D/g, '').length < 7) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (form.projectDetails.trim().length < 10) {
      errors.projectDetails =
        'Please include a brief description of your project (at least 10 characters).';
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/estimates', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors && typeof data.errors === 'object') {
          setFieldErrors(data.errors);
        }
        setSubmitError(
          data.message || 'Unable to submit your estimate request right now.',
        );
        return;
      }

      setSuccess({
        referenceId: data.referenceId,
        name: form.name.trim(),
        projectType: form.projectType,
      });
      setForm({
        name: '',
        email: '',
        phone: '',
        projectType: selectedProjectType,
        projectDetails: '',
      });
    } catch {
      setSubmitError(
        `Connection error while sending your request. You can also call ${SITE_CONFIG.phoneDisplay} directly.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#F6F5F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Information */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#9E3F1C] mb-2">
                Request an Estimate
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#18191C] text-balance">
                Get in touch about your project
              </h2>
              <p className="mt-4 text-base text-[#4B4E54] leading-relaxed">
                Tell us what you’re planning—whether it’s a custom pole barn,
                home addition, or concrete slab—and we’ll follow up to schedule
                a walkthrough and estimate.
              </p>
            </div>

            <div className="bg-white border border-[#DDD9D0] rounded-[4px] divide-y divide-[#EAE7DF]">
              <div className="p-5 flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#B64D25] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-[#6B6E75]">Phone</p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="mt-0.5 inline-block font-mono text-base font-semibold text-[#18191C] hover:text-[#B64D25] transition-colors tabular-nums"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#B64D25] mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#6B6E75]">Email</p>
                  <a
                    href={`mailto:${SITE_CONFIG.primaryEmail}`}
                    className="mt-0.5 block text-sm sm:text-base font-medium text-[#18191C] hover:text-[#B64D25] transition-colors break-all"
                  >
                    {SITE_CONFIG.primaryEmail}
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.secondaryEmail}`}
                    className="mt-1 block text-xs sm:text-sm text-[#5C6068] hover:text-[#B64D25] transition-colors break-all"
                  >
                    {SITE_CONFIG.secondaryEmail}
                  </a>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#B64D25] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-[#6B6E75]">
                    Location &amp; Service Area
                  </p>
                  <p className="mt-0.5 text-base font-medium text-[#18191C]">
                    {SITE_CONFIG.streetAddress}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B6E75]">
                    Serving {SITE_CONFIG.serviceCities} &amp;{' '}
                    {SITE_CONFIG.serviceRegion}
                  </p>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4">
                <ExternalLink className="w-5 h-5 text-[#B64D25] mt-0.5 shrink-0" />
                <div className="flex-1">
                  <p className="text-xs font-medium text-[#6B6E75]">
                    Project Photos &amp; Updates
                  </p>
                  <a
                    href={SITE_CONFIG.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#18191C] hover:text-[#B64D25] underline underline-offset-4 transition-colors"
                  >
                    <span>{SITE_CONFIG.facebookLabel}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Estimate Form */}
          <div className="lg:col-span-7 bg-white border border-[#DDD9D0] rounded-[4px] p-6 sm:p-8 lg:p-10">
            {success ? (
              <div className="py-6 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#1E6B45] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-bold text-2xl text-[#18191C]">
                      Estimate Request Received
                    </h3>
                    <p className="mt-2 text-base text-[#4B4E54] leading-relaxed">
                      Thank you, {success.name}. Your inquiry for{' '}
                      <span className="font-semibold text-[#18191C]">
                        {success.projectType}
                      </span>{' '}
                      has been logged. {SITE_CONFIG.ownerName} will follow up
                      shortly to discuss your project.
                    </p>
                  </div>
                </div>

                <div className="bg-[#F6F5F2] border border-[#DDD9D0] rounded-[4px] p-4 flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="text-[#5C6068]">Request Reference</span>
                  <span className="font-mono font-semibold text-[#18191C] tabular-nums">
                    {success.referenceId}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSuccess(null)}
                  className="px-5 py-2.5 text-sm font-semibold text-[#18191C] bg-[#ECEAE4] hover:bg-[#DDD9D0] rounded-[4px] transition-colors cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-[#EAE7DF] pb-4">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#18191C]">
                    Project Estimate Form
                  </h3>
                  <p className="mt-1 text-sm text-[#5C6068]">
                    Share a few details below and we will reach out to discuss
                    scope and scheduling.
                  </p>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="p-3.5 text-sm text-[#8F241E] bg-[#FDF2F2] border border-[#E5B8B5] rounded-[4px]"
                  >
                    {submitError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#18191C] mb-1.5"
                    >
                      Name <span className="text-[#B64D25]">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, name: e.target.value}));
                        if (fieldErrors.name) {
                          setFieldErrors((prev) => ({...prev, name: ''}));
                        }
                      }}
                      className={`w-full px-3.5 py-2.5 text-sm text-[#18191C] bg-white border rounded-[4px] focus:outline-none focus:ring-2 focus:ring-[#B64D25]/30 focus:border-[#B64D25] ${
                        fieldErrors.name ? 'border-[#B42318]' : 'border-[#D0CCC2]'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p className="mt-1.5 text-xs text-[#B42318]">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#18191C] mb-1.5"
                    >
                      Phone <span className="text-[#B64D25]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="(585) 555-0199"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, phone: e.target.value}));
                        if (fieldErrors.phone) {
                          setFieldErrors((prev) => ({...prev, phone: ''}));
                        }
                      }}
                      className={`w-full px-3.5 py-2.5 text-sm text-[#18191C] bg-white border rounded-[4px] focus:outline-none focus:ring-2 focus:ring-[#B64D25]/30 focus:border-[#B64D25] ${
                        fieldErrors.phone ? 'border-[#B42318]' : 'border-[#D0CCC2]'
                      }`}
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1.5 text-xs text-[#B42318]">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#18191C] mb-1.5"
                    >
                      Email <span className="text-[#B64D25]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, email: e.target.value}));
                        if (fieldErrors.email) {
                          setFieldErrors((prev) => ({...prev, email: ''}));
                        }
                      }}
                      className={`w-full px-3.5 py-2.5 text-sm text-[#18191C] bg-white border rounded-[4px] focus:outline-none focus:ring-2 focus:ring-[#B64D25]/30 focus:border-[#B64D25] ${
                        fieldErrors.email ? 'border-[#B42318]' : 'border-[#D0CCC2]'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs text-[#B42318]">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-project-type"
                      className="block text-sm font-medium text-[#18191C] mb-1.5"
                    >
                      Project Type <span className="text-[#B64D25]">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="contact-project-type"
                        name="projectType"
                        value={form.projectType}
                        onChange={(e) => {
                          const val = e.target.value as ProjectTypeOption;
                          setForm((prev) => ({...prev, projectType: val}));
                          onProjectTypeChange(val);
                        }}
                        className="w-full appearance-none px-3.5 py-2.5 pr-10 text-sm leading-5 text-[#18191C] bg-white border border-[#D0CCC2] rounded-[4px] focus:outline-none focus:ring-2 focus:ring-[#B64D25]/30 focus:border-[#B64D25] cursor-pointer"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5C6068]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-sm font-medium text-[#18191C] mb-1.5"
                  >
                    Project Details <span className="text-[#B64D25]">*</span>
                  </label>
                  <textarea
                    id="contact-details"
                    name="projectDetails"
                    rows={4}
                    required
                    placeholder="Share approximate dimensions, your town in Western NY, and what you have in mind..."
                    value={form.projectDetails}
                    onChange={(e) => {
                      setForm((prev) => ({
                        ...prev,
                        projectDetails: e.target.value,
                      }));
                      if (fieldErrors.projectDetails) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          projectDetails: '',
                        }));
                      }
                    }}
                    className={`w-full px-3.5 py-2.5 text-sm text-[#18191C] bg-white border rounded-[4px] focus:outline-none focus:ring-2 focus:ring-[#B64D25]/30 focus:border-[#B64D25] ${
                      fieldErrors.projectDetails
                        ? 'border-[#B42318]'
                        : 'border-[#D0CCC2]'
                    }`}
                  />
                  {fieldErrors.projectDetails && (
                    <p className="mt-1.5 text-xs text-[#B42318]">
                      {fieldErrors.projectDetails}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="text-xs text-[#6B6E75]">
                    Serving homeowners across {SITE_CONFIG.serviceRegion}.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#B64D25] hover:bg-[#9E3F1C] disabled:opacity-60 rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18191C]"
                  >
                    {isSubmitting ? 'Sending Request...' : 'Submit Estimate Request'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
