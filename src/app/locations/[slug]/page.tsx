import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  MapPin,
  ShieldAlert,
  BookOpen,
  Calculator,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ListChecks,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import AccordionFaq from '@/components/ui/AccordionFaq';
import { OpenLeadEnquiryButton } from '@/components/blog/BlogShareAndEnquiry';
import {
  getAllLocationLandingPages,
  getLocationBySlug,
  getLocationPath,
  getNearbyLocations,
} from '@/data/locationLandingPages';
import {
  generateLocationGuideContent,
  getMappedStateForModal,
} from '@/data/locationGuideContent';
import { MUMBAI_PACKAGES, PACKAGE_COMPARISON_ROWS } from '@/data/packagesData';
import {
  SITE_NAME,
  SITE_URL,
  buildBreadcrumbSchema,
  buildPageMetadata,
  canonicalUrl,
  safeJsonLd,
} from '@/lib/seo';

export const dynamicParams = false;

export async function generateStaticParams() {
  const locations = getAllLocationLandingPages();
  return locations.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    return {
      title: { absolute: 'Location Guide Not Found | Stock Market Mumbai' },
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    title: `Complete Stock Market Learning Guide for ${location.name}, ${location.state} | Stock Market Mumbai`,
    description: `Comprehensive 100% online stock market education guide for learners in ${location.name}, ${location.state}: Price Action, Option Chain, 1% risk math, fees & roadmap.`,
    path: `/locations/${location.slug}`,
    type: 'article',
    publishedTime: '2026-12-01',
    modifiedTime: '2026-12-01',
  });
}

