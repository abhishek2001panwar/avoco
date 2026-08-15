'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    id: 1,
    question: 'I love sustainable beauty. What formulations do you use for your hair and scalp rituals?',
    answer:
      'We partner with Davines, formulated in Parma, Italy. Their Essential Haircare and Natural Tech ranges are 100% paraben- and silicone-free, powered by high percentages of rapidly biodegradable natural ingredients and active phytoceuticals. From Amazonian Roucou OI rituals to targeted Rosemary hair-growth therapies, each treatment balances clean beauty with clinical-grade performance.',
  },
  {
    id: 2,
    question: 'What is the difference between QOD Max Prime, Cysteine, and Hair Botox treatments?',
    answer:
      'QOD Max Prime is a high-grade Brazilian protein smoothing therapy designed to eliminate intense frizz and deliver long-lasting glass-like alignment. Cysteine uses natural plant amino acids to soften curls and rebuild elasticity without altering your core hair texture. Hair Botox acts as an anti-aging deep fiber filler to restore lost bounce and seal split ends on chemically treated or brittle hair.',
  },
  {
    id: 3,
    question: 'Do you provide full-service nail couture and signature spa mani-pedis?',
    answer:
      'Yes! Our dedicated Nail Studio provides Acrylic, Gel, and Polygel extensions, 3D nail art, Chrome finishes, Cat-Eye polish, and Ombre styling. For hand and foot wellness, we offer 4-step Essential rituals, indulgent Sugar Spa flavours (Lavender Mint, Milk Honey, Mandarin Mango), 6-step Ice Cream therapy, and the 7-step Marine Sea-Algae detox pedicure.',
  },
  {
    id: 4,
    question: 'Do you offer bridal makeup, saree draping, and non-bridal party glam?',
    answer:
      'Yes. Our bespoke Makeup Studio curates customized looks for Haldi, Mehendi, Engagement, Pellikuthuru, Muhurtham, and Reception events. We also provide party makeup, thermal hair styling, and precise saree draping for weddings and intimate celebrations.',
  },
  {
    id: 5,
    question: 'I have a specific balayage or cut in mind. How does your consultation process work?',
    answer:
      'Every appointment begins with a one-on-one consultation with our Creative Directors or Senior Stylists. We analyze your hair history, density, face profile, and daily maintenance routine before recommending tailored color tones or haircut silhouettes to ensure your final style grows out seamlessly.',
  },
];

export default function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section
      id="faqs"
      className="w-full bg-[#F5EDE6] py-14 sm:py-20 lg:py-28 px-4 sm:px-8 md:px-16 lg:px-24 border-b border-[#EADCCE] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Responsive Eyebrow Subtitle */}
        <span className="font-3 text-[9px] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.3em] uppercase text-[#B45338] font-bold mb-2 sm:mb-3 block">
          Client Inquiries • Avoca Whitefield
        </span>

        {/* Responsive Main Title (font-1 Migra) */}
        <h2 className="font-1 text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#241815] font-normal tracking-tight mb-8 sm:mb-12 lg:mb-16 leading-[1.15]">
          Frequently <span className="font-1 italic">Asked Questions</span>
        </h2>

        {/* Responsive FAQ Accordion List */}
        <div className="border-t border-[#241815]/20 divide-y divide-[#241815]/20">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div key={faq.id} className="py-4.5 sm:py-6 lg:py-7">
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-start sm:items-center justify-between text-left group gap-4 sm:gap-6 cursor-pointer select-none"
                  aria-expanded={isOpen}
                >
                  {/* Question Title */}
                  <span className="font-1 text-base sm:text-xl md:text-2xl lg:text-[25px] text-[#241815] font-normal leading-snug group-hover:text-[#B45338] transition-colors pr-2">
                    {faq.question}
                  </span>

                  {/* Responsive Toggle Icon */}
                  <span className="text-[#241815] group-hover:text-[#B45338] transition-colors flex-shrink-0 mt-0.5 sm:mt-0 p-1">
                    {isOpen ? (
                      <Minus className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
                    ) : (
                      <Plus className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
                    )}
                  </span>
                </button>

                {/* Smooth Grid-Height Collapsible Content */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 pt-3 sm:pt-4' : 'grid-rows-[0fr] opacity-0 pt-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="font-2 text-xs sm:text-sm md:text-[15px] text-[#73615C] font-light leading-relaxed max-w-4xl pr-2 sm:pr-8">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}