'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React from 'react';
import { getHeroBackgroundStyles } from '@/lib/utils';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Clock, Briefcase, Building, Coins } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { HeroTitle } from '@/components/ui/HeroTitle';

export interface JobDetailHeroContent {
  gradientColor1?: string;
  gradientColor2?: string;
  gradientColor3?: string;
  bgColor?: string;
  buttonText?: string;
  buttonTextColor?: string;
  buttonArrowColor?: string;
  tag1BgColor?: string;
  tag1Text?: string;
  tag1TextColor?: string;
  tag2BgColor?: string;
  tag2Text?: string;
  tag2TextColor?: string;
  titleText?: string;
  titleTextColor?: string;
  titleGradientFrom?: string;
  titleGradientTo?: string;
  items?: Array<{ icon?: string | null; text?: string }>;
  backLinkUrl?: string;
  backLinkText?: string;
  tags?: string[];
  jobTitle?: string;
  meta?: Array<{ icon: string; text: string }>;
}

export default function JobDetailHero({ content }: { content?: JobDetailHeroContent }) {
  const router = useRouter();

  const {
    bgColor = '#e4e4e7',
    buttonText = (content as any)?.backLinkText || 'Back to Careers',
    buttonTextColor = '#64748b',
    buttonArrowColor = '#64748b',
    tag1BgColor = '#ffffff',
    tag1Text = (content as any)?.tags?.[0] || 'Engineering',
    tag1TextColor = '#1e293b',
    tag2BgColor = '#ffffff',
    tag2Text = (content as any)?.tags?.[1] || 'Full-time',
    tag2TextColor = '#1e293b',
    titleText = (content as any)?.jobTitle || 'Microsoft .NET Backend Developer',
    titleTextColor = '#0f172a',
    items = (content as any)?.meta?.map((m: any) => ({
      icon: m.icon === 'MapPin' ? '/Contact us/location-pin-alt-1_svgrepo.com.png' : null,
      lucideIcon: m.icon !== 'MapPin' ? m.icon : null,
      text: m.text
    })) || [
      { icon: '/Contact us/location-pin-alt-1_svgrepo.com.png', text: 'India' },
      { icon: '/Contact us/location-pin-alt-1_svgrepo.com.png', text: '3-5 years' },
      { icon: '/Contact us/location-pin-alt-1_svgrepo.com.png', text: 'Full-time' },
      { icon: '/Contact us/location-pin-alt-1_svgrepo.com.png', text: 'Engineering' }
    ],
    backLinkUrl = '/careers',
  } = content || {};

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MapPin':
        return <MapPin className="w-4 h-4 mr-1.5 text-slate-500" />;
      case 'Clock':
        return <Clock className="w-4 h-4 mr-1.5 text-slate-500" />;
      case 'Briefcase':
        return <Briefcase className="w-4 h-4 mr-1.5 text-slate-500" />;
      case 'Building':
        return <Building className="w-4 h-4 mr-1.5 text-slate-500" />;
      case 'Coins':
        return <Coins className="w-4 h-4 mr-1.5 text-slate-500" />;
      default:
        return null;
    }
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push(backLinkUrl);
    }
  };


  const bgStyles = getHeroBackgroundStyles({
    gradientColor1: content?.gradientColor1,
    gradientColor2: content?.gradientColor2,
    gradientColor3: content?.gradientColor3,
  }, undefined);

  return (
    <section
      className="relative min-h-[45vh] flex items-center py-14 px-6 lg:px-8 border-b"
      style={bgStyles}
    >
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Back Button */}
          <button
            onClick={handleBack}
            className="inline-flex items-center text-[13px] font-medium transition-colors mb-8 cursor-pointer"
            style={{ color: buttonTextColor }}
          >
            <ArrowLeft className="w-4 h-4 mr-2" style={{ color: buttonArrowColor }} />
            {buttonText}
          </button>

          {/* Tags */}
          <div className="flex items-center gap-3 mb-6">
            {tag1Text && (
              <span
                className="inline-block text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wide"
                style={{ backgroundColor: tag1BgColor, color: tag1TextColor }}
              >
                {tag1Text}
              </span>
            )}
            {tag2Text && (
              <span
                className="inline-block text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wide"
                style={{ backgroundColor: tag2BgColor, color: tag2TextColor }}
              >
                {tag2Text}
              </span>
            )}
          </div>

          {(content?.titleGradientFrom || content?.titleGradientTo) && (content as any)?.enableTitleGradientAnimation !== false ? (
            <HeroTitle
              as="h1"
              title={titleText}
              gradientFrom={content.titleGradientFrom}
              gradientTo={content.titleGradientTo}
              enableAnimation={(content as any)?.enableTitleGradientAnimation}
              className="text-4xl md:text-5xl lg:text-[56px] font-bold mb-8 tracking-tight text-left"
            />
          ) : (
            <h1
              className="text-4xl md:text-5xl lg:text-[56px] font-bold mb-8 tracking-tight"
              style={{ color: titleTextColor }}
            >
              {titleText}
            </h1>
          )}

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-6 text-[15px] text-slate-600 font-medium">
            {items.map((item: any, index: number) => {
              const LucideIcon = item.lucideIcon ? getIcon(item.lucideIcon) : null;
              return (
                <div key={index} className="flex items-center">
                  {LucideIcon}
                  {!LucideIcon && item.icon && (
                    <UniversalMediaRenderer src={item.icon} alt="" className="w-4 h-4 mr-1.5 object-contain" />
                  )}
                  {item.text}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
