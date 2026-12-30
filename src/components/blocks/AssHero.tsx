'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React from 'react';
import { getHeroBackgroundStyles } from '@/lib/utils';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useCtaAction, type CtaFormType } from '@/hooks/useCtaAction';
import { isFormPhoneRequired } from '@/lib/forms/phone-required';
import { HeroTitle } from '@/components/ui/HeroTitle';

interface AssHeroContent {
  gradientColor1?: string;
  gradientColor2?: string;
  gradientColor3?: string;
  bgColor?: string;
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

export function AssHero({ content }: { content?: AssHeroContent }) {
  const [isBtn1Hovered, setIsBtn1Hovered] = React.useState(false);
  const [isBtn2Hovered, setIsBtn2Hovered] = React.useState(false);

  const bgColor = content?.bgColor || '#161f38';
  const badgeBgColor = content?.badgeBgColor || '#ffffff';
  const badgeBorderColor = content?.badgeBorderColor || '#ffffff';
  const badgeText = content?.badgeText || 'After Sales Service';
  const badgeTextColor = content?.badgeTextColor || '#2a2b6a';
  const title = content?.title || 'Transform Customer\nSupport with Smart\nAfter-Sales Service';
  const titleColor = content?.titleColor || '#ffffff';
  const description = content?.description || 'Digitize service operations, improve field productivity, and deliver faster customer resolution with a connected after-sales platform.';
  const descriptionColor = content?.descriptionColor || '#cbd5e1';
  const button1BgColor = content?.button1BgColor || '#2a2b6a';
  const button1HoverBgColor = content?.button1HoverBgColor;
  const button1BorderColor = content?.button1BorderColor || '#2a2b6a';
  const button1Text = content?.button1Text || 'Request Demo';
  const button1TextColor = content?.button1TextColor || '#ffffff';
  const button1HoverTextColor = content?.button1HoverTextColor;
  const button1Url = content?.button1Url || '#contact';
  const button2BgColor = content?.button2BgColor || '#ffffff';
  const button2HoverBgColor = content?.button2HoverBgColor;
  const button2BorderColor = content?.button2BorderColor || '#ffffff';
  const button2Text = content?.button2Text || 'Explore Features';
  const button2TextColor = content?.button2TextColor || '#2a2b6a';
  const button2HoverTextColor = content?.button2HoverTextColor;
  const button2Url = content?.button2Url || '#features';
  const button1FormType = (content?.button1FormType || '') as CtaFormType;
  const button2FormType = (content?.button2FormType || '') as CtaFormType;

  const { handleClick: handleBtn1Click, modalNode: modal1 } = useCtaAction(button1Url, button1FormType, (content as any)?.button1PdfUrl,
    isFormPhoneRequired(content as any, 'button1FormType'));
  const { handleClick: handleBtn2Click, modalNode: modal2 } = useCtaAction(button2Url, button2FormType, (content as any)?.button2PdfUrl,
    isFormPhoneRequired(content as any, 'button2FormType'));
  const image = content?.image || '/App-After Sales Service/002b2026-6c0c-4820-958f-344b26611bc6 1.png';

  
  const bgStyles = getHeroBackgroundStyles({
    gradientColor1: content?.gradientColor1,
    gradientColor2: content?.gradientColor2,
    gradientColor3: content?.gradientColor3,
  }, { backgroundColor: bgColor });

  return (
    <section className="relative min-h-[80vh] flex items-center py-14 px-6" style={bgStyles}>
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Left Content */}
          <div className="lg:w-1/2 w-full">
            {badgeText && (
              <span
                className="inline-block px-5 py-2 border font-semibold text-sm rounded-full mb-8"
                style={{ backgroundColor: badgeBgColor, color: badgeTextColor, borderColor: badgeBorderColor }}
              >
                {badgeText}
              </span>
            )}

             {((content as any)?.titleGradientFrom || (content as any)?.titleGradientTo) && (content as any)?.enableTitleGradientAnimation !== false ? (
              <HeroTitle
                as="h1"
                title={title.replace(/<[^>]*>/g, '')}
                gradientFrom={(content as any)?.titleGradientFrom}
                gradientTo={(content as any)?.titleGradientTo}
                enableAnimation={(content as any)?.enableTitleGradientAnimation}
                className="text-4xl sm:text-5xl lg:text-6xl font-light mb-6 leading-[1.1] tracking-tight whitespace-pre-line text-left"
              />
            ) : title.includes('<p>') ? (
              <div
                className="text-4xl sm:text-5xl lg:text-6xl font-light mb-6 leading-[1.1] tracking-tight whitespace-pre-line prose prose-invert max-w-none"
                style={{ color: titleColor }}
                dangerouslySetInnerHTML={{ __html: title }}
              />
            ) : (
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-light mb-6 leading-[1.1] tracking-tight whitespace-pre-line"
                style={{ color: titleColor }}
              >
                {title}
              </h1>
            )}

            {description.includes('<p>') ? (
              <div
                className="text-base sm:text-lg leading-relaxed mb-8 max-w-xl font-light prose prose-invert max-w-none prose-p:my-2"
                style={{ color: descriptionColor }}
                dangerouslySetInnerHTML={{ __html: description }}
              />
            ) : (
              <p className="text-base sm:text-lg leading-relaxed mb-8 max-w-xl font-light" style={{ color: descriptionColor }}>
                {description}
              </p>
            )}

            <div className="flex flex-wrap gap-4">
              <Link
                href={button1Url} onClick={button1FormType ? (e: React.MouseEvent) => { e.preventDefault(); handleBtn1Click(); } : undefined}
                onMouseEnter={() => setIsBtn1Hovered(true)}
                onMouseLeave={() => setIsBtn1Hovered(false)}
                className="inline-block font-bold px-6 py-3 rounded-full border-2 hover:brightness-110 transition-all text-sm text-center min-w-[140px] cursor-pointer"
                style={{
                  backgroundColor: isBtn1Hovered && button1HoverBgColor ? button1HoverBgColor : button1BgColor,
                  color: isBtn1Hovered && button1HoverTextColor ? button1HoverTextColor : button1TextColor,
                  borderColor: button1BorderColor,
                }}
              >
                {button1Text}
              </Link>
              <Link
                href={button2Url} onClick={button2FormType ? (e: React.MouseEvent) => { e.preventDefault(); handleBtn2Click(); } : undefined}
                onMouseEnter={() => setIsBtn2Hovered(true)}
                onMouseLeave={() => setIsBtn2Hovered(false)}
                className="inline-block font-bold px-6 py-3 rounded-full border-2 hover:brightness-110 transition-all text-sm text-center min-w-[140px] cursor-pointer"
                style={{
                  backgroundColor: isBtn2Hovered && button2HoverBgColor ? button2HoverBgColor : button2BgColor,
                  color: isBtn2Hovered && button2HoverTextColor ? button2HoverTextColor : button2TextColor,
                  borderColor: button2BorderColor,
                }}
              >
                {button2Text}
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:w-1/2 w-full flex justify-center lg:justify-end">
            <div className="relative w-full aspect-[4/3] max-w-[500px]">
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-full relative"
              >
                <UniversalMediaRenderer
                  src={image}
                  alt="After Sales Service Dashboard"
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>
            </div>
          </div>

        </div>
      </div>
      {modal1}
      {modal2}
    </section>
  );
}
