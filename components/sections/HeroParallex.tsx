'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';

const INFINITY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Stagger parent container for headline words
const headlineContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.2,
    },
  },
};

// Word rising & expanding out from infinite depth
const infinityWordVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.2,
    y: 40,
    filter: 'blur(24px)',
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 1.1,
      ease: INFINITY_EASE,
    },
  },
};

// Paragraph sentences emerging smoothly from depth
const paragraphContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.85,
    },
  },
};

const infinitySentenceVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.85,
    y: 30,
    filter: 'blur(16px)',
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 1.0,
      ease: INFINITY_EASE,
    },
  },
};

export default function HeroParallax() {
  const containerRef = useRef<HTMLElement>(null);
  const whatsappUrl =
    "https://wa.me/919187537735?text=Hi%20Avoca%20Whitefield,%20I'd%20like%20to%20book%20an%20appointment";

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);

  const line1 = 'A bespoke salon experience,';
  const line2 = "Whitefield's most loved luxury salon.";

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] sm:min-h-screen w-full flex flex-col justify-end items-center overflow-hidden px-4 sm:px-6 pb-8 sm:pb-12 md:pb-14 text-center"
    >
      {/* 1. Fixed Background Layer with Parallax */}
      <motion.div
        style={{ y: yBackground }}
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{
          opacity: 1,
          scale: 1,
          transition: { duration: 1.8, ease: INFINITY_EASE },
        }}
        className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full w-full h-[1000px] min-h-[1000px]">
          <Image
            src="/hero.jpg"
            alt="Avoca Whitefield Salon Team & Atmosphere"
            fill
            priority
            unoptimized
            className="object-cover object-[center_28%]"
          />
        </div>
      </motion.div>

      {/* 2. Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#241815]/50 via-black/30 to-[#241815]/90 pointer-events-none" />
      <div className="absolute inset-0 bg-[#B45338]/15 mix-blend-multiply pointer-events-none" />

      {/* 3. Bottom-Locked Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center justify-end mt-auto">
        
        {/* Headline Appearing Word-by-Word from Infinite Depth */}
        <motion.h1
          variants={headlineContainerVariants}
          initial="hidden"
          animate="visible"
          className="font-1 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-[1.14] text-white tracking-normal drop-shadow-md mb-6 w-full max-w-6xl"
        >
          <span className="inline-block">
            {line1.split(' ').map((word, idx) => (
              <motion.h1
                key={`l1-${idx}`}
                variants={infinityWordVariants}
                className="inline-block mr-[0.28em] will-change-transform"
              >
                {word}
              </motion.h1>
            ))}
          </span>

          <br className="hidden sm:inline" />

          <span className="inline-block mt-1 sm:mt-0">
            {line2.split(' ').map((word, idx) => (
              <motion.h1
                key={`l2-${idx}`}
                variants={infinityWordVariants}
                className="inline-block mr-[0.28em] will-change-transform"
              >
                {word}
              </motion.h1>
            ))}
          </span>
        </motion.h1>

        {/* Narrative Copy Appearing from Infinity */}
        <motion.div
          variants={paragraphContainerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-3xl lg:max-w-4xl mx-auto space-y-2 mb-8 text-[#F5EDE6]/90 font-2 text-xs sm:text-sm md:text-base font-light leading-relaxed tracking-wide px-4"
        >
          <motion.p variants={infinitySentenceVariants} className="will-change-transform">
            We didn&apos;t open Avoca to be just another salon. We opened it because we believed you deserved better.
          </motion.p>
          <motion.p variants={infinitySentenceVariants} className="text-[#F5EDE6]/80 will-change-transform">
            Better products. Better hands. Better hours. A place that feels like it was made for you.
          </motion.p>
          <motion.p variants={infinitySentenceVariants} className="font-1 italic text-sm sm:text-base text-white pt-1 will-change-transform">
            Because it was.
          </motion.p>
        </motion.div>

        {/* Bottom CTA Button */}
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.6, filter: 'blur(12px)', y: 20 }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ duration: 1.0, delay: 1.3, ease: INFINITY_EASE }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="font-3 inline-block px-11 py-4 bg-[#EADCCE] text-[#241815] text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase hover:bg-white hover:text-[#B45338] transition-colors duration-300 shadow-md"
        >
          BOOK NOW
        </motion.a>

      </div>
    </section>
  );
}