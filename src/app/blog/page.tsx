import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, BookOpen } from 'lucide-react';
import AccordionFaq from '@/components/ui/AccordionFaq';
import BlogDirectoryClient from '@/components/blog/BlogDirectoryClient';
import { BLOG_POSTS, BLOG_CATEGORIES } from '@/data/blogArticles';
import { buildBreadcrumbSchema, buildPageMetadata, safeJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Stock Market Education Blog | 22 Comprehensive Guides | Stock Market Mumbai',
  description:
    'Read 22 non-advisory educational stock market guides covering market basics, price action, NSE option chain, risk management, fundamentals and scam prevention.',
  path: '/blog',
});

const BLOG_FAQS = [
  {
    q: 'Are the 22 blog articles on Stock Market Mumbai meant as stock recommendations or trading calls?',
    a: 'No. Every guide is 100% educational and strictly non-advisory, covering risk management, chart concepts, option chain literacy, fundamental ratios, and structured learning steps without tips or profit promises.',
  },
  {
    q: 'How are blog articles different from your Learning Resources guides?',
    a: 'Our Learning Resources hub provides concise topic glossaries and foundational overviews, while our 22 long-form blog articles provide 1,500–2,000+ word deep dives, worked hypothetical NSE examples, comparison tables, and 2027 roadmaps.',
  },
  {
    q: 'Can working professionals and beginners learn these concepts cleanly after office hours?',
    a: 'Yes! Several guides are tailored specifically for after-office Daily/Weekly analysis across India, paired cleanly with our 100% online Basic (₹24,999), Our Pro (₹55,999), and Ultra Pro (₹95,999) cohorts.',
  },
  {
    q: 'Can readers suggest an Indian stock market topic for upcoming guides?',
    a: 'Yes. Visit our Contact Us page or email info@stockmarketmumbai.in to request educational topics you would like explained clearly.',
  },
];

export default function BlogIndexPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
  ]);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: BLOG_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }}
      />

      {/* Editorial Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0B2545] via-[#091E3A] to-[#071A33] text-white pt-8 pb-14 sm:pt-10 sm:pb-16 border-b border-[#13345E]">
        <div
          className="absolute inset-0 opacity-10 bg-[radial-gradient(#16A34A_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center space-x-2 text-xs text-slate-300">
              <li>
                <Link href="/" className="hover:text-[#4ADE80] transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-[#4ADE80] font-semibold" aria-current="page">
                Blog
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#16A34A]/20 border border-[#16A34A]/40 text-[#4ADE80] text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>22 Comprehensive Indian Market Guides</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              Stock Market Education Blog &amp; Deep-Dive Guides
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Explore structured, non-advisory learning guides on Price Action, Risk Sizing, Option Chain Open Interest, Fundamental Statements, and Scam Prevention tailored for learners across Mumbai &amp; India.
            </p>

            <div className="inline-flex items-center gap-2 text-xs text-slate-300 pt-1">
              <ShieldCheck className="w-4 h-4 text-[#22C55E] shrink-0" aria-hidden="true" />
              <span>100% Educational • Zero Stock Tips • No Profit Guarantees</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Blog Directory */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        <BlogDirectoryClient posts={BLOG_POSTS} categories={BLOG_CATEGORIES} />

        {/* Blog Index FAQs */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xs max-w-4xl mx-auto reveal-on-scroll">
          <h2 className="text-2xl font-extrabold text-[#0B2545] text-center mb-6">
            Blog &amp; Editorial FAQs
          </h2>
          <AccordionFaq items={BLOG_FAQS} defaultOpenIndex={null} />
        </section>
      </main>
    </div>
  );
}
