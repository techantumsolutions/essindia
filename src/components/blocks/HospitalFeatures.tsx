import { UniversalMediaRenderer } from '@/components/ui/UniversalMediaRenderer';
import React from 'react';
import { FormattedText } from '@/components/ui/FormattedText';

interface FeaturePoint {
  label: string;
}

interface HospitalFeaturesContent {
  heading?: string;
  headingColor?: string;
  description?: string;
  features?: FeaturePoint[];
  image1?: string;
  image2?: string;
  image3?: string;
}

interface HospitalFeaturesProps {
  content?: HospitalFeaturesContent;
}

export function HospitalFeatures({ content }: HospitalFeaturesProps) {
  const heading = content?.heading || "Salient Features of\nebizframeRx HMS";
  const description = content?.description || "ebizframeRx HMS is a comprehensive workflow management software tailored to streamline hospital operations, improve profitability, and enhance patient care delivery with automated, responsive, and data-driven solutions.";

  const defaultFeatures = [
    { label: "High Performance & Scalability" },
    { label: "User friendly administration" },
    { label: "Portable across a variety of platforms" },
    { label: "Auto logging of transactions" },
    { label: "Seamless integration with financial HIS" },
    { label: "Comprehensive connectivity" },
    { label: "HIPAA and HL7 compliant" }
  ];

  const features = content?.features || defaultFeatures;
  let image1 = content?.image1 || "/Hospital Management/image 54.png";
  if (image1 === "/Hospital Management/Frame 269.png") {
    image1 = "/Hospital Management/image 54.png";
  }
  const image2 = content?.image2 || "/Hospital Management/image 69.png";
  const image3 = content?.image3 || "/Hospital Management/image 70.png";

  return (
    <section className="py-12 px-6 border-t border-b bg-white">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row items-stretch gap-12 lg:gap-20">

          {/* Left Text & Features */}
          <div className="lg:w-1/2 w-full">
            <FormattedText
              content={heading}
              as="h2"
              className="text-3xl md:text-4xl font-bold text-[#2a2d7c] mb-6 whitespace-pre-line"
              style={content?.headingColor ? { color: content.headingColor } : undefined}
            />
            <FormattedText
              content={description}
              className="text-gray-500 text-sm md:text-base leading-relaxed mb-10 max-w-lg"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className="bg-white border-2 border-[#2a2d7c]/30 text-[#2a2d7c] font-bold text-sm px-6 py-4 rounded-2xl shadow-sm hover:shadow-md hover:border-[#2a2d7c]/60 transition-all flex items-center justify-start text-left"
                >
                  <FormattedText content={feature.label} />
                </div>
              ))}
            </div>
          </div>

          {/* Right Image Composition */}
          <div className="lg:w-1/2 w-full">
            <div className="flex flex-col gap-4 w-full h-full">
              {/* Top Image */}
              <div className="relative w-full flex-1 min-h-[250px] rounded-3xl overflow-hidden shadow-lg border border-gray-100">
                <UniversalMediaRenderer src={image1} alt="Feature highlight 1" fill className="object-cover" />
              </div>
              
              {/* Bottom Row */}
              <div className="flex gap-4 w-full h-48 lg:h-64">
                <div className="relative w-1/2 h-full rounded-3xl overflow-hidden shadow-lg border border-gray-100">
                  <UniversalMediaRenderer src={image2} alt="Feature highlight 2" fill className="object-cover" />
                </div>
                <div className="relative w-1/2 h-full rounded-3xl overflow-hidden shadow-lg border border-gray-100">
                  <UniversalMediaRenderer src={image3} alt="Feature highlight 3" fill className="object-cover" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
