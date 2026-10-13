'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const fadeUpText: Variants = {
  hidden: { opacity: 0, y: 36, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.1, ease: LUXURY_EASE },
  },
};

const imageReveal: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.94, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 1.25, ease: LUXURY_EASE },
  },
};

export default function SignatureHeadSpa() {
  const sectionRef = useRef<HTMLElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);

  // Scroll progress for drawing the decorative lines & parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const { scrollYProgress: showcaseProgress } = useScroll({
    target: showcaseRef,
    offset: ['start 85%', 'end 35%'],
  });

  // Animated scroll-drawn line expansions
  const headerLineWidth = useTransform(scrollYProgress, [0.15, 0.45], ['0%', '100%']);
  const showcaseLineScale = useTransform(showcaseProgress, [0, 0.6], [0, 1]);
  const stampY = useTransform(scrollYProgress, [0, 1], [-20, 30]);

  const whatsappUrl =
    "https://wa.me/919187537735?text=Hi%20Avoca%20Whitefield,%20I'd%20like%20to%20book%20the%20Davines%20Scalp%20Spa%20Ritual";

  return (
    <section
      ref={sectionRef}
      id="davines"
      className="relative bg-[#FDF8F5] py-20 sm:py-24 md:py-32 px-4 sm:px-6 overflow-hidden border-b border-[#EADCCE]"
    >
      {/* Scroll-Revealed Elegant Top Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-[#EADCCE]/30 overflow-hidden pointer-events-none">
        <motion.div
          style={{ width: headerLineWidth }}
          className="h-full bg-gradient-to-r from-transparent via-[#B45338] to-transparent mx-auto"
        />
      </div>

      {/* 1. Floating Rosette / Stamp Badge (Top-Left) with Parallax */}
      <motion.div
        style={{ y: stampY }}
        initial={{ opacity: 0, scale: 0.6, rotate: -25 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 1.3, ease: LUXURY_EASE }}
        className="absolute top-10 left-6 sm:left-12 lg:left-24 hidden md:block z-10 will-change-transform"
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative group w-28 h-28 lg:w-32 lg:h-32 flex items-center justify-center cursor-pointer transition-transform duration-500 hover:scale-105"
        >
          {/* Scalloped SVG Stamp in Soft Terracotta/Nude Tint */}
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full fill-[#F1D8CF] text-[#F1D8CF] animate-[spin_25s_linear_infinite]"
          >
            <path d="M50 0 C54 7 60 7 65 3 C70 -1 77 2 79 9 C82 15 88 18 94 17 C100 16 104 22 102 29 C101 35 104 42 109 46 C114 50 114 57 109 61 C104 65 101 72 102 78 C104 85 100 91 94 90 C88 89 82 92 79 98 C77 105 70 108 65 104 C60 100 54 100 50 107 C46 100 40 100 35 104 C30 108 23 105 21 98 C18 92 12 89 6 90 C0 91 -4 85 -2 78 C-1 72 -4 65 -9 61 C-14 57 -14 50 -9 46 C-4 42 -1 35 -2 29 C-4 22 0 16 6 17 C12 18 18 15 21 9 C23 2 30 -1 35 3 C40 7 46 7 50 0 Z" />
          </svg>

          {/* Centered Text */}
          <span className="absolute font-3 text-[10px] lg:text-[11px] font-bold tracking-[0.2em] text-[#241815] uppercase text-center border-b border-[#241815] pb-0.5 group-hover:text-[#B45338] transition-colors">
            BOOK NOW
          </span>
        </a>
      </motion.div>

      {/* 2. Main Centered Header Content with Staggered Fade Up */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-4xl mx-auto text-center"
      >
        {/* Main Title (font-1 Migra) */}
        <motion.h2
          variants={fadeUpText}
          className="font-1 text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-normal leading-[1.15] text-[#241815] mb-6 sm:mb-8"
        >
          Not every salon uses Davines.
          <br />
          <span className="font-1 italic text-[#B45338]">
            We built our hair menu around it.
          </span>
        </motion.h2>

        {/* Center Ornamental Hairline appearing on scroll */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: LUXURY_EASE, delay: 0.3 }}
          className="w-24 sm:w-32 h-[1px] bg-[#B45338]/40 mx-auto mb-8 sm:mb-10 origin-center"
        />

        {/* Narrative & Descriptive Copy (font-2) */}
        <div className="max-w-xl sm:max-w-2xl mx-auto space-y-4 px-4 sm:px-6 mb-12 sm:mb-16">
          <motion.p
            variants={fadeUpText}
            className="font-2 text-[#73615C] text-[13px] sm:text-[15px] md:text-base font-light leading-relaxed sm:leading-[1.75] text-balance"
          >
            Italian luxury haircare. Paraben-free. Silicone-free. Sustainable. Used by the best salons in the world.
          </motion.p>

          <motion.p
            variants={fadeUpText}
            className="font-2 text-[#73615C] text-[13px] sm:text-[15px] md:text-base font-light leading-relaxed sm:leading-[1.75] text-balance"
          >
            At Avoca, we don&apos;t just stock Davines.{' '}
            <strong className="font-medium text-[#241815]">We prescribe it.</strong>
          </motion.p>

          <motion.p
            variants={fadeUpText}
            className="font-2 text-[#73615C] text-[13px] sm:text-[15px] md:text-base font-light leading-relaxed sm:leading-[1.75] text-balance"
          >
            Your stylist reads your hair  - then picks the treatment that&apos;s actually right for you.
          </motion.p>

          <motion.p
            variants={fadeUpText}
            className="font-3 text-xs sm:text-[13px] tracking-[0.2em] uppercase font-bold text-[#241815] pt-2"
          >
            No guessing. No generics. Just results.
          </motion.p>
        </div>

        {/* 3. Side-by-Side 2-Column Photo Showcase with Scroll Accent Lines */}
        <div
          ref={showcaseRef}
          className="relative grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 max-w-4xl mx-auto mb-12 sm:mb-16 text-left"
        >
          {/* Subtle Dynamic Line Running Across the Top of Images */}
          <div className="hidden md:block absolute -top-4 left-0 right-0 h-[1px] bg-transparent overflow-hidden">
            <motion.div
              style={{ scaleX: showcaseLineScale }}
              className="w-full h-full bg-gradient-to-r from-transparent via-[#EADCCE] to-transparent origin-left"
            />
          </div>

          {/* Option 1 Column: Phytoceutical Scalp Therapy */}
          <motion.div variants={imageReveal} className="flex flex-col items-center group">
            <div className="relative aspect-[4/3] w-full overflow-hidden shadow-xs bg-[#F5EDE6] border border-[#EADCCE]">
              <Image
                src="/about.jpg"
                alt="Davines Natural Tech Scalp Phytoceutical Therapy"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-[1.01]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              {/* Shimmer light pass on image hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
            </div>

            {/* Caption */}
            <div className="mt-3.5 sm:mt-4 text-center">
              <p className="font-3 text-xs font-bold uppercase tracking-wider text-[#241815]">
                Option 1:
              </p>
              <p className="font-2 text-xs text-[#73615C] mt-0.5 font-light">
                Davines Natural Tech Targeted Mask:{' '}
                <strong className="font-semibold text-[#241815]">Phytoceutical Scalp Therapy</strong>
              </p>
            </div>
          </motion.div>

          {/* Option 2 Column: Scalp Spa + Purifying Wash & Blowout */}
          <motion.div variants={imageReveal} className="flex flex-col items-center group">
            <div className="relative aspect-[4/3] w-full overflow-hidden shadow-xs bg-[#F5EDE6] border border-[#EADCCE]">
              <Image
                src="/about1.jpg"
                alt="Davines Complete Scalp Spa paired with Wash and Thermal Styling"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-[1.02] contrast-[1.03]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              {/* Shimmer light pass on image hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
            </div>

            {/* Caption */}
            <div className="mt-3.5 sm:mt-4 text-center">
              <p className="font-3 text-xs font-bold uppercase tracking-wider text-[#241815]">
                Option 2:
              </p>
              <p className="font-2 text-xs text-[#73615C] mt-0.5 font-light">
                Complete Scalp Spa ritual paired:{' '}
                <strong className="font-semibold text-[#241815]">with</strong> botanical wash &
                signature blowout
              </p>
            </div>
          </motion.div>

          {/* Animated Scroll Line at the Bottom of Showcase */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.2, ease: LUXURY_EASE }}
            className="col-span-1 md:col-span-2 h-[1px] bg-gradient-to-r from-transparent via-[#EADCCE] to-transparent origin-center mt-2"
          />
        </div>

        {/* 4. Stacked Dual Button Layout */}
        <motion.div
          variants={fadeUpText}
          className="flex flex-col items-center gap-3 w-full max-w-sm sm:max-w-xs mx-auto"
        >
          {/* Top Button: Primary Terracotta Orange */}
          <motion.a
            href="#services-grid"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="font-3 w-full py-4 sm:py-4.5 bg-[#B45338] text-white text-[11px] font-bold tracking-[0.22em] uppercase rounded-md border border-[#B45338] hover:bg-white hover:text-[#B45338] transition-all duration-300 shadow-sm flex items-center justify-center text-center"
          >
            VIEW FULL MENU
          </motion.a>

          {/* Bottom Button: Clean White Background */}
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="font-3 w-full py-4 sm:py-4.5 bg-white text-[#B45338] text-[11px] font-bold tracking-[0.22em] uppercase rounded-md border border-[#B45338] hover:bg-[#B45338] hover:text-white transition-all duration-300 shadow-sm flex items-center justify-center text-center"
          >
            RESERVE ON WHATSAPP
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}