'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Play, Pause, ArrowUpRight } from 'lucide-react';

interface ServiceItem {
  id: string;
  name: string;
  category: string;
  badge?: 'TRENDING' | 'SIGNATURE' | 'POPULAR';
  videoSrc?: string;
  posterSrc: string;
  imageAlt: string;
  desc: string;
}

const CATEGORIES = [
  { id: 'hair', label: 'Hair Sculpting', count: '03' },
  { id: 'nails', label: 'Nail Couture', count: '03' },
  { id: 'skin', label: 'Skin', count: '03' },
  { id: 'body', label: 'Body Rituals', count: '03' },
 
   { id: 'beauty', label: 'Beauty Essentials', count: '03' },
];

const SERVICES: ServiceItem[] = [
  // ---------------- 1. HAIR ----------------
  {
    id: 'hair-1',
    category: 'hair',
    name: 'Creative Director Haircut',
    badge: 'POPULAR',
    videoSrc: 'https://hsrtiles.in/wp-content/uploads/2026/08/IMG_6438.MOV.mp4',
    posterSrc: '/hair1.JPG',
    imageAlt: 'Avoca Creative Director Precision Haircut',
    desc: 'Facial contour analysis, customized architecture cut, Davines wash & blowout.',
  },
  {
    id: 'hair-2',
    category: 'hair',
    name: 'French Balayage',
    badge: 'TRENDING',
    videoSrc: 'https://hsrtiles.in/wp-content/uploads/2026/08/IMG_1321.MOV.mp4',
    posterSrc: '/hair1.HEIC',
    imageAlt: 'Seamless Sun-Kissed French Balayage',
    desc: 'Freehand dimensional micro-painting with custom gloss toner and UV shine lock.',
  },
  {
    id: 'hair-3',
    category: 'hair',
    name: 'Davines Scalp & Hair Spa',
    badge: 'SIGNATURE',
    videoSrc: 'https://hsrtiles.in/wp-content/uploads/2026/08/IMG_1190.MOV.mp4',
    posterSrc: '/hair3.jpg',
    imageAlt: 'Davines Italian Botanical Scalp Ritual',
    desc: 'Italian Natural Tech phytoceuticals targeting hair longevity, density, and follicle renewal.',
  },

  // ---------------- 2. NAILS ----------------
  {
    id: 'nail-1',
    category: 'nails',
    name: 'Polygel & Chrome Extensions',
    badge: 'TRENDING',
    videoSrc: 'https://hsrtiles.in/wp-content/uploads/2026/08/IMG_0636.MOV.mp4',
    posterSrc: '/nail1.jpg',
    imageAlt: 'Avoca Custom 3D Nail Art & Chrome Extensions',
    desc: 'Sculpted Polygel, Korean Chrome, Velvet Cat Eye & precision 3D nail artistry.',
  },
  {
    id: 'nail-2',
    category: 'nails',
    name: '7-Step Marine Sea-Algae Spa',
    badge: 'SIGNATURE',
    videoSrc: 'https://hsrtiles.in/wp-content/uploads/2026/08/IMG_0556.MOV.mp4',
    posterSrc: '/nail2.jpg',
    imageAlt: 'World First Marine Sea-Algae Pedicure',
    desc: 'Crystal soak, Dead Sea mineral exfoliation, marine sea-pack and cold-pressed oil massage.',
  },
  {
    id: 'nail-3',
    category: 'nails',
    name: 'Sugar Spa Emulsifying Pedicure',
    badge: 'POPULAR',
    videoSrc: 'https://hsrtiles.in/wp-content/uploads/2026/08/IMG_0603.MOV.mp4',
    posterSrc: '/nail3.jpg',
    imageAlt: 'Sugar Scrub Emulsifying Foot Spa',
    desc: 'Sugar micro-crystals emulsifying into Mandarin Mango & Lavender pure essential oils.',
  },

  // ---------------- 3. SKIN ----------------
  {
    id: 'skin-1',
    category: 'skin',
    name: 'Casmara 24K Gold Brightening',
    badge: 'SIGNATURE',
    videoSrc: 'https://hsrtiles.in/wp-content/uploads/2026/08/IMG_9123.MOV.mp4',
    posterSrc: 'https://images.unsplash.com/photo-1512290900672-1f02a0a8ffb2?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Casmara 24 Carat Gold Brightening Facial',
    desc: 'Multi-vitamin cellular infusion with pure 24K gold peel-off mask for instant radiance.',
  },
  {
    id: 'skin-2',
    category: 'skin',
    name: 'Casmara Pure Oxygen Purifying',
    badge: 'TRENDING',
    videoSrc: 'https://hsrtiles.in/wp-content/uploads/2026/08/IMG_9260.MOV.mp4',
    posterSrc: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Cellular Pure Oxygen Face Detox',
    desc: 'Active oxygen micro-bubbles clearing environmental pollution and congested pores.',
  },
  {
    id: 'skin-3',
    category: 'skin',
    name: 'O3+ White Brightening Ritual',
    badge: 'POPULAR',
    videoSrc: 'https://hsrtiles.in/wp-content/uploads/2026/08/IMG_9134.MOV.mp4',
    posterSrc: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'O3 Plus Marine Antioxidant Skin Brightening',
    desc: 'Antioxidant marine concentrates that even skin tone, restore elasticity, and seal moisture.',
  },

  // ---------------- 4. BODY ----------------
  {
    id: 'body-1',
    category: 'body',
    name: 'Rosemary Scalp Micro-Therapy',
    badge: 'TRENDING',
    videoSrc: 'https://hsrtiles.in/wp-content/uploads/2026/08/IMG_9131.MOV.mp4',
    posterSrc: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Stimulating Rosemary Essential Oil Scalp Therapy',
    desc: 'Targeted hair-fall reduction and follicle stimulation with pure steam-distilled rosemary oil.',
  },
  {
    id: 'body-2',
    category: 'body',
    name: 'Lavender Deep Sleep Massage',
    badge: 'POPULAR',
    videoSrc: 'https://hsrtiles.in/wp-content/uploads/2026/08/IMG_9111.MOV.mp4',
    posterSrc: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Relaxing Lavender Head, Neck & Shoulder Massage',
    desc: 'Deep tissue acupressure across neck, traps, and temples to relieve physical fatigue.',
  },
  {
    id: 'body-3',
    category: 'body',
    name: 'Full Body Polishing & Glow',
    badge: 'SIGNATURE',
    videoSrc: 'https://hsrtiles.in/wp-content/uploads/2026/08/IMG_9110.MOV.mp4',
    posterSrc: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Full Body Exfoliation and Polishing',
    desc: 'Full body botanical exfoliation and silk butter application for deep bridal radiance.',
  },

  // ---------------- 5. BRIDAL ----------------
  {
    id: 'bridal-1',
    category: 'beauty',
    name: 'Wedding & Reception Glam',
    badge: 'SIGNATURE',
    videoSrc: '/last.JPG',
    posterSrc: '/last.JPG',
    imageAlt: 'Avoca Bespoke Bridal Makeup & Hair Artistry',
    desc: 'Luxury HD waterproof formulas, bespoke hair structuring, lash extensions, and draping.',
  },
  {
    id: 'bridal-2',
    category: 'beauty',
    name: 'Haldi & Mehendi Soft-Glam',
    badge: 'TRENDING',
    videoSrc: '/last2.JPG',
    posterSrc: '/last2.JPG',
    imageAlt: 'Fresh Dewy Haldi and Long-Wear Mehendi Glam',
    desc: 'Sweat-resistant dewy glass-skin aesthetic tailored for daytime ceremonies.',
  },
  {
    id: 'bridal-3',
    category: 'beauty',
    name: 'Occasion Hair & Party Glam',
    badge: 'POPULAR',
    videoSrc: '/last3.JPG',
    posterSrc: '/last3.JPG',
    imageAlt: 'Tailored Non-Bridal Occasion Makeup',
    desc: 'Thermal texture waves, statement eyes, and bespoke styling curated for cocktail evenings.',
  },
];

