'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function HeroParallax() {
  const containerRef = useRef<HTMLElement>(null);
  const whatsappUrl =
    "https://wa.me/919187537735?text=Hi%20Avoca%20Whitefield,%20I'd%20like%20to%20book%20an%20appointment";

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] sm:min-h-screen w-full flex flex-col justify-end items-center overflow-hidden px-4 sm:px-6 pb-12 sm:pb-16 md:pb-20 text-center"
    >
      {/* 1. Infinite Background Animation */}
      <motion.div
        style={{ y: yBackground }}
        initial={{ scale: 1.25, opacity: 0 }}
        animate={{
          scale: 1.1,
          opacity: 1,
          transition: { duration: 2, ease: [0.16, 1, 0.3, 1] },
        }}
        className="absolute inset-0 -top-28 -bottom-28 w-full h-[140%] pointer-events-none will-change-transform"
      >
        <motion.div
          animate={{
            scale: [1.1, 1.14, 1.1],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-full h-full relative"
        >
          <Image
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2200&q=85"
            alt="Avoca Whitefield Salon Team & Atmosphere"
            fill
            priority
            className="object-cover object-[center_28%]"
          />
        </motion.div>
      </motion.div>

      {/* 2. Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#241815]/60 via-black/30 to-[#241815]/85 pointer-events-none"></div>
      <div className="absolute inset-0 bg-[#B45338]/15 mix-blend-multiply pointer-events-none"></div>

      {/* 3. Bottom-Center Content (Exact Original Placement) */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center justify-center">
        
        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 50, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="font-1 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-[1.12] text-white tracking-normal drop-shadow-md mb-8 max-w-6xl mx-auto"
        >
          The Best Luxury Salon in Whitefield, <br /> Bangalore
          and Surrounding Areas
        </motion.h1>

        {/* Button */}
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="font-3 inline-block px-11 py-4 bg-[#EADCCE] text-[#241815] text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase hover:bg-white hover:text-[#B45338] transition-colors duration-300 shadow-md"
        >
          BOOK NOW
        </motion.a>

      </div>
    </section>
  );
}