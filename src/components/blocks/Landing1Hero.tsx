'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React from 'react';
import { Play } from 'lucide-react';
import { useCtaAction, type CtaFormType } from '@/hooks/useCtaAction';
import { isFormPhoneRequired } from '@/lib/forms/phone-required';

import { getHeroBackgroundStyles } from '@/lib/utils';
import { buttonColorVars, colorOr, LANDING1_COLOR_DEFAULTS } from '@/lib/cms/landing1-colors';

import { HeroTitle } from '@/components/ui/HeroTitle';

const COLORS = LANDING1_COLOR_DEFAULTS['landing1-hero'];

export interface Landing1HeroContent {
  gradientColor1?: string;
  gradientColor2?: string;
  gradientColor3?: string;
  bgColor?: string;
  title?: string;
  titleColor?: string;
  titleGradientFrom?: string;
  titleGradientTo?: string;
  enableTitleGradientAnimation?: boolean;
  primaryCtaText?: string;
  primaryCtaUrl?: string;
  primaryCtaFormType?: string;
  primaryCtaPdfUrl?: string;
  primaryCtaBgColor?: string;
  primaryCtaHoverBgColor?: string;
  primaryCtaTextColor?: string;
  primaryCtaHoverTextColor?: string;
  primaryCtaBorderColor?: string;
  secondaryCtaText?: string;
  secondaryCtaUrl?: string;
  secondaryCtaFormType?: string;
  secondaryCtaPdfUrl?: string;
  secondaryCtaBgColor?: string;
  secondaryCtaHoverBgColor?: string;
  secondaryCtaTextColor?: string;
  secondaryCtaHoverTextColor?: string;
  secondaryCtaBorderColor?: string;
  image?: string;
}

const DEFAULT_CONTENT: Landing1HeroContent = {
  title: 'Tackling The Lack Of Clear ERP Information, One Guide At A Time.',
  primaryCtaText: 'Book Free Demo',
  primaryCtaUrl: '/contact',
  secondaryCtaText: 'Watch Product Tour',
  secondaryCtaUrl: '#',
  image: '/Landing page1/assets/RecehTok Crypto.jpg',
};

export function Landing1Hero({ content }: { content?: Landing1HeroContent }) {
  const data = { ...DEFAULT_CONTENT, ...content };
  const heroStyles = getHeroBackgroundStyles(data, { backgroundColor: colorOr(data.bgColor, COLORS.bgColor) });
  const titleColor = colorOr(data.titleColor, COLORS.titleColor);
  const secondaryText = colorOr(data.secondaryCtaTextColor, COLORS.secondaryCtaTextColor);

  const primaryFormType = (data.primaryCtaFormType || '') as CtaFormType;
  const secondaryFormType = (data.secondaryCtaFormType || '') as CtaFormType;

  const { handleClick: handlePrimaryClick, modalNode: primaryModal } = useCtaAction(
    data.primaryCtaUrl || '/contact-us',
    primaryFormType,
    data.primaryCtaPdfUrl
  ,
    isFormPhoneRequired(data as any, 'primaryCtaFormType'));

  const { handleClick: handleSecondaryClick, modalNode: secondaryModal } = useCtaAction(
    data.secondaryCtaUrl || '#',
    secondaryFormType,
    data.secondaryCtaPdfUrl
  ,
    isFormPhoneRequired(data as any, 'secondaryCtaFormType'));

  return (
    <section
      className="relative overflow-hidden pt-14 pb-0 flex flex-col items-center select-none font-sans"
      style={heroStyles}
    >
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40 z-0">
        <div className="absolute -left-[10%] -top-[20%] w-[60%] h-[80%] rounded-full bg-gradient-to-br from-pink-200/30 to-purple-300/30 blur-3xl" />
        <div className="absolute -right-[15%] top-[10%] w-[50%] h-[70%] rounded-full bg-gradient-to-br from-purple-200/30 to-indigo-300/30 blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center max-w-5xl">
        {data.title && (
          (data.titleGradientFrom || data.titleGradientTo) && data.enableTitleGradientAnimation !== false ? (
            <HeroTitle
              as="h1"
              title={data.title}
              gradientFrom={data.titleGradientFrom}
              gradientTo={data.titleGradientTo}
              enableAnimation={data.enableTitleGradientAnimation}
              className="text-3xl md:text-[54px] font-medium tracking-tight leading-[1.2] mb-8 max-w-4xl mx-auto justify-center"
            />
          ) : (
            <h1
              className="text-3xl md:text-[54px] font-medium tracking-tight leading-[1.2] mb-8 max-w-4xl mx-auto"
              style={{ color: titleColor }}
            >
              {data.title}
            </h1>
          )
        )}

        <div className="flex items-center justify-center gap-4 mb-16">
          {data.primaryCtaText && (
            <a
              href={data.primaryCtaUrl || '#'}
              onClick={primaryFormType ? (e) => { e.preventDefault(); handlePrimaryClick(); } : undefined}
              style={buttonColorVars('l1h-p', {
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
              className="px-8 py-3 rounded-full text-xs font-semibold bg-[var(--l1h-p-bg)] hover:bg-[var(--l1h-p-hover-bg)] text-[var(--l1h-p-text)] hover:text-[var(--l1h-p-hover-text)] border border-[var(--l1h-p-border)] transition-all shadow-sm cursor-pointer"
            >
              {data.primaryCtaText}
            </a>
          )}
          {data.secondaryCtaText && (
            <a
              href={data.secondaryCtaUrl || '#'}
              onClick={secondaryFormType ? (e) => { e.preventDefault(); handleSecondaryClick(); } : undefined}
              style={buttonColorVars('l1h-s', {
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
              className="px-7 py-3 rounded-full text-xs font-semibold bg-[var(--l1h-s-bg)] hover:bg-[var(--l1h-s-hover-bg)] text-[var(--l1h-s-text)] hover:text-[var(--l1h-s-hover-text)] border border-[var(--l1h-s-border)] transition-all flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <Play className="w-3 h-3 shrink-0" style={{ fill: secondaryText, color: secondaryText }} />
              <span>{data.secondaryCtaText}</span>
            </a>
          )}
        </div>

        {data.image && (
          <div className="relative w-full max-w-5xl mx-auto -mb-6 md:-mb-12 aspect-[16/8] shadow-2xl rounded-t-2xl overflow-hidden border-t border-x border-white/60 bg-white">
            <UniversalMediaRenderer
              src={data.image}
              alt="ERP Dashboard Mockup"
              fill
              className="object-cover object-top"
              priority
            />
          </div>
        )}
      </div>
      {primaryModal}
      {secondaryModal}
    </section>
  );
}
