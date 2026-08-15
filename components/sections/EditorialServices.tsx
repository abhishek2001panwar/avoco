'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

interface ServiceItem {
  id: string;
  name: string;
  category: string;
  badge?: 'TRENDING' | 'SIGNATURE' | 'POPULAR';
  imageSrc: string;
  imageAlt: string;
  desc: string;
}

const CATEGORIES = [
  { id: 'hair', label: 'Hair' },
  { id: 'nails', label: 'Nails & Mani-Pedi' },
  { id: 'skin', label: 'Skin & Facials' },
  { id: 'body', label: 'Massages & Exfoliation' },
  { id: 'bridal', label: 'Bridal & Makeup' },
];

const SERVICES: ServiceItem[] = [
  // ---------------- 1. HAIR ----------------
  {
    id: 'hair-1',
    category: 'hair',
    name: 'Creative Director Haircut',
    badge: 'POPULAR',
    imageSrc: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Avoca Creative Director Precision Haircut',
    desc: 'Consultation analyzing face shape and texture, customized cut, wash & blowdry finish.',
  },
  {
    id: 'hair-2',
    category: 'hair',
    name: 'French Balayage',
    badge: 'TRENDING',
    imageSrc: 'https://robpeetoom.com/cdn/shop/files/SIGNATUREBLOWOUT-Screenshot_2024-04-17_at_13.18.30.png?v=1713352751&width=640',
    imageAlt: 'Seamless Sun-Kissed French Balayage',
    desc: 'Hand-painted dimensional blending with custom gloss toner and long-lasting shine lock.',
  },
  {
    id: 'hair-3',
    category: 'hair',
    name: 'Davines Scalp & Hair Spa',
    badge: 'SIGNATURE',
    imageSrc: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Davines Italian Botanical Scalp Ritual',
    desc: 'Natural Tech & Essential phytoceuticals for scalp longevity, hair thinning, and deep repair.',
  },
  {
    id: 'hair-4',
    category: 'hair',
    name: 'QOD Max Prime Smoothing',
    badge: 'TRENDING',
    imageSrc: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'QOD Max Prime Brazilian Smoothing',
    desc: 'Brazilian protein alignment therapy delivering total frizz elimination and mirror-like glass hair.',
  },

  // ---------------- 2. NAILS & MANI-PEDI ----------------
  {
    id: 'nail-1',
    category: 'nails',
    name: 'Polygel & Acrylic Nail Extensions',
    badge: 'TRENDING',
    imageSrc: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Avoca Custom 3D Nail Art & Chrome Extensions',
    desc: 'Bespoke Acrylic, Gel, Chrome, Ombre, Reflective Glitter, Diamond Cat Eye & 3D Nail Art.',
  },
  {
    id: 'nail-2',
    category: 'nails',
    name: '7-Step Marine Sea-Algae Mani-Pedi',
    badge: 'SIGNATURE',
    imageSrc: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'World First Marine Sea-Algae Pedicure',
    desc: 'Purifying crystal soak, Dead Sea mineral salts, ocean exfoliating scrub, marine sea pack & serum.',
  },
  {
    id: 'nail-3',
    category: 'nails',
    name: 'Sugar Spa Pedicure',
    badge: 'POPULAR',
    imageSrc: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Sugar Scrub Emulsifying Foot Spa',
    desc: 'Sugar crystals emulsify into essential oils: Lavender Mint, Milk & Honey, or Mandarin Mango.',
  },
  {
    id: 'nail-4',
    category: 'nails',
    name: 'Ice-Cream 6-Step Spa',
    imageSrc: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Ice-Cream Playful Softening Mani-Pedi',
    desc: 'Playful 6-step softening therapy: salt, cleanser, mallow, scrub, mask, and rich hydrating cream.',
  },

  // ---------------- 3. SKIN & FACIALS ----------------
  {
    id: 'skin-1',
    category: 'skin',
    name: 'Casmara 24K Gold Brightening Facial',
    badge: 'SIGNATURE',
    imageSrc: 'https://images.unsplash.com/photo-1512290900672-1f02a0a8ffb2?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Casmara 24 Carat Gold Brightening Facial',
    desc: 'Multi-vitamin formula with 24-carat gold peel-off mask restoring immediate youth and luminosity.',
  },
  {
    id: 'skin-2',
    category: 'skin',
    name: 'Casmara Pure Oxygen Purifying Facial',
    badge: 'TRENDING',
    imageSrc: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Cellular Pure Oxygen Face Detox',
    desc: 'Triples cell activity and oxygenation, deeply purifying congested and pollution-stressed skin.',
  },
  {
    id: 'skin-3',
    category: 'skin',
    name: 'Casmara Ocean Miracle Anti-Aging',
    imageSrc: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Eco-natural Marine Collagen Anti-Aging Ritual',
    desc: 'Eco-natural marine active ingredients stimulating collagen and elastin synthesis for firm, lifted skin.',
  },
  {
    id: 'skin-4',
    category: 'skin',
    name: 'O3+ White Brightening & Seaweed Ritual',
    badge: 'POPULAR',
    imageSrc: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'O3 Plus Marine Antioxidant Skin Brightening',
    desc: 'Marine algae and antioxidant-rich infusions that even skin tone, detoxify, and restore moisture.',
  },

  // ---------------- 4. MASSAGES & EXFOLIATION ----------------
  {
    id: 'body-1',
    category: 'body',
    name: 'Rosemary Oil Scalp Massage',
    badge: 'TRENDING',
    imageSrc: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Stimulating Rosemary Essential Oil Scalp Therapy',
    desc: 'Targeted hair-fall reduction and microcirculation therapy with pure stimulating rosemary essential oil.',
  },
  {
    id: 'body-2',
    category: 'body',
    name: 'Lavender Oil Sleep Therapy Massage',
    badge: 'POPULAR',
    imageSrc: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Relaxing Lavender Head, Neck & Shoulder Massage',
    desc: 'Pure soothing lavender essential oil massage untying tight knots across head, neck, and shoulders.',
  },
  {
    id: 'body-3',
    category: 'body',
    name: 'Shimmer Than A Highlighter Polishing',
    badge: 'SIGNATURE',
    imageSrc: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Full Body Exfoliation and Polishing',
    desc: 'Full body deep cleansing and crystal exfoliation especially recommended for radiant bridal skin.',
  },
  {
    id: 'body-4',
    category: 'body',
    name: 'Back Stunner De-Tan Therapy',
    imageSrc: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Sugar Scrub and Back De-Tan Pack',
    desc: 'De-tanning mask paired with an emulsifying sugar scrub to renew dry, dull back skin.',
  },

  // ---------------- 5. BRIDAL & MAKEUP ----------------
  {
    id: 'bridal-1',
    category: 'bridal',
    name: 'Engagement, Wedding & Reception Look',
    badge: 'SIGNATURE',
    imageSrc: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Avoca Bespoke Bridal Makeup & Hair Artistry',
    desc: 'Thoughtfully curated bridal artistry with luxury HD formulations, hair extensions, and timeless detailing.',
  },
  {
    id: 'bridal-2',
    category: 'bridal',
    name: 'Haldi & Mehendi Looks',
    badge: 'TRENDING',
    imageSrc: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Fresh Dewy Haldi and Long-Wear Mehendi Glam',
    desc: 'Fresh, radiant, and minimal soft-glam designed to glow through long celebrations and turmeric.',
  },
  {
    id: 'bridal-3',
    category: 'bridal',
    name: 'Saree Draping & Hair Styling',
    imageSrc: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Precision Silk Saree Draping and Party Hair',
    desc: 'Precision silk pleating, secure draping, and tailored thermal hair styling.',
  },
  {
    id: 'bridal-4',
    category: 'bridal',
    name: 'Makeup & Hair Styling (Non-Bridal)',
    badge: 'POPULAR',
    imageSrc: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Tailored Non-Bridal Occasion Makeup',
    desc: 'Complete evening glam experience customized to your outfit, skin profile, and party vibe.',
  },
];

export default function EditorialServices() {
  const [activeTab, setActiveTab] = useState('hair');

  const filteredServices = SERVICES.filter((s) => s.category === activeTab);

  return (
    <section
      id="services-grid"
      className="w-full bg-[#FDF8F5] py-10 px-4 sm:px-8 md:px-12 lg:px-16 border-b border-[#EADCCE] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Responsive Section Header */}
        <div className="mb-6 sm:mb-10 lg:mb-12 text-left">
          <span className="font-3 text-[9px] sm:text-[10px] md:text-xs tracking-[0.25em] sm:tracking-[0.3em] uppercase text-[#B45338] font-bold block mb-1.5 sm:mb-2">
            A Bespoke Salon Experience • Siddapura, Whitefield
          </span>
          <h2 className="font-1 text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#241815] font-normal tracking-tight">
            Services
          </h2>
        </div>

        {/* Mobile Swipeable Tab Bar */}
        <div className="relative w-full border-b border-[#EADCCE] pb-2 sm:pb-3 mb-8 sm:mb-10">
          <div className="flex items-center gap-4 sm:gap-8 md:gap-10 overflow-x-auto overflow-y-hidden scrollbar-none touch-pan-x scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0">
            {CATEGORIES.map((cat) => {
              const isActive = activeTab === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`font-2 text-xs sm:text-sm md:text-base transition-all duration-300 relative pb-2 sm:pb-3 whitespace-nowrap cursor-pointer flex-shrink-0 ${
                    isActive
                      ? 'text-[#241815] font-medium'
                      : 'text-[#73615C] hover:text-[#241815] font-light'
                  }`}
                >
                  {cat.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B45338] animate-in fade-in duration-300" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fluid Responsive Grid (1 col mobile, 2 col tablet, 4 col desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
          {filteredServices.map((item) => {
            const bookingUrl = `https://wa.me/919187537735?text=Hi%20Avoca%20Whitefield,%20I'd%20like%20to%20inquire%20about%20${encodeURIComponent(
              item.name
            )}`;

            return (
              <a
                key={item.id}
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col cursor-pointer bg-white/40 sm:bg-transparent p-3 sm:p-0 rounded-none sm:rounded-none border border-[#EADCCE]/60 sm:border-none shadow-xs sm:shadow-none transition-all duration-300 hover:-translate-y-0.5"
              >
                {/* Image Container with Badge */}
                <div className="relative aspect-[4/3] sm:aspect-square w-full overflow-hidden bg-[#F5EDE6] border border-[#EADCCE]">
                  
                  {/* Badge */}
                  {item.badge && (
                    <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10 bg-white/95 backdrop-blur-sm px-2 sm:px-2.5 py-0.5 sm:py-1 text-[8px] sm:text-[9px] font-bold tracking-widest uppercase font-3 text-[#241815] shadow-xs">
                      {item.badge}
                    </div>
                  )}

                  {/* Photo */}
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-[0.98]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />

                  {/* Hover Arrow Icon */}
                  <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 text-[#241815] flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 shadow-md">
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B45338]" />
                  </div>
                </div>

                {/* Details */}
                <div className="mt-3 sm:mt-4 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-1 text-base sm:text-lg md:text-xl text-[#241815] group-hover:text-[#B45338] transition-colors leading-snug">
                      {item.name}
                    </h3>
                    <p className="font-2 text-[11px] sm:text-xs text-[#73615C] font-light mt-1 line-clamp-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Responsive Bottom Consultation CTA */}
        <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-[#EADCCE] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-2 text-xs sm:text-sm text-[#73615C] font-light text-center sm:text-left max-w-xl">
            Looking for a customized hair transformation, bridal package, or private scalp therapy?
          </p>
          <a
            href="https://wa.me/919187537735?text=Hi%20Avoca%20Whitefield,%20I'd%20like%20a%20Full%20Custom%20Consultation"
            target="_blank"
            rel="noopener noreferrer"
            className="font-3 w-full sm:w-auto text-center px-6 sm:px-8 py-3 sm:py-3.5 bg-[#241815] text-white text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-[#B45338] transition-colors duration-300 shadow-sm whitespace-nowrap"
          >
            CONSULT OUR DIRECTORS
          </a>
        </div>

      </div>
    </section>
  );
}