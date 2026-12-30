'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EuropeCommonSettings, EuropeSectionShell } from './EuropeSectionShell';
import { useCtaAction, type CtaFormType } from '@/hooks/useCtaAction';
import { isFormPhoneRequired } from '@/lib/forms/phone-required';

export interface EuropeAiMonitorContent extends EuropeCommonSettings {
  image?: string;
  badgeText?: string;
  title?: string;
  titleColor?: string;
  description?: string;
  buttonText?: string;
  buttonHoverBgColor?: string;
  buttonHoverTextColor?: string;
  buttonUrl?: string;
  buttonFormType?: string;
}

export function EuropeAiMonitor({ content }: { content?: EuropeAiMonitorContent }) {
  const [isBtnHovered, setIsBtnHovered] = React.useState(false);
  const image = content?.image || '/About-Europe/image 144.png';
  const badgeText = content?.badgeText || 'ESS AI';
  const title = content?.title || 'Monitor everything, so your brand is prepared for anything';
  const description =
    content?.description ||
    'Stay ahead of trends, safeguard your brand health, and uncover what your audience really cares about. Talkwalker by Hootsuite tracks billions of conversations and turns them into your competitive edge.';
  const buttonText = content?.buttonText || 'Meet our team';
  const buttonHoverBgColor = content?.buttonHoverBgColor;
  const buttonHoverTextColor = content?.buttonHoverTextColor;
  const buttonUrl = content?.buttonUrl || '/contact-us';
  const buttonFormType = (content?.buttonFormType || '') as CtaFormType;

  const { handleClick: handleBtnClick, modalNode } = useCtaAction(buttonUrl, buttonFormType, (content as any)?.buttonPdfUrl || (content as any)?.pdfUrl,
    isFormPhoneRequired(content as any, 'buttonFormType'));

  return (
    <EuropeSectionShell content={{ ...content, backgroundColor: '#f4f7fa' }}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 lg:gap-16 items-center">
        <div className="space-y-6 text-left flex flex-col justify-center">
          {badgeText && (
            <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-wider text-[#231f61]">
              {badgeText}
            </span>
          )}
          {title && (
            <h2
              className="text-3xl sm:text-[40px] leading-[1.15] font-bold text-[#111827]"
              style={content?.titleColor ? { color: content.titleColor } : undefined}
            >
              {title}
            </h2>
          )}
          {description && (
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-xl">
              {description}
            </p>
          )}
          {buttonText && (
            <Link
              href={buttonUrl}
              onClick={buttonFormType ? (e) => { e.preventDefault(); handleBtnClick(); } : undefined}
              onMouseEnter={() => setIsBtnHovered(true)}
              onMouseLeave={() => setIsBtnHovered(false)}
              style={
                isBtnHovered && (buttonHoverBgColor || buttonHoverTextColor)
                  ? {
                      backgroundColor: buttonHoverBgColor || undefined,
                      color: buttonHoverTextColor || undefined,
                    }
                  : undefined
              }
              className={`inline-flex items-center gap-2 px-8 py-3.5 rounded-lg text-sm font-medium text-white bg-[#231f61] ${
                buttonHoverBgColor ? '' : 'hover:bg-[#1a174d]'
              } transition-all shadow-md w-fit cursor-pointer`}
            >
              {buttonText}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
          {modalNode}
        </div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full aspect-[3/2] lg:aspect-[5/4] shrink-0">
            {image && (
              <UniversalMediaRenderer
                src={image}
                alt="AI Brand Monitoring Dashboard"
                fill
                className="object-contain object-top lg:object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            )}
          </div>
        </motion.div>
      </div>
    </EuropeSectionShell>
  );
}
