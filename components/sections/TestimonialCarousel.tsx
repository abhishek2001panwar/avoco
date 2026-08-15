'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface Testimonial {
  id: number;
  headline: string;
  italicWord?: string;
  review: string;
  client: string;
  service: string;
  imageSrc: string;
  imageAlt: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    headline: 'THE SALON IS BEAUTIFUL.',
    italicWord: 'BEAUTIFUL.',
    review:
      '“So happy I found Avoca Whitefield! Anyone with textured hair knows how hard it is to find someone you trust. It took me years in Bangalore to finally find a salon that gets both color and hair health right. The Davines scalp therapy left my hair softer than it has ever felt, and the team is so genuinely professional. If you are looking for a salon you can trust, look no further!”',
    client: 'Ananya S.',
    service: 'Davines Scalp Spa & Global Tint',
    imageSrc: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=2000&q=85',
    imageAlt: 'Avoca Whitefield Boutique Shelf and Product Bar',
  },
  {
    id: 2,
    headline: 'THE PERFECT BALAYAGE.',
    italicWord: 'PERFECT',
    review:
      '“The Creative Director at Avoca took the time to study my hair texture and face shape before even touching a pair of scissors. The sun-kissed French Balayage turned out seamlessly blended without any brassy tones. The whole ambiance is unhurried, calm, and feels like a private sanctuary away from Whitefield traffic.”',
    client: 'Rhea M.',
    service: 'Bespoke Balayage & Cut',
    imageSrc: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=2000&q=85',
    imageAlt: 'Avoca Styling Station and Hair Artistry',
  },
  {
    id: 3,
    headline: 'AN UNHURRIED ESCAPE.',
    italicWord: 'UNHURRIED',
    review:
      '“The 7-step Algae Marine Pedicure and Rosemary essential oil massage were pure luxury. You can immediately tell they only use premium, clean products. From the soothing wash basins to the cat-eye gel nails, every detail was executed with total perfection. Avoca is my new regular self-care ritual!”',
    client: 'Pooja K.',
    service: 'Algae Marine Mani-Pedi & Nails',
    imageSrc: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=2000&q=85',
    imageAlt: 'Avoca Luxury Salon Treatment Suite',
  },
];

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  // Autoplay transition (pauses on user hover/touch)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 8000);
    return () => clearInterval(timer);
  }, [nextSlide, isPaused]);

  // Touch Swipe Handlers for Mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    if (diffX > 50) {
      nextSlide();
    } else if (diffX < -50) {
      prevSlide();
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section
      id="reviews"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full min-h-[560px] sm:min-h-[640px] md:min-h-[720px] lg:min-h-[760px] flex items-center overflow-hidden border-b border-[#EADCCE]"
    >
      {/* 1. Dynamic Background Images with Smooth Cross-Fade */}
      {TESTIMONIALS.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          }`}
        >
          <Image
            src={slide.imageSrc}
            alt={slide.imageAlt}
            fill
            priority={index === 0}
            className="object-cover object-[center_35%] brightness-[0.80] sm:brightness-[0.85] contrast-[1.05]"
            sizes="100vw"
          />
        </div>
      ))}

      {/* 2. Responsive Gradient Overlays */}
      {/* Top-to-bottom dark gradient on mobile; Left-to-right on desktop */}
      <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#241815]/95 via-[#241815]/85 md:via-[#241815]/75 to-[#241815]/50 pointer-events-none" />
      <div className="absolute inset-0 bg-[#B45338]/10 mix-blend-multiply pointer-events-none" />

      {/* 3. Main Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-5 sm:px-10 md:px-16 lg:px-24 pt-12 pb-24 sm:py-16 md:py-20">
        <div className="max-w-xl lg:max-w-2xl text-left text-white">
          
          {/* Eyebrow Service Tag */}
          <div className="mb-2 sm:mb-3">
            <span className="text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.3em] uppercase text-[#E8A593] font-bold">
              {current.service}
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-[64px] font-normal uppercase leading-[1.12] sm:leading-[1.08] text-white tracking-tight mb-4 sm:mb-6 drop-shadow-md">
            {current.headline}
          </h2>

          {/* Review Text Body */}
          <p className="text-white/90 text-xs sm:text-sm md:text-base font-light leading-relaxed mb-5 sm:mb-6 drop-shadow-sm max-w-prose">
            {current.review}
          </p>

          {/* Client Attribution */}
          <div className="flex items-center gap-3">
            <div className="w-5 sm:w-6 h-px bg-[#E8A593]" />
            <span className="text-xs sm:text-sm tracking-widest uppercase font-semibold text-white">
              {current.client}
            </span>
          </div>

        </div>
      </div>

      {/* 4. Desktop Navigation Arrows (Hidden on small mobile to avoid text obstruction) */}
      <button
        onClick={prevSlide}
        aria-label="Previous Testimonial"
        className="hidden md:flex absolute left-4 lg:left-8 z-30 w-11 h-11 lg:w-13 lg:h-13 rounded-full bg-[#EADCCE] hover:bg-white text-[#241815] items-center justify-center transition-all duration-300 shadow-xl cursor-pointer hover:scale-105 active:scale-95"
      >
        <ArrowLeft className="w-5 h-5 stroke-[2]" />
      </button>

      <button
        onClick={nextSlide}
        aria-label="Next Testimonial"
        className="hidden md:flex absolute right-4 lg:right-8 z-30 w-11 h-11 lg:w-13 lg:h-13 rounded-full bg-[#EADCCE] hover:bg-white text-[#241815] items-center justify-center transition-all duration-300 shadow-xl cursor-pointer hover:scale-105 active:scale-95"
      >
        <ArrowRight className="w-5 h-5 stroke-[2]" />
      </button>

      {/* 5. Mobile Controls (Arrows + Progress Indicators) */}
      <div className="absolute bottom-5 sm:bottom-6 left-0 right-0 z-30 px-5 sm:px-10 flex items-center justify-between md:justify-center">
        
        {/* Mobile Left Arrow */}
        <button
          onClick={prevSlide}
          aria-label="Previous Testimonial"
          className="flex md:hidden w-9 h-9 rounded-full bg-[#EADCCE] text-[#241815] items-center justify-center active:scale-90 shadow-md"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2]" />
        </button>

        {/* Progress Bar Indicators */}
        <div className="flex items-center gap-2">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1 transition-all duration-500 rounded-full ${
                idx === currentIndex ? 'w-7 sm:w-8 bg-[#EADCCE]' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        {/* Mobile Right Arrow */}
        <button
          onClick={nextSlide}
          aria-label="Next Testimonial"
          className="flex md:hidden w-9 h-9 rounded-full bg-[#EADCCE] text-[#241815] items-center justify-center active:scale-90 shadow-md"
        >
          <ArrowRight className="w-4 h-4 stroke-[2]" />
        </button>

      </div>
    </section>
  );
}