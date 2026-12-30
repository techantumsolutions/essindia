'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React from 'react';
import {
  Wallet,
  ShoppingBag,
  Package,
  Factory,
  Users,
  Briefcase,
  FolderKanban,
  LineChart,
  Check
} from 'lucide-react';
import { buttonColorVars, colorOr, LANDING1_COLOR_DEFAULTS } from '@/lib/cms/landing1-colors';
import { useCtaAction, type CtaFormType } from '@/hooks/useCtaAction';
import { isFormPhoneRequired } from '@/lib/forms/phone-required';

const COLORS = LANDING1_COLOR_DEFAULTS['landing1-intro'];

export interface ModuleItem {
  name: string;
  iconType: 'finance' | 'sales' | 'inventory' | 'mfg' | 'crm' | 'hr' | 'projects' | 'analytics';
}

export interface Landing1IntroContent {
  bgColor?: string;
  badge?: string;
  badgeBgColor?: string;
  badgeTextColor?: string;
  badgeBorderColor?: string;
  titlePart1?: string;
  titlePart2?: string;
  titleColor?: string;
  titleSecondaryColor?: string;
  highlightedWordIndices?: number[];
  description?: string;
  descriptionColor?: string;
  image?: string;
  cardBgColor?: string;
  cardBorderColor?: string;
  cardHoverBorderColor?: string;
  iconBoxBgColor?: string;
  iconColor?: string;
  cardTitleColor?: string;
  checkIconColor?: string;
  ctaText?: string;
  ctaUrl?: string;
  ctaFormType?: string;
  ctaPdfUrl?: string;
  ctaBgColor?: string;
  ctaHoverBgColor?: string;
  ctaTextColor?: string;
  ctaHoverTextColor?: string;
  ctaBorderColor?: string;
  introModules?: ModuleItem[];
}

const DEFAULT_MODULES: ModuleItem[] = [
  { name: 'Finance', iconType: 'finance' },
  { name: 'Sales', iconType: 'sales' },
  { name: 'Inventory', iconType: 'inventory' },
  { name: 'Manufacturing', iconType: 'mfg' },
  { name: 'CRM', iconType: 'crm' },
  { name: 'HR', iconType: 'hr' },
  { name: 'Projects', iconType: 'projects' },
  { name: 'Analytics', iconType: 'analytics' },
];

const DEFAULT_CONTENT: Landing1IntroContent = {
  badge: 'HOW ESS ERP SOLVES IT',
  titlePart1: 'One Platform. ',
  titlePart2: 'Complete Business Control.',
  description: 'Connect every department on a single source of truth. Data flows automatically across modules — no double entry, no reconciliations, no surprises.',
  image: '/Landing page1/assets/image 381.png',
  ctaText: 'Explore ERP Modules',
  ctaUrl: '#features',
  introModules: DEFAULT_MODULES,
};

const renderModuleIcon = (type: string, iconColor: string) => {
  const iconClass = 'w-4 h-4';
  const iconStyle = { color: iconColor };
  switch (type) {
    case 'finance':
      return <Wallet className={iconClass} style={iconStyle} />;
    case 'sales':
      return <ShoppingBag className={iconClass} style={iconStyle} />;
    case 'inventory':
      return <Package className={iconClass} style={iconStyle} />;
    case 'mfg':
      return <Factory className={iconClass} style={iconStyle} />;
    case 'crm':
      return <Users className={iconClass} style={iconStyle} />;
    case 'hr':
      return <Briefcase className={iconClass} style={iconStyle} />;
    case 'projects':
      return <FolderKanban className={iconClass} style={iconStyle} />;
    case 'analytics':
      return <LineChart className={iconClass} style={iconStyle} />;
    default:
      return <Wallet className={iconClass} style={iconStyle} />;
  }
};

export function Landing1Intro({ content }: { content?: Landing1IntroContent }) {
  const data = { ...DEFAULT_CONTENT, ...content };
  const badgeText = colorOr(data.badgeTextColor, COLORS.badgeTextColor);
  const titleColor = colorOr(data.titleColor, COLORS.titleColor);
  const titleSecondary = colorOr(data.titleSecondaryColor, COLORS.titleSecondaryColor);
  const iconColor = colorOr(data.iconColor, COLORS.iconColor);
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
      className="py-12 border-t border-b font-sans select-none"
      style={{ backgroundColor: colorOr(data.bgColor, COLORS.bgColor) }}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative aspect-square w-full max-w-[460px] rounded-3xl overflow-hidden border border-slate-100/60 shadow-xl bg-slate-50">
              {data.image && (
                <UniversalMediaRenderer
                  src={data.image}
                  alt="ESS ERP Live Workflow Diagram"
                  fill
                  className="object-contain p-4"
                  priority
                />
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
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
                {data.badge}
              </span>
            )}

            <h2
              className="text-3xl md:text-[40px] font-bold leading-tight tracking-tight"
              style={{ color: titleColor }}
            >
              {Array.isArray(content?.highlightedWordIndices) ? (
                [data.titlePart1, data.titlePart2]
                  .filter(Boolean)
                  .join(' ')
                  .split(/\s+/)
                  .filter(Boolean)
                  .map((word, idx) => (
                    <span
                      key={idx}
                      style={{
                        color: content.highlightedWordIndices!.includes(idx)
                          ? titleSecondary
                          : undefined,
                      }}
                    >
                      {word}{' '}
                    </span>
                  ))
              ) : (
                <>
                  <span style={{ color: titleColor }}>{data.titlePart1}</span>
                  <span style={{ color: titleSecondary }}>{data.titlePart2}</span>
                </>
              )}
            </h2>

            {data.description && (
              <p
                className="text-sm md:text-base leading-relaxed"
                style={{ color: colorOr(data.descriptionColor, COLORS.descriptionColor) }}
              >
                {data.description}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {data.introModules?.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 rounded-xl border shadow-sm transition-all"
                  style={{
                    backgroundColor: colorOr(data.cardBgColor, COLORS.cardBgColor),
                    borderColor: cardBorder,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = cardHoverBorder; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = cardBorder; }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: colorOr(data.iconBoxBgColor, COLORS.iconBoxBgColor) }}
                    >
                      {renderModuleIcon(item.iconType, iconColor)}
                    </div>
                    <span
                      className="font-semibold text-sm"
                      style={{ color: colorOr(data.cardTitleColor, COLORS.cardTitleColor) }}
                    >
                      {item.name}
                    </span>
                  </div>
                  <Check className="w-4 h-4 shrink-0" style={{ color: colorOr(data.checkIconColor, COLORS.checkIconColor) }} />
                </div>
              ))}
            </div>

            {data.ctaText && (
              <div className="pt-4">
                <a
                  href={data.ctaUrl || '/contact-us'}
                  onClick={ctaFormType ? (e) => { e.preventDefault(); handleClick(); } : undefined}
                  style={buttonColorVars('l1i-cta', {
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
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm font-semibold bg-[var(--l1i-cta-bg)] hover:bg-[var(--l1i-cta-hover-bg)] text-[var(--l1i-cta-text)] hover:text-[var(--l1i-cta-hover-text)] border border-[var(--l1i-cta-border)] transition-colors shadow-md hover:shadow-lg cursor-pointer"
                >
                  <span>{data.ctaText}</span>
                  <span>→</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
      {modalNode}
    </section>
  );
}
