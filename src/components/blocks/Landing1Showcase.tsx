'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';
import { detectMediaKind } from '@/lib/cms/media';

import React, { useState } from 'react';
import { Play, X } from 'lucide-react';
import { useCtaAction, type CtaFormType } from '@/hooks/useCtaAction';
import { isFormPhoneRequired } from '@/lib/forms/phone-required';
import { buttonColorVars, colorOr, LANDING1_COLOR_DEFAULTS } from '@/lib/cms/landing1-colors';

const COLORS = LANDING1_COLOR_DEFAULTS['landing1-showcase'];

export interface TabItem {
  name: string;
  title: string;
  desc: string;
  image: string;
  primaryCtaText?: string;
  primaryCtaUrl?: string;
  primaryCtaFormType?: string;
  primaryCtaPdfUrl?: string;
  secondaryCtaText?: string;
  secondaryCtaUrl?: string;
  secondaryCtaFormType?: string;
  secondaryCtaPdfUrl?: string;
}

export interface Landing1ShowcaseContent {
  bgColor?: string;
  title?: string;
  titleColor?: string;
  cardBgColor?: string;
  cardBorderColor?: string;
  tabRailBgColor?: string;
  activeTabBgColor?: string;
  activeTabTextColor?: string;
  inactiveTabTextColor?: string;
  tabTitleColor?: string;
  tabDescriptionColor?: string;
  primaryCtaBgColor?: string;
  primaryCtaHoverBgColor?: string;
  primaryCtaTextColor?: string;
  primaryCtaHoverTextColor?: string;
  primaryCtaBorderColor?: string;
  secondaryCtaBgColor?: string;
  secondaryCtaHoverBgColor?: string;
  secondaryCtaTextColor?: string;
  secondaryCtaHoverTextColor?: string;
  secondaryCtaBorderColor?: string;
  tabs?: TabItem[];
}

const DEFAULT_TABS: TabItem[] = [
  {
    name: 'Production Planning',
    title: 'Production Planning',
    desc: 'The Production Planning Module In Our Manufacturing ERP Software Runs On An Intelligent MRP Engine That Responds To Real-Time Demand, Machine Capacity, And Material Availability, Ensuring Your Shop Floor Stays Efficient And On Track Without Constant Manual Effort.',
    image: '/Landing page1/assets/Frame 1618872978.png',
    primaryCtaText: 'Read More',
    primaryCtaUrl: '#',
    secondaryCtaText: 'Get free Demo',
    secondaryCtaUrl: '/contact',
  },
  {
    name: 'Sales Management',
    title: 'Sales Order & Quotation Control',
    desc: 'Automate sales order approvals, credit limits, pricing matrices, and real-time inventory reservation.',
    image: '/Landing page1/assets/Frame 1618872978.png',
    primaryCtaText: 'Read More',
    primaryCtaUrl: '#',
    secondaryCtaText: 'Get free Demo',
    secondaryCtaUrl: '/contact',
  },
  {
    name: 'Inventory Management',
    title: 'Batch & Serial Warehouse Tracking',
    desc: 'Multi-location warehouse visibility, barcode scanning integration, reorder point alerts, and valuation metrics.',
    image: '/Landing page1/assets/Frame 1618872978.png',
    primaryCtaText: 'Read More',
    primaryCtaUrl: '#',
    secondaryCtaText: 'Get free Demo',
    secondaryCtaUrl: '/contact',
  },
  {
    name: 'Financial Accounting',
    title: 'Real-Time Financial Reporting',
    desc: 'General ledger, AP/AR, multi-currency accounting, bank reconciliation, and audit-compliant balance sheet generation.',
    image: '/Landing page1/assets/Frame 1618872978.png',
    primaryCtaText: 'Read More',
    primaryCtaUrl: '#',
    secondaryCtaText: 'Get free Demo',
    secondaryCtaUrl: '/contact',
  },
];

const DEFAULT_CONTENT: Landing1ShowcaseContent = {
  title: 'Modules Designed To Solve Real Business Challenges',
  tabs: DEFAULT_TABS,
};

