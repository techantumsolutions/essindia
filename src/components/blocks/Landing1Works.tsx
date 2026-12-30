'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { buttonColorVars, colorOr, LANDING1_COLOR_DEFAULTS } from '@/lib/cms/landing1-colors';

const COLORS = LANDING1_COLOR_DEFAULTS['landing1-works'];

export interface WorkItem {
  category: string;
  title: string;
  date: string;
  image: string;
  link?: string;
}

export interface Landing1WorksContent {
  bgColor?: string;
  badge?: string;
  badgeBgColor?: string;
  badgeTextColor?: string;
  badgeBorderColor?: string;
  title?: string;
  titleColor?: string;
  description?: string;
  descriptionColor?: string;
  cardBgColor?: string;
  cardBorderColor?: string;
  categoryBgColor?: string;
  categoryTextColor?: string;
  cardTitleColor?: string;
  dateColor?: string;
  arrowColor?: string;
  arrowBgColor?: string;
  arrowBorderColor?: string;
  arrowHoverBgColor?: string;
  arrowHoverTextColor?: string;
  works?: WorkItem[];
}

const DEFAULT_WORKS: WorkItem[] = [
  {
    category: 'Category Name',
    title: "Ghana's leading Producer of Wood Products opts ebizframe ERP",
    date: 'December 18, 2025',
    image: '/Landing page1/assets/image 103.png',
    link: '#'
  },
  {
    category: 'Category Name',
    title: 'Top Cosmetics Manufacturers in DRC opts for ebizframe ERP',
    date: 'December 18, 2025',
    image: '/Landing page1/assets/image 103-1.png',
    link: '#'
  },
  {
    category: 'Category Name',
    title: 'Thika Motors, Kenya chooses ebizframe ERP for their country wide operations',
    date: 'December 18, 2025',
    image: '/Landing page1/assets/image 103-2.png',
    link: '#'
  }
];

const DEFAULT_CONTENT: Landing1WorksContent = {
  badge: 'OUR WORKS',
  title: 'Built For Every Industry',
  description: '25+ Industry-Specific Configurations Out Of The Box. Pre-Built Workflows, Reports And Compliance — Tuned To How Your Sector Actually Works.',
  works: DEFAULT_WORKS
};

