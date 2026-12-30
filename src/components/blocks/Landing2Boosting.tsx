'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React from 'react';
import Link from 'next/link';
import { useCtaAction, type CtaFormType } from '@/hooks/useCtaAction';
import { isFormPhoneRequired } from '@/lib/forms/phone-required';

export interface Landing2BoostingContent {
  bgColor?: string;
  sectionTitle?: string;
  sectionTitleColor?: string;
  badge?: string;
  badgeColor?: string;
  title?: string;
  titleColor?: string;
  description?: string;
  descriptionColor?: string;
  image?: string;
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

const DEFAULT_CONTENT: Landing2BoostingContent = {
  sectionTitle: 'Boosting Business. Today\nand Tomorrow.',
  badge: 'EXPENSES',
  title: 'Optimise expense\nManagement as a team',
  description: 'Bring harmony to team expenses with budget limits and real-time monitoring. Freedom for your staff. Peace of mind for you.',
  image: '/Landing Page-2/assets/Frame 1618872989.png',
  ctaText: 'Explore more',
  ctaUrl: '/contact-us',
};

export function Landing2Boosting({ content }: { content?: Landing2BoostingContent }) {
  const data = { ...DEFAULT_CONTENT, ...content };

  const ctaFormType = (data.ctaFormType || '') as CtaFormType;
  const { handleClick, modalNode } = useCtaAction(
    data.ctaUrl || '/contact-us',
    ctaFormType,
    data.ctaPdfUrl || (data as any).pdfUrl
  ,
    isFormPhoneRequired(data as any, 'ctaFormType'));

  return (
    <section
      className="py-14 bg-[#ebe8f8] font-sans select-none px-6"
      style={data.bgColor ? { backgroundColor: data.bgColor } : undefined}
    >
      <div className="container mx-auto max-w-6xl">
        {/* Main Section Header */}
        {data.sectionTitle && (
          <h2
            className="text-slate-900 text-3xl md:text-5xl font-extrabold text-center tracking-tight leading-[1.15] mb-12 md:mb-16 whitespace-pre-line"
            style={data.sectionTitleColor ? { color: data.sectionTitleColor } : undefined}
          >
            {data.sectionTitle}
          </h2>
        )}

        {/* 2-Column Content Layout: Left Graphic & Right Feature Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: UI Mockup Graphic */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="relative w-full max-w-xl aspect-[16/11] rounded-2xl overflow-hidden shadow-sm">
              <UniversalMediaRenderer
                src={data.image || '/Landing Page-2/assets/Frame 1618872989.png'}
                alt={data.title || 'Expense Management Graphic'}
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Right Column: Text & CTA */}
          <div className="lg:col-span-5 space-y-5 text-left">
            {/* Small Badge */}
            {data.badge && (
              <span
                className="text-xs md:text-sm font-bold uppercase tracking-widest text-[#562ca0] block"
                style={data.badgeColor ? { color: data.badgeColor } : undefined}
              >
                {data.badge}
              </span>
            )}

            {/* Feature Big Title */}
            {data.title && (
              <h3
                className="text-slate-900 text-3xl md:text-4xl font-bold tracking-tight leading-[1.15] whitespace-pre-line"
                style={data.titleColor ? { color: data.titleColor } : undefined}
              >
                {data.title}
              </h3>
            )}

            {/* Description Paragraph */}
            {data.description && (
              <p
                className="text-slate-700 text-sm md:text-base font-semibold leading-relaxed"
                style={data.descriptionColor ? { color: data.descriptionColor } : undefined}
              >
                {data.description}
              </p>
            )}

            {/* Solid Purple CTA Button */}
            {data.ctaText && (
              <div className="pt-2">
                <a
                  href={data.ctaUrl || '/contact-us'}
                  onClick={ctaFormType ? (e) => { e.preventDefault(); handleClick(); } : undefined}
                  style={{
                    '--l2b-cta-bg': data.ctaBgColor || '#462294',
                    '--l2b-cta-hover-bg': data.ctaHoverBgColor || data.ctaBgColor || '#381a79',
                    '--l2b-cta-text': data.ctaTextColor || '#ffffff',
                    '--l2b-cta-hover-text': data.ctaHoverTextColor || data.ctaTextColor || '#ffffff',
                    '--l2b-cta-border': data.ctaBorderColor || 'transparent',
                  } as React.CSSProperties}
                  className="inline-flex items-center justify-center bg-[var(--l2b-cta-bg)] hover:bg-[var(--l2b-cta-hover-bg)] text-[var(--l2b-cta-text)] hover:text-[var(--l2b-cta-hover-text)] border border-[var(--l2b-cta-border)] px-8 py-3.5 rounded-md font-bold text-xs md:text-sm tracking-wider transition-all shadow-md hover:shadow-lg cursor-pointer"
                >
                  {data.ctaText}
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
