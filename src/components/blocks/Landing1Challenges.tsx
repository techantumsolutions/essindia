'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React from 'react';
import { Hand, Link2, BarChart3, Package, Clock, EyeOff } from 'lucide-react';
import { colorOr, LANDING1_COLOR_DEFAULTS } from '@/lib/cms/landing1-colors';

const COLORS = LANDING1_COLOR_DEFAULTS['landing1-challenges'];

export interface ChallengeItem {
  iconType?: string;
  icon?: string;
  image?: string;
  title: string;
  desc: string;
  solution?: string;
}

export interface Landing1ChallengesContent {
  bgColor?: string;
  badge?: string;
  badgeBgColor?: string;
  badgeTextColor?: string;
  badgeBorderColor?: string;
  title?: string;
  titleColor?: string;
  description?: string;
  descriptionColor?: string;
  cardBgColor?: string;
  cardBorderColor?: string;
  iconBoxBgColor?: string;
  iconColor?: string;
  cardTitleColor?: string;
  cardDescriptionColor?: string;
  solutionColor?: string;
  challenges?: ChallengeItem[];
}

const DEFAULT_CHALLENGES: ChallengeItem[] = [
  {
    iconType: 'manual',
    title: 'Manual Operations',
    desc: 'Teams waste hours on repetitive data entry, reconciliations and spreadsheets that never agree.',
    solution: 'Solved by ESS ERP',
  },
  {
    iconType: 'disconnected',
    title: 'Disconnected Systems',
    desc: 'Finance, sales and inventory live in silos. Data doesn\'t flow, and neither do decisions.',
    solution: 'Solved by ESS ERP',
  },
  {
    iconType: 'reports',
    title: 'No Real-Time Reports',
    desc: 'Leadership waits days for month-end reports. By the time you see the numbers, they\'re history.',
    solution: 'Solved by ESS ERP',
  },
  {
    iconType: 'inventory',
    title: 'Inventory Issues',
    desc: 'Stockouts, overstock and dead inventory tie up working capital and erode customer trust.',
    solution: 'Solved by ESS ERP',
  },
  {
    iconType: 'approval',
    title: 'Approval Delays',
    desc: 'Paper-based approvals delay purchase orders, leaves and expenses across departments.',
    solution: 'Solved by ESS ERP',
  },
  {
    iconType: 'visibility',
    title: 'Poor Customer Visibility',
    desc: 'No single view of every customer touchpoint — sales, service, payments and complaints.',
    solution: 'Solved by ESS ERP',
  },
];

const DEFAULT_CONTENT: Landing1ChallengesContent = {
  badge: 'THE CHALLENGE',
  title: 'Business challenges slowing your growth?',
  description: 'Most mid-market enterprises lose 20-30% of productivity to the same six problems. ESS ERP is built to eliminate them.',
  challenges: DEFAULT_CHALLENGES,
};

const renderIcon = (item: ChallengeItem, iconColor: string) => {
  const iconSrc = item.icon || item.image || item.iconType;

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
        alt={item.title || 'Challenge Icon'}
        className="w-5 h-5 object-contain"
      />
    );
  }

  const iconClass = 'w-5 h-5';
  const iconStyle = { color: iconColor };
  switch (iconSrc) {
    case 'manual':
      return <Hand className={iconClass} style={iconStyle} />;
    case 'disconnected':
      return <Link2 className={iconClass} style={iconStyle} />;
    case 'reports':
      return <BarChart3 className={iconClass} style={iconStyle} />;
    case 'inventory':
      return <Package className={iconClass} style={iconStyle} />;
    case 'approval':
      return <Clock className={iconClass} style={iconStyle} />;
    case 'visibility':
      return <EyeOff className={iconClass} style={iconStyle} />;
    default:
      return <Hand className={iconClass} style={iconStyle} />;
  }
};

export function Landing1Challenges({ content }: { content?: Landing1ChallengesContent }) {
  const data = { ...DEFAULT_CONTENT, ...content };
  const badgeText = colorOr(data.badgeTextColor, COLORS.badgeTextColor);
  const iconColor = colorOr(data.iconColor, COLORS.iconColor);

  return (
    <section
      className="py-14 font-sans select-none border-b border-slate-100"
      style={{ backgroundColor: colorOr(data.bgColor, COLORS.bgColor) }}
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          {data.badge && (
            <span
              className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-xs font-semibold tracking-wider uppercase border"
              style={{
                color: badgeText,
                backgroundColor: colorOr(data.badgeBgColor, COLORS.badgeBgColor),
                borderColor: colorOr(data.badgeBorderColor, COLORS.badgeBorderColor),
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: badgeText }} />
              {data.badge}
            </span>
          )}
          {data.title && (
            <h2
              className="text-3xl md:text-[42px] font-bold leading-tight tracking-tight"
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.challenges?.map((item, idx) => (
            <div
              key={idx}
              className="p-5 md:p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              style={{
                backgroundColor: colorOr(data.cardBgColor, COLORS.cardBgColor),
                borderColor: colorOr(data.cardBorderColor, COLORS.cardBorderColor),
              }}
            >
              <div className="space-y-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: colorOr(data.iconBoxBgColor, COLORS.iconBoxBgColor) }}
                >
                  {renderIcon(item, iconColor)}
                </div>
                <h4 className="text-lg font-bold" style={{ color: colorOr(data.cardTitleColor, COLORS.cardTitleColor) }}>
                  {item.title}
                </h4>
                <p
                  className="text-xs md:text-sm leading-relaxed"
                  style={{ color: colorOr(data.cardDescriptionColor, COLORS.cardDescriptionColor) }}
                >
                  {item.desc}
                </p>
              </div>

              {item.solution && (
                <div className="pt-3.5 border-t border-slate-50 mt-4 flex items-center gap-2">
                  <span
                    className="text-xs font-semibold tracking-wide"
                    style={{ color: colorOr(data.solutionColor, COLORS.solutionColor) }}
                  >
                    — {item.solution}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
