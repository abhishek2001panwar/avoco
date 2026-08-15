'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';

interface AccordionItem {
  id: string;
  title: string;
  items: {
    name: string;
    desc?: string;
  }[];
}

const SERVICES_DATA: AccordionItem[] = [
  {
    id: 'drybar',
    title: 'Luxury Dry Bar & Styling',
    items: [
      {
        name: 'Signature Blow-dry (Straight / In or Out Curls)',
        desc: 'Voluminous bouncy finish or high-gloss straight blowout tailored to your occasion.',
      },
      {
        name: 'Wash & Blastdry',
        desc: 'Scalp cleansing with Italian botanical care followed by a fast high-speed blastdry.',
      },
      {
        name: 'Thermal Ironing & Textured Tongs',
        desc: 'Precision sleek flat iron finish or glamorous defined waves.',
      },
    ],
  },
  {
    id: 'brows',
    title: 'Brows & Precision Threading',
    items: [
      {
        name: 'Eyebrow Shaping & Contouring',
        desc: 'High-precision facial threading tailored to frame your eyes and bone structure.',
      },
      {
        name: 'Upper Lip & Chin Threading',
        desc: 'Gentle, fast, and smooth facial hair removal.',
      },
      {
        name: 'Forehead & Side Locks',
        desc: 'Clean hairline contouring and refined cheek framing.',
      },
    ],
  },
  {
    id: 'skin',
    title: 'Prestige Facials & Skin Glow',
    items: [
      {
        name: 'Casmara 24K Gold Brightening Facial',
        desc: 'Multi-vitamin formula with 24-carat gold peel-off mask restoring immediate youthful radiance.',
      },
      {
        name: 'Casmara Pure Oxygen Purifying Facial',
        desc: 'Triples cellular oxygenation and deeply purifies congested, stressed skin.',
      },
      {
        name: 'O3+ White Brightening & Seaweed Rituals',
        desc: 'Marine algae and antioxidant-rich infusions that even tone and boost hydration.',
      },
      {
        name: 'Basic Skin Cleanup',
        desc: 'Deep extraction and pore cleansing to restore natural skin texture.',
      },
    ],
  },
  {
    id: 'waxing',
    title: 'Gentle Face & Body Waxing',
    items: [
      {
        name: 'Facial Waxing (Full Face / Jawline / Side Locks)',
        desc: 'Ultra-gentle peel wax suited for sensitive skin, leaving a velvet-soft finish.',
      },
      {
        name: 'Full Body, Arms & Legs Waxing',
        desc: 'Silky smooth exfoliation paired with soothing post-wax hydration.',
      },
      {
        name: 'Brazilian & Bikini Contour',
        desc: 'Hygienic, comfortable, and meticulous private care.',
      },
    ],
  },
];

export default function DryBarAndBrows() {
  const [openId, setOpenId] = useState<string | null>('drybar');

  const toggleSection = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const whatsappUrl =
    "https://wa.me/919187537735?text=Hi%20Avoca%20Whitefield,%20I'd%20like%20to%20book%20Brow,%20Dry%20Bar%20or%20Skin%20Services";

  return (
    <section className="relative w-full bg-[#F5EDE6] pt-8 sm:pt-12 md:pt-16 pb-14 sm:pb-20 md:pb-28 overflow-hidden border-b border-[#EADCCE]">
      
      {/* Inline styles for seamless infinite marquee across all devices */}
      <style jsx>{`
        @keyframes customMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: customMarquee 24s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* 1. Infinite Moving Banner */}
      <div className="relative w-full mb-8 sm:mb-12 md:mb-16 overflow-hidden select-none">
        <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-24 md:w-44 bg-gradient-to-r from-[#F5EDE6] via-[#F5EDE6]/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-24 md:w-44 bg-gradient-to-l from-[#F5EDE6] via-[#F5EDE6]/80 to-transparent z-10 pointer-events-none" />

        <div className="marquee-track">
          {[1, 2, 3, 4].map((idx) => (
            <div key={idx} className="flex items-center flex-shrink-0">
              <span className="font-1 text-2xl sm:text-4xl md:text-6xl lg:text-[72px] font-normal text-[#241815] tracking-tight leading-none opacity-90 px-4 sm:px-8">
                Now offering Brow, Dry Bar & Skin Services
              </span>
              <span className="text-[#B45338] text-base sm:text-2xl md:text-3xl font-1 italic px-2 sm:px-4">
                •
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Responsive 2-Column Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-stretch">
          
          {/* LEFT COLUMN: Accordion Card */}
          <div className="w-full flex">
            <div className="bg-[#FDF8F5] p-5 sm:p-8 lg:p-10 xl:p-12 shadow-xl border border-[#EADCCE] w-full flex flex-col justify-between">
              <div>
                {/* Eyebrow Header */}
                <div className="text-center mb-5 sm:mb-6">
                  <span className="font-3 text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.25em] uppercase text-[#73615C] font-semibold border-b border-[#73615C] pb-0.5 inline-block">
                    VIEW OUR BROW & DRY BAR SERVICES
                  </span>
                </div>

                {/* Accordion List */}
                <div className="border-t border-[#EADCCE] divide-y divide-[#EADCCE]">
                  {SERVICES_DATA.map((section) => {
                    const isOpen = openId === section.id;

                    return (
                      <div key={section.id} className="py-3 sm:py-3.5">
                        <button
                          onClick={() => toggleSection(section.id)}
                          className="w-full flex items-center justify-between text-left group py-1.5 cursor-pointer focus:outline-none"
                          aria-expanded={isOpen}
                        >
                          <span className="font-1 text-xl sm:text-2xl lg:text-[26px] text-[#241815] group-hover:text-[#B45338] transition-colors pr-2">
                            {section.title}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 sm:w-5 sm:h-5 text-[#241815] flex-shrink-0 transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-[#B45338]' : ''
                            }`}
                          />
                        </button>

                        <div
                          className={`overflow-hidden transition-all duration-300 ease-in-out ${
                            isOpen ? 'max-h-[500px] opacity-100 pt-3 pb-1' : 'max-h-0 opacity-0'
                          }`}
                        >
                          <div className="space-y-3 pl-1 pr-1 sm:pr-2">
                            {section.items.map((item, iIdx) => (
                              <div key={iIdx} className="border-b border-dashed border-[#EADCCE]/80 pb-2.5">
                                <h4 className="font-2 text-xs sm:text-sm text-[#241815] font-semibold">
                                  {item.name}
                                </h4>
                                {item.desc && (
                                  <p className="font-2 text-[11px] sm:text-xs text-[#73615C] font-light mt-0.5 leading-relaxed">
                                    {item.desc}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-6 sm:mt-8 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-3 block w-full text-center py-3.5 sm:py-4 bg-[#241815] text-white text-[10px] sm:text-[11px] font-bold tracking-[0.25em] uppercase hover:bg-[#B45338] transition-colors duration-300 shadow-md active:scale-[0.99]"
                >
                  BOOK NOW
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Image Showcase */}
          <div className="w-full relative overflow-hidden shadow-xl border border-[#EADCCE] group bg-[#EADCCE] aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-full min-h-[280px] sm:min-h-[380px]">
            <Image
              src="https://robpeetoom.com/cdn/shop/files/2024_RPDH_lowres41-Edit.jpg?v=1732882142&width=1024"
              alt="Avoca Wash Basin Lounge and Botanical Wall"
              fill
              priority
              className="object-cover object-[center_35%] group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#241815]/30 via-transparent to-transparent pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}