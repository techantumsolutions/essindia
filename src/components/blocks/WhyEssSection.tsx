'use client';

import { motion } from 'framer-motion';
import { TextReveal } from '@/components/animations/TextReveal';
import { MotionSection, StaggerContainer } from '@/components/animations/MotionSection';
import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';

interface Point {
  title: string;
  description: string;
}

interface WhyEssContent {
  title?: string;
  titleColor?: string;
  description?: string;
  image1?: string;
  image2?: string;
  image3?: string;
  points?: Point[];
}

interface WhyEssSectionProps {
  content?: WhyEssContent;
}

const defaultPoints = [
  {
    title: 'INDUSTRY EXPERTS',
    description: 'We bring deep knowledge of how industries work, so every solution fit actual operations.',
  },
  {
    title: 'AI-DRIVEN TRANSFORMATION',
    description: 'We support businesses with intelligent solutions to adapt, scale, and stay ready for what comes next.',
  },
  {
    title: 'OUTCOME- FOCUSED APPROACH',
    description: "We don't just implement technology; we deliver proven results.",
  },
  {
    title: 'GLOBAL REACH',
    description: 'We bring experience across geographies and adapt it to your business needs.',
  },
];

export function WhyEssSection({ content }: WhyEssSectionProps) {
  const heading = content?.title || "Why ESS?";
  const subheading = content?.description || "We pioneer groundbreaking innovations while our competitors struggle to keep pace.";
  const image1 = content?.image1 || "/why-ess-main.png";
  const image2 = content?.image2 || "/why-ess-revenue.png";
  const image3 = content?.image3 || "/why-ess-stats.png";
  const points = (content as any)?.reasons || content?.points || defaultPoints;

  return (
    <section className="py-14 bg-[#F8F9FA] overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">

        {/* Header */}
        <div className="text-center mb-8 md:mb-16 lg:mb-20 max-w-3xl mx-auto">
          <TextReveal
            as="h2"
            text={heading}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight justify-center"
            style={content?.titleColor ? { color: content.titleColor } : undefined}
          />
          <MotionSection variant="fadeUp" delay={0.4}>
            <p className="text-lg md:text-xl text-slate-500 leading-relaxed font-light">
              {subheading}
            </p>
          </MotionSection>
        </div>

        {/* Content Split */}
        <div className="flex flex-col lg:flex-row gap-6 md:gap-8 lg:gap-8 items-start lg:items-center">

          {/* Left Side - Image Composition */}
          <div className="w-full lg:w-1/2 relative flex justify-center mt-2 md:mt-6 lg:mt-0 lg:self-center">
            <MotionSection variant="scaleIn" className="relative w-full max-w-[500px] pb-0 md:pb-0 lg:pb-32">
              {/* Main Top Image Container with Fixed Height & Object Cover */}
              <div className="w-full h-[280px] sm:h-[320px] md:h-[350px] rounded-[32px] overflow-hidden shadow-[0_32px_64px_-12px_rgba(0,0,0,0.15)] bg-slate-100 border border-slate-200/60">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full"
                >
                  <UniversalMediaRenderer
                    src={image1}
                    alt="ESS Platform Interface"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>

              {/* Bottom Images - In-flow with gap on mobile & tablet, absolute floating on desktop */}
              <div className="flex justify-between w-full mt-5 md:mt-6 lg:mt-0 lg:contents">
                {image2 && (
                  <motion.div
                    initial={{ opacity: 0, x: -30, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    animate={{ y: [0, -6, 0] }}
                    viewport={{ once: true }}
                    className="relative lg:absolute lg:left-0 lg:-bottom-10 w-[48%] h-[120px] sm:h-[140px] md:h-[150px] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.12)] z-10 bg-white border border-slate-100/80"
                  >
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full"
                    >
                      <UniversalMediaRenderer
                        src={image2}
                        alt="Revenue Chart"
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </motion.div>
                )}

                {image3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 30, y: 50 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    animate={{ y: [0, 6, 0] }}
                    viewport={{ once: true }}
                    className="relative lg:absolute lg:right-0 lg:-bottom-10 w-[48%] h-[120px] sm:h-[140px] md:h-[150px] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.12)] z-10 bg-white border border-slate-100/80"
                  >
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full"
                    >
                      <UniversalMediaRenderer
                        src={image3}
                        alt="Statistics Chart"
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </motion.div>
                )}
              </div>
            </MotionSection>
          </div>

          {/* Right Side - Cards List */}
          <StaggerContainer className="w-full lg:w-1/2 flex flex-col justify-center gap-6 lg:pl-16 mt-0 lg:mt-0">
            {points.map((point: Point, index: number) => (
              <motion.div
                key={index}
                variants={{
                  initial: { opacity: 0, x: 50, filter: 'blur(10px)' },
                  animate: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
                }}
                whileHover={{ x: 10, transition: { duration: 0.3 } }}
                className="bg-white rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-100 hover:border-purple-200 transition-all duration-300 group cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-[#4B2A63] mt-2 group-hover:scale-150 transition-transform duration-300" />
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-[#4B2A63] mb-3 tracking-wide uppercase text-[15px]">
                      {point.title}
                    </h3>
                    <p className="text-[14px] text-slate-500 leading-relaxed font-normal">
                      {point.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </StaggerContainer>

        </div>
      </div>
    </section>
  );
}
