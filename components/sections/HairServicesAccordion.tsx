'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Star } from 'lucide-react';

export default function WhyAvocaSection() {
  const imageContainerRef = useRef<HTMLDivElement>(null);

  // Parallax scroll controls for image
  const { scrollYProgress } = useScroll({
    target: imageContainerRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.04, 1.08]);

  const whatsappUrl =
    "https://wa.me/919187537735?text=Hi%20Avoca%20Whitefield,%20I'd%20like%20to%20book%20an%20Appointment";

  return (
    <section id="why-avoca" className="w-full bg-[#FDF8F5] py-20 lg:py-28 px-6 lg:px-12 border-b border-[#EADCCE] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* 1. Left Column: Editorial "Why Avoca" Narrative */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          
          {/* Eyebrow Label with Star Metric */}
          <div className="flex items-center gap-3 mb-4">
            <span className="font-3 text-[10px] tracking-[0.28em] uppercase text-[#B45338] font-bold">
              Why Avoca • Whitefield
            </span>
            <span className="h-1 w-1 rounded-full bg-[#B45338]" />
            <div className="flex items-center gap-1 text-[#241815] font-3 text-[11px] font-semibold tracking-wider">
              <Star className="w-3 h-3 fill-[#B45338] text-[#B45338]" />
              <span>4.9 / 5</span>
            </div>
          </div>

          {/* Main Title (font-1 Migra) */}
          <h2 className="font-1 text-4xl sm:text-5xl lg:text-6xl text-[#241815] font-normal leading-[1.12] mb-5">
            63 reviews. 4.9 stars.<br />
            <span className="font-1 italic text-[#73615C]">
              Here&apos;s what the numbers don&apos;t say.
            </span>
          </h2>

          {/* Pull-Quotes / Client Stories */}
          <div className="space-y-4 my-6">
            <div className="border-l-2 border-[#B45338]/40 pl-4 sm:pl-5 space-y-3 font-2 text-[13px] sm:text-sm md:text-[15px] text-[#73615C] font-light leading-relaxed">
              <p>
                They don&apos;t say how <strong className="font-medium text-[#241815]">Meera</strong> exhaled for the first time all week during her scalp massage.
              </p>
              <p>
                Or how <strong className="font-medium text-[#241815]">Priya</strong> caught her reflection mid-blowout and just smiled.
              </p>
              <p>
                Or how a client who walked in as a walk-in became a regular before she even stepped out the door.
              </p>
            </div>

            {/* Core Philosophy Closure */}
            <div className="pt-2 font-2 text-[13px] sm:text-sm md:text-[15px] text-[#241815] font-normal leading-relaxed">
              <p>
                We&apos;re not the biggest salon in Whitefield.
                <br />
                We&apos;re just the one people keep coming back to.
              </p>
              <p className="font-1 italic text-lg sm:text-xl text-[#B45338] mt-2">
                There&apos;s a difference.
              </p>
            </div>
          </div>

          {/* Bottom Note & Booking Actions */}
          <div className="mt-6 pt-6 border-t border-[#EADCCE]">
            <p className="font-2 text-[11px] sm:text-xs text-[#73615C] font-light mb-6">
              Experience the difference yourself. Book directly via WhatsApp or call our desk at{' '}
              <a href="tel:+919187537735" className="text-[#241815] font-medium underline hover:text-[#B45338]">
                +91 91875 37735
              </a>.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-3 px-8 py-4 bg-[#B45338] text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-[#B45338] hover:border-[#B45338] border border-[#B45338] rounded-sm transition-colors duration-300 shadow-sm text-center"
              >
                BOOK YOUR VISIT
              </a>
              <a
                href="#services-grid"
                className="font-3 px-8 py-4 bg-transparent text-[#241815] text-[11px] font-bold tracking-[0.2em] uppercase hover:border-[#B45338] hover:text-[#B45338] border border-[#EADCCE] rounded-sm transition-colors duration-300 text-center"
              >
                VIEW FULL MENU
              </a>
            </div>
          </div>

        </div>

        {/* 2. Right Column: Parallax Image Showcase */}
        <div
          ref={imageContainerRef}
          className="lg:col-span-6 w-full h-[520px] sm:h-[620px] lg:h-[720px] relative rounded-none overflow-hidden group shadow-md border border-[#EADCCE]"
        >
          {/* Parallax Moving Image Canvas */}
          <motion.div
            style={{ y: imageY, scale: imageScale }}
            className="absolute inset-[-10%] w-[120%] h-[120%] will-change-transform"
          >
            <Image
              src="/passion.jpg"
              alt="Avoca Salon Dynamic Color & Styling Station"
              fill
              priority
              className="object-cover object-center brightness-[1.02] contrast-[1.05]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          {/* Warm Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#241815]/75 via-transparent to-[#B45338]/15 pointer-events-none" />

          {/* Floating Aesthetic Badge */}
          <div className="absolute bottom-6 left-6 right-6 z-10 p-4 bg-white/92 backdrop-blur-md border border-white/60 shadow-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#B45338] text-white flex items-center justify-center shrink-0">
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