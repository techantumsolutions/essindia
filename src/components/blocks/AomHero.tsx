'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React from 'react';
import Link from 'next/link';
import { useCtaAction, type CtaFormType } from '@/hooks/useCtaAction';
import { isFormPhoneRequired } from '@/lib/forms/phone-required';
import { HeroTitle } from '@/components/ui/HeroTitle';
import { getHeroBackgroundStyles } from '@/lib/utils';

interface AomHeroContent {
  bgColor?: string;
  gradientColor1?: string;
  gradientColor2?: string;
  gradientColor3?: string;
  badgeBgColor?: string;
  badgeBorderColor?: string;
  badgeText?: string;
  badgeTextColor?: string;
  title?: string;
  titleColor?: string;
  description?: string;
  descriptionColor?: string;
  button1BgColor?: string;
  button1HoverBgColor?: string;
  button1BorderColor?: string;
  button1Text?: string;
  button1TextColor?: string;
  button1HoverTextColor?: string;
  button1Url?: string;
  button1FormType?: string;
  button2BgColor?: string;
  button2HoverBgColor?: string;
  button2BorderColor?: string;
  button2Text?: string;
  button2TextColor?: string;
  button2HoverTextColor?: string;
  button2Url?: string;
  button2FormType?: string;
  image?: string;
}

export function AomHero({ content }: { content?: AomHeroContent }) {
  const [isBtn1Hovered, setIsBtn1Hovered] = React.useState(false);
  const [isBtn2Hovered, setIsBtn2Hovered] = React.useState(false);

  const bgColor = content?.bgColor || '#0f172a';
  const badgeBgColor = content?.badgeBgColor || '#ffffff';
  const badgeBorderColor = content?.badgeBorderColor || 'transparent';
  const badgeText = content?.badgeText || 'Enterprise Mobility Solutions';
  const badgeTextColor = content?.badgeTextColor || '#2a2b6a';

  const title = content?.title || 'Empowering Businesses Through Enterprise Mobility';
  const titleColor = content?.titleColor || '#ffffff';
  const description = content?.description || 'Empower your workforce with intelligent mobile applications that streamline operations, improve collaboration, and enable real-time business access from anywhere.';
  const descriptionColor = content?.descriptionColor || '#cbd5e1';

  const button1BgColor = content?.button1BgColor || '#1a1f4e';
  const button1HoverBgColor = content?.button1HoverBgColor;
  const button1BorderColor = content?.button1BorderColor || '#1a1f4e';
  const button1Text = content?.button1Text || 'Get started';
  const button1TextColor = content?.button1TextColor || '#ffffff';
  const button1HoverTextColor = content?.button1HoverTextColor;
  const button1Url = content?.button1Url || '#';

  const button2BgColor = content?.button2BgColor || '#ffffff';
  const button2HoverBgColor = content?.button2HoverBgColor;
  const button2BorderColor = content?.button2BorderColor || '#ffffff';
  const button2Text = content?.button2Text || 'Explore ROI Calculator';
  const button2TextColor = content?.button2TextColor || '#2a2b6a';
  const button2HoverTextColor = content?.button2HoverTextColor;
  const button2Url = content?.button2Url || '#';
  const button1FormType = (content?.button1FormType || '') as CtaFormType;
  const button2FormType = (content?.button2FormType || '') as CtaFormType;

  const { handleClick: handleBtn1Click, modalNode: modal1 } = useCtaAction(button1Url, button1FormType, (content as any)?.button1PdfUrl,
    isFormPhoneRequired(content as any, 'button1FormType'));
  const { handleClick: handleBtn2Click, modalNode: modal2 } = useCtaAction(button2Url, button2FormType, (content as any)?.button2PdfUrl,
    isFormPhoneRequired(content as any, 'button2FormType'));
  const rightImage = content?.image || '/App- App over view (mobile app)/f3273dba-dc3e-435a-bf5b-2c68d5a7ccd1 1.png';

  const gradientColor1 = content?.gradientColor1;
  const gradientColor2 = content?.gradientColor2;
  const gradientColor3 = content?.gradientColor3;

  const isGradient = bgColor.includes('gradient') || bgColor.includes('rgba') || bgColor.startsWith('linear') || bgColor.startsWith('radial');

  const bgStyles = getHeroBackgroundStyles(
    {
      gradientColor1,
      gradientColor2,
      gradientColor3,
    },
    isGradient
      ? { backgroundImage: bgColor }
      : content?.bgColor
      ? { backgroundColor: bgColor }
      : { backgroundImage: 'radial-gradient(100% 100% at 50% 0%, #06b6d4 0%, #0284c7 40%, #0f172a 100%)' }
  );

  return (
    <section
      className="relative min-h-[80vh] flex items-center py-14 px-6 overflow-hidden text-white"
      style={bgStyles}
    >
      {/* Decorative lights */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">

          {/* Left Content Column */}
          <div className="flex-1 text-left space-y-3 lg:max-w-2xl">
            {badgeText && (
              <span
                className="inline-block px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border-2 border-[#1a1f4e] shadow-md"
                style={{
                  backgroundColor: badgeBgColor,
                  borderColor: badgeBorderColor,
                  color: badgeTextColor
                }}
              >
                {badgeText}
              </span>
            )}

            {((content as any)?.titleGradientFrom || (content as any)?.titleGradientTo) && (content as any)?.enableTitleGradientAnimation !== false ? (
              <HeroTitle
                as="h1"
                title={title}
                gradientFrom={(content as any)?.titleGradientFrom}
                gradientTo={(content as any)?.titleGradientTo}
                enableAnimation={(content as any)?.enableTitleGradientAnimation}
                className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.1] mb-6 whitespace-pre-line text-left"
              />
            ) : (
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.1] mb-6 whitespace-pre-line"
                style={{ color: titleColor }}
              >
                {title}
              </h1>
            )}

            <p
              className="text-base sm:text-lg leading-relaxed font-light mb-8 max-w-xl"
              style={{ color: descriptionColor }}
            >
              {description}
            </p>

            <div className="flex flex-wrap gap-4">
              {button1Text && (
                <Link
                  href={button1Url} onClick={button1FormType ? (e: React.MouseEvent) => { e.preventDefault(); handleBtn1Click(); } : undefined}
                  onMouseEnter={() => setIsBtn1Hovered(true)}
                  onMouseLeave={() => setIsBtn1Hovered(false)}
                  className="px-6 py-3 rounded-full text-sm font-bold shadow-md hover:shadow-lg transition-transform duration-300 hover:-translate-y-0.5 border text-center min-w-[140px] cursor-pointer"
                  style={{
                    backgroundColor: isBtn1Hovered && button1HoverBgColor ? button1HoverBgColor : button1BgColor,
                    borderColor: button1BorderColor,
                    color: isBtn1Hovered && button1HoverTextColor ? button1HoverTextColor : button1TextColor
                  }}
                >
                  {button1Text}
                </Link>
              )}

              {button2Text && (
                <Link
                  href={button2Url} onClick={button2FormType ? (e: React.MouseEvent) => { e.preventDefault(); handleBtn2Click(); } : undefined}
                  onMouseEnter={() => setIsBtn2Hovered(true)}
                  onMouseLeave={() => setIsBtn2Hovered(false)}
                  className="px-6 py-3 rounded-full text-sm font-bold border shadow-sm hover:shadow-md transition-transform duration-300 hover:-translate-y-0.5 text-center min-w-[140px] cursor-pointer"
                  style={{
                    backgroundColor: isBtn2Hovered && button2HoverBgColor ? button2HoverBgColor : button2BgColor,
                    borderColor: button2BorderColor,
                    color: isBtn2Hovered && button2HoverTextColor ? button2HoverTextColor : button2TextColor
                  }}
                >
                  {button2Text}
                </Link>
              )}
            </div>
          </div>

          {/* Right Image Column */}
          {rightImage && (
            <div className="flex-1 w-full flex justify-center">
              <div className="relative w-full aspect-[4/3] max-w-[500px] animate-[float_6s_ease-in-out_infinite]">
                <UniversalMediaRenderer
                  src={rightImage}
                  alt={title}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          )}

        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
      `}</style>
      {modal1}
      {modal2}
    </section>
  );
}
