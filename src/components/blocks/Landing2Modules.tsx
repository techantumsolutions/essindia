'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React from 'react';
import Link from 'next/link';
import { useCtaAction, type CtaFormType } from '@/hooks/useCtaAction';
import { isFormPhoneRequired } from '@/lib/forms/phone-required';
import {
  PieChart,
  FileText,
  Search,
  Gauge,
  Handshake,
  IndianRupee,
  ShoppingCart,
  Boxes,
  ChevronRight
} from 'lucide-react';

export interface ModuleCardItem {
  title: string;
  iconType?: string;
  icon?: string;
  image?: string;
  iconUrl?: string;
  href?: string;
  ctaUrl?: string;
}

export interface Landing2ModulesContent {
  bgColor?: string;
  title?: string;
  titleColor?: string;
  cardBgColor?: string;
  cardBorderColor?: string;
  cardHoverBorderColor?: string;
  cardTitleColor?: string;
  cardHoverTitleColor?: string;
  iconBoxBgColor?: string;
  iconBoxHoverBgColor?: string;
  arrowColor?: string;
  modules?: ModuleCardItem[];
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

const DEFAULT_MODULES: ModuleCardItem[] = [
  { title: 'Planning & Production', iconType: 'planning', href: '/contact-us' },
  { title: 'Production & Configuration', iconType: 'production', href: '/contact-us' },
  { title: 'Total Quality Management', iconType: 'quality', href: '/contact-us' },
  { title: 'Dashboard & Alerts', iconType: 'dashboard', href: '/contact-us' },
  { title: 'CRM & Order Processing', iconType: 'crm', href: '/contact-us' },
  { title: 'Finance Management', iconType: 'finance', href: '/contact-us' },
  { title: 'Purchase Management', iconType: 'purchase', href: '/contact-us' },
  { title: 'Inventory Management', iconType: 'inventory', href: '/contact-us' },
];

const DEFAULT_CONTENT: Landing2ModulesContent = {
  title: 'Easy-to-integrate Modules',
  modules: DEFAULT_MODULES,
  ctaText: 'REQUEST A DEMO',
  ctaUrl: '/contact-us',
};

const renderIcon = (mod: ModuleCardItem) => {
  const iconSrc = mod.icon || mod.iconUrl || mod.image || mod.iconType;

  if (
    iconSrc &&
    (iconSrc.startsWith('/') ||
      iconSrc.startsWith('http://') ||
      iconSrc.startsWith('https://') ||
      iconSrc.startsWith('data:') ||
      /\.(png|jpg|jpeg|svg|webp|gif)$/i.test(iconSrc))
  ) {
    return (
      <UniversalMediaRenderer
        src={iconSrc}
        alt={mod.title || 'Module Icon'}
        className="w-7 h-7 object-contain"
      />
    );
  }

  const iconClass = "w-7 h-7 text-[#7c52f6] stroke-[1.75]";
  switch (iconSrc) {
    case 'planning':
      return <PieChart className={iconClass} />;
    case 'production':
      return <FileText className={iconClass} />;
    case 'quality':
      return <Search className={iconClass} />;
    case 'dashboard':
      return <Gauge className={iconClass} />;
    case 'crm':
      return <Handshake className={iconClass} />;
    case 'finance':
      return <IndianRupee className={iconClass} />;
    case 'purchase':
      return <ShoppingCart className={iconClass} />;
    case 'inventory':
    default:
      return <Boxes className={iconClass} />;
  }
};

export function Landing2Modules({ content }: { content?: Landing2ModulesContent }) {
  const data = { ...DEFAULT_CONTENT, ...content };
  const moduleList = data.modules && data.modules.length > 0 ? data.modules : DEFAULT_MODULES;

  const ctaFormType = (data.ctaFormType || '') as CtaFormType;
  const { handleClick, modalNode } = useCtaAction(
    data.ctaUrl || '/contact-us',
    ctaFormType,
    data.ctaPdfUrl || (data as any).pdfUrl
  ,
    isFormPhoneRequired(data as any, 'ctaFormType'));

  return (
    <section
      className="py-14 bg-[#fafafd] font-sans select-none px-6"
      style={{
        ...(data.bgColor ? { backgroundColor: data.bgColor } : {}),
        '--l2m-card-bg': data.cardBgColor || '#ffffff',
        '--l2m-card-border': data.cardBorderColor || 'rgba(241, 245, 249, 0.8)',
        '--l2m-card-hover-border': data.cardHoverBorderColor || 'rgba(124, 82, 246, 0.3)',
        '--l2m-card-title': data.cardTitleColor || '#1e293b',
        '--l2m-card-hover-title': data.cardHoverTitleColor || data.cardTitleColor || '#462294',
        '--l2m-icon-box-bg': data.iconBoxBgColor || '#f4f0ff',
        '--l2m-icon-box-hover-bg': data.iconBoxHoverBgColor || data.iconBoxBgColor || '#ebe3ff',
        '--l2m-arrow-color': data.arrowColor || '#462294',
      } as React.CSSProperties}
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section Title */}
        {data.title && (
          <h2
            className="text-[#09090b] text-3xl md:text-4xl font-bold text-center tracking-tight mb-12"
            style={data.titleColor ? { color: data.titleColor } : undefined}
          >
            {data.title}
          </h2>
        )}

        {/* 4x2 Grid of Module Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {moduleList.map((mod, idx) => {
            const targetUrl = (
              typeof mod.href === 'string'
                ? mod.href
                : mod.ctaUrl ||
                  (mod as any).cta_url ||
                  (mod as any).link ||
                  (mod as any).url ||
                  (mod as any).cta ||
                  ''
            )
              .replace(/[\u200B-\u200D\uFEFF]/g, '')
              .trim();

            const cardContent = (
              <div className="bg-[var(--l2m-card-bg)] rounded-2xl p-5 border border-[var(--l2m-card-border)] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(124,82,246,0.08)] hover:border-[var(--l2m-card-hover-border)] transition-all duration-300 flex items-center justify-between group h-full">
                <div className="flex items-center gap-4">
                  {/* Light Lavender Icon Container */}
                  <div className="w-14 h-14 rounded-2xl bg-[var(--l2m-icon-box-bg)] flex items-center justify-center shrink-0 group-hover:bg-[var(--l2m-icon-box-hover-bg)] transition-colors">
                    {renderIcon(mod)}
                  </div>
                  {/* Module Name */}
                  <span className="font-bold text-[var(--l2m-card-title)] text-sm md:text-[15px] leading-tight group-hover:text-[var(--l2m-card-hover-title)] transition-colors">
                    {mod.title}
                  </span>
                </div>

                {/* Right Arrow Chevron */}
                {targetUrl && (
                  <ChevronRight className="w-5 h-5 text-[var(--l2m-arrow-color)] group-hover:translate-x-1 transition-transform shrink-0 ml-2" />
                )}
              </div>
            );

