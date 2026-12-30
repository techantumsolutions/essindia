'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React from 'react';
import { safeImageUrl } from '@/lib/utils';
import { FormattedText } from '@/components/ui/FormattedText';

interface ProcessStep {
  image?: string;
  title?: string;
  description?: string;
}

interface AssProcessContent {
  title?: string;
  titleColor?: string;
  steps?: ProcessStep[];
}

export function AssProcess({ content }: { content?: AssProcessContent }) {
  const title = content?.title || 'End-to-End After-Sales Service Journy';
  const steps = content?.steps || [
    { image: '/App-After Sales Service/Process 1.png', title: 'Customer Complaint', description: 'Customer raises a complaint through the app, web, or support channel.' },
    { image: '/App-After Sales Service/Process 2.png', title: 'Assignment', description: 'The system auto-assigns the complaint to the most suitable technician.' },
    { image: '/App-After Sales Service/Process 3.png', title: 'Technician Visit', description: 'Technician is notified, visits the site, and inspects the reported issue.' },
    { image: '/App-After Sales Service/Process 4.png', title: 'Resolution', description: 'Technician resolves the issue and updates the status in real-time.' },
    { image: '/App-After Sales Service/Process 5.png', title: 'Feedback', description: 'Customer shares feedback and rates the service experience.' },
  ];

  return (
    <section className="p-12 px-6 bg-[#ffffff] border-b">
      <div className="container mx-auto max-w-7xl">
        {/* Title */}
        <FormattedText
          content={title}
          as="h2"
          className={`text-3xl md:text-4xl lg:text-[40px] font-bold text-center mb-6 leading-tight ${content?.titleColor ? 'ass-process-title-colored' : 'text-[#0a1128]'}`}
          style={content?.titleColor ? { color: content.titleColor } : undefined}
        />

        {/* Process Flow */}
        <div className="relative">
          {/* Flow bar container (desktop only) */}
          <div className="hidden lg:block relative w-full mx-auto h-20 mb-6">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-[5%] right-[5%] h-[2px] bg-[#181263] -translate-y-1/2" />

            {/* Step numbers aligned with grid columns */}
            <div
              className="absolute inset-0 grid gap-6"
              style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
            >
              {steps.map((_, idx) => (
                <div key={idx} className="relative flex items-center justify-center">
                  {/* Step number container */}
                  <div className="relative z-10 flex items-center justify-center w-14 h-14 bg-white rounded-full">
                    {/* Outer dashed circle */}
                    <div className="absolute inset-0 rounded-full border border-dashed border-[#27256b]/40" />
                    {/* Inner solid circle */}
                    <div className="w-10 h-10 rounded-full bg-[#181263] text-white font-bold text-sm flex items-center justify-center shadow-sm">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                  </div>

                  {/* Intermediate connection dot on right side of column */}
                  {idx < steps.length - 1 && (
                    <div className="absolute right-[-12px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 border-[#e28a1a] bg-white z-10 shadow-sm" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Cards Grid */}
          <style>{`
            @media (min-width: 1024px) {
              .ass-process-cards-grid {
                grid-template-columns: repeat(${steps.length}, minmax(0, 1fr)) !important;
              }
            }
          `}</style>
          <div className="grid grid-cols-1 gap-6 ass-process-cards-grid">
            {steps.map((step: ProcessStep, idx: number) => {
              const validImg = safeImageUrl(step.image);
              return (
                <div key={idx} className="flex flex-col items-center bg-white rounded-2xl border border-slate-200 pt-3 pb-6 px-4 shadow-[0_4px_25px_rgba(0,0,0,0.015)] transition-all hover:shadow-md hover:border-slate-200">
                  {/* Mobile/Tablet step number (hidden on desktop) */}
                  <div className="lg:hidden relative flex items-center justify-center w-14 h-14 mb-4">
                    <div className="absolute inset-0 rounded-full border border-dashed border-[#27256b]/40" />
                    <div className="w-10 h-10 rounded-full bg-[#0a1128] text-white font-bold text-sm flex items-center justify-center shadow-sm">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                  </div>

                  {/* Step Image */}
                  <div className="relative w-full aspect-square max-w-[150px] mb-6 flex items-center justify-center">
                    {validImg && (
                      <UniversalMediaRenderer src={validImg} alt={step.title || ''} fill className="object-contain" />
                    )}
                  </div>

                  {/* Title */}
                  <FormattedText content={step.title} as="h3" className="text-[17px] font-bold text-[#0a1128] text-center mb-2.5 leading-snug" />

                  {/* Description */}
                  <FormattedText content={step.description} className="text-xs text-slate-500 text-center leading-relaxed font-normal" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
