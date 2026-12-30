'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React from 'react';
import { getHeroBackgroundStyles } from '@/lib/utils';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useCtaAction, type CtaFormType } from '@/hooks/useCtaAction';
import { HeroTitle } from '@/components/ui/HeroTitle';

interface JudicialHeroContent {
  gradientColor1?: string;
  gradientColor2?: string;
  gradientColor3?: string;
  bgColor?: string;
  badgeBgColor?: string;
  badgeText?: string;
  badgeTextColor?: string;
  title?: string;
  titleColor?: string;
  description?: string;
  descriptionColor?: string;
  buttonBgColor?: string;
  buttonHoverBgColor?: string;
  buttonText?: string;
  buttonTextColor?: string;
  buttonHoverTextColor?: string;
  buttonUrl?: string;
  image?: string;
}

interface JudicialHeroProps {
  content?: JudicialHeroContent;
}

export function JudicialHero({ content }: JudicialHeroProps) {
  const [isBtnHovered, setIsBtnHovered] = React.useState(false);
  const bgColor = content?.bgColor || '#9da2c9';
  const badgeBgColor = content?.badgeBgColor || '#ffffff';
  const badgeText = content?.badgeText || 'Judicial Automation';
  const badgeTextColor = content?.badgeTextColor || '#2a2d7c';
  const title = content?.title || 'Intelligent IT & Judicial<br />Automation Solutions';
  const titleColor = content?.titleColor || '#ffffff';
  const description = content?.description || 'Streamline legal operations, modernize enterprise infrastructure, and optimize business performance with secure, scalable, and technology-driven solutions from ESS.';
  const descriptionColor = content?.descriptionColor || 'rgba(255,255,255,0.9)';
  const buttonBgColor = content?.buttonBgColor || '#2a2d7c';
  const buttonHoverBgColor = content?.buttonHoverBgColor;
  const buttonText = content?.buttonText || 'Get started';
  const buttonTextColor = content?.buttonTextColor || '#ffffff';
  const buttonHoverTextColor = content?.buttonHoverTextColor;
  const buttonUrl = content?.buttonUrl || '#';
  const image = content?.image || '/Judicial Automation/Rectangle 196.png';


  const bgStyles = getHeroBackgroundStyles({
    gradientColor1: content?.gradientColor1,
    gradientColor2: content?.gradientColor2,
    gradientColor3: content?.gradientColor3,
  }, { backgroundColor: bgColor });

  return (
    <section className="relative min-h-[80vh] flex items-center py-12 px-6" style={bgStyles}>
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="lg:w-1/2 space-y-6 text-white">
            {badgeText && (
              <div
                className="inline-block font-semibold px-4 py-2 rounded-full text-sm"
                style={{ backgroundColor: badgeBgColor, color: badgeTextColor }}
              >
                {badgeText}
              </div>
            )}

            {((content as any)?.titleGradientFrom || (content as any)?.titleGradientTo) && (content as any)?.enableTitleGradientAnimation !== false ? (
              <HeroTitle
                as="h1"
                title={title.replace(/<[^>]*>/g, '')}
                gradientFrom={(content as any)?.titleGradientFrom}
                gradientTo={(content as any)?.titleGradientTo}
                enableAnimation={(content as any)?.enableTitleGradientAnimation}
                className="text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.1] mb-6 text-left"
              />
            ) : title.includes('<p>') ? (
              <div
                className="text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.1] mb-6 prose prose-invert max-w-none"
                style={{ color: titleColor }}
                dangerouslySetInnerHTML={{ __html: title }}
              />
            ) : (
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.1] mb-6"
                style={{ color: titleColor }}
                dangerouslySetInnerHTML={{ __html: title }}
              />
            )}

            {description.includes('<p>') ? (
              <div
                className="text-base sm:text-lg max-w-xl leading-relaxed mb-8 prose prose-invert max-w-none prose-p:my-2"
                style={{ color: descriptionColor }}
                dangerouslySetInnerHTML={{ __html: description }}
              />
            ) : (
              <p className="text-base sm:text-lg max-w-xl leading-relaxed mb-8" style={{ color: descriptionColor }}>
                {description}
              </p>
            )}

            <div>
              <Link
                href={buttonUrl}
                onMouseEnter={() => setIsBtnHovered(true)}
                onMouseLeave={() => setIsBtnHovered(false)}
                className={`inline-block px-6 py-3 rounded-full font-bold transition-all shadow-md text-sm text-center min-w-[140px] cursor-pointer ${buttonHoverBgColor ? '' : 'hover:brightness-95'
                  }`}
                style={{
                  backgroundColor: isBtnHovered && buttonHoverBgColor ? buttonHoverBgColor : buttonBgColor,
                  color: isBtnHovered && buttonHoverTextColor ? buttonHoverTextColor : buttonTextColor,
                }}
              >
                {buttonText}
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-end md:justify-center lg:justify-end w-full">
            <div className="relative w-full aspect-[4/3] max-w-[500px] rounded-2xl overflow-hidden">
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-full relative"
              >
                <UniversalMediaRenderer
                  src={image}
                  alt="Judicial Automation Illustration"
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
