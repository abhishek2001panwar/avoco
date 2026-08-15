'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const whatsappUrl =
    "https://wa.me/919187537735?text=Hi%20Avoca%20Whitefield,%20I'd%20like%20to%20reserve%20an%20appointment";

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer id="contact" className="w-full">
      
      {/* 1. TOP CREAM LOCATION & CONCIERGE BANNER */}
      <div className="w-full bg-[#FDF8F5] py-16 px-6 sm:px-12 lg:px-20 border-t border-[#EADCCE]">
        <div className="max-w-8xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          <div className="lg:col-span-5">
            <h2 className="font-1 text-3xl sm:text-4xl lg:text-[42px] font-normal leading-[1.18] text-[#241815]">
              Come visit our luxury salon sanctuary in Siddapura, Whitefield!
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="font-2 text-xs sm:text-sm text-[#73615C] font-light leading-relaxed">
              Convenient parking is available with dedicated basement parking spots and valet assistance at Sree Byraweswara Arcade on Nallurahalli Main Road. Located right next to Siddapura landmark hubs for an effortless arrival. Mention your appointment at reception upon arrival for immediate concierge assistance.
            </p>
          </div>

        </div>
      </div>

      {/* 2. MAIN DARK ESPRESSO FOOTER */}
      <div className="w-full bg-[#241815] text-[#F5EDE6] pt-20 pb-14 px-6 sm:px-12 lg:px-20">
        <div className="max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 items-start pb-16 border-b border-[#F5EDE6]/10">
          
          {/* Column 1: Brand + Book Now + Social Icons */}
          <div className="lg:col-span-4 flex flex-col items-start">
            
            <div className="mb-6">
              <span className="font-1 text-3xl sm:text-4xl text-white font-normal tracking-wide block">
                Avoca
              </span>
              <span className="font-3 text-[9px] uppercase tracking-[0.35em] text-[#E8A593] -mt-0.5 block">
                Whitefield • Bengaluru
              </span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-3 inline-block px-10 py-4 bg-[#EADCCE] text-[#241815] text-[11px] font-bold tracking-[0.22em] uppercase hover:bg-white hover:text-[#B45338] transition-all duration-300 shadow-md mb-8"
            >
              BOOK NOW
            </a>

            {/* Robust Inline Social SVGs */}
            <div>
              <span className="font-3 text-[10px] tracking-[0.25em] uppercase text-white font-bold block mb-3">
                FOLLOW US
              </span>
              <div className="flex items-center gap-4 text-[#F5EDE6]/70">
                
                {/* Instagram Icon */}
                <a
                  href="https://instagram.com/avocawhitefield.bangalore"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-[#E8A593] transition-colors"
                >
                  <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>

                {/* Facebook Icon */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:text-[#E8A593] transition-colors"
                >
                  <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>

                {/* WhatsApp Icon */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="hover:text-[#E8A593] transition-colors"
                >
                  <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                  </svg>
                </a>

              </div>
            </div>

          </div>

          {/* Column 2: Site Links */}
          <div className="lg:col-span-2 flex flex-col">
            <span className="font-3 text-[11px] tracking-[0.25em] uppercase text-white font-bold block mb-5">
              SITE LINKS
            </span>
            <nav className="font-3 flex flex-col space-y-2.5 text-[11px] tracking-widest uppercase text-[#F5EDE6]/80">
              <Link href="/" className="hover:text-[#E8A593] underline underline-offset-4 transition">
                HOME
              </Link>
              <a href="#services" className="hover:text-[#E8A593] underline underline-offset-4 transition">
                HAIR SERVICES
              </a>
              <a href="#services" className="hover:text-[#E8A593] underline underline-offset-4 transition">
                DAVINES SCALP SPA
              </a>
              <a href="#services" className="hover:text-[#E8A593] underline underline-offset-4 transition">
                NAILS & MANI-PEDI
              </a>
              <a href="#services" className="hover:text-[#E8A593] underline underline-offset-4 transition">
                CASMARA FACIALS
              </a>
              <a href="#services" className="hover:text-[#E8A593] underline underline-offset-4 transition">
                BRIDAL MAKEUP
              </a>
              <a href="#faqs" className="hover:text-[#E8A593] underline underline-offset-4 transition">
                FAQS
              </a>
            </nav>
          </div>

          {/* Column 3: Hours & Location */}
          <div className="lg:col-span-3 flex flex-col">
            <span className="font-3 text-[11px] tracking-[0.25em] uppercase text-white font-bold block mb-5">
              HOURS & ADDRESS
            </span>
            
            <div className="font-3 text-[11px] tracking-wider uppercase text-[#F5EDE6]/80 space-y-1 mb-6">
              <p>MON – SUN: 10:30 AM – 8:00 PM</p>
              <p className="text-[#E8A593]">OPEN ALL 7 DAYS</p>
            </div>

            <div className="font-2 text-xs text-[#F5EDE6]/70 leading-relaxed font-light">
              <p>No. 113/3, 1st Floor,</p>
              <p>Sree Byraweswara Arcade, Nallurahalli Main Rd,</p>
              <p>Siddapura, Whitefield, Bengaluru 560066</p>
              <a
                href="tel:+919187537735"
                className="font-3 text-xs text-[#E8A593] font-semibold tracking-wider block mt-2 hover:underline"
              >
                +91 91875 37735
              </a>
            </div>
          </div>

          {/* Column 4: Newsletter Signup Form */}
          <div className="lg:col-span-3 flex flex-col">
            <h3 className="font-1 text-2xl sm:text-3xl text-white font-normal mb-2">
              Join Our Newsletter
            </h3>
            <p className="font-2 text-xs text-[#F5EDE6]/70 font-light mb-5">
              Sign up with your email address to receive seasonal scalp rituals, styling guides, and studio invitations.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-2">
              <input
                type="email"
                required
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="font-2 flex-1 px-4 py-3.5 bg-white text-[#241815] text-xs placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#B45338]"
              />
              <button
                type="submit"
                className="font-3 px-6 py-3.5 bg-[#EADCCE] text-[#241815] text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-[#B45338] transition-colors cursor-pointer"
              >
                SUBMIT
              </button>
            </form>

            {subscribed && (
              <span className="font-2 text-xs text-[#E8A593] mt-2">
                Thank you for subscribing! ✨
              </span>
            )}
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] uppercase tracking-widest font-3 text-[#F5EDE6]/40 gap-4">
          <span>© {new Date().getFullYear()} Avoca Whitefield. All rights reserved.</span>
          <span>Luxury Unisex Salon & Makeup Studio • Bengaluru</span>
        </div>

      </div>
    </footer>
  );
}