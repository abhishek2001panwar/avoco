'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl =
    "https://wa.me/919187537735?text=Hi%20Avoca%20Whitefield,%20I'd%20like%20to%20reserve%20an%20appointment";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Format message to pre-fill direct WhatsApp booking query
    const message = `*New Inquiry from Website*%0A*Name:* ${formData.firstName} ${formData.lastName}%0A*Phone:* ${formData.phone}%0A*Email:* ${formData.email}%0A*Inquiry:* ${formData.message}`;
    window.open(`https://wa.me/919187537735?text=${message}`, '_blank');
    
    setSubmitted(true);
    setFormData({
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      message: '',
    });
  };

  return (
    <section id="contact-us" className="w-full bg-[#F5EDE6] border-b border-[#EADCCE] overflow-hidden">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[780px]">
        
        {/* ========================================================================= */}
        {/* 1. LEFT COLUMN: EDITORIAL CONTENT & MINIMALIST FORM (7 Cols)              */}
        {/* ========================================================================= */}
        <div className="lg:col-span-7 flex flex-col justify-center px-6 sm:px-12 md:px-16 lg:px-20 py-16 lg:py-24">
          
          {/* Main Headline (font-1 Migra) */}
          <h2 className="font-1 text-3xl sm:text-5xl lg:text-[56px] text-[#241815] font-normal leading-[1.15] mb-6">
            We can’t wait to hear from you!
          </h2>

          {/* Editorial Description (font-2) */}
          <div className="font-2 text-xs sm:text-[13px] text-[#73615C] font-light leading-relaxed space-y-3 mb-10 max-w-2xl">
            <p>
              Avoca Whitefield, a premier luxury unisex salon and makeup studio in Siddapura, Bengaluru, is home to a team of Creative Directors and Senior Stylists specializing in bespoke hair sculpting, French Balayage, Italian Davines phytoceutical scalp wellness, Casmara skincare, and luxury bridal couture.
            </p>
            <p>
              From the moment you step in, you’ll notice the unhurried atmosphere, meticulous precision, and clean botanical formulations we dedicate to every ritual. All questions, custom bridal bookings, and service inquiries are warmly welcome.
            </p>
            <p>
              If you’d like to schedule an immediate appointment,{' '}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-[#241815] hover:text-[#B45338] transition-colors"
              >
                please click here to reserve on WhatsApp
              </a>.
            </p>
            <p>
              Direct Studio Line:{' '}
              <a
                href="tel:+919187537735"
                className="underline font-semibold text-[#241815] hover:text-[#B45338] transition-colors"
              >
                +91 91875 37735
              </a>{' '}
              • Instagram:{' '}
              <a
                href="https://instagram.com/avocawhitefield.bangalore"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-[#241815] hover:text-[#B45338] transition-colors"
              >
                @avocawhitefield.bangalore
              </a>
            </p>
          </div>

          {/* Minimalist Contact Form (Matching Exact Screenshot Styling) */}
          <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
            
            {/* Name Fields (First Name / Last Name) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-2 text-[11px] text-[#241815] font-semibold mb-1">
                  Name <span className="font-light text-[10px] text-[#73615C]">(first name - required)</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white rounded-lg border border-[#EADCCE] text-[#241815] text-xs focus:outline-none focus:ring-1 focus:ring-[#B45338]"
                />
              </div>

              <div>
                <label className="block font-2 text-[11px] text-[#241815] font-semibold mb-1">
                  <span className="invisible hidden sm:inline">Name </span>
                  <span className="font-light text-[10px] text-[#73615C]">(last name - required)</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white rounded-lg border border-[#EADCCE] text-[#241815] text-xs focus:outline-none focus:ring-1 focus:ring-[#B45338]"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block font-2 text-[11px] text-[#241815] font-semibold mb-1">
                Phone <span className="font-light text-[10px] text-[#73615C]">(required)</span>
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 bg-white rounded-lg border border-[#EADCCE] text-[#241815] text-xs focus:outline-none focus:ring-1 focus:ring-[#B45338]"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block font-2 text-[11px] text-[#241815] font-semibold mb-1">
                Email <span className="font-light text-[10px] text-[#73615C]">(required)</span>
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2.5 bg-white rounded-lg border border-[#EADCCE] text-[#241815] text-xs focus:outline-none focus:ring-1 focus:ring-[#B45338]"
              />
            </div>

            {/* Question / Comment */}
            <div>
              <label className="block font-2 text-[11px] text-[#241815] font-semibold mb-1">
                Question / Comment <span className="font-light text-[10px] text-[#73615C]">(required)</span>
              </label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2.5 bg-white rounded-lg border border-[#EADCCE] text-[#241815] text-xs focus:outline-none focus:ring-1 focus:ring-[#B45338] resize-none"
              />
            </div>

            {/* Submit Button (Centered Small Black Box) */}
            <div className="pt-2 flex justify-center sm:justify-start">
              <button
                type="submit"
                className="font-3 px-8 py-3 bg-[#241815] text-white text-[10px] font-bold tracking-[0.25em] uppercase hover:bg-[#B45338] transition-colors duration-300 shadow-md cursor-pointer"
              >
                SEND
              </button>
            </div>

            {submitted && (
              <p className="font-2 text-xs text-[#B45338] font-medium pt-2 animate-in fade-in">
                Thank you! Your inquiry has been forwarded to our studio concierge. ✨
              </p>
            )}

          </form>

        </div>

        {/* ========================================================================= */}
        {/* 2. RIGHT COLUMN: BOUTIQUE DISPLAY & CHANDELIER PHOTO (5 Cols)             */}
        {/* ========================================================================= */}
        <div className="lg:col-span-5 relative w-full min-h-[440px] sm:min-h-[520px] lg:min-h-full bg-[#EADCCE] border-t lg:border-t-0 lg:border-l border-[#EADCCE]">
          <Image
            src="https://robpeetoom.com/cdn/shop/files/Rp4515BWnew.jpg?v=1769674632&width=1070"
            alt="Avoca Whitefield Luxury Chandelier & Botanical Display"
            fill
            className="object-cover object-[center_30%]"
            sizes="(max-width: 1024px) 100vw, 42vw"
          />
          {/* Subtle Ambient Film Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#241815]/20 via-transparent to-transparent pointer-events-none"></div>
        </div>

      </div>
    </section>
  );
}