'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React from 'react';
import { colorOr, LANDING1_COLOR_DEFAULTS } from '@/lib/cms/landing1-colors';

const COLORS = LANDING1_COLOR_DEFAULTS['landing1-integration'];

export interface Landing1IntegrationContent {
  bgColor?: string;
  badge?: string;
  badgeBgColor?: string;
  badgeTextColor?: string;
  badgeBorderColor?: string;
  title?: string;
  titleColor?: string;
  description?: string;
  descriptionColor?: string;
  image?: string;
}

const DEFAULT_CONTENT: Landing1IntegrationContent = {
  badge: 'INTEGRATION',
  title: 'Apps & Integration',
  description: "We understand the hussle of replacing the long used tools in your process. That's why we integrate tools you use in your day-to-day work.",
  image: '/Landing page1/assets/apps intigtation.png',
};

export function Landing1Integration({ content }: { content?: Landing1IntegrationContent }) {
  const data = { ...DEFAULT_CONTENT, ...content };
  const badgeText = colorOr(data.badgeTextColor, COLORS.badgeTextColor);

  return (
    <section
      className="py-12 border-t border-b font-sans select-none"
      style={{ backgroundColor: colorOr(data.bgColor, COLORS.bgColor) }}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          {data.badge && (
            <span
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border"
              style={{
                color: badgeText,
                backgroundColor: colorOr(data.badgeBgColor, COLORS.badgeBgColor),
                borderColor: colorOr(data.badgeBorderColor, COLORS.badgeBorderColor),
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: badgeText }} />
              {data.badge}
            </span>
          )}
          {data.title && (
            <h2
              className="text-3xl md:text-[40px] font-extrabold tracking-tight leading-tight"
              style={{ color: colorOr(data.titleColor, COLORS.titleColor) }}
            >
              {data.title}
            </h2>
          )}
          {data.description && (
            <p
              className="text-sm md:text-base max-w-2xl mx-auto leading-relaxed"
              style={{ color: colorOr(data.descriptionColor, COLORS.descriptionColor) }}
            >
              {data.description}
            </p>
          )}
        </div>

        {data.image && (
          <div className="relative max-w-5xl mx-auto mt-6 flex justify-center items-center">
            <UniversalMediaRenderer
              src={data.image}
              alt="Apps and Integration Network Map"
              className="w-full h-auto object-contain max-h-[500px]"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </section>
  );
}
