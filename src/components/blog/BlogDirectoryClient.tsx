'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search,
  Clock,
  Calendar,
  BookOpen,
  ArrowRight,
  Sparkles,
  Filter,
} from 'lucide-react';
import { BlogPost, BlogCategory } from '@/data/blogTypes';

interface BlogDirectoryClientProps {
  posts: BlogPost[];
  categories: BlogCategory[];
}

const BATCH_SIZE = 9;

export default function BlogDirectoryClient({
  posts,
  categories,
}: BlogDirectoryClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);

  const featuredSpotlight = posts[0];

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat =
        selectedCategory === 'All' || post.category === selectedCategory;
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  const handleCategoryChange = (cat: 'All' | BlogCategory) => {
    setSelectedCategory(cat);
    setVisibleCount(BATCH_SIZE);
  };

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Featured Spotlight Card */}
      {featuredSpotlight && selectedCategory === 'All' && !searchQuery.trim() && (
        <article className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <Link
            href={`/blog/${featuredSpotlight.slug}`}
            className="lg:col-span-6 relative aspect-video lg:aspect-auto bg-[#0B2545] overflow-hidden block"
          >
            <Image
              src={featuredSpotlight.featuredImage.src}
              alt={featuredSpotlight.featuredImage.alt}
              width={featuredSpotlight.featuredImage.width}
              height={featuredSpotlight.featuredImage.height}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </Link>

          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs mb-3">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0B2545] text-[#4ADE80] font-bold">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  Featured Guide
                </span>
                <span className="px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold">
                  {featuredSpotlight.category}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {featuredSpotlight.readTime}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0B2545] leading-snug mb-3">
                <Link
                  href={`/blog/${featuredSpotlight.slug}`}
                  className="hover:text-[#16A34A] transition-colors"
                >
                  {featuredSpotlight.title}
                </Link>
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {featuredSpotlight.excerpt}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Calendar className="w-3.5 h-3.5 text-[#16A34A]" aria-hidden="true" />
                <span>Published {featuredSpotlight.publishedDate}</span>
              </div>
              <Link
                href={`/blog/${featuredSpotlight.slug}`}
                className="btn-smooth touch-target inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-bold"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Read Complete Guide</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* Interactive Search + Category Filter Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-xl">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(BATCH_SIZE);
              }}
              placeholder="Search 22 stock market guides (e.g. Option Chain, Candlestick, Risk, Scam)..."
              aria-label="Search blog articles"
              className="w-full pl-10 pr-20 py-2.5 rounded-xl border border-slate-300 focus:border-[#16A34A] focus:ring-1 focus:ring-[#16A34A] text-sm text-[#0B2545] bg-[#F8FAFC] outline-hidden"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 hover:text-[#0B2545] px-2 py-1"
              >
                Clear
              </button>
            )}
          </div>

          <div className="text-xs font-semibold text-slate-500">
            Showing <span className="text-[#0B2545] font-bold">{visiblePosts.length}</span> of{' '}
            <span className="text-[#0B2545] font-bold">{filteredPosts.length}</span> articles
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          {(['All', ...categories] as Array<'All' | BlogCategory>).map((cat) => {
            const active = selectedCategory === cat;
            const count =
              cat === 'All'
                ? posts.length
                : posts.filter((p) => p.category === cat).length;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#0B2545] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    active ? 'bg-[#16A34A] text-white' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Article Grid */}
      {visiblePosts.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 space-y-3">
          <h3 className="text-lg font-bold text-[#0B2545]">
            No articles match your filter
          </h3>
          <p className="text-sm text-slate-500">
            Try resetting search keywords or selecting All categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setVisibleCount(BATCH_SIZE);
            }}
            className="px-5 py-2 rounded-xl bg-[#0B2545] text-white text-xs font-bold hover:bg-[#13345E] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visiblePosts.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden card-hover-lift flex flex-col justify-between"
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
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3" aria-hidden="true" />
                        {post.publishedDate}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  <h2 className="text-lg font-bold text-[#0B2545] mb-2 leading-snug">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-[#16A34A] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                    {post.excerpt}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Guide #{String(post.seriesNumber).padStart(2, '0')} • By {post.authorName}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <Link
                  href={`/blog/${post.slug}`}
                  className="btn-smooth touch-target inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#0B2545] hover:bg-[#16A34A] text-white w-fit"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Load More Pagination */}
      {hasMore && (
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + BATCH_SIZE)}
            className="btn-smooth touch-target inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#0B2545] hover:bg-[#13345E] text-white text-sm font-bold shadow-md cursor-pointer"
          >
            <span>
              Load More Articles ({filteredPosts.length - visibleCount} remaining)
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Server-rendered Crawl Directory of All 22 Articles for SEO Completeness */}
      <section
        className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs"
        aria-label="Complete Index of All 22 Educational Blog Guides"
      >
        <h2 className="text-lg font-extrabold text-[#0B2545] mb-4">
          Complete Index of All {posts.length} Stock Market Learning Guides
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-xs sm:text-sm">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="flex items-start gap-2 text-slate-700 hover:text-[#16A34A] transition-colors py-1 border-b border-slate-100"
            >
              <span className="font-bold text-[#16A34A] shrink-0">
                #{String(post.seriesNumber).padStart(2, '0')}
              </span>
              <span className="font-medium leading-snug">{post.title}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
