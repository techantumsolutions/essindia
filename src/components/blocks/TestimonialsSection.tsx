'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { FormattedText } from '@/components/ui/FormattedText';
import { DEFAULT_TOPICS, DEFAULT_INDUSTRIES } from '@/lib/blogs-data';
import { MediaBackground } from '@/components/ui/UniversalMediaRenderer';

interface Testimonial {
  quote: string;
  authorName: string;
  authorTitle: string;
  authorAvatar: string;
  companyName?: string;
  logoUrl?: string;
  topic: string;
  industry: string;
}

interface TestimonialsContent {
  badgeText?: string;
  badgeBgColor?: string;
  badgeTextColor?: string;
  headingText?: string;
  title?: string;
  titleColor?: string;
  subheadingText?: string;
  description?: string;
  descriptionColor?: string;
  bgColor?: string;
  bgImage?: string;
  testimonialTitleColor?: string;
  topics?: string[];
  industries?: string[];
  testimonials?: Testimonial[];
}

interface TestimonialsSectionProps {
  content?: TestimonialsContent;
}

export function TestimonialsSection({ content }: TestimonialsSectionProps) {
  const badge = content?.badgeText || 'Testimonials';
  const badgeBgColor = content?.badgeBgColor || '#ffffff';
  const badgeTextColor = content?.badgeTextColor || '#0d0720';
  const heading = content?.title || content?.headingText || 'Trusted by Businesses Worldwide';
  const headingColor = content?.titleColor || '#ffffff';
  const subheading = content?.description || content?.subheadingText || 'Empowering enterprises across industries with scalable digital solutions and intelligent automation. Trusted by growing businesses and enterprise teams across multiple countries for delivering innovation, efficiency, and measurable business outcomes.';
  const subheadingColor = content?.descriptionColor || '#cbd5e1';
  const bgColor = content?.bgColor || '#0d0720';
  const bgImage = content?.bgImage;
  const testimonialTitleColor = content?.testimonialTitleColor || '#4b6bfb';
  const testimonials = content?.testimonials || [];

  // Dynamic Topics & Industries from CMS/API
  const [dynamicTopics, setDynamicTopics] = React.useState<string[]>(
    content?.topics && content.topics.length > 0 ? content.topics : []
  );
  const [dynamicIndustries, setDynamicIndustries] = React.useState<string[]>(
    content?.industries && content.industries.length > 0 ? content.industries : []
  );

  React.useEffect(() => {
    async function fetchTaxonomy() {
      try {
        const res = await fetch('/api/blogs');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data?.configuredTopics) && data.configuredTopics.length > 0) {
            setDynamicTopics(data.configuredTopics);
          }
          if (Array.isArray(data?.configuredIndustries) && data.configuredIndustries.length > 0) {
            setDynamicIndustries(data.configuredIndustries);
          }
        }
      } catch (err) {
        console.error('Failed to load dynamic taxonomy in TestimonialsSection', err);
      }
    }
    fetchTaxonomy();
  }, []);

  const baseTopics = dynamicTopics.length > 0
    ? dynamicTopics
    : (content?.topics && content.topics.length > 0 ? content.topics : DEFAULT_TOPICS);

  const baseIndustries = dynamicIndustries.length > 0
    ? dynamicIndustries
    : (content?.industries && content.industries.length > 0 ? content.industries : DEFAULT_INDUSTRIES);

  // State
  const [selectedTopics, setSelectedTopics] = React.useState<string[]>([]);
  const [selectedIndustries, setSelectedIndustries] = React.useState<string[]>([]);
  const [topicsOpen, setTopicsOpen] = React.useState(true);
  const [industriesOpen, setIndustriesOpen] = React.useState(true);

  // Dynamic lists from testimonials if they have extra tags, combined with defaults
  const topicsList = React.useMemo(() => {
    const uniqueTags = new Set(testimonials.map(t => t.topic).filter(Boolean));
    const merged = Array.from(new Set([...baseTopics, ...uniqueTags]));
    return merged;
  }, [baseTopics, testimonials]);

  const industriesList = React.useMemo(() => {
    const uniqueTags = new Set(testimonials.map(t => t.industry).filter(Boolean));
    const merged = Array.from(new Set([...baseIndustries, ...uniqueTags]));
    return merged;
  }, [baseIndustries, testimonials]);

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
  const filteredTestimonials = React.useMemo(() => {
    return testimonials.filter(item => {
      const matchesTopic = selectedTopics.length === 0 || selectedTopics.includes(item.topic);
      const matchesIndustry = selectedIndustries.length === 0 || selectedIndustries.includes(item.industry);
      return matchesTopic && matchesIndustry;
    });
  }, [testimonials, selectedTopics, selectedIndustries]);

  return (
    <section className="bg-white min-h-screen">
      {/* Premium Dark Glowing Hero Banner */}
      <div
        className="relative py-12 text-center px-4 overflow-hidden"
        style={{
          backgroundColor: bgColor,
        }}
      >
        {bgImage ? <MediaBackground src={bgImage} /> : null}
        {!bgImage && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.18)_0%,transparent_60%)] pointer-events-none" />
        )}
        <div className="relative max-w-4xl mx-auto flex flex-col items-center z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="px-6 py-1.5 rounded-full text-xs font-bold shadow-md uppercase tracking-wider mb-6"
            style={{
              backgroundColor: badgeBgColor,
              color: badgeTextColor,
            }}
          >
            {badge}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl font-black font-extralight tracking-tight leading-tight mb-4"
            style={{ color: headingColor }}
          >
            {heading}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[16px] max-w-2xl font-light leading-relaxed"
            style={{ color: subheadingColor }}
          >
            <FormattedText content={subheading} />
          </motion.div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-b">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">

          {/* Left Column: Filter Sidebar */}
          <div className="col-span-1 space-y-6 lg:sticky lg:top-32 h-fit">
            <div className="bg-white border border-slate-100 rounded-[28px] p-6 shadow-sm space-y-6">

              {/* Header */}
              <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                <SlidersHorizontal className="w-4 h-4 text-[#4B2A63]" />
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Filters</h3>
              </div>

              {/* Topics Filter */}
              <div className="space-y-3">
                <button
                  onClick={() => setTopicsOpen(!topicsOpen)}
                  className="w-full flex items-center justify-between text-left font-bold text-slate-700 text-sm py-1 hover:text-[#4B2A63]"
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
                      {topicsList.map(topic => {
                        const isChecked = selectedTopics.includes(topic);
                        return (
                          <label key={topic} className="flex items-center gap-3 text-xs text-slate-600 font-medium cursor-pointer select-none group">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleTopic(topic)}
                              className="w-4.5 h-4.5 rounded border-slate-300 text-[#4B2A63] focus:ring-[#4B2A63] focus:ring-offset-0 cursor-pointer accent-[#4B2A63]"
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

              {/* Industries Filter */}
              <div className="space-y-3 pt-2 border-t border-slate-50">
                <button
                  onClick={() => setIndustriesOpen(!industriesOpen)}
                  className="w-full flex items-center justify-between text-left font-bold text-slate-700 text-sm py-1 hover:text-[#4B2A63]"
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
                      {industriesList.map(industry => {
                        const isChecked = selectedIndustries.includes(industry);
                        return (
                          <label key={industry} className="flex items-center gap-3 text-xs text-slate-600 font-medium cursor-pointer select-none group">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleIndustry(industry)}
                              className="w-4.5 h-4.5 rounded border-slate-300 text-[#4B2A63] focus:ring-[#4B2A63] focus:ring-offset-0 cursor-pointer accent-[#4B2A63]"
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

            </div>
          </div>

          {/* Right Column: Testimonial Cards Grid */}
          <div className="col-span-1 lg:col-span-3 space-y-8">
            {filteredTestimonials.length === 0 ? (
              <div className="bg-slate-50 rounded-[28px] p-16 text-center border border-dashed border-slate-200">
                <SlidersHorizontal className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h4 className="text-lg font-bold text-slate-700 mb-2">No testimonials match your filters</h4>
                <p className="text-sm text-slate-400 max-w-sm mx-auto">Try resetting some of your Topics or Industries checkboxes to see more client reviews.</p>
                <button
                  onClick={() => { setSelectedTopics([]); setSelectedIndustries([]); }}
                  className="bg-[#4B2A63] hover:bg-[#3B198F] text-white rounded-full mt-6 px-6 py-2.5 text-sm font-bold shadow-sm transition-all"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredTestimonials.map((item, idx) => {
                  const fallbackAvatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${item.authorName || 'User'}`;
                  return (
                    <div
                      key={`${item.authorName}-${idx}`}
                      className="flex flex-col justify-between bg-white border border-slate-100 rounded-[24px] p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
                    >
                      <div className="space-y-4">
                        {/* Logo or Brand header */}
                        <div className="h-8 flex items-center">
                          {item.logoUrl ? (
                            <UniversalMediaRenderer
                              src={item.logoUrl}
                              alt={item.companyName || 'logo'}
                              className="h-full max-w-[120px] object-contain"
                              onError={(e) => {
                                // Hide broken image and render text fallback
                                (e.target as HTMLImageElement).style.display = 'none';
                              }}
                            />
                          ) : item.companyName ? (
                            <span
                              className="font-black text-lg tracking-tight"
                              style={{ color: testimonialTitleColor }}
                            >
                              {item.companyName}
                            </span>
                          ) : null}
                        </div>

                        {/* Quote text */}
                        <FormattedText
                          content={item.quote}
                          className="text-slate-600 text-sm leading-relaxed"
                        />
                      </div>

                      {/* Author info footer */}
                      <div className="flex items-center gap-3 pt-6 mt-6 border-t border-slate-50">
                        <UniversalMediaRenderer
                          src={item.authorAvatar || fallbackAvatar}
                          alt={item.authorName}
                          className="w-10 h-10 rounded-full object-cover border border-slate-100 bg-slate-50"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = fallbackAvatar;
                          }}
                        />
                        <div>
                          <p className="text-xs font-bold text-slate-800">{item.authorName}</p>
                          <p className="text-[10px] text-slate-400 font-medium">{item.authorTitle}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
