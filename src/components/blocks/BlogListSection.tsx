'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Search, Calendar, User, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { useInternalNavigate } from '@/hooks/useInternalNavigate';
import { HeroTitle } from '@/components/ui/HeroTitle';
import { FormattedText } from '@/components/ui/FormattedText';
import { cn, getHeroBackgroundStyles } from '@/lib/utils';

import { defaultBlogs, type BlogPost, DEFAULT_TOPICS, DEFAULT_INDUSTRIES } from '@/lib/blogs-data';

interface BlogListContent {
  badgeText?: string;
  badgeBgColor?: string;
  badgeTextColor?: string;
  badgeBorderColor?: string;
  headingText?: string;
  titleColor?: string;
  titleGradientFrom?: string;
  titleGradientTo?: string;
  enableTitleGradientAnimation?: boolean;
  subheadingText?: string;
  subheadingTextColor?: string;
  bgColor?: string;
  gradientColor1?: string;
  gradientColor2?: string;
  gradientColor3?: string;
  topics?: string[];
  industries?: string[];
}

interface BlogListSectionProps {
  content?: BlogListContent;
}

export function BlogListSection({ content }: BlogListSectionProps) {
  const navigate = useInternalNavigate();
  const badge = content?.badgeText || 'Latest Blogs';
  const heading = content?.headingText || 'Press & Media Resources';
  const subheading = content?.subheadingText || 'Everything journalists, analysts, and partners need to cover ESS — from brand assets to company facts. Everything journalists, analysts, and partners need to cover ESS— from brand assets to company facts.';
  const [dynamicTopics, setDynamicTopics] = React.useState<string[]>(
    content?.topics && content.topics.length > 0 ? content.topics : []
  );
  const [dynamicIndustries, setDynamicIndustries] = React.useState<string[]>(
    content?.industries && content.industries.length > 0 ? content.industries : []
  );

  const topicsList = dynamicTopics.length > 0
    ? dynamicTopics
    : (content?.topics && content.topics.length > 0 ? content.topics : DEFAULT_TOPICS);

  const industriesList = dynamicIndustries.length > 0
    ? dynamicIndustries
    : (content?.industries && content.industries.length > 0 ? content.industries : DEFAULT_INDUSTRIES);

  const pathname = usePathname();
  const isPreviewMode = pathname.startsWith('/admin') || pathname.includes('/preview');
  const isDefaultBlogPage = (pathname === '/blog' && content === undefined) || isPreviewMode;

  // State
  const [blogs, setBlogs] = React.useState<BlogPost[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [visibleCount, setVisibleCount] = React.useState(6);
  const [selectedTopics, setSelectedTopics] = React.useState<string[]>([]);
  const [selectedIndustries, setSelectedIndustries] = React.useState<string[]>([]);
  const [searchQuery, setSearchQuery] = React.useState('');

  // Accordion State
  const [topicsOpen, setTopicsOpen] = React.useState(false);
  const [industriesOpen, setIndustriesOpen] = React.useState(false);

  // Fetch blogs from API
  React.useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await fetch('/api/blogs');
        if (res.ok) {
          const data = await res.json();
          const list = Array.isArray(data) ? data : data?.blogs;
          if (list && list.length > 0) {
            setBlogs(list);
          } else {
            setBlogs(isDefaultBlogPage ? defaultBlogs : []);
          }

          if (Array.isArray(data?.configuredTopics) && data.configuredTopics.length > 0) {
            setDynamicTopics(data.configuredTopics);
          }
          if (Array.isArray(data?.configuredIndustries) && data.configuredIndustries.length > 0) {
            setDynamicIndustries(data.configuredIndustries);
          }
        } else {
          setBlogs(isDefaultBlogPage ? defaultBlogs : []);
        }
      } catch (err) {
        console.error('Failed to load dynamic blogs', err);
        setBlogs(isDefaultBlogPage ? defaultBlogs : []);
      } finally {
        setLoading(false);
      }
    }
    fetchBlogs();
  }, [isDefaultBlogPage]);

  // Filter handlers
  const toggleTopic = (topic: string) => {
    setSelectedTopics(prev =>
      prev.includes(topic) ? prev.filter(t => t !== topic) : [...prev, topic]
    );
  };

  const toggleIndustry = (industry: string) => {
    setSelectedIndustries(prev =>
      prev.includes(industry) ? prev.filter(i => i !== industry) : [...prev, industry]
    );
  };

  // Filter logic
  const filteredBlogs = React.useMemo(() => {
    return blogs.filter(blog => {
      // Search matching
      const matchesSearch = searchQuery === '' ||
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.description.toLowerCase().includes(searchQuery.toLowerCase());

      // If no check boxes are selected, treat as "show all" or "match if matching"
      const matchesTopic = selectedTopics.length === 0 || selectedTopics.includes(blog.topic);

      const matchesIndustry = selectedIndustries.length === 0 ||
        blog.industries.some(ind => selectedIndustries.includes(ind));

      return matchesSearch && matchesTopic && matchesIndustry;
    });
  }, [blogs, searchQuery, selectedTopics, selectedIndustries]);

  const displayedBlogs = React.useMemo(() => {
    return filteredBlogs.slice(0, visibleCount);
  }, [filteredBlogs, visibleCount]);

  const visibleTopics = React.useMemo(
    () => topicsList.filter((topic) => blogs.some((blog) => blog.topic === topic)),
    [topicsList, blogs]
  );

  const visibleIndustries = React.useMemo(
    () => industriesList.filter((industry) =>
      blogs.some((blog) => Array.isArray(blog.industries) && blog.industries.includes(industry))
    ),
    [industriesList, blogs]
  );

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 6, filteredBlogs.length));
  };

  const cmsColor = (value?: string) =>
    typeof value === 'string' ? value.replace(/[\u200B-\u200D\uFEFF]/g, '').trim() : '';

  const badgeBgColor = cmsColor(content?.badgeBgColor);
  const badgeTextColor = cmsColor(content?.badgeTextColor);
  const badgeBorderColor = cmsColor(content?.badgeBorderColor);
  const titleColor = cmsColor(content?.titleColor);
  const titleGradientFrom = cmsColor(content?.titleGradientFrom);
  const titleGradientTo = cmsColor(content?.titleGradientTo);
  const subheadingTextColor = cmsColor(content?.subheadingTextColor);
  const bgColor = cmsColor(content?.bgColor);
  const hasTitleGradient = Boolean(titleGradientFrom || titleGradientTo);
  const heroStyle = getHeroBackgroundStyles(
    {
      gradientColor1: cmsColor(content?.gradientColor1),
      gradientColor2: cmsColor(content?.gradientColor2),
      gradientColor3: cmsColor(content?.gradientColor3),
    },
    bgColor ? { backgroundColor: bgColor } : undefined
  );

  return (
    <section
      className="bg-white min-h-screen"

    >
      {/* Premium Hero Banner with header offset */}
      <div
        className="relative py-14 text-center px-4 overflow-hidden"
        style={heroStyle}
      >
        <div className="absolute inset-0 opacity-10" />
        <div className="relative max-w-4xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-5 px-6 py-1.5 rounded-full bg-white text-[#0A2E2A] text-xs font-bold shadow-md uppercase tracking-wider border border-slate-100"
            style={{
              ...(badgeBgColor ? { backgroundColor: badgeBgColor } : {}),
              ...(badgeTextColor ? { color: badgeTextColor } : {}),
              ...(badgeBorderColor ? { borderColor: badgeBorderColor } : {}),
            }}
          >
            {badge}
          </motion.div>
          {hasTitleGradient ? (
            <HeroTitle
              as="h1"
              title={heading}
              gradientFrom={titleGradientFrom}
              gradientTo={titleGradientTo}
              enableAnimation={content?.enableTitleGradientAnimation}
              className="text-4xl md:text-5xl font-black font-extralight tracking-tight leading-tight justify-center"
            />
          ) : (
            <FormattedText
              content={heading}
              as="h1"
              className={cn(
                'text-4xl md:text-5xl font-black font-extralight tracking-tight leading-tight',
                !titleColor && 'text-white'
              )}
              style={titleColor ? { color: titleColor } : undefined}
            />
          )}
          <FormattedText
            content={subheading}
            className={cn(
              'text-base md:text-lg max-w-2xl font-light leading-relaxed mb-4',
              !subheadingTextColor && 'text-slate-200/90'
            )}
            style={subheadingTextColor ? { color: subheadingTextColor } : undefined}
          />
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">

          {/* Left Column: Filter Sidebar */}
          <div className="col-span-1 space-y-3 lg:sticky lg:top-32 h-fit">

            {/* Search Bar */}
            <div className="relative bg-slate-50 border border-slate-200/60 rounded-2xl px-4 py-2.5 flex items-center shadow-sm focus-within:ring-2 focus-within:ring-[#103D38]/20 focus-within:border-[#103D38] transition-all">
              <Search className="w-4 h-4 text-slate-400 mr-3" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-sm font-medium outline-none text-slate-700 placeholder:text-slate-400"
              />
            </div>

            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6">

              {/* Header */}
              <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                <SlidersHorizontal className="w-4 h-4 text-[#103D38]" />
                <h3 className="text-sm font-black text-slate-800 tracking-wider">Filters</h3>
              </div>

              {/* Topics Filter */}
              {visibleTopics.length > 0 && (
                <div className="space-y-3">
                  <button
                    onClick={() => setTopicsOpen(!topicsOpen)}
                    className="w-full flex items-center justify-between text-left font-bold text-slate-700 text-sm py-1 hover:text-[#103D38]"
                  >
                    Topic
                    {topicsOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  <AnimatePresence initial={false}>
                    {topicsOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden pl-1 space-y-2.5 pt-1"
                      >
                        {visibleTopics.map(topic => {
                          const isChecked = selectedTopics.includes(topic);
                          return (
                            <label key={topic} className="flex items-center gap-3 text-xs text-slate-600 font-medium cursor-pointer select-none group">
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => toggleTopic(topic)}
                                className="w-4.5 h-4.5 rounded border-slate-300 text-[#103D38] focus:ring-[#103D38] focus:ring-offset-0 cursor-pointer accent-[#103D38]"
                              />
                              <span className={isChecked ? 'text-slate-900 font-bold' : 'group-hover:text-slate-900 transition-colors'}>
                                {topic}
                              </span>
                            </label>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Industries Filter */}
              {visibleIndustries.length > 0 && (
                <div className="space-y-3 pt-2">
                  <button
                    onClick={() => setIndustriesOpen(!industriesOpen)}
                    className="w-full flex items-center justify-between text-left font-bold text-slate-700 text-sm py-1 hover:text-[#103D38]"
                  >
                    Industries
                    {industriesOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  <AnimatePresence initial={false}>
                    {industriesOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden pl-1 space-y-2.5 pt-1"
                      >
                        {visibleIndustries.map(industry => {
                          const isChecked = selectedIndustries.includes(industry);
                          return (
                            <label key={industry} className="flex items-center gap-3 text-xs text-slate-600 font-medium cursor-pointer select-none group">
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => toggleIndustry(industry)}
                                className="w-4.5 h-4.5 rounded border-slate-300 text-[#103D38] focus:ring-[#103D38] focus:ring-offset-0 cursor-pointer accent-[#103D38]"
                              />
                              <span className={isChecked ? 'text-slate-900 font-bold' : 'group-hover:text-slate-900 transition-colors'}>
                                {industry}
                              </span>
                            </label>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

            </div>
          </div>

          {/* Right Column: Blog Grid */}
          <div className="col-span-1 lg:col-span-3 space-y-12">

            {loading ? (
              <div className="py-24 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#103D38] mx-auto"></div>
                <p className="text-slate-400 text-sm mt-4 font-bold">Loading articles...</p>
              </div>
            ) : displayedBlogs.length === 0 ? (
              <div className="bg-slate-50 rounded-[32px] p-16 text-center border border-dashed border-slate-200">
                <SlidersHorizontal className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h4 className="text-lg font-bold text-slate-700 mb-2">No articles match your filters</h4>
                <p className="text-sm text-slate-400 max-w-sm mx-auto">Try resetting some of your Topics or Industries checkboxes to see more news.</p>
                <Button
                  onClick={() => { setSelectedTopics([]); setSelectedIndustries([]); setSearchQuery(''); }}
                  className="bg-[#103D38] hover:bg-[#0A2E2A] text-white rounded-full mt-6 px-6 h-10 font-bold"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {displayedBlogs.map((blog) => {
                    const detailLink = blog.fullPath || `/blog/${blog.slug}`;
                    return (
                      <div
                        key={blog.slug}
                        className="flex flex-col group cursor-pointer bg-white border border-slate-100 rounded-[28px] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
                        onClick={() => navigate(detailLink)}
                      >
                        {/* Image */}
                        <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                          <img
                            src={blog.image}
                            alt={blog.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/blog-1.png';
                            }}
                          />
                        </div>

                        {/* Content Body */}
                        <div className="py-4 px-3 flex-1 flex flex-col justify-between">
                          <div className="space-y-0">
                            <h3 className="text-[16px] font-medium text-slate-800 leading-snug group-hover:text-[#103D38] transition-colors line-clamp-3">
                              {blog.title}
                            </h3>
                          </div>

                          {/* Author & Footer */}
                          <div className="pt-3 border-t border-slate-50 flex items-center justify-between">
                            <div>
                              <span className="block text-[11px] font-semibold leading-tight text-slate-700">{blog.author.name}</span>
                              <span className="block text-[10px] leading-tight text-slate-400">{blog.date}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Load More Trigger */}
                {filteredBlogs.length > displayedBlogs.length && (
                  <div className="text-center pt-8">
                    <Button
                      onClick={loadMore}
                      variant="outline"
                      className="border-[#103D38]/20 hover:border-[#103D38] hover:bg-[#103D38]/5 text-slate-700 rounded-full px-10 h-12 font-bold transition-all hover:scale-105"
                    >
                      Load More
                    </Button>
                  </div>
                )}
              </>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