export function Landing1Showcase({ content }: { content?: Landing1ShowcaseContent }) {
  const data = { ...DEFAULT_CONTENT, ...content };
  const [activeTab, setActiveTab] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const activeTabData = data.tabs?.[activeTab];
  const activeMedia = (
    (activeTabData as any)?.youtubeUrl ||
    (activeTabData as any)?.videoUrl ||
    (activeTabData as any)?.mediaUrl ||
    activeTabData?.image ||
    ''
  );

  const isVideoFile = (url: string) => {
    if (!url) return false;
    const lower = url.toLowerCase();
    return Boolean(
      detectMediaKind(url) === 'video' ||
      lower.includes('/video/') ||
      lower.includes('/videos/') ||
      lower.includes('youtube.com') ||
      lower.includes('youtu.be') ||
      lower.includes('vimeo.com')
    );
  };

  const primaryFormType = (activeTabData?.primaryCtaFormType || '') as CtaFormType;
  const secondaryFormType = (activeTabData?.secondaryCtaFormType || '') as CtaFormType;

  const primaryUrl = activeTabData?.primaryCtaUrl && activeTabData.primaryCtaUrl.trim() !== '' ? activeTabData.primaryCtaUrl : '/contact-us';
  const secondaryUrl = activeTabData?.secondaryCtaUrl && activeTabData.secondaryCtaUrl.trim() !== '' ? activeTabData.secondaryCtaUrl : '/contact-us';

  const { handleClick: handlePrimaryClick, modalNode: primaryModal } = useCtaAction(
    primaryUrl,
    primaryFormType,
    activeTabData?.primaryCtaPdfUrl
  ,
    isFormPhoneRequired(activeTabData as any, 'primaryCtaFormType'));

  const { handleClick: handleSecondaryClick, modalNode: secondaryModal } = useCtaAction(
    secondaryUrl,
    secondaryFormType,
    activeTabData?.secondaryCtaPdfUrl
  ,
    isFormPhoneRequired(activeTabData as any, 'secondaryCtaFormType'));

  return (
    <section
      className="py-12 border-t border-b font-sans select-none"
      style={{ backgroundColor: colorOr(data.bgColor, COLORS.bgColor) }}
    >
      <div className="container mx-auto px-6 max-w-7xl space-y-12">
        {/* Title */}
        {data.title && (
          <h2
            className="text-3xl md:text-[40px] font-bold text-center tracking-tight leading-tight max-w-4xl mx-auto"
            style={{ color: colorOr(data.titleColor, COLORS.titleColor) }}
          >
            {data.title}
          </h2>
        )}

        {/* Tab Card Wrapper */}
        <div
          className="rounded-3xl border shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[460px]"
          style={{
            backgroundColor: colorOr(data.cardBgColor, COLORS.cardBgColor),
            borderColor: colorOr(data.cardBorderColor, COLORS.cardBorderColor),
          }}
        >
          {/* Left Vertical Tab Navigation */}
          <div
            className="lg:col-span-3 border-r border-slate-100 flex flex-col"
            style={{ backgroundColor: colorOr(data.tabRailBgColor, COLORS.tabRailBgColor) }}
          >
            {data.tabs?.map((t, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setActiveTab(idx);
                    setIsVideoModalOpen(false);
                  }}
                  className={`px-6 py-5 text-left text-sm font-semibold transition-all relative border-b border-slate-100 flex items-center justify-between ${
                    isActive ? 'font-bold shadow-sm' : 'hover:bg-white/60'
                  }`}
                  style={{
                    backgroundColor: isActive ? colorOr(data.activeTabBgColor, COLORS.activeTabBgColor) : 'transparent',
                    color: isActive
                      ? colorOr(data.activeTabTextColor, COLORS.activeTabTextColor)
                      : colorOr(data.inactiveTabTextColor, COLORS.inactiveTabTextColor),
                  }}
                >
                  <span>{t.name}</span>
                  {isActive && (
                    <div
                      className="absolute right-0 top-0 bottom-0 w-1"
                      style={{ backgroundColor: colorOr(data.activeTabTextColor, COLORS.activeTabTextColor) }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Active Tab Content */}
          {data.tabs && data.tabs[activeTab] && (
            <div className="lg:col-span-9 p-8 md:p-12 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                {/* Active Tab Title */}
                <h3 className="text-3xl font-bold" style={{ color: colorOr(data.tabTitleColor, COLORS.tabTitleColor) }}>
                  {data.tabs[activeTab].title}
                </h3>
                {/* Active Tab Desc */}
                <p
                  className="text-sm leading-relaxed max-w-4xl"
                  style={{ color: colorOr(data.tabDescriptionColor, COLORS.tabDescriptionColor) }}
                >
                  {data.tabs[activeTab].desc}
                </p>
                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {data.tabs[activeTab].primaryCtaText && (
                    <a
                      href={data.tabs[activeTab].primaryCtaUrl || '#'}
                      onClick={primaryFormType ? (e) => { e.preventDefault(); handlePrimaryClick(); } : undefined}
                      style={buttonColorVars('l1sh-p', {
                        bg: data.primaryCtaBgColor,
                        hoverBg: data.primaryCtaHoverBgColor,
                        text: data.primaryCtaTextColor,
                        hoverText: data.primaryCtaHoverTextColor,
                        border: data.primaryCtaBorderColor,
                      }, {
                        bg: COLORS.primaryCtaBgColor,
                        hoverBg: COLORS.primaryCtaHoverBgColor,
                        text: COLORS.primaryCtaTextColor,
                        hoverText: COLORS.primaryCtaHoverTextColor,
                        border: COLORS.primaryCtaBorderColor,
                      })}
                      className="px-6 py-2.5 rounded-full text-xs font-semibold bg-[var(--l1sh-p-bg)] hover:bg-[var(--l1sh-p-hover-bg)] text-[var(--l1sh-p-text)] hover:text-[var(--l1sh-p-hover-text)] border border-[var(--l1sh-p-border)] transition-colors shadow-sm cursor-pointer"
                    >
                      {data.tabs[activeTab].primaryCtaText}
                    </a>
                  )}
                  {data.tabs[activeTab].secondaryCtaText && (
                    <a
                      href={data.tabs[activeTab].secondaryCtaUrl || '#'}
                      onClick={secondaryFormType ? (e) => { e.preventDefault(); handleSecondaryClick(); } : undefined}
                      style={buttonColorVars('l1sh-s', {
                        bg: data.secondaryCtaBgColor,
                        hoverBg: data.secondaryCtaHoverBgColor,
                        text: data.secondaryCtaTextColor,
                        hoverText: data.secondaryCtaHoverTextColor,
                        border: data.secondaryCtaBorderColor,
                      }, {
                        bg: COLORS.secondaryCtaBgColor,
                        hoverBg: COLORS.secondaryCtaHoverBgColor,
                        text: COLORS.secondaryCtaTextColor,
                        hoverText: COLORS.secondaryCtaHoverTextColor,
                        border: COLORS.secondaryCtaBorderColor,
                      })}
                      className="px-6 py-2.5 rounded-full text-xs font-semibold bg-[var(--l1sh-s-bg)] hover:bg-[var(--l1sh-s-hover-bg)] text-[var(--l1sh-s-text)] hover:text-[var(--l1sh-s-hover-text)] border border-[var(--l1sh-s-border)] transition-colors shadow-sm cursor-pointer"
                    >
                      {data.tabs[activeTab].secondaryCtaText}
                    </a>
                  )}
                </div>
              </div>

              {/* Inline Graphic / Embedded Video Player Box */}
              <div className="relative w-full aspect-[16/8] mt-6 rounded-xl overflow-hidden shadow-md border border-slate-100 bg-slate-900">
                {(() => {
                  const media = (activeMedia || '').trim();
                  const isYouTube = media.includes('youtube.com') || media.includes('youtu.be');
                  const isVimeo = media.includes('vimeo.com');

                  let embedUrl = media;
                  if (isYouTube) {
                    let videoId = '';
                    if (media.includes('watch?v=')) {
                      videoId = media.split('watch?v=')[1]?.split('&')[0] || '';
                    } else if (media.includes('youtu.be/')) {
                      videoId = media.split('youtu.be/')[1]?.split('?')[0] || '';
                    } else if (media.includes('youtube.com/shorts/')) {
                      videoId = media.split('youtube.com/shorts/')[1]?.split('?')[0] || '';
                    } else if (media.includes('youtube.com/embed/')) {
                      videoId = media.split('youtube.com/embed/')[1]?.split('?')[0] || '';
                    }
                    if (videoId) {
                      embedUrl = `https://www.youtube.com/embed/${videoId}`;
                    }
                  } else if (isVimeo) {
                    const id = media.split('vimeo.com/')[1]?.split('?')[0];
                    if (id) {
                      embedUrl = `https://player.vimeo.com/video/${id}`;
                    }
                  }

                  if (isYouTube || isVimeo) {
                    return (
                      <iframe
                        src={embedUrl}
                        title={data.tabs[activeTab]?.title || 'Video Player'}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    );
                  }

                  if (isVideoFile(media) && detectMediaKind(media) === 'video') {
                    return (
                      <UniversalMediaRenderer
                        src={media}
                        alt={data.tabs[activeTab]?.title || 'Showcase Video'}
                        fill
                        className="object-cover"
                        objectFit="cover"
                        controls
                      />
                    );
                  }

                  let imgSrc = media && media !== '' ? media : '/Landing page1/assets/Frame 1618872978.png';
                  if (!imgSrc.startsWith('/') && !imgSrc.startsWith('http://') && !imgSrc.startsWith('https://')) {
                    imgSrc = `/${imgSrc}`;
                  }
                  return (
                    <UniversalMediaRenderer
                      src={imgSrc}
                      alt={data.tabs[activeTab]?.title || 'Showcase Image'}
                      fill
                      className="object-cover object-top"
                      unoptimized={imgSrc.startsWith('http://') || imgSrc.startsWith('https://')}
                    />
                  );
                })()}
              </div>
            </div>
          )}
        </div>
      </div>

      {primaryModal}
      {secondaryModal}
    </section>
  );
}
