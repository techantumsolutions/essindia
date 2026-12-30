'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React from 'react';
import { useCtaAction, type CtaFormType } from '@/hooks/useCtaAction';
import { isFormPhoneRequired } from '@/lib/forms/phone-required';
import { FormattedText } from '@/components/ui/FormattedText';
import { safeImageUrl } from '@/lib/utils';
import { buttonColorVars, colorOr, LANDING1_COLOR_DEFAULTS } from '@/lib/cms/landing1-colors';

const COLORS = LANDING1_COLOR_DEFAULTS['landing1-suite'];

export interface SuiteModuleItem {
  name?: string;
  title?: string;
  desc?: string;
  description?: string;
  image?: string;
  highlighted?: boolean;
}

export interface Landing1SuiteContent {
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
  imageBoxBgColor?: string;
  cardTitleColor?: string;
  cardDescriptionColor?: string;
  modules?: SuiteModuleItem[];
  ctaText?: string;
  ctaUrl?: string;
  ctaFormType?: string;
  ctaPdfUrl?: string;
  ctaBgColor?: string;
  ctaHoverBgColor?: string;
  ctaTextColor?: string;
  ctaHoverTextColor?: string;
  ctaBorderColor?: string;
}

const DEFAULT_MODULES: SuiteModuleItem[] = [
  {
    name: 'Finance',
    desc: 'Capture leads, manage opportunities, and track every customer interaction in one place. Build stronger relationships and close deals with confidence.',
    image: '/Landing page1/assets/Clip path group.png'
  },
  {
    name: 'CRM',
    desc: 'Capture leads, manage opportunities, and track every customer interaction in one place. Build stronger relationships and close deals with confidence.',
    image: '/Landing page1/assets/Group.png',
    highlighted: true
  },
  {
    name: 'Sales',
    desc: 'Create quotations, process sales orders, manage pricing, and track deliveries effortlessly. Streamline your complete sales cycle from inquiry to invoice.',
    image: '/Landing page1/assets/Frame 1618872982.png'
  },
  {
    name: 'Manufacturing',
    desc: 'Plan production, manage BOMs, track work orders, and control shop-floor operations. Ensure optimal capacity utilization and timely delivery.',
    image: '/Landing page1/assets/Frame 1618872983.png'
  }
];

const DEFAULT_CONTENT: Landing1SuiteContent = {
  badge: 'COMPLETE BUSINESS SUITE',
  title: 'One Platform. Infinite Possibilities.',
  description: 'Every tool your growing enterprise needs to operate, analyze, and scale — deeply connected out of the box.',
  modules: DEFAULT_MODULES,
  ctaText: 'Explore All Modules',
  ctaUrl: '/contact'
};

export function Landing1Suite({ content }: { content?: Landing1SuiteContent }) {
  const data = { ...DEFAULT_CONTENT, ...content };
  const badgeText = colorOr(data.badgeTextColor, COLORS.badgeTextColor);

  const ctaFormType = (data.ctaFormType || '') as CtaFormType;
  const { handleClick, modalNode } = useCtaAction(
    data.ctaUrl || '/contact-us',
    ctaFormType,
    data.ctaPdfUrl
  ,
    isFormPhoneRequired(data as any, 'ctaFormType'));

  return (
    <section
      className="py-14 font-sans select-none border-b border-slate-100"
      style={{ backgroundColor: colorOr(data.bgColor, COLORS.bgColor) }}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          {data.badge && (
            <span
              className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-xs font-semibold tracking-wider uppercase border"
              style={{
                color: badgeText,
                backgroundColor: colorOr(data.badgeBgColor, COLORS.badgeBgColor),
                borderColor: colorOr(data.badgeBorderColor, COLORS.badgeBorderColor),
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: badgeText }} />
              <FormattedText content={data.badge} as="span" />
            </span>
          )}

          {data.title && (
            <FormattedText
              content={data.title}
              as="h2"
              className="text-3xl md:text-5xl font-bold tracking-tight leading-tight"
              style={{ color: colorOr(data.titleColor, COLORS.titleColor) }}
            />
          )}

          {data.description && (
            <FormattedText
              content={data.description}
              className="text-sm md:text-base leading-relaxed"
              style={{ color: colorOr(data.descriptionColor, COLORS.descriptionColor) }}
            />
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.modules?.map((item, idx) => {
            const moduleName = item.name || item.title || '';
            const moduleDesc = item.desc || item.description || '';
            const imageUrl = safeImageUrl(item.image);

            return (
              <div
                key={idx}
                className="rounded-2xl border overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group"
                style={{
                  backgroundColor: colorOr(data.cardBgColor, COLORS.cardBgColor),
                  borderColor: colorOr(data.cardBorderColor, COLORS.cardBorderColor),
                }}
              >
                {imageUrl && (
                  <div
                    className="h-44 w-full relative flex items-center justify-center p-6 border-b border-slate-100/60 overflow-hidden"
                    style={{ backgroundColor: colorOr(data.imageBoxBgColor, COLORS.imageBoxBgColor) }}
                  >
                    <UniversalMediaRenderer
                      src={imageUrl}
                      alt={moduleName || 'Module image'}
                      className="max-h-full max-w-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}

                <div className="p-6 flex flex-col flex-grow space-y-3">
                  {moduleName && (
                    <FormattedText
                      content={moduleName}
                      as="h4"
                      className="text-lg font-bold tracking-wide"
                      style={{ color: colorOr(data.cardTitleColor, COLORS.cardTitleColor) }}
                    />
                  )}
                  {moduleDesc && (
                    <FormattedText
                      content={moduleDesc}
                      className="text-xs md:text-sm leading-relaxed flex-grow"
                      style={{ color: colorOr(data.cardDescriptionColor, COLORS.cardDescriptionColor) }}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {data.ctaText && (
          <div className="text-center pt-14">
            <a
              href={data.ctaUrl || '/contact-us'}
              onClick={ctaFormType ? (e) => { e.preventDefault(); handleClick(); } : undefined}
              style={buttonColorVars('l1s-cta', {
                bg: data.ctaBgColor,
                hoverBg: data.ctaHoverBgColor,
                text: data.ctaTextColor,
                hoverText: data.ctaHoverTextColor,
                border: data.ctaBorderColor,
              }, {
                bg: COLORS.ctaBgColor,
                hoverBg: COLORS.ctaHoverBgColor,
                text: COLORS.ctaTextColor,
                hoverText: COLORS.ctaHoverTextColor,
                border: COLORS.ctaBorderColor,
              })}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold bg-[var(--l1s-cta-bg)] hover:bg-[var(--l1s-cta-hover-bg)] text-[var(--l1s-cta-text)] hover:text-[var(--l1s-cta-hover-text)] border border-[var(--l1s-cta-border)] transition-all shadow-md hover:shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 cursor-pointer"
            >
              <FormattedText content={data.ctaText} as="span" />
              <span>→</span>
            </a>
          </div>
        )}
      </div>
      {modalNode}
    </section>
  );
}
