'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isInHero, setIsInHero] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappUrl =
    "https://wa.me/919187537735?text=Hi%20Avoca%20Whitefield,%20I'd%20like%20to%20reserve%20an%20appointment";

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const heroThreshold = window.innerHeight - 120; // Bound strictly to Hero Section boundary

      // Background transition within hero
      if (currentScrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Show navbar only while around hero section
      if (currentScrollY <= heroThreshold || mobileMenuOpen) {
        setIsInHero(true);
      } else {
        setIsInHero(false);
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile menu is active
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isInHero
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      {/* 1. Top Terracotta Announcement Bar */}
      <aside
        aria-label="Announcement"
        className="bg-[#B45338] text-[#FDF8F5] text-[9px] sm:text-[10px] md:text-[11px] tracking-[0.22em] sm:tracking-[0.25em] uppercase py-2 px-4 sm:px-6 flex items-center justify-between font-3 border-b border-[#B45338]/20"
      >
        <div className="w-6 hidden sm:block"></div>

        <div className="mx-auto flex items-center gap-2 text-center">
          <span className="truncate">ONLINE BOOKINGS & VALET AVAILABLE</span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-[#E8A593] font-bold transition-colors shrink-0"
          >
            RESERVE
          </a>
        </div>

        <div className="hidden sm:flex items-center justify-center w-4 h-4 rounded border border-white/40 text-[8px] font-mono">
          <span>A</span>
        </div>
      </aside>

      {/* 2. Main Header Bar */}
      <header
        className={`w-full transition-all duration-300 ${
          isScrolled || mobileMenuOpen
            ? 'bg-[#FDF8F5]/98 backdrop-blur-md border-b border-[#EADCCE] py-3 sm:py-3.5 shadow-sm'
            : 'bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-8xl mx-auto px-4 sm:px-8 md:px-10 flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link href="/" className="flex flex-col text-left group z-50">
            <Image 
              alt="Avoca Whitefield Logo"
              src="/logo.png"
              width={150}
              height={20}
              priority
              className="object-contain"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            className={`hidden lg:flex items-center space-x-8 text-[11px] font-3 tracking-[0.2em] uppercase transition-colors duration-300 ${
              isScrolled ? 'text-[#241815]' : 'text-white drop-shadow-sm'
            }`}
          >
            <a href="#services-grid" className="hover:text-[#B45338] transition-colors">
              SERVICES
            </a>
            <a href="#services" className="hover:text-[#B45338] transition-colors">
              DAVINES SPA
            </a>
            <a href="#reviews" className="hover:text-[#B45338] transition-colors">
              REVIEWS
            </a>
            <a href="#faqs" className="hover:text-[#B45338] transition-colors">
              FAQS
            </a>
            <a href="#contact-us" className="hover:text-[#B45338] transition-colors">
              CONTACT
            </a>
          </nav>

          {/* Desktop Book Now Button */}
          <div className="hidden lg:flex items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-xs font-3 tracking-[0.22em] uppercase pb-0.5 border-b transition-all duration-300 ${
                isScrolled
                  ? 'text-[#241815] border-[#241815] hover:text-[#B45338] hover:border-[#B45338]'
                  : 'text-white border-white hover:text-[#E8A593] hover:border-[#E8A593] drop-shadow'
              }`}
            >
              BOOK NOW
            </a>
          </div>

          {/* Luxury Custom Hamburger Button (Mobile Only) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            className="lg:hidden z-50 p-2 flex flex-col items-end justify-center gap-1.5 cursor-pointer focus:outline-none"
          >
            <span
              className={`h-[1.5px] rounded-full transition-all duration-300 ease-in-out ${
                isScrolled || mobileMenuOpen ? 'bg-[#241815]' : 'bg-white shadow-sm'
              } ${mobileMenuOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'}`}
            />
            <span
              className={`h-[1.5px] rounded-full transition-all duration-300 ease-in-out ${
                isScrolled || mobileMenuOpen ? 'bg-[#241815]' : 'bg-white shadow-sm'
              } ${mobileMenuOpen ? 'w-6 -rotate-45 -translate-y-0.5' : 'w-4 group-hover:w-6'}`}
            />
          </button>

        </div>

        {/* 3. Luxury Full-Width Mobile Slide-down Drawer */}
        <div
          className={`lg:hidden fixed inset-x-0 top-0 pt-28 pb-12 px-6 bg-[#FDF8F5] border-b border-[#EADCCE] shadow-2xl transition-all duration-500 ease-in-out z-40 ${
            mobileMenuOpen
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 -translate-y-full pointer-events-none'
          }`}
        >
          <div className="flex flex-col justify-between max-w-sm mx-auto h-full space-y-8">
            
            {/* Navigation List */}
            <nav className="flex flex-col space-y-5 text-left border-b border-[#EADCCE] pb-8">
              <a
                href="#services-grid"
                onClick={() => setMobileMenuOpen(false)}
                className="font-1 text-2xl text-[#241815] hover:text-[#B45338] transition-colors"
              >
                Services Menu
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="font-1 text-2xl text-[#241815] hover:text-[#B45338] transition-colors"
              >
                Davines Botanical Spa
              </a>
              <a
                href="#reviews"
                onClick={() => setMobileMenuOpen(false)}
                className="font-1 text-2xl text-[#241815] hover:text-[#B45338] transition-colors"
              >
                Client Reviews
              </a>
              <a
                href="#faqs"
                onClick={() => setMobileMenuOpen(false)}
                className="font-1 text-2xl text-[#241815] hover:text-[#B45338] transition-colors"
              >
                Frequently Asked Questions
              </a>
              <a
                href="#contact-us"
                onClick={() => setMobileMenuOpen(false)}
                className="font-1 text-2xl text-[#241815] hover:text-[#B45338] transition-colors"
              >
                Studio Location & Hours
              </a>
            </nav>

            {/* Mobile Booking CTA */}
            <div className="flex flex-col space-y-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="font-3 w-full py-4 text-center bg-[#B45338] text-[#FDF8F5] text-[11px] font-bold tracking-[0.22em] uppercase hover:bg-[#ffffff] hover:text-[#B45338] border hover:border-[#B45338] transition-colors shadow-md"
              >
                BOOK APPOINTMENT (WHATSAPP)
              </a>

              {/* Direct Quick Contact Info */}
              <div className="flex items-center justify-between text-[10px] uppercase font-3 text-[#73615C] pt-2 px-1">
                <a href="tel:+919187537735" className="hover:text-[#B45338] transition-colors">
                  📞 +91 91875 37735
                </a>
                <a
                  href="https://instagram.com/avocawhitefield.bangalore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B45338] transition-colors"
                >
                  @avocawhitefield.bangalore
                </a>
              </div>
            </div>

          </div>
        </div>
      </header>
    </div>
  );
}