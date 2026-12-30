'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React from 'react';
import { Sparkles } from 'lucide-react';
import { useCtaAction, type CtaFormType } from '@/hooks/useCtaAction';
import { isFormPhoneRequired } from '@/lib/forms/phone-required';
import { buttonColorVars, colorOr, LANDING1_COLOR_DEFAULTS } from '@/lib/cms/landing1-colors';

const COLORS = LANDING1_COLOR_DEFAULTS['landing1-features'];

export interface FeatureItem {
  icon?: string;
  title: string;
  desc: string;
}

export interface Landing1FeaturesContent {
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
  cardHoverBorderColor?: string;
  iconBoxBgColor?: string;
  iconColor?: string;
  cardTitleColor?: string;
  cardDescriptionColor?: string;
  features?: FeatureItem[];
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

const DEFAULT_FEATURES: FeatureItem[] = [
  {
    icon: '/Landing page1/assets/bot_svgrepo.com.png',
    title: 'AI Copilot',
    desc: 'Ask anything in plain English and get instant answers, reports and actions.',
  },
  {
    icon: '/Landing page1/assets/growth_svgrepo.com.png',
    title: 'Predictive Analytics',
    desc: 'Forecast demand, revenue and churn weeks before they happen.',
  },
  {
    icon: '/Landing page1/assets/lines-graph-file_svgrepo.com.png',
    title: 'Smart Reports',
    desc: 'Auto-generated narratives explain every variance for you.',
  },
  {
    icon: '/Landing page1/assets/voice-scan_svgrepo.com.png',
    title: 'Document AI',
    desc: 'Extract invoice and receipt data automatically with zero data entry.',
  },
  {
    icon: '/Landing page1/assets/mobile-chart_svgrepo.com.png',
    title: 'Mobile-First',
    desc: 'Approve POs, check stock and view dashboards on iOS & Android.',
  },
  {
    icon: '/Landing page1/assets/cloud-upload_svgrepo.com.png',
    title: 'Cloud Native',
    desc: '99.99% uptime SLA with enterprise-grade encryption and auto-backups.',
  },
];

const DEFAULT_CONTENT: Landing1FeaturesContent = {
  badge: 'BUILT FOR MODERN TEAMS',
  title: "Everything You Need. Nothing You Don't.",
  description: 'Clean interface, zero clutter. Pure performance for scaling companies.',
  features: DEFAULT_FEATURES,
  ctaText: 'Explore All Features',
  ctaUrl: '/contact',
};

export function Landing1Features({ content }: { content?: Landing1FeaturesContent }) {
  const data = { ...DEFAULT_CONTENT, ...content };
  const badgeText = colorOr(data.badgeTextColor, COLORS.badgeTextColor);
  const cardBorder = colorOr(data.cardBorderColor, COLORS.cardBorderColor);
  const cardHoverBorder = colorOr(data.cardHoverBorderColor, COLORS.cardHoverBorderColor);

  const ctaFormType = (data.ctaFormType || '') as CtaFormType;
  const { handleClick, modalNode } = useCtaAction(
    data.ctaUrl || '/contact-us',
    ctaFormType,
    data.ctaPdfUrl
  ,
    isFormPhoneRequired(data as any, 'ctaFormType'));

  return (
    <section
      className="py-14 font-sans select-none border-b border-slate-800"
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
              <Sparkles className="w-3 h-3" style={{ color: colorOr(data.iconColor, COLORS.iconColor) }} />
              {data.badge}
            </span>
          )}

          {data.title && (
            <h2
              className="text-3xl md:text-5xl font-bold tracking-tight leading-tight"
              style={{ color: colorOr(data.titleColor, COLORS.titleColor) }}
            >
              {data.title}
            </h2>
          )}

          {data.description && (
            <p
              className="text-sm md:text-base leading-relaxed"
              style={{ color: colorOr(data.descriptionColor, COLORS.descriptionColor) }}
            >
              {data.description}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {data.features?.map((item, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl border transition-all duration-300 space-y-4 group"
              style={{
                backgroundColor: colorOr(data.cardBgColor, COLORS.cardBgColor),
                borderColor: cardBorder,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = cardHoverBorder; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = cardBorder; }}
            >
              <div
                className="w-12 h-12 rounded-xl border flex items-center justify-center p-2.5 shrink-0 group-hover:scale-110 transition-transform"
                style={{
                  backgroundColor: colorOr(data.iconBoxBgColor, COLORS.iconBoxBgColor),
                  borderColor: colorOr(data.badgeBorderColor, COLORS.badgeBorderColor),
                }}
              >
                {item.icon ? (
                  <UniversalMediaRenderer src={item.icon} alt={item.title} className="w-full h-full object-contain" />
                ) : (
                  <Sparkles className="w-5 h-5" style={{ color: colorOr(data.iconColor, COLORS.iconColor) }} />
                )}
              </div>
              <div className="space-y-2">
                <h4 className="text-base font-bold tracking-wide" style={{ color: colorOr(data.cardTitleColor, COLORS.cardTitleColor) }}>
                  {item.title}
                </h4>
                <p
                  className="text-xs md:text-sm leading-relaxed"
                  style={{ color: colorOr(data.cardDescriptionColor, COLORS.cardDescriptionColor) }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {data.ctaText && (
          <div className="text-center pt-10">
            <a
              href={data.ctaUrl || '/contact-us'}
              onClick={ctaFormType ? (e) => { e.preventDefault(); handleClick(); } : undefined}
              style={buttonColorVars('l1f-cta', {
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
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm font-semibold bg-[var(--l1f-cta-bg)] hover:bg-[var(--l1f-cta-hover-bg)] text-[var(--l1f-cta-text)] hover:text-[var(--l1f-cta-hover-text)] border border-[var(--l1f-cta-border)] transition-colors shadow-md hover:shadow-lg cursor-pointer"
            >
              <span>{data.ctaText}</span>
              <span>→</span>
            </a>
          </div>
        )}
      </div>
      {modalNode}
    </section>
  );
}