export function Landing1Works({ content }: { content?: Landing1WorksContent }) {
  const data = { ...DEFAULT_CONTENT, ...content };
  const works = data.works || [];
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const badgeText = colorOr(data.badgeTextColor, COLORS.badgeTextColor);
  const arrowStyle = buttonColorVars('l1w-arr', {
    bg: data.arrowBgColor,
    hoverBg: data.arrowHoverBgColor,
    text: data.arrowColor,
    hoverText: data.arrowHoverTextColor,
    border: data.arrowBorderColor,
  }, {
    bg: COLORS.arrowBgColor,
    hoverBg: COLORS.arrowHoverBgColor,
    text: COLORS.arrowColor,
    hoverText: COLORS.arrowHoverTextColor,
    border: COLORS.arrowBorderColor,
  });

  const checkScroll = useCallback(() => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 5);
    }
  }, []);

  useEffect(() => {
    checkScroll();
    const timer = setTimeout(checkScroll, 100);
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll);
      window.addEventListener('resize', checkScroll);
    }
    return () => {
      clearTimeout(timer);
      if (el) {
        el.removeEventListener('scroll', checkScroll);
      }
      window.removeEventListener('resize', checkScroll);
    };
  }, [checkScroll, works]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const card = scrollRef.current.firstElementChild as HTMLElement | null;
      const next = card?.nextElementSibling as HTMLElement | null;
      const cardWidth = card && next
        ? next.offsetLeft - card.offsetLeft
        : card
          ? card.offsetWidth + 32
          : 340;
      const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section
      className="py-12 border-t border-b font-sans select-none border-slate-200"
      style={{ backgroundColor: colorOr(data.bgColor, COLORS.bgColor) }}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          {data.badge && (
            <span
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border"
              style={{
                color: badgeText,
                backgroundColor: colorOr(data.badgeBgColor, COLORS.badgeBgColor),
                borderColor: colorOr(data.badgeBorderColor, COLORS.badgeBorderColor),
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: badgeText }} />
              {data.badge}
            </span>
          )}
          {data.title && (
            <h2
              className="text-3xl md:text-[40px] font-extrabold tracking-tight leading-tight"
              style={{ color: colorOr(data.titleColor, COLORS.titleColor) }}
            >
              {data.title}
            </h2>
          )}
          {data.description && (
            <p
              className="text-sm md:text-base max-w-2xl mx-auto leading-relaxed"
              style={{ color: colorOr(data.descriptionColor, COLORS.descriptionColor) }}
            >
              {data.description}
            </p>
          )}
        </div>

        <div className="relative group/carousel">
          {canScrollLeft && (
            <button
              type="button"
              onClick={() => scroll('left')}
              aria-label="Previous works"
              style={arrowStyle}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 md:-translate-x-3 lg:-translate-x-14 xl:-translate-x-16 z-20 w-10 h-10 rounded-full bg-[var(--l1w-arr-bg)] hover:bg-[var(--l1w-arr-hover-bg)] text-[var(--l1w-arr-text)] hover:text-[var(--l1w-arr-hover-text)] border border-[var(--l1w-arr-border)] shadow-md flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          {canScrollRight && (
            <button
              type="button"
              onClick={() => scroll('right')}
              aria-label="Next works"
              style={arrowStyle}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 md:translate-x-3 lg:translate-x-14 xl:translate-x-16 z-20 w-10 h-10 rounded-full bg-[var(--l1w-arr-bg)] hover:bg-[var(--l1w-arr-hover-bg)] text-[var(--l1w-arr-text)] hover:text-[var(--l1w-arr-hover-text)] border border-[var(--l1w-arr-border)] shadow-md flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          <div
            ref={scrollRef}
            className="flex items-stretch gap-8 overflow-x-auto scroll-smooth snap-x snap-mandatory py-3 -my-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            role="region"
            aria-label="Works carousel"
          >
            {works.map((item, idx) => (
              <Link
                key={`${item.title}-${idx}`}
                href={item.link || '#'}
                className="snap-start shrink-0 w-full md:w-[calc((100%-4rem)/3)] rounded-[32px] overflow-hidden p-5 border shadow-[0_8px_30px_rgb(0,0,0,0.015)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.04)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full cursor-pointer group"
                style={{
                  backgroundColor: colorOr(data.cardBgColor, COLORS.cardBgColor),
                  borderColor: colorOr(data.cardBorderColor, COLORS.cardBorderColor),
                }}
              >
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-5 bg-slate-100 shrink-0">
                  <UniversalMediaRenderer
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                </div>

                <div className="flex flex-col flex-grow">
                  <span
                    className="inline-flex px-3 py-1 rounded-full text-[10px] font-semibold uppercase w-fit mb-3.5 tracking-wide"
                    style={{
                      backgroundColor: colorOr(data.categoryBgColor, COLORS.categoryBgColor),
                      color: colorOr(data.categoryTextColor, COLORS.categoryTextColor),
                    }}
                  >
                    {item.category}
                  </span>

                  <h4
                    className="text-base font-semibold leading-snug tracking-tight mb-4 flex-grow line-clamp-3"
                    style={{ color: colorOr(data.cardTitleColor, COLORS.cardTitleColor) }}
                  >
                    {item.title}
                  </h4>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-50 shrink-0">
                    <span
                      className="text-xs font-medium tracking-wide"
                      style={{ color: colorOr(data.dateColor, COLORS.dateColor) }}
                    >
                      {item.date}
                    </span>
                    <ArrowRight
                      className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300"
                      style={{ color: colorOr(data.arrowColor, COLORS.arrowColor) }}
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