export default async function LocationDeepGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

  const guide = generateLocationGuideContent(location);
  const nearby = getNearbyLocations(location.slug, 6);
  const modalState = getMappedStateForModal(location.state);

  const breadcrumbsSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Service Areas', path: '/service-areas' },
    { name: location.name, path: getLocationPath(location.slug) },
    { name: 'Complete SEO Guide', path: `/locations/${location.slug}` },
  ]);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.heroTitle,
    description: guide.heroSummary,
    wordCount: guide.wordCount,
    datePublished: '2026-12-01',
    dateModified: '2026-12-01',
    author: {
      '@type': 'Organization',
      name: 'Stock Market Mumbai Editorial Team',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl(`/locations/${location.slug}`),
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }}
      />

      {/* Top Navy Editorial Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0B2545] via-[#091E3A] to-[#071A33] text-white pt-8 pb-14 sm:pt-10 sm:pb-16 border-b border-[#13345E]">
        <div
          className="absolute inset-0 opacity-10 bg-[radial-gradient(#16A34A_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
              <li>
                <Link href="/" className="hover:text-[#4ADE80]">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/service-areas" className="hover:text-[#4ADE80]">
                  Service Areas
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link
                  href={getLocationPath(location.slug)}
                  className="hover:text-[#4ADE80]"
                >
                  {location.name}
                </Link>
              </li>
              <li>/</li>
              <li className="text-[#4ADE80] font-semibold" aria-current="page">
                Complete SEO Guide
              </li>
            </ol>
          </nav>

          <div className="max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#16A34A]/20 border border-[#16A34A]/40 text-[#4ADE80] text-xs font-bold">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {guide.regionalHighlight} • 100% Online Guide ({guide.wordCount.toLocaleString('en-IN')} words)
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              {guide.heroTitle}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed max-w-3xl">
              {guide.heroSummary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <OpenLeadEnquiryButton
                label={`Enquire From ${location.name}`}
                targetLocation={location.name}
                defaultState={modalState}
                variant="green"
              />
              <Link
                href={getLocationPath(location.slug)}
                className="btn-smooth touch-target inline-flex items-center gap-1.5 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to {location.name} Overview</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Columns: Complete Long-Form Prose (Strictly NO .reveal-on-scroll!) */}
          <article className="lg:col-span-8 bg-white rounded-3xl p-5 sm:p-8 lg:p-10 border border-slate-200 shadow-xs space-y-8">
            <div className="article-prose space-y-8">
              {guide.sections.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-24 pt-6 border-t border-slate-100 first:border-t-0 first:pt-0 space-y-4"
                >
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2545] leading-snug">
                    {sec.heading}
                  </h2>

                  {sec.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-base text-[#1E293B]/90 leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}

                  {sec.subSections && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      {sec.subSections.map((sub) => (
                        <div
                          key={sub.heading}
                          className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-1.5"
                        >
                          <h3 className="text-sm sm:text-base font-bold text-[#0B2545]">
                            {sub.heading}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#1E293B]/80 leading-relaxed">
                            {sub.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {sec.bullets && (
                    <ul className="space-y-2.5 bg-[#F8FAFC] rounded-2xl p-5 border border-slate-200">
                      {sec.bullets.map((b, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1E293B]"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed">{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Section 6: Transparent Package Comparison Table */}
              <section id="package-comparison" className="scroll-mt-24 pt-6 border-t border-slate-100 space-y-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2545]">
                  6. Transparent Online Course Packages &amp; Fee Comparison for {location.name}
                </h2>
                <p className="text-sm sm:text-base text-[#1E293B]/90 leading-relaxed">
                  Learners across {location.name}, {location.state} can choose from three strictly transparent, non-advisory online tuition tiers matching their experience level and available schedule—all backed by recorded HD session libraries:
                </p>

                <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-2xs">
                  <div className="px-4 py-2.5 bg-[#0B2545] text-white text-xs font-bold">
                    Verified Stock Market Mumbai Tuition Plans ({MUMBAI_PACKAGES.map((p) => `${p.name}: ${p.price}`).join(' • ')})
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[560px]">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-[#0B2545]">
                          <th className="py-3 px-4">Curriculum Deliverable</th>
                          <th className="py-3 px-4">Basic (₹24,999 / 1M)</th>
                          <th className="py-3 px-4 text-[#15803D]">Our Pro (₹55,999 / 6M)</th>
                          <th className="py-3 px-4">Ultra Pro (₹95,999 / 1Y)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs sm:text-sm text-[#1E293B]">
                        {PACKAGE_COMPARISON_ROWS.map((row) => (
                          <tr key={row.feature} className="hover:bg-slate-50/70">
                            <td className="py-3 px-4 font-bold text-[#0B2545]">{row.feature}</td>
                            <td className="py-3 px-4">{row.basic}</td>
                            <td className="py-3 px-4 font-semibold text-[#15803D]">{row.pro}</td>
                            <td className="py-3 px-4">{row.ultra}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              {/* Section 7: 5-Phase Roadmap Linking Free Calculators */}
              <section id="five-phase-roadmap" className="scroll-mt-24 pt-6 border-t border-slate-100 space-y-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2545]">
                  7. Step-by-Step 5-Phase Disciplined Learning Roadmap &amp; Practice Tools
                </h2>
                <p className="text-sm sm:text-base text-[#1E293B]/90 leading-relaxed">
                  Follow these five sequential phases calmly from {location.name} using our free financial calculators before risking live equity funds:
                </p>

                <div className="space-y-3.5">
                  {guide.roadmapPhases.map((step) => (
                    <div
                      key={step.phase}
                      className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-bold">
                          {step.phase}
                        </span>
                        <h3 className="text-sm sm:text-base font-bold text-[#0B2545]">
                          {step.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {step.description}
                        </p>
                      </div>

                      {step.toolHref && step.toolLabel && (
                        <Link
                          href={step.toolHref}
                          className="btn-smooth shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2545] hover:bg-[#16A34A] text-white text-xs font-bold w-fit"
                        >
                          <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{step.toolLabel}</span>
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 8: SEBI Safety Checklist */}
              <section id="safety-checklist" className="scroll-mt-24 pt-6 border-t border-slate-100 space-y-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2545]">
                  8. SEBI-Aligned Investor Safety &amp; Zero-Tip Verification Checklist
                </h2>
                <div className="bg-[#0B2545] text-white rounded-2xl p-5 sm:p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4ADE80]">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>Protect Yourself in {location.name}</span>
                  </div>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                    {guide.safetyChecklist.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>

            {/* Educational Compliance Banner */}
            <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 text-xs text-amber-950 flex items-start gap-2.5">
              <ShieldAlert
                className="w-5 h-5 text-amber-700 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                <strong>SEBI Compliance Notice:</strong> Stock Market Mumbai is strictly a 100%
                online education institute serving learners across {location.name},{' '}
                {location.state} and 320+ Indian locations. We are NOT a SEBI-registered adviser or
                research analyst and never offer tips or profit guarantees.
              </span>
            </div>
          </article>

          {/* Right 4 Columns: Sticky Clickable TOC & Pre-Tagged Location Enquiry Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B2545]">
                <ListChecks className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
                <span>{location.name} Guide Contents</span>
              </div>
              <nav aria-label="Guide table of contents">
                <ul className="space-y-2 text-xs">
                  {guide.sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="text-slate-600 hover:text-[#16A34A] font-medium block py-1 border-b border-slate-100"
                      >
                        {sec.heading}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#package-comparison"
                      className="text-slate-600 hover:text-[#16A34A] font-medium block py-1 border-b border-slate-100"
                    >
                      6. Online Packages &amp; Fee Table
                    </a>
                  </li>
                  <li>
                    <a
                      href="#five-phase-roadmap"
                      className="text-slate-600 hover:text-[#16A34A] font-medium block py-1 border-b border-slate-100"
                    >
                      7. 5-Phase Roadmap &amp; Tools
                    </a>
                  </li>
                  <li>
                    <a
                      href="#safety-checklist"
                      className="text-slate-600 hover:text-[#16A34A] font-medium block py-1 border-b border-slate-100"
                    >
                      8. SEBI Safety Checklist
                    </a>
                  </li>
                  <li>
                    <a
                      href="#location-guide-faqs"
                      className="text-slate-600 hover:text-[#16A34A] font-medium block py-1"
                    >
                      9. {location.name} FAQs (6)
                    </a>
                  </li>
                </ul>
              </nav>
            </div>

            {/* Sidebar Course CTA triggering LeadEnquiryModal pre-tagged with location */}
            <div className="bg-[#0B2545] text-white rounded-3xl p-6 border border-[#13345E] shadow-sm space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16A34A]/20 text-[#4ADE80] text-[11px] font-bold">
                <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{location.name} Online Admissions</span>
              </div>
              <h3 className="text-lg font-extrabold leading-snug">
                Join Structured Online Cohorts From {location.name}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Get syllabus details, upcoming evening/weekend timings, and fee guidance for Basic (₹24,999), Our Pro (₹55,999), or Ultra Pro (₹95,999) batches.
              </p>
              <div className="space-y-2.5 pt-1">
                <OpenLeadEnquiryButton
                  label={`Enquire Now (${location.name})`}
                  targetLocation={location.name}
                  defaultState={modalState}
                  variant="green"
                />
                <div>
                  <Link
                    href="/contact-us"
                    className="text-xs font-bold text-[#4ADE80] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Or Message Admissions Desk</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Neighboring Hubs */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0B2545]">
                  Nearby Hubs in {location.state}
                </span>
                <Link
                  href="/service-areas"
                  className="text-[11px] font-bold text-[#16A34A] hover:underline"
                >
                  All 320+ Hubs
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {nearby.map((n) => (
                  <Link
                    key={n.slug}
                    href={`/locations/${n.slug}`}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#F8FAFC] hover:bg-[#DCFCE7] text-[#0B2545] hover:text-[#15803D] border border-slate-200 transition-colors"
                  >
                    {n.name}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Dedicated 6 Location FAQs */}
        <section
          id="location-guide-faqs"
          className="mt-10 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xs max-w-5xl mx-auto scroll-mt-24"
        >
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2545] mb-6">
            Frequently Asked Questions for {location.name} Learners
          </h2>
          <AccordionFaq items={guide.faqs} defaultOpenIndex={null} />
        </section>

        {/* Bottom CTA Strip */}
        <section className="mt-10 bg-[#0B2545] text-white rounded-3xl p-8 sm:p-10 text-center space-y-4">
          <h2 className="text-xl sm:text-3xl font-extrabold">
            Start Structured Stock Market Study From {location.name}, {location.state}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
            100% online interactive classes, strict non-advisory integrity, and clear mathematical risk mastery.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <OpenLeadEnquiryButton
              label={`Enquire From ${location.name}`}
              targetLocation={location.name}
              defaultState={modalState}
              variant="green"
            />
            <Link
              href="/blog"
              className="btn-smooth touch-target inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold border border-white/20"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Explore All 22 Blogs</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
