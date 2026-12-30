'use client';

import React from 'react';
import { colorOr, LANDING1_COLOR_DEFAULTS } from '@/lib/cms/landing1-colors';

const COLORS = LANDING1_COLOR_DEFAULTS['landing1-value'];

export interface Landing1ValueContent {
  bgColor?: string;
  valueColor?: string;
  labelColor?: string;
  borderColor?: string;
  value1?: string;
  title1?: string;
  value2?: string;
  title2?: string;
  value3?: string;
  title3?: string;
}

const DEFAULT_CONTENT: Landing1ValueContent = {
  value1: '1000+',
  title1: 'Customers',
  value2: '30+',
  title2: 'Years Experience',
  value3: '25+',
  title3: 'Industries',
};

export function Landing1Value({ content }: { content?: Landing1ValueContent }) {
  const data = { ...DEFAULT_CONTENT, ...content };
  const valueColor = colorOr(data.valueColor, COLORS.valueColor);
  const labelColor = colorOr(data.labelColor, COLORS.labelColor);

  return (
    <section
      className="py-8 border-b font-sans select-none"
      style={{
        backgroundColor: colorOr(data.bgColor, COLORS.bgColor),
        borderColor: colorOr(data.borderColor, COLORS.borderColor),
      }}
    >
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="grid grid-cols-3 gap-4 md:gap-8 text-center items-center justify-center">
          {[
            { value: data.value1, title: data.title1 },
            { value: data.value2, title: data.title2 },
            { value: data.value3, title: data.title3 },
          ].map((item, idx) => (
            <div key={idx} className="space-y-1">
              {item.value && (
                <div className="text-xl md:text-3xl font-extrabold tracking-tight" style={{ color: valueColor }}>
                  {item.value}
                </div>
              )}
              {item.title && (
                <div className="text-xs md:text-sm font-medium tracking-wide" style={{ color: labelColor }}>
                  {item.title}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
