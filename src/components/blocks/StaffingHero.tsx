'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React from 'react';
import { getHeroBackgroundStyles } from '@/lib/utils';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useCtaAction, type CtaFormType } from '@/hooks/useCtaAction';
import { HeroTitle } from '@/components/ui/HeroTitle';

interface StaffingHeroContent {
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
  buttonBgColor?: string;
  buttonHoverBgColor?: string;
  buttonText?: string;
  buttonTextColor?: string;
  buttonHoverTextColor?: string;
  buttonUrl?: string;
  image?: string;
}

interface StaffingHeroProps {
  content?: StaffingHeroContent;
}

export function StaffingHero({ content }: StaffingHeroProps) {
  const [isBtnHovered, setIsBtnHovered] = React.useState(false);
  const bgColor = content?.bgColor || '#bac7d5';
  const badgeBgColor = content?.badgeBgColor || '#ffffff';
  const badgeBorderColor = content?.badgeBorderColor || '#2a2d7c';
  const badgeText = content?.badgeText || 'Staffing Services';
  const badgeTextColor = content?.badgeTextColor || '#2a2d7c';
  const title = content?.title || 'Smart IT Outsourcing & Infrastructure Management Solutions';
  const titleColor = content?.titleColor || '#ffffff';
  const description = content?.description || 'Streamline healthcare operations with an intelligent Hospital Management System designed to improve patient care, automate workflows, enhance clinical efficiency, and deliver real-time access across the healthcare ecosystem.';
  const descriptionColor = content?.descriptionColor || '#ffffff';
  const buttonBgColor = content?.buttonBgColor || '#ffffff';
  const buttonHoverBgColor = content?.buttonHoverBgColor;
  const buttonText = content?.buttonText || 'Talk to our IT Professionals';
  const buttonTextColor = content?.buttonTextColor || '#2a2d7c';
  const buttonHoverTextColor = content?.buttonHoverTextColor;
  const buttonUrl = content?.buttonUrl || '#contact';
  const image = content?.image || '/Staffing Services/image 54.png';

  
  const bgStyles = getHeroBackgroundStyles({
    gradientColor1: content?.gradientColor1,
    gradientColor2: content?.gradientColor2,
    gradientColor3: content?.gradientColor3,
  }, { backgroundColor: bgColor });

  return (
    <section className="relative min-h-[80vh] flex items-center py-14 px-6" style={bgStyles}>
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Left Content */}
          <div className="lg:w-1/2 w-full text-white">
            {badgeText && (
              <span 
                className="inline-block px-6 py-2.5 border font-semibold text-sm rounded-full mb-8"
                style={{ backgroundColor: badgeBgColor, color: badgeTextColor, borderColor: badgeBorderColor }}
              >
                {badgeText}
              </span>
            )}

             {((content as any)?.titleGradientFrom || (content as any)?.titleGradientTo) && (content as any)?.enableTitleGradientAnimation !== false ? (
              <HeroTitle
                as="h1"
                title={title.replace(/<[^>]*>/g, '').replace(/\n/g, ' ')}
                gradientFrom={(content as any)?.titleGradientFrom}
                gradientTo={(content as any)?.titleGradientTo}
                enableAnimation={(content as any)?.enableTitleGradientAnimation}
                className="text-4xl sm:text-5xl lg:text-6xl font-light mb-6 leading-[1.1] text-left"
              />
            ) : title.includes('<p>') ? (
              <div 
                className="text-4xl sm:text-5xl lg:text-6xl font-light mb-6 leading-[1.1] whitespace-pre-line prose prose-invert max-w-none"
                style={{ color: titleColor }}
                dangerouslySetInnerHTML={{ __html: title.replace(/<br\s*\/?>/gi, ' ').replace(/\n/g, ' ') }}
              />
            ) : (
              <h1 
                className="text-4xl sm:text-5xl lg:text-6xl font-light mb-6 leading-[1.1] whitespace-pre-line"
                style={{ color: titleColor }}
                dangerouslySetInnerHTML={{ __html: title.replace(/<br\s*\/?>/gi, ' ').replace(/\n/g, ' ') }}
              />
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

            <div>
              <Link
                href={buttonUrl}
                onMouseEnter={() => setIsBtnHovered(true)}
                onMouseLeave={() => setIsBtnHovered(false)}
                className="inline-block font-bold px-6 py-3 rounded-full hover:brightness-95 transition-all shadow-md text-sm text-center min-w-[140px] cursor-pointer"
                style={{
                  backgroundColor: isBtnHovered && buttonHoverBgColor ? buttonHoverBgColor : buttonBgColor,
                  color: isBtnHovered && buttonHoverTextColor ? buttonHoverTextColor : buttonTextColor,
                }}
              >
                {buttonText}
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
                  alt="Staffing Services Hero"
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