function ServiceCard({ item, index }: { item: ServiceItem; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const hasVideo = Boolean(item.videoSrc);

  const togglePlay = (e: React.MouseEvent) => {
    if (!hasVideo || !videoRef.current) return;
    e.preventDefault();
    e.stopPropagation();

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const bookingUrl = `https://wa.me/919187537735?text=Hi%20Avoca%20Whitefield,%20I'd%20like%20to%20inquire%20about%20${encodeURIComponent(
    item.name
  )}`;

  return (
    <div className="group relative flex flex-col bg-white border border-[#241815]/10 hover:border-[#B45338] transition-all duration-500 hover:shadow-xl">
      
      {/* 9:16 Visual Container */}
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#241815]">
        
        {/* Top Floating Badge Bar */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
          {/* <span className="text-[10px] font-mono tracking-widest text-white/70 bg-[#241815]/60 backdrop-blur-md px-2.5 py-1">
            0{index + 1}
          </span>
          {item.badge && (
            <span className="bg-[#B45338] text-white px-2.5 py-1 text-[8.5px] font-bold tracking-[0.2em] uppercase font-3 shadow-sm">
              {item.badge}
            </span>
          )} */}
        </div>

        {/* Media */}
        {hasVideo ? (
          <video
            ref={videoRef}
            src={item.videoSrc}
            poster={item.posterSrc}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover rounded-md object-center group-hover:scale-105 transition-transform duration-700 brightness-[0.93]"
          />
        ) : (
          <Image
            src={item.posterSrc}
            alt={item.imageAlt}
            fill
            className="object-cover object-center rounded-md group-hover:scale-105 transition-transform duration-700 brightness-[0.96]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        )}

        {/* Cinematic Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#241815] via-[#241815]/20 to-transparent pointer-events-none" />

        {/* Video Control */}
        {hasVideo && (
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause Video' : 'Play Video'}
            className="absolute bottom-5 left-5 z-20 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white hover:bg-[#B45338] transition-all"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
          </button>
        )}

        {/* Floating Arrow Trigger */}
        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-5 right-5 z-20 w-10 h-10 rounded-full bg-white text-[#241815] flex items-center justify-center group-hover:bg-[#B45338] group-hover:text-white transition-colors duration-300 shadow-md"
        >
          <ArrowUpRight className="w-4 h-4" />
        </a>

        {/* Integrated Card Title on Media */}
        {/* <div className="absolute bottom-5 left-5 right-18 z-10 text-left pointer-events-none">
          <h3 className="font-1 text-xl sm:text-2xl text-white font-normal leading-tight">
            {item.name}
          </h3>
        </div> */}

      </div>

      {/* Structured Card Footer */}
      <div className="p-5 flex flex-col justify-between flex-1 bg-white">
        {/* <p className="font-2 text-xs text-[#73615C] font-light leading-relaxed mb-4 line-clamp-2">
          {item.desc}
        </p> */}

        <div className="pt-3  border-[#EADCCE] flex items-center justify-between">
          <span className="font-3 text-[9px] uppercase tracking-[0.25em] text-[#73615C]">
            Consultation Included
          </span>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-3 text-[10px] uppercase tracking-[0.2em] font-bold text-[#B45338] hover:text-[#241815] transition-colors"
          >
            RESERVE →
          </a>
        </div>
      </div>

    </div>
  );
}

export default function EditorialServices() {
  const [activeTab, setActiveTab] = useState('hair');

  const filteredServices = SERVICES.filter((s) => s.category === activeTab);

  return (
    <section
      id="services-grid"
      className="w-full bg-[#FDF8F5] py-20 lg:py-28 px-4 sm:px-8 md:px-12 lg:px-16 border-b border-[#EADCCE]"
    >
      <div className="max-w-8xl mx-auto">
        
        {/* Editorial Minimal Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-6 pb-6 border-b border-[#241815]/15">
          <div>
            <span className="font-3 text-[10px] tracking-[0.3em] uppercase text-[#B45338] font-bold block mb-2">
              Siddapura, Whitefield • Salon & Spa
            </span>
            <h2 className="font-1 text-4xl sm:text-5xl lg:text-6xl text-[#241815] font-normal tracking-tight">
              Selected <span className="font-1 italic">Services</span>
            </h2>
          </div>
          <p className="font-2 text-xs sm:text-sm text-[#73615C] font-light max-w-sm">
            Curated rituals powered by Italian Davines phytoceuticals, Spanish Casmara oxygen formulations, and bespoke artistry.
          </p>
        </div>

        {/* Architectural Tab System */}
        <div className="mb-12 lg:mb-14 overflow-x-auto scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="inline-flex items-center gap-1 border-b border-[#241815]/15 min-w-full sm:min-w-0">
            {CATEGORIES.map((cat) => {
              const isActive = activeTab === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`group relative pb-4 px-3 sm:px-6 flex items-center gap-2 cursor-pointer transition-all ${
                    isActive ? 'text-[#241815]' : 'text-[#73615C] hover:text-[#241815]'
                  }`}
                >
                  <span className="font-1 text-base sm:text-lg whitespace-nowrap">
                    {cat.label}
                  </span>
                  {/* <span
                    className={`font-mono text-[9px] px-1.5 py-0.5 transition-colors ${
                      isActive
                        ? 'bg-[#B45338] text-white'
                        : 'bg-[#EADCCE]/60 text-[#73615C] group-hover:bg-[#EADCCE]'
                    }`}
                  >
                    {cat.count}
                  </span> */}

                  {/* Active Border Indicator */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B45338]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Card High-End Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {filteredServices.map((item, index) => (
            <ServiceCard key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* Footer Bar */}
        {/* <div className="mt-16 pt-8 border-t border-[#EADCCE] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#B45338] animate-pulse" />
            <span className="font-2 text-xs text-[#73615C] font-light">
              Appointments strictly scheduled on WhatsApp for 1-on-1 consultations
            </span>
          </div>

          <a
            href="https://wa.me/919187537735?text=Hi%20Avoca%20Whitefield,%20I'd%20like%20a%20Full%20Custom%20Consultation"
            target="_blank"
            rel="noopener noreferrer"
            className="font-3 px-8 py-3.5 bg-[#241815] text-white text-[10px] tracking-[0.25em] uppercase hover:bg-[#B45338] transition-colors duration-300 shadow-sm"
          >
            FULL SALON MENU ON WHATSAPP
          </a>
        </div> */}

      </div>
    </section>
  );
}