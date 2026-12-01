import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  Clock,
  ShieldAlert,
  Calendar,
  BookOpen,
  Calculator,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ListChecks,
  GraduationCap,
} from 'lucide-react';
import AccordionFaq from '@/components/ui/AccordionFaq';
import {
  BlogShareButtons,
  OpenLeadEnquiryButton,
} from '@/components/blog/BlogShareAndEnquiry';
import {
  BLOG_POSTS,
  getBlogPostBySlug,
  getRelatedBlogPosts,
  getAdjacentBlogPosts,
  calculatePostWordCount,
} from '@/data/blogArticles';
import { MUMBAI_PACKAGES } from '@/data/packagesData';
import {
  SITE_NAME,
  SITE_URL,
  buildBreadcrumbSchema,
  buildPageMetadata,
  canonicalUrl,
  safeJsonLd,
} from '@/lib/seo';

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return {
      title: { absolute: 'Article Not Found | Stock Market Mumbai' },
      robots: { index: false, follow: true },
    };
  }

  return buildPageMetadata({
    title: post.seoTitle,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.publishedDate,
    modifiedTime: post.lastUpdated,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = getRelatedBlogPosts(post.slug, 3);
  const { prev, next } = getAdjacentBlogPosts(post.slug);
  const wordCount = calculatePostWordCount(post);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.category, path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    articleSection: post.category,
    wordCount,
    image: `${SITE_URL}${post.featuredImage.src}`,
    datePublished: post.publishedDate,
    dateModified: post.lastUpdated,
    author: {
      '@type': 'Organization',
      name: post.authorName,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/brand/stock-market-mumbai-logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl(`/blog/${post.slug}`),
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
            <li>
              <Link href="/" className="hover:text-[#16A34A]">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/blog" className="hover:text-[#16A34A]">
                Blog
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/blog" className="hover:text-[#16A34A]">
                {post.category}
              </Link>
            </li>
            <li>/</li>
            <li
              className="text-[#0B2545] font-semibold truncate max-w-[210px] sm:max-w-md"
              aria-current="page"
            >
              {post.title}
            </li>
          </ol>
        </nav>

        {/* Main 12-Col Layout: 8 cols prose + 4 cols sticky TOC & Course Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Full Long-Form Article */}
          <article className="lg:col-span-8 bg-white rounded-3xl p-5 sm:p-8 lg:p-10 border border-slate-200 shadow-xs space-y-7">
            {/* Article Header Meta */}
            <header className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-500">
                <span className="px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold">
                  {post.category}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-slate-100 text-[#0B2545] font-semibold">
                  Guide #{String(post.seriesNumber).padStart(2, '0')}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#16A34A]" aria-hidden="true" />
                  {post.readTime} ({wordCount.toLocaleString('en-IN')} words)
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#16A34A]" aria-hidden="true" />
                  Published: {post.publishedDate}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B2545] leading-tight">
                {post.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {post.excerpt}
              </p>

              {/* Editorial Team Author & Share Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 pb-1 border-y border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#0B2545] text-[#4ADE80] font-extrabold text-xs flex items-center justify-center shrink-0">
                    SMM
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0B2545]">
                      {post.authorName}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Updated {post.lastUpdated} • 100% Non-Advisory Education
                    </div>
                  </div>
                </div>

                <BlogShareButtons title={post.title} urlPath={`/blog/${post.slug}`} />
              </div>
            </header>

            {/* Featured 16:9 WebP Image */}
            <figure className="rounded-2xl overflow-hidden border border-slate-200 bg-[#0B2545]">
              <Image
                src={post.featuredImage.src}
                alt={post.featuredImage.alt}
                width={post.featuredImage.width}
                height={post.featuredImage.height}
                priority
                className="w-full h-auto aspect-video object-cover"
              />
            </figure>

            {/* Mobile/Tablet Quick Table of Contents */}
            <div className="lg:hidden bg-[#F8FAFC] rounded-2xl p-4 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B2545] mb-2.5">
                <ListChecks className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
                <span>In This Guide</span>
              </div>
              <ul className="space-y-1.5 text-xs">
                {post.sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="text-slate-700 hover:text-[#16A34A] font-medium hover:underline block py-0.5"
                    >
                      {sec.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#article-faqs"
                    className="text-slate-700 hover:text-[#16A34A] font-medium hover:underline block py-0.5"
                  >
                    Frequently Asked Questions
                  </a>
                </li>
              </ul>
            </div>

            {/* Article Prose Body (Strictly NO .reveal-on-scroll class!) */}
            <div className="article-prose space-y-8">
              {post.sections.map((sec, idx) => (
                <React.Fragment key={sec.id}>
                  <section
                    id={sec.id}
                    className="scroll-mt-24 pt-6 border-t border-slate-100 first:border-t-0 first:pt-0 space-y-4"
                  >
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2545] leading-snug">
                      {sec.heading}
                    </h2>

                    {sec.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-sm sm:text-base text-[#1E293B]/90 leading-relaxed"
                      >
                        {p}
                      </p>
                    ))}

                    {sec.bullets && sec.bullets.length > 0 && (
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

                    {sec.subSections &&
                      sec.subSections.map((sub, subIdx) => (
                        <div
                          key={subIdx}
                          className="pl-4 border-l-2 border-[#16A34A]/50 space-y-1.5 py-1"
                        >
                          <h3 className="text-base sm:text-lg font-bold text-[#0B2545]">
                            {sub.heading}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#1E293B]/85 leading-relaxed">
                            {sub.body}
                          </p>
                        </div>
                      ))}

                    {sec.table && (
                      <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-2xs">
                        <div className="px-4 py-2.5 bg-[#0B2545] text-white text-xs font-bold">
                          {sec.table.caption}
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse min-w-[520px]">
                            <thead>
                              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-[#0B2545]">
                                {sec.table.headers.map((h) => (
                                  <th key={h} className="py-3 px-4">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm text-[#1E293B]">
                              {sec.table.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="hover:bg-slate-50/70">
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`py-3 px-4 ${
                                        cIdx === 0 ? 'font-bold text-[#0B2545]' : ''
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {sec.callout && (
                      <div
                        className={`rounded-2xl p-4 sm:p-5 border text-xs sm:text-sm leading-relaxed ${
                          sec.callout.tone === 'amber'
                            ? 'bg-amber-50 border-amber-200 text-amber-950'
                            : sec.callout.tone === 'navy'
                            ? 'bg-[#0B2545]/5 border-[#0B2545]/20 text-[#0B2545]'
                            : 'bg-[#DCFCE7]/50 border-[#16A34A]/30 text-[#0B2545]'
                        }`}
                      >
                        <strong className="block font-extrabold mb-1">
                          {sec.callout.title}
                        </strong>
                        <span>{sec.callout.text}</span>
                      </div>
                    )}
                  </section>

                  {/* Lazy-loaded Supporting Image #1 after Section 2 */}
                  {idx === 1 && post.supportingImages[0] && (
                    <figure className="rounded-2xl overflow-hidden border border-slate-200 bg-[#0B2545]">
                      <Image
                        src={post.supportingImages[0].src}
                        alt={post.supportingImages[0].alt}
                        width={post.supportingImages[0].width}
                        height={post.supportingImages[0].height}
                        loading="lazy"
                        className="w-full h-auto aspect-video object-cover"
                      />
                      {post.supportingImages[0].caption && (
                        <figcaption className="px-4 py-2.5 bg-[#F8FAFC] text-xs text-slate-600 border-t border-slate-200">
                          {post.supportingImages[0].caption}
                        </figcaption>
                      )}
                    </figure>
                  )}

                  {/* Lazy-loaded Supporting Image #2 after Section 4 */}
                  {idx === 3 && post.supportingImages[1] && (
                    <figure className="rounded-2xl overflow-hidden border border-slate-200 bg-[#0B2545]">
                      <Image
                        src={post.supportingImages[1].src}
                        alt={post.supportingImages[1].alt}
                        width={post.supportingImages[1].width}
                        height={post.supportingImages[1].height}
                        loading="lazy"
                        className="w-full h-auto aspect-video object-cover"
                      />
                      {post.supportingImages[1].caption && (
                        <figcaption className="px-4 py-2.5 bg-[#F8FAFC] text-xs text-slate-600 border-t border-slate-200">
                          {post.supportingImages[1].caption}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </React.Fragment>
              ))}

              {/* Conclusion Section */}
              <section className="pt-6 border-t border-slate-200 space-y-3">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2545]">
                  Conclusion &amp; Key Takeaways
                </h2>
                <p className="text-sm sm:text-base text-[#1E293B]/90 leading-relaxed">
                  {post.conclusion}
                </p>
              </section>
            </div>

            {/* Verified Online Package Guidance Box */}
            <div className="bg-[#0B2545] text-white rounded-2xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4ADE80]">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>Structured 100% Online Education</span>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold">
                Learn With Discipline Inside Our Guided Online Programs
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {MUMBAI_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="rounded-xl bg-white/10 border border-white/15 p-3.5"
                  >
                    <div className="font-bold text-white">{pkg.name}</div>
                    <div className="text-[#4ADE80] font-extrabold text-base mt-0.5">
                      {pkg.price}{' '}
                      <span className="text-[11px] font-normal text-slate-300">
                        / {pkg.duration}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <OpenLeadEnquiryButton label="Enquire About Courses" variant="green" />
                <Link
                  href="/our-packages"
                  className="btn-smooth touch-target inline-flex items-center gap-1.5 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20"
                >
                  <span>Compare Packages</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact-us"
                  className="btn-smooth touch-target inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold text-[#4ADE80] hover:underline"
                >
                  <span>Contact Admissions Desk</span>
                </Link>
              </div>
            </div>

            {/* Contextual Related Guide, Calculator & Internal Links */}
            <div className="pt-4 border-t border-slate-100 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link
                  href={post.relatedGuide.href}
                  className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-[#16A34A] transition-colors flex items-start gap-3"
                >
                  <BookOpen
                    className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-400 block">
                      Core Topic Guide
                    </span>
                    <span className="text-sm font-bold text-[#0B2545]">
                      {post.relatedGuide.title} &rarr;
                    </span>
                  </div>
                </Link>
                <Link
                  href={post.relatedTool.href}
                  className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-[#16A34A] transition-colors flex items-start gap-3"
                >
                  <Calculator
                    className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-400 block">
                      Interactive Practice Tool
                    </span>
                    <span className="text-sm font-bold text-[#0B2545]">
                      {post.relatedTool.title} &rarr;
                    </span>
                  </div>
                </Link>
              </div>

              {post.internalLinks.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-bold text-slate-500 mr-1">
                    Recommended Reading:
                  </span>
                  {post.internalLinks.map((lnk) => (
                    <Link
                      key={lnk.href}
                      href={lnk.href}
                      className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 hover:bg-[#DCFCE7] text-[#0B2545] hover:text-[#15803D] transition-colors"
                    >
                      {lnk.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Educational Compliance Banner */}
            <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 text-xs text-amber-950 flex items-start gap-2.5">
              <ShieldAlert
                className="w-5 h-5 text-amber-700 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                <strong>SEBI Non-Advisory Disclaimer:</strong> Strictly educational and
                informational. Numerical study illustrations represent hypothetical calculations
                only. Stock Market Mumbai never provides stock tips, buy/sell calls, or
                profit guarantees.
              </span>
            </div>
          </article>

          {/* Right Column: Sticky TOC & Course Enquire Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="hidden lg:block bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B2545]">
                <ListChecks className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
                <span>Table of Contents</span>
              </div>
              <nav aria-label="Article table of contents">
                <ul className="space-y-2 text-xs">
                  {post.sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="text-slate-600 hover:text-[#16A34A] font-medium transition-colors block py-1 border-b border-slate-100"
                      >
                        {sec.heading}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#article-faqs"
                      className="text-slate-600 hover:text-[#16A34A] font-medium transition-colors block py-1"
                    >
                      Frequently Asked Questions ({post.faqs.length})
                    </a>
                  </li>
                </ul>
              </nav>
            </div>

            <div className="bg-[#0B2545] text-white rounded-3xl p-6 border border-[#13345E] shadow-sm space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#16A34A]/20 text-[#4ADE80] text-[11px] font-bold uppercase tracking-wider">
                100% Online Mentorship
              </span>
              <h3 className="text-lg font-extrabold leading-snug">
                Ready to Build Structured Market Discipline?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Join live online webinars covering chart structure, Option Chain Open Interest, and risk sizing without stock tips or calls.
              </p>
              <div className="space-y-2 pt-1">
                <OpenLeadEnquiryButton label="Request Course Details" variant="green" />
                <div className="pt-1">
                  <Link
                    href="/our-packages"
                    className="text-xs font-bold text-[#4ADE80] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Compare ₹24,999 / ₹55,999 / ₹95,999 Plans</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Dedicated FAQs Accordion */}
        <section
          id="article-faqs"
          className="mt-10 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xs max-w-5xl mx-auto scroll-mt-24"
        >
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2545] mb-6">
            Frequently Asked Questions
          </h2>
          <AccordionFaq items={post.faqs} defaultOpenIndex={null} />
        </section>

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Adjacent Articles"
          className="mt-8 max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prev ? (
            <Link
              href={`/blog/${prev.slug}`}
              className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#16A34A] transition-all flex items-center gap-3 group"
            >
              <ArrowLeft
                className="w-5 h-5 text-[#16A34A] shrink-0 group-hover:-translate-x-1 transition-transform"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase text-slate-400 block">
                  Previous Guide
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#0B2545] truncate block">
                  {prev.title}
                </span>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {next && (
            <Link
              href={`/blog/${next.slug}`}
              className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#16A34A] transition-all flex items-center justify-end gap-3 text-right group"
            >
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase text-slate-400 block">
                  Next Guide
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#0B2545] truncate block">
                  {next.title}
                </span>
              </div>
              <ArrowRight
                className="w-5 h-5 text-[#16A34A] shrink-0 group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </Link>
          )}
        </nav>

        {/* Related Articles (3 Cards) */}
        <section className="mt-12 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2545]">
              Related Stock Market Guides
            </h2>
            <Link
              href="/blog"
              className="text-xs sm:text-sm font-bold text-[#16A34A] hover:underline inline-flex items-center gap-1"
            >
              <span>Explore All 22 Guides</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((rel) => (
              <article
                key={rel.slug}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden card-hover-lift flex flex-col justify-between shadow-xs"
              >
                <div>
                  <Link
                    href={`/blog/${rel.slug}`}
                    className="block relative aspect-video bg-[#0B2545] overflow-hidden"
                  >
                    <Image
                      src={rel.featuredImage.src}
                      alt={rel.featuredImage.alt}
                      width={rel.featuredImage.width}
                      height={rel.featuredImage.height}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </Link>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                      <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold">
                        {rel.category}
                      </span>
                      <span>{rel.readTime}</span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-[#0B2545] leading-snug mb-1.5">
                      <Link
                        href={`/blog/${rel.slug}`}
                        className="hover:text-[#16A34A] transition-colors"
                      >
                        {rel.title}
                      </Link>
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2">{rel.excerpt}</p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <Link
                    href={`/blog/${rel.slug}`}
                    className="text-xs font-bold text-[#16A34A] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
