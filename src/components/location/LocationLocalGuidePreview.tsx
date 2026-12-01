import React from 'react';
import Link from 'next/link';
import { LineChart, ShieldCheck, Users, ArrowRight, BookOpen } from 'lucide-react';
import { LocationLandingPage } from '@/data/locationLandingPages';

interface LocationLocalGuidePreviewProps {
  location: LocationLandingPage;
}

export default function LocationLocalGuidePreview({
  location,
}: LocationLocalGuidePreviewProps) {
  const cards = [
    {
      icon: LineChart,
      title: 'Technical & Price Action',
      description: `Candlestick structure, trend geometry, and support-resistance training for ${location.name} learners.`,
    },
    {
      icon: ShieldCheck,
      title: 'Option Chain & Risk Rules',
      description:
        'Open Interest study, Greeks concepts, and strict capital risk management without tips.',
    },
    {
      icon: Users,
      title: 'Students, Job Holders & Business Owners',
      description: `Flexible online live cohorts for beginners, corporate professionals, traders, and family businesses in ${location.name}.`,
    },
  ];

  return (
    <section
      className="py-14 sm:py-20 bg-[#F8FAFC] border-b border-slate-200"
      aria-labelledby="local-learning-guide-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 reveal-on-scroll">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-[#DCFCE7] text-[#15803D] mb-3">
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Local Learning Guide</span>
          </span>
          <h2
            id="local-learning-guide-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] tracking-tight"
          >
            Stock Market Learning in {location.name}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#1E293B]/80">
            Structured non-advisory market education for students, professionals, and traders across{' '}
            {location.name}, {location.state}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className={`bg-white rounded-2xl p-6 border border-slate-200 shadow-xs card-hover-lift reveal-on-scroll stagger-${(idx % 3) + 1} flex flex-col justify-between space-y-4`}
              >
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#0B2545]">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#1E293B]/80 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center reveal-on-scroll">
          <Link
            href={`/locations/${location.slug}`}
            className="btn-smooth touch-target inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold bg-[#0B2545] hover:bg-[#16A34A] text-white shadow-md"
          >
            <span>Read More</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
