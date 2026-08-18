'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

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

  const navLinks = [
    { label: 'Hair Architecture', href: '#services-grid' },
    { label: 'Davines Scalp Spa', href: '#services' },
    { label: 'Nail Couture & Spa', href: '#services-grid' },
    { label: 'Casmara Facials', href: '#services-grid' },
    { label: 'Bridal & Occasion Glam', href: '#services-grid' },
    { label: 'Client FAQs', href: '#faqs' },
    { label: 'Location & Concierge', href: '#contact-us' },
  ];

  return (
    <footer id="contact" className="w-full bg-[#18100E] text-[#F5EDE6] border-t border-[#B45338]/30 selection:bg-[#B45338] selection:text-white">
      
      {/* 1. AGENCY STYLE STATEMENT MARQUEE / HERO CTA */}
      <div className="w-full border-b border-[#F5EDE6]/10 px-6 sm:px-12 lg:px-20 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-3xl">
            <span className="font-3 text-[10px] sm:text-xs tracking-[0.35em] uppercase text-[#E8A593] font-semibold block mb-4">
              Bespoke Salon Sanctuary • Whitefield, Bengaluru
            </span>
            <h2 className="font-1 text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.08] text-white tracking-tight">
              Ready for your <br />
              <span className="italic text-[#E8A593]">hair transformation?</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-8 sm:px-10 py-4.5 sm:py-5 bg-[#B45338] text-white text-xs font-3 font-bold tracking-[0.25em] uppercase rounded-md border border-[#B45338] hover:bg-white hover:text-[#B45338] transition-all duration-300 shadow-xl"
            >
              <span>BOOK APPOINTMENT</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* 2. MAIN 4-COLUMN ARCHITECTURAL GRID */}
      <div className="w-full px-6 sm:px-12 lg:px-20 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          
          {/* Column 1: Brand & Bio (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div>
              <div className="mb-5">
                <span className="font-1 text-4xl sm:text-5xl text-white font-normal tracking-wide block">
                  Avoca
                </span>
                <span className="font-3 text-[9px] tracking-[0.35em] uppercase text-[#B45338] font-bold block mt-1">
                  Whitefield • Bengaluru
                </span>
              </div>
              <p className="font-2 text-xs sm:text-[13px] text-[#F5EDE6]/70 font-light leading-relaxed max-w-sm">
                A high-end unisex salon & Davines scalp sanctuary dedicated to mindful consultation, Italian botanical phytoceuticals, and precision hair sculpting.
              </p>
            </div>

            {/* Social Channels */}
            <div>
              <span className="font-3 text-[10px] tracking-[0.3em] uppercase text-white/50 block mb-3 font-medium">
                Connect With Us
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com/avocawhitefield.bangalore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 text-[11px] font-3 uppercase tracking-wider text-[#F5EDE6]/80 hover:text-white hover:border-[#B45338] hover:bg-[#B45338]/20 transition-all"
                >
                  Instagram
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 text-[11px] font-3 uppercase tracking-wider text-[#F5EDE6]/80 hover:text-white hover:border-[#B45338] hover:bg-[#B45338]/20 transition-all"
                >
                  WhatsApp
                </a>
                <a
                  href="tel:+919187537735"
                  className="px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 text-[11px] font-3 uppercase tracking-wider text-[#F5EDE6]/80 hover:text-white hover:border-[#B45338] hover:bg-[#B45338]/20 transition-all"
                >
                  Phone
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Index Navigation (3 Cols) */}
          <div className="lg:col-span-3">
            <span className="font-3 text-[10px] tracking-[0.3em] uppercase text-[#B45338] font-bold block mb-6">
              Navigation Index
            </span>
            <ul className="space-y-3 font-2 text-xs sm:text-[13px] font-light text-[#F5EDE6]/80">
              {navLinks.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 hover:text-[#E8A593] transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B45338] opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Studio & Valet Concierge (2 Cols) */}
          <div className="lg:col-span-2">
            <span className="font-3 text-[10px] tracking-[0.3em] uppercase text-[#B45338] font-bold block mb-6">
              Studio & Hours
            </span>
            <div className="space-y-4 font-2 text-xs text-[#F5EDE6]/70 leading-relaxed font-light">
              <div>
                <p className="font-3 text-[10px] uppercase tracking-widest text-white font-bold mb-1">
                  Operating Hours
                </p>
                <p>Mon – Sun: 10:30 AM – 8:00 PM</p>
                <p className="text-[#E8A593]">Open 7 Days a Week</p>
              </div>

              <div>
                <p className="font-3 text-[10px] uppercase tracking-widest text-white font-bold mb-1">
                  Address
                </p>
                <p>No. 113/3, 1st Floor,</p>
                <p>Sree Byraweswara Arcade,</p>
                <p>Nallurahalli Main Rd, Siddapura,</p>
                <p>Whitefield, Bengaluru 560066</p>
              </div>

              <div>
                <p className="text-[#B45338] font-semibold text-[11px]">
                  Valet & Basement Parking Available
                </p>
              </div>
            </div>
          </div>

          {/* Column 4: Agency Newsletter (3 Cols) */}
          <div className="lg:col-span-3">
            <span className="font-3 text-[10px] tracking-[0.3em] uppercase text-[#B45338] font-bold block mb-6">
              Newsletter
            </span>
            <p className="font-2 text-xs text-[#F5EDE6]/70 font-light leading-relaxed mb-5">
              Subscribe to receive seasonal treatment drops, scalp health guides, and private salon invites.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/15 text-white text-xs placeholder:text-white/40 rounded-md focus:outline-none focus:border-[#B45338] focus:bg-white/10 transition-all font-2"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-white text-[#18100E] text-[11px] font-3 font-bold tracking-[0.2em] uppercase rounded-md hover:bg-[#B45338] hover:text-white transition-all duration-300 shadow-md cursor-pointer"
              >
                JOIN THE LIST
              </button>
            </form>

            {subscribed && (
              <p className="font-2 text-xs text-[#E8A593] mt-2">
                Thank you for subscribing to Avoca Whitefield. ✨
              </p>
            )}
          </div>

        </div>
      </div>

      {/* 3. BIG BRAND WATERMARK & COPYRIGHT BOTTOM BAR */}
      <div className="w-full px-6 sm:px-12 lg:px-20 pb-12 pt-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-3 uppercase tracking-[0.25em] text-[#F5EDE6]/40">
          <span>© {new Date().getFullYear()} AVOCA WHITEFIELD. ALL RIGHTS RESERVED.</span>
          <span className="text-[#B45338] font-semibold">
            DESIGNED WITH QUIET LUXURY • BENGALURU
          </span>
          <a
            href="#top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="hover:text-white transition-colors"
          >
            BACK TO TOP ↑
          </a>
        </div>
      </div>

    </footer>
  );
}