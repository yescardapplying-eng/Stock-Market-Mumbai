import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, ArrowRight, Clock } from 'lucide-react';
import { getFeaturedTopThreePosts } from '@/data/blogArticles';

export default function BlogArticlesSection() {
  const topPosts = getFeaturedTopThreePosts();

  return (
    <section
      className="py-14 sm:py-20 bg-white border-b border-slate-200"
      aria-labelledby="featured-blogs-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12 reveal-on-scroll">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-[#DCFCE7] text-[#15803D] mb-2">
              Latest Educational Guides
            </span>
            <h2
              id="featured-blogs-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] tracking-tight"
            >
              Stock Market Learning Blog
            </h2>
            <p className="mt-2 text-sm text-[#1E293B]/80 max-w-2xl">
              Research-backed, non-advisory guides covering market basics, price action, risk sizing, and Indian derivatives literacy.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {topPosts.map((post, idx) => (
            <article
              key={post.slug}
              className={`bg-[#F8FAFC] rounded-2xl border border-slate-200 overflow-hidden card-hover-lift reveal-on-scroll stagger-${(idx % 3) + 1} flex flex-col justify-between shadow-xs`}
            >
              <div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="block relative aspect-video w-full overflow-hidden bg-[#0B2545]"
                >
                  <Image
                    src={post.featuredImage.src}
                    alt={post.featuredImage.alt}
                    width={post.featuredImage.width}
                    height={post.featuredImage.height}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </Link>

                <div className="p-6 pb-4">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-500 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0B2545] mb-2 leading-snug line-clamp-2">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-[#16A34A] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h3>

                  <p className="text-xs sm:text-sm text-[#1E293B]/80 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <Link
                  href={`/blog/${post.slug}`}
                  className="btn-smooth touch-target inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-[#0B2545] hover:bg-[#16A34A] text-white w-fit"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 sm:mt-12 text-center reveal-on-scroll">
          <Link
            href="/blog"
            className="btn-smooth touch-target inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold bg-[#16A34A] hover:bg-[#15803D] text-white shadow-md"
          >
            <span>Explore All Blogs</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
