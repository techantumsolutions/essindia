'use client';

import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { type CaseStudyPost } from '@/lib/case-studies-data';
import { useInternalNavigate } from '@/hooks/useInternalNavigate';
import { HeroTitle } from '@/components/ui/HeroTitle';
import { FormattedText } from '@/components/ui/FormattedText';

interface CaseStudyDetailSectionProps {
  content?: any;
}

export function CaseStudyDetailSection({ content }: CaseStudyDetailSectionProps) {
  const navigate = useInternalNavigate();
  // We receive content which should match the structure of CaseStudyPost
  const cs = content as CaseStudyPost;
  const [moreStories, setMoreStories] = React.useState<CaseStudyPost[]>([]);

  React.useEffect(() => {
    async function fetchMoreStories() {
      try {
        const res = await fetch('/api/case-studies');
        if (!res.ok) return;
        const data = await res.json();
        const list = Array.isArray(data) ? data : data?.caseStudies;
        if (!Array.isArray(list)) return;
        setMoreStories(
          list.filter((item: CaseStudyPost) => item.slug !== cs.slug).slice(0, 3)
        );
      } catch (err) {
        console.error('Failed to load more case studies', err);
      }
    }
    fetchMoreStories();
  }, [cs.slug]);

  const gradientFrom = cs.gradientFrom;
  const gradientVia = cs.gradientVia;
  const gradientTo = cs.gradientTo;

  const heroBg = (gradientFrom && gradientTo)
    ? (gradientVia
      ? `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientVia} 50%, ${gradientTo} 100%)`
      : `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`)
    : (cs.bgColor || 'linear-gradient(135deg, #1e2445 0%, #292048 100%)');

  return (
    <article className="bg-[#fcfdfd] min-h-screen">
      {/* 1. Hero Section */}
      <section className="relative px-6 pt-30 pb-14 overflow-hidden animate-fade-in border-b" style={{ background: heroBg }}>
        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div
                className="px-5 py-1.5 rounded-full text-sm font-semibold shadow-sm border transition-all duration-300"
                style={{
                  backgroundColor: cs.badgeBgColor || '#ffffff',
                  borderColor: cs.badgeBorderColor || '#7c3aed',
                  color: cs.badgeTextColor || '#7c3aed'
                }}
              >
                {cs.badgeText || cs.topic || cs.industry || 'Category Name'}
              </div>
              {cs.date && (
                <div
                  className="text-lg font-medium transition-colors duration-300"
                  style={{ color: cs.dateColor || '#ffffff' }}
                >
                  {cs.date}
                </div>
              )}
            </div>

            {((cs as any)?.titleGradientFrom || (cs as any)?.titleGradientTo) && (cs as any)?.enableTitleGradientAnimation !== false ? (
              <HeroTitle
                as="h1"
                title={cs.title || ''}
                gradientFrom={(cs as any)?.titleGradientFrom}
                gradientTo={(cs as any)?.titleGradientTo}
                enableAnimation={(cs as any)?.enableTitleGradientAnimation}
                className="text-4xl md:text-5xl lg:text-[52px] font-bold !leading-[1.12] !tracking-tight mb-6 text-left"
              />
            ) : (
              <h1
                className="text-4xl md:text-5xl lg:text-[52px] font-bold !leading-[1.12] !tracking-tight mb-6 transition-colors duration-300"
                style={{ color: cs.titleColor || '#ffffff' }}
              >
                {cs.title}
              </h1>
            )}

            {cs.description && (
              <FormattedText
                content={cs.description}
                className="text-base !leading-[1.6] line-clamp-4 !tracking-relaxed max-w-xl transition-colors duration-300"
                style={{ color: cs.descriptionColor || '#e2e8f0' }}
              />
            )}
          </motion.div>

          {/* Right: Floating image card (same UI as ErpHero) */}
          <div className="w-full flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full aspect-[4/3] max-w-[500px] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            >
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full h-full"
              >
                <UniversalMediaRenderer
                  src={cs.image || '/Case-studies details/right_card.png'}
                  alt={cs.title || 'Case study'}
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Overview Section */}
      <section className="py-12 px-6 bg-white border-b">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[40px] font-bold text-slate-900 mb-6">{cs.overviewTitle || 'Overview'}</h2>
          <div className="text-[#4b5563] text-[17px] leading-[1.8] space-y-6 max-w-none font-normal">
            {cs.overviewParagraphs && cs.overviewParagraphs.length > 0 ? (
              cs.overviewParagraphs.map((paragraph: string, idx: number) => (
                <FormattedText key={idx} content={paragraph} />
              ))
            ) : cs.overview ? (
              <FormattedText content={cs.overview} />
            ) : cs.overviewHtml ? (
              <FormattedText content={cs.overviewHtml} />
            ) : (
              <>
                <p>
                  The client is a well-established wholesaler and retailer of FMCG products with over 20 years of experience in the industry. What began as a small neighborhood shop has steadily evolved into a large and trusted trading business known for its strong customer relationships, reliable service, and consistent market presence. Through dedication, operational efficiency, and a deep understanding of customer needs, the company has built a solid reputation in the FMCG sector.
                </p>
                <p>
                  Over the years, the business has expanded significantly and now operates through three major branches located across Accra. This expansion reflects the company's continuous growth and increasing demand for its products within the market. By maintaining strong supplier networks and efficient distribution practices, the company has been able to serve a wide customer base ranging from retailers and supermarkets to local businesses and individual consumers.
                </p>
                <p>
                  The company supplies a wide range of essential FMCG products including rice, sugar, edible oil, detergents, and other daily-use consumer goods. Their focus on product availability, competitive pricing, and dependable delivery has helped them become a preferred partner for many customers. With decades of industry experience and a growing operational network, the company continues to strengthen its position as a leading FMCG trading business in the region.
                </p>
              </>
            )}
          </div>

          {/* Overview Images Section commented out
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {(() => {
              const validImages = (cs.overviewImages || []).filter(Boolean);
              if (validImages.length > 0) {
                return validImages.map((img: string, idx: number) => (
                  <div key={idx} className="aspect-[3/4] bg-slate-100 overflow-hidden rounded-xl">
                    <UniversalMediaRenderer src={img} alt={`Overview ${idx}`} className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500" />
                  </div>
                ));
              }
              return (
                <>
                  <div className="aspect-[3/4] bg-slate-100 overflow-hidden rounded-xl">
                    <UniversalMediaRenderer src="/Case-studies details/image 105.png" alt="Overview 1" className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500" />
                  </div>
                  <div className="aspect-[3/4] bg-slate-100 overflow-hidden rounded-xl">
                    <UniversalMediaRenderer src="/Case-studies details/image 106.png" alt="Overview 2" className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500" />
                  </div>
                  <div className="aspect-[3/4] bg-slate-100 overflow-hidden rounded-xl">
                    <UniversalMediaRenderer src="/Case-studies details/image 107.png" alt="Overview 3" className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500" />
                  </div>
                </>
              );
            })()}
          </div>
          */}
        </div>
      </section>

      {/* 3. Challenge Section */}
      <section className="py-12 px-6 bg-white border-b">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Challenge */}
          <div>
            <h2 className="text-[40px] font-bold text-slate-900 mb-6">
              {cs.challengeTitle ? (
                <FormattedText content={cs.challengeTitle} as="span" />
              ) : (
                "The Challenge"
              )}
            </h2>
            <div className="text-[#4b5563] text-[17px] leading-[1.8] space-y-6 max-w-none font-normal">
              {cs.challengeDescription ? (
                <FormattedText content={cs.challengeDescription} />
              ) : cs.challengeHtml ? (
                <FormattedText content={cs.challengeHtml} />
              ) : (
                <p>
                  They had been using locally developed software for several years. The company has grown multifold over the last few years. However, in the absence of an integrated system, they were facing a lot of difficulties in managing their operations. They felt the need to integrate their business functions with a comprehensive ERP Software solution in Ghana. One of the major challenges that the firm was facing was that there was no integration between disparate departments; they were unable to access data from multiple locations or when on the move. There was no proper control on inventory and neither were they able to generate MIS. After evaluating various options, they decided to go ahead with ebizframe because they felt that ERP System Ghana was the right solution for all their business needs.
                </p>
              )}
            </div>

            {cs.challengePoints && cs.challengePoints.length > 0 && (
              <div className="mt-8 space-y-4">
                {cs.challengePoints.map((pt: any, idx: number) => {
                  const ptTitle = typeof pt === 'string' ? pt : pt?.title;
                  const ptDesc = typeof pt === 'string' ? '' : pt?.description;
                  if (!ptTitle && !ptDesc) return null;
                  return (
                    <div key={idx} className="bg-slate-50/80 border border-slate-200/60 rounded-xl p-4">
                      {ptTitle && <FormattedText content={ptTitle} as="h4" className="font-bold text-slate-800 text-base mb-1" />}
                      {ptDesc && <FormattedText content={ptDesc} className="text-slate-600 text-sm leading-relaxed" />}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: Challenge Image */}
          <div className="relative flex justify-center lg:justify-end">
            <UniversalMediaRenderer
              src={cs.challengeImage || "/Case-studies details/image 108.png"}
              alt="Challenge"
              className="w-full h-auto max-w-[500px] object-contain drop-shadow-xl rounded-xl transition-transform duration-300 hover:scale-[1.02]"
            />
          </div>
        </div>
      </section>

      {/* 3.5 ESS Solution Choice Section */}
      <section className="py-14 px-6 bg-white border-b">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[32px] font-bold text-[#111827] mb-2">
            {cs.solutionsTitle ? (
              <FormattedText content={cs.solutionsTitle} as="span" />
            ) : (
              "ESS Solution Choice"
            )}
          </h2>
          <div className="text-slate-500 text-lg mb-8 font-normal">
            {cs.solutionsDescription ? (
              <FormattedText content={cs.solutionsDescription} />
            ) : (
              "ebizframe ERP is to be implemented for the following functions"
            )}
          </div>

          <div className="flex flex-wrap justify-center lg:justify-start gap-6">
            {(cs.solutionModules && cs.solutionModules.length > 0) ? (
              cs.solutionModules.map((mod: any, idx: number) => {
                const title = mod.name || mod.title || mod.label;
                const desc = mod.description || mod.desc;
                const icon = mod.icon || mod.iconImage || mod.image || "/Case-studies details/finance-strategy_svgrepo.com.png";
                return (
                  <div key={idx} className="w-full sm:w-auto flex-1 min-w-[220px] max-w-[320px] border border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-3 hover:shadow-lg transition-all bg-white mx-auto sm:mx-0">
                    <UniversalMediaRenderer src={icon} alt={title || 'Solution Module'} className="w-10 h-10 object-contain" />
                    {title && <FormattedText content={title} as="span" className="text-slate-900 font-bold text-base leading-snug" />}
                    {desc && <FormattedText content={desc} className="text-slate-600 text-sm leading-relaxed font-normal" />}
                  </div>
                );
              })
            ) : (
              <>
                <div className="w-full sm:w-auto flex-1 min-w-[200px] max-w-[280px] border border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-4 hover:shadow-lg transition-shadow bg-white mx-auto sm:mx-0">
                  <UniversalMediaRenderer src="/Case-studies details/finance-strategy_svgrepo.com.png" alt="Finance" className="w-10 h-10 object-contain" />
                  <span className="text-slate-700 font-medium">Finance</span>
                </div>
                <div className="w-full sm:w-auto flex-1 min-w-[200px] max-w-[280px] border border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-4 hover:shadow-lg transition-shadow bg-white mx-auto sm:mx-0">
                  <UniversalMediaRenderer src="/Case-studies details/sales--connect_1_.png" alt="Sales" className="w-10 h-10 object-contain" />
                  <span className="text-slate-700 font-medium">Sales</span>
                </div>
                <div className="w-full sm:w-auto flex-1 min-w-[200px] max-w-[280px] border border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-4 hover:shadow-lg transition-shadow bg-white mx-auto sm:mx-0">
                  <UniversalMediaRenderer src="/Case-studies details/Frame 216.png" alt="Materials Management" className="w-10 h-10 object-contain" />
                  <span className="text-slate-700 font-medium">Materials Management</span>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 4. Results Section */}
      <section className="py-14 px-6 bg-white border-b">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[40px] font-bold text-[#111827] mb-2">
            {cs.resultsTitle ? <FormattedText content={cs.resultsTitle} as="span" /> : "The Results"}
          </h2>
          <div className="prose prose-lg prose-slate max-w-none mb-10 text-slate-500 leading-relaxed font-normal">
            {cs.resultsSubtitle ? (
              <FormattedText content={cs.resultsSubtitle} />
            ) : cs.resultsHtml ? (
              <FormattedText content={cs.resultsHtml} />
            ) : (
              <p>
                The client is expecting the following benefits from ebizframe :
              </p>
            )}
          </div>

          {(cs.resultsItems && cs.resultsItems.length > 0) ? (
            <div className="max-w-4xl">
              <ul className="space-y-6">
                {cs.resultsItems.map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <UniversalMediaRenderer src="/Case-studies details/Background.png" alt="Checkmark" className="w-10 h-10 object-contain shrink-0" />
                    <FormattedText content={item} as="span" className="text-slate-600 font-medium" />
                  </motion.li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="max-w-4xl">
              <ul className="space-y-6">
                {[
                  "Integrated Solution",
                  "Financial Reporting",
                  "Tighter control and process orientation with workflow",
                  "Better visibility for top management with online user based Dashboards",
                  "Better coordination between different departments and branches"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-4">
                    <UniversalMediaRenderer src="/Case-studies details/Background.png" alt="Checkmark" className="w-10 h-10 object-contain shrink-0" />
                    <span className="text-slate-600 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* CTA Description at the bottom */}
          <div className="mt-14 max-w-7xl text-slate-600 leading-relaxed font-normal prose prose-slate">
            {cs.resultsCtaDescription ? (
              <FormattedText content={cs.resultsCtaDescription} />
            ) : (
              <p>
                For more information on how <a href="/contact-us" className="text-[#4B2A63] underline">ebizframe</a> can help you transform your business, please leave your contact details in the contact form or mail us at <br className="hidden sm:block" />
                <span className="font-bold text-[#111827]">marketing@essindia.com.</span>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 5. More Stories Section — published case studies only */}
      {moreStories.length > 0 && (
      <section className="py-14 px-6 bg-[#fcfdfd] border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl lg:text-4xl font-black text-[#1a1a1a]">More Stories</h2>
            <Button variant="outline" className="rounded-full border-slate-200 text-slate-700 hover:bg-[#4a2c5a]/5 hover:text-[#4a2c5a]" onClick={() => navigate('/case-studies')}>
              View All Stories <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {moreStories.map((moreCs, idx) => {
              const detailLink = (moreCs as any).fullPath || `/case-studies/${moreCs.slug}`;
              return (
                <motion.div
                  key={moreCs.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex flex-col group cursor-pointer bg-white border border-[#4a2c5a]/20 rounded-[24px] overflow-hidden shadow-sm hover:shadow-md transition-all p-3"
                  onClick={() => navigate(detailLink)}
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <UniversalMediaRenderer
                      src={moreCs.image}
                      alt={moreCs.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  {/* Content Body */}
                  <div className="pt-5 pb-2 px-1 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full border border-[#4a2c5a]/30 text-[10px] font-bold text-[#4a2c5a] tracking-wide">
                          {moreCs.topic || 'Category Name'}
                        </span>
                      </div>
                      <h3 className="text-[17px] font-bold text-[#1a1a1a] leading-snug group-hover:text-[#4a2c5a] transition-colors line-clamp-3">
                        {moreCs.title}
                      </h3>
                    </div>

                    {/* Footer */}
                    <div className="pt-6 flex items-center justify-between mt-auto">
                      <p className="text-[13px] text-slate-500 font-medium">{moreCs.date}</p>
                      <ArrowRight className="w-5 h-5 text-[#242A4A] transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      )}

    </article>
  );
}
