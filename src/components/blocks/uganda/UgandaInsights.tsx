'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FormattedText } from '@/components/ui/FormattedText';
import { safeImageUrl } from '@/lib/utils';
import { useCtaAction, type CtaFormType } from '@/hooks/useCtaAction';
import { isFormPhoneRequired } from '@/lib/forms/phone-required';

interface PointItem {
  title: string;
  description: string;
}

interface TabItem {
  tabName: string;
  contentTitle: string;
  body1?: string;
  body2?: string;
  points?: PointItem[];
  subsections?: string; // Rich text / markdown / paragraph block text
  image?: string;
  ctaText?: string;
  ctaUrl?: string;
  ctaFormType?: string;
  ctaPdfUrl?: string;
}

export interface UgandaInsightsContent {
  tag?: string;
  title?: string;
  titleColor?: string;
  description?: string;
  tabs?: TabItem[];
}

const DEFAULT_TABS: TabItem[] = [
  {
    tabName: 'Understanding ERP Software',
    contentTitle: 'Understanding ERP Software and its role in real-life',
    body1: 'Enterprise Resource Planning (ERP) software is the backbone of modern business operations, integrating core functions like finance, HR, manufacturing, and supply chain into a single system.',
    body2: 'By breaking down data silos, a modern ERP system provides a single source of truth that helps teams make faster, more accurate operational decisions.',
    points: [
      { title: 'Centralized Database', description: 'Eliminates departmental silos by keeping all records in a single, accessible repository.' },
      { title: 'Process Automation', description: 'Streamlines repetitive manual workflows to reduce human errors and cycle times.' },
    ],
    image: '/About-Uganda/Container/Figure/Image.png',
  },
  {
    tabName: 'Finance and accounting',
    contentTitle: 'Finance and accounting: ERP examples for streamlined operations',
    body1: 'Finance and accounting are at the heart of any business, and an efficient ERP system can make a significant impact on these critical functions. ERP systems centralize financial data, automate routine tasks, and ensure compliance with financial regulations, allowing businesses to focus on strategy and growth rather than getting bogged down in manual processes. By looking at ERP examples within finance and accounting, we can see how these systems help businesses achieve greater accuracy and efficiency.',
    body2: 'Importance of Finance and Accounting in ERP: For businesses, maintaining accurate financial records, managing cash flow, and ensuring regulatory compliance are non-negotiable. As ERP examples in finance and accounting show, a tailored ERP system integrates all financial activities—from accounts payable and receivable to financial reporting and tax management. This integration not only improves accuracy but also provides real-time insights into the financial health of the business.',
    points: [
      { title: 'Automated Invoicing and Billing', description: 'Reduces manual data entry, speeds up payment cycles, and minimizes errors.' },
      { title: 'General Ledger Management', description: 'Consolidates all financial data into one system, enabling easy access and reporting.' },
      { title: 'Accounts Payable and Receivable', description: 'Automates tracking and management of payments to suppliers and receipts from customers.' },
      { title: 'Financial Reporting', description: 'Generates real-time financial statements, helping businesses make informed decisions.' },
      { title: 'Compliance and Audit Trail', description: 'Ensures that all transactions are compliant with financial regulations and standards.' },
    ],
    subsections: `ERP Examples in Finance and Accounting

Microsoft Dynamics 365 Business Central
• Overview: Business Central is a cloud-based ERP solution designed for small to medium-sized businesses, offering comprehensive financial management tools.
• Example Use Case: A small business automates its invoicing process using Business Central, reducing the time spent on manual data entry and minimizing errors.

Oracle NetSuite
• Overview: Oracle NetSuite is another cloud-based ERP system known for robust financial management capabilities, ideal for businesses with complex financial needs.
• Example Use Case: A growing e-commerce company uses Oracle NetSuite to manage financial operations across multiple regions and currencies.

Case Example
Consider a mid-sized manufacturing company that was struggling with outdated financial software. By implementing Microsoft Dynamics 365 Business Central, the company was able to centralize its financial data, automate its reporting processes, and gain real-time visibility into its cash flow.

Benefits
Implementing an ERP system for finance and accounting offers several key benefits.`,
    image: '/About-Uganda/Container/Figure/Image.png',
  },
  {
    tabName: 'Supply chain management',
    contentTitle: 'Supply chain management: ERP examples for enhanced efficiency',
    body1: 'Supply chain management demands tight coordination of sourcing, inventory control, warehousing, and transportation channels.',
    body2: 'An integrated ERP links procurement directly with production schedules and distributor demands to ensure perfect order fulfillment rates.',
    points: [
      { title: 'Demand Forecasting', description: 'Predicts stock needs based on historical sales data and seasonal branch trends.' },
      { title: 'Inventory Management', description: 'Real-time tracking of raw materials and finished goods across multiple warehouse hubs.' },
    ],
    image: '/About-Uganda/Container/Figure/Image.png',
  },
];

export function UgandaInsights({ content }: { content?: UgandaInsightsContent }) {
  const tag = content?.tag || 'Insights';
  const title = content?.title || 'Leverage our expertise';
  const description = content?.description || 'Looking for more information that can help you grow your business? Make sure you check out our Insights. You are also welcome to sign up for our newsletter, find the link at the bottom of the page.';
  const tabs = content?.tabs && content.tabs.length > 0 ? content.tabs : DEFAULT_TABS;

  const [activeTabIdx, setActiveTabIdx] = useState(0); // Default to first tab
  const activeTab = tabs[activeTabIdx] || tabs[0];
  const tabsRef = useRef<HTMLDivElement>(null);

  const showArrows = tabs.length > 1;
  const canGoPrev = activeTabIdx > 0;
  const canGoNext = activeTabIdx < tabs.length - 1;

  const scrollToTab = React.useCallback((index: number) => {
    if (!tabsRef.current) return;
    const container = tabsRef.current;
    const items = container.querySelectorAll<HTMLElement>('[data-tab-button="true"]');
    const tab = items[index];
    if (!tab) return;

    const containerRect = container.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    const delta =
      tabRect.left + tabRect.width / 2 - (containerRect.left + containerRect.width / 2);

    container.scrollTo({
      left: container.scrollLeft + delta,
      behavior: 'smooth',
    });
  }, []);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      scrollToTab(activeTabIdx);
    }, 50);
    return () => clearTimeout(timer);
  }, [activeTabIdx, scrollToTab]);

  const handlePrevTab = () => {
    setActiveTabIdx((prev) => Math.max(0, prev - 1));
  };

  const handleNextTab = () => {
    setActiveTabIdx((prev) => Math.min(tabs.length - 1, prev + 1));
  };

  const handleTabClick = (idx: number) => {
    setActiveTabIdx(idx);
  };

  return (
    <section className="uganda-insights w-full py-8 md:py-10 bg-white flex flex-col items-center border-b">
      <style>{`
        .uganda-insights button.uganda-insights-tab.rounded-xl[data-tab-button="true"],
        .uganda-insights button.uganda-insights-tab.rounded-xl[data-tab-button="true"] *,
        .uganda-insights a.uganda-insights-cta.rounded-full {
          font-size: 16px !important;
        }
      `}</style>
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto">
          {tag && (
            <FormattedText content={tag} as="span" className="inline-block text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500 mb-3" />
          )}
          {title && (
            <FormattedText
              content={title}
              as="h2"
              className="text-2xl sm:text-[34px] font-bold text-[#1d1b4b] mb-4 tracking-tight leading-tight"
              style={content?.titleColor ? { color: content.titleColor } : undefined}
            />
          )}
          {description && (
            <FormattedText content={description} className="text-[16px] text-slate-400 leading-relaxed max-w-2xl mx-auto" />
          )}
        </div>

        {/* Horizontal Navigation Tabs with Left & Right Arrow Buttons */}
        <div className="relative flex items-center gap-2 mb-10 w-full max-w-7xl mx-auto">
          {/* Left Arrow Button */}
          {showArrows && (
            <button
              type="button"
              onClick={handlePrevTab}
              disabled={!canGoPrev}
              className={`w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center shadow-sm text-slate-700 shrink-0 transition-all duration-200 ${
                canGoPrev
                  ? 'hover:bg-slate-100 hover:text-slate-900 cursor-pointer opacity-100 scale-100 active:scale-95'
                  : 'opacity-30 cursor-not-allowed scale-95 bg-slate-50 text-slate-400 border-slate-200 shadow-none'
              }`}
              aria-label="Previous tab"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {/* Horizontal Scrollable Tabs Track */}
          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Insights categories"
            className="flex-1 min-w-0 flex items-center justify-start gap-2.5 overflow-x-auto no-scrollbar scroll-smooth py-2 px-2 border-b border-slate-200"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {tabs.map((tab, idx) => {
              const isActive = idx === activeTabIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-tab-button="true"
                  onClick={() => handleTabClick(idx)}
                  className={`uganda-insights-tab px-5 py-3 rounded-xl text-[16px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#1d1b4b] text-white shadow-md shadow-[#1d1b4b]/20 scale-100'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 cursor-pointer'
                  }`}
                >
                  <FormattedText content={tab.tabName} as="span" />
                </button>
              );
            })}
          </div>

          {/* Right Arrow Button */}
          {showArrows && (
            <button
              type="button"
              onClick={handleNextTab}
              disabled={!canGoNext}
              className={`w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center shadow-sm text-slate-700 shrink-0 transition-all duration-200 ${
                canGoNext
                  ? 'hover:bg-slate-100 hover:text-slate-900 cursor-pointer opacity-100 scale-100 active:scale-95'
                  : 'opacity-30 cursor-not-allowed scale-95 bg-slate-50 text-slate-400 border-slate-200 shadow-none'
              }`}
              aria-label="Next tab"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Active Content Panel - Left Content, Right Image */}
        <div className="w-full max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTabIdx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className={`grid grid-cols-1 ${safeImageUrl(activeTab.image) ? 'lg:grid-cols-2' : ''} gap-8 items-start`}
            >
              {/* Left Column: Content */}
              <div className="space-y-6">
                {/* Content Title */}
                {activeTab.contentTitle && (
                  <FormattedText content={activeTab.contentTitle} as="h3" className="text-xl sm:text-[28px] font-semibold text-[#1d1b4b] leading-tight tracking-tight" />
                )}

                {/* Body Paragraphs */}
                {activeTab.body1 && (
                  <FormattedText content={activeTab.body1} className="text-[16px] text-slate-700 leading-relaxed" />
                )}
                {activeTab.body2 && (
                  <FormattedText content={activeTab.body2} className="text-[16px] text-slate-700 leading-relaxed font-medium" />
                )}

                {/* Points checklist */}
                {activeTab.points && activeTab.points.length > 0 && (
                  <ul className="space-y-4 pt-2">
                    {activeTab.points.map((p, pidx) => (
                      <li key={pidx} className="text-[16px] text-slate-700 flex items-start gap-3">
                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-slate-900 mt-2" />
                        <div>
                          <FormattedText content={p.title} as="strong" className="text-[16px] text-slate-950 font-bold mr-1" />
                          <FormattedText content={p.description} as="span" className="text-[16px] text-slate-600" />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Subsections Rich text */}
                {activeTab.subsections && activeTab.subsections.trim() && (
                  <FormattedText content={activeTab.subsections} className="whitespace-pre-line text-[16px] text-slate-700 leading-relaxed space-y-6 border-t border-slate-100 " />
                )}

                {/* Tab CTA Action Button */}
                {activeTab.ctaText && (
                  <div className="max-md:!mt-2">
                    <TabCtaButton tab={activeTab} />
                  </div>
                )}
              </div>

              {/* Right Column: Mockup Dashboard Image */}
              {safeImageUrl(activeTab.image) && (
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden">
                  <UniversalMediaRenderer
                    src={safeImageUrl(activeTab.image)}
                    alt={activeTab.contentTitle || 'Dashboard detail'}
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function TabCtaButton({ tab }: { tab: TabItem }) {
  const { handleClick, modalNode } = useCtaAction(
    tab.ctaUrl || '/contact-us',
    (tab.ctaFormType || '') as CtaFormType,
    tab.ctaPdfUrl
  ,
    isFormPhoneRequired(tab as any, 'ctaFormType'));

  return (
    <>
      <a
        href={tab.ctaUrl || '/contact-us'}
        onClick={tab.ctaFormType ? (e) => { e.preventDefault(); handleClick(); } : undefined}
        className="uganda-insights-cta inline-flex items-center justify-center px-6 py-3 rounded-full text-[16px] font-bold text-white bg-[#1d1b4b] hover:bg-[#151338] transition-all shadow-md shadow-[#1d1b4b]/20 cursor-pointer"
      >
        {tab.ctaText}
      </a>
      {modalNode}
    </>
  );
}

export default UgandaInsights;