            if (!targetUrl) {
              return <div key={idx}>{cardContent}</div>;
            }
            if (/^https?:\/\//i.test(targetUrl)) {
              return (
                <a
                  key={idx}
                  href={targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block cursor-pointer"
                >
                  {cardContent}
                </a>
              );
            }
            return (
              <Link key={idx} href={targetUrl} className="block cursor-pointer">
                {cardContent}
              </Link>
            );
          })}
        </div>

        {/* Central Purple CTA Button */}
        {data.ctaText && (
          <div className="text-center">
            <a
              href={data.ctaUrl || '/contact-us'}
              onClick={ctaFormType ? (e) => { e.preventDefault(); handleClick(); } : undefined}
              style={{
                '--l2m-cta-bg': data.ctaBgColor || '#462294',
                '--l2m-cta-hover-bg': data.ctaHoverBgColor || data.ctaBgColor || '#381a79',
                '--l2m-cta-text': data.ctaTextColor || '#ffffff',
                '--l2m-cta-hover-text': data.ctaHoverTextColor || data.ctaTextColor || '#ffffff',
                '--l2m-cta-border': data.ctaBorderColor || 'transparent',
              } as React.CSSProperties}
              className="inline-flex items-center justify-center bg-[var(--l2m-cta-bg)] hover:bg-[var(--l2m-cta-hover-bg)] text-[var(--l2m-cta-text)] hover:text-[var(--l2m-cta-hover-text)] border border-[var(--l2m-cta-border)] px-9 py-3.5 rounded-md font-bold text-xs md:text-sm tracking-wider uppercase transition-all shadow-md hover:shadow-lg cursor-pointer"
            >
              {data.ctaText}
            </a>
          </div>
        )}
      </div>
      {modalNode}
    </section>
  );
}
