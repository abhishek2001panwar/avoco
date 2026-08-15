'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronDown, Sparkles } from 'lucide-react';

interface AccordionItem {
  id: string;
  title: string;
  items: {
    name: string;
    description?: string;
  }[];
}

const ACCORDION_DATA: AccordionItem[] = [
  {
    id: 'haircut',
    title: 'Haircut & Styling',
    items: [
      {
        name: 'Creative Director Haircut',
        description: 'Bespoke consultation analyzing face shape, texture, and silhouette, finished with a tailored wash & blowdry.',
      },
      {
        name: 'Senior Hairstylist Haircut',
        description: 'Precision cut customized to your daily routine, personal vibe, and natural hair movement.',
      },
      {
        name: 'Beard Trimming & Contouring',
        description: 'Clean edge definition, mustache shaping, and tailored beard grooming.',
      },
      {
        name: 'Wash & Blastdry',
        description: 'Scalp cleansing with Italian botanical care followed by a high-speed thermal blastdry.',
      },
      {
        name: 'Thermal Styling',
        description: 'Signature Straight Blow-dry, In or Out Curls, Precision Ironing, and Textured Tongs.',
      },
    ],
  },
  {
    id: 'color',
    title: 'Hair Colour & Highlights',
    items: [
      {
        name: 'French Balayage',
        description: 'Hand-painted sun-kissed dimension with seamless gradients and customized gloss toner.',
      },
      {
        name: 'Full Highlights & Dimension',
        description: 'Precision foil placement creating multi-tonal depth and radiant contrast.',
      },
      {
        name: 'Global Hair Colour',
        description: 'Rich, even head-to-toe color transformation infused with protective shine complexes.',
      },
      {
        name: 'Root Touchup',
        description: 'Seamless grey coverage and color regrowth matching.',
      },
    ],
  },
  {
    id: 'texture',
    title: 'Advanced Texture Treatments',
    items: [
      {
        name: 'QOD Max Prime Treatment',
        description: 'Advanced Brazilian protein alignment delivering ultimate frizz control and sleek glass hair.',
      },
      {
        name: 'Cysteine Hair Treatment',
        description: 'Natural amino-acid protein restructuring to soften curl patterns and eliminate dryness.',
      },
      {
        name: 'Kerafusion Treatment',
        description: 'Intense keratin infusion that seals the cuticle against humidity and frizz.',
      },
      {
        name: 'Hair Botox Therapy',
        description: 'Anti-aging hair fiber filler that restores lost elasticity and repairs brittle strands.',
      },
    ],
  },
  {
    id: 'davines',
    title: 'Davines Scalp Spa & Rituals',
    items: [
      {
        name: 'Essential Haircare (Minu / Nounou / Momo / Love / Volu)',
        description: 'Paraben & silicone-free sustainable Italian care for colored, damaged, dry, coarse, or fine hair.',
      },
      {
        name: 'The Circle Chronicles Multi-Masking',
        description: 'Targeted scalp & strand masks: Quick Fix, Spotlight Shine, Renaissance Repair, Purity Detox, or Wake Up Energy.',
      },
      {
        name: 'OI Absolute Beautifying & Hydrating',
        description: 'Infused with Amazonian Roucou Oil to control extreme frizz, provide UV protection, and add intense shine.',
      },
      {
        name: 'Natural Tech Advanced Phytoceuticals',
        description: 'Targeted botanical clinical care: Energizing Caffeine (hair fall), Nourishing Grape (dry scalp), Purifying Dandelion (dandruff), Calming Blueberry (itchy scalp), and Artichoke Detox.',
      },
    ],
  },
];

export default function HairServicesAccordion() {
  const [openId, setOpenId] = useState<string | null>('haircut');

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const whatsappUrl =
    "https://wa.me/919187537735?text=Hi%20Avoca%20Whitefield,%20I'd%20like%20to%20book%20a%20Hair%20Appointment";

  return (
    <section id="services" className="w-full bg-[#FDF8F5] py-20 lg:py-28 px-6 lg:px-12 border-b border-[#EADCCE]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* 1. Left Column: Title + Accordion List + Booking CTA */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            
            {/* Title (font-1 Migra) */}
            <h2 className="font-1 text-4xl sm:text-5xl lg:text-6xl text-[#241815] font-normal leading-[1.15] mb-6">
              Your <span className="font-1 italic">best hair</span> is waiting.
            </h2>

            {/* Eyebrow Link */}
            <div className="mb-8">
              <span className="font-3 text-[10px] tracking-[0.25em] uppercase text-[#73615C] font-semibold border-b border-[#73615C] pb-0.5">
                VIEW OUR HAIR SERVICES
              </span>
            </div>

            {/* Accordion Menu */}
            <div className="border-t border-[#EADCCE] divide-y divide-[#EADCCE]">
              {ACCORDION_DATA.map((section) => {
                const isOpen = openId === section.id;

                return (
                  <div key={section.id} className="py-4">
                    <button
                      onClick={() => toggleAccordion(section.id)}
                      className="w-full flex items-center justify-between text-left group py-1 cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="font-1 text-2xl sm:text-3xl text-[#241815] group-hover:text-[#B45338] transition-colors">
                        {section.title}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#241815] transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#B45338]' : ''
                        }`}
                      />
                    </button>

                    {/* Collapsible Content */}
                    <div
                      className={`overflow-hidden transition-all duration-400 ease-in-out ${
                        isOpen ? 'max-h-[550px] opacity-100 pt-4 pb-2' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="space-y-4 pl-1 pr-2">
                        {section.items.map((item, idx) => (
                          <div key={idx} className="border-b border-dashed border-[#EADCCE]/80 pb-3">
                            <h4 className="font-2 text-sm sm:text-[15px] text-[#241815] font-semibold">
                              {item.name}
                            </h4>
                            {item.description && (
                              <p className="font-2 text-xs sm:text-[13px] text-[#73615C] font-light mt-1 leading-relaxed">
                                {item.description}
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

          {/* Bottom Note & Black Rectangular Button */}
          <div className="mt-12 pt-6">
            <p className="font-2 text-[11px] sm:text-xs text-[#73615C] font-light mb-6">
              Please click the link below to book your next service or call us at{' '}
              <a href="tel:+919187537735" className="text-[#241815] font-medium underline hover:text-[#B45338]">
                +91 91875 37735
              </a>{' '}
              if you have any questions.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-3 inline-block px-10 py-4.5 bg-[#241815] text-white text-[11px] font-bold tracking-[0.22em] uppercase hover:bg-[#B45338] transition-colors duration-300 shadow-sm text-center"
            >
              BOOK YOUR APPOINTMENT
            </a>
          </div>

        </div>

        {/* 2. Right Column: Vibrant Salon Showcase */}
        <div className="lg:col-span-6 w-full h-[520px] sm:h-[620px] lg:h-[740px] relative rounded-none overflow-hidden group shadow-md border border-[#EADCCE]">
          
          <Image
            src="https://robpeetoom.com/cdn/shop/files/Glossabsolu_Robpeetoom_APR253645.jpg?v=1770197154&width=1024"
            alt="Avoca Salon Dynamic Color & Styling Station"
            fill
            priority
            className="object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-[1.02] contrast-[1.05]"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />

          {/* Warm Terracotta Glow */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#241815]/70 via-transparent to-[#B45338]/15 pointer-events-none"></div>

          {/* Floating Aesthetic Badge */}
          <div className="absolute bottom-6 left-6 right-6 z-10 p-4 bg-white/90 backdrop-blur-md border border-white/60 shadow-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#B45338] text-white flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <p className="font-3 text-[11px] uppercase tracking-wider text-[#241815] font-bold">
                  Davines Scalp Bar & Studio
                </p>
                <p className="font-2 text-[11px] text-[#73615C] font-light">
                  Bespoke Balayage & Botanical Care
                </p>
              </div>
            </div>
            <span className="font-3 text-[10px] uppercase tracking-widest text-[#B45338] font-semibold hidden sm:inline-block">
              Whitefield
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}