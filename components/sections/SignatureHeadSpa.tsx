'use client';

import Image from 'next/image';

export default function SignatureHeadSpa() {
  const whatsappUrl =
    "https://wa.me/919187537735?text=Hi%20Avoca%20Whitefield,%20I'd%20like%20to%20book%20the%20Davines%20Scalp%20Spa%20Ritual";

  return (
    <section id="davines" className="relative bg-[#FDF8F5] py-20 sm:py-24 md:py-32 px-4 sm:px-6 overflow-hidden border-b border-[#EADCCE]">
      
      {/* 1. Floating Rosette / Stamp Badge (Top-Left) */}
      <div className="absolute top-10 left-6 sm:left-12 lg:left-24 hidden md:block z-10">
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
      </div>

      {/* 2. Main Centered Header Content */}
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Main Title (font-1 Migra) */}
        <h2 className="font-1 text-3xl sm:text-4xl md:text-5xl lg:text-[62px] font-normal leading-[1.15] text-[#241815] mb-6">
          <span className="font-1 uppercase tracking-wider text-xl sm:text-3xl md:text-4xl">SIGNATURE</span> Davines Scalp & Hair Ritual<br />
          <span className="font-1 italic">by Avoca Whitefield</span>
        </h2>

        {/* Descriptive Copy (font-2) */}
        <p className="font-2 text-[#73615C] text-xs sm:text-sm md:text-[15px] font-light leading-relaxed max-w-2xl mx-auto mb-12 sm:mb-16 px-2 sm:px-4">
          Formulated in Parma, Italy, Davines combines 100% paraben- and silicone-free botanical formulas with active phytoceuticals. Experience targeted scalp solutions for thinning hair, seasonal hair fall, dry scalp, and oil rebalancing, infused with antioxidant-rich Amazonian Roucou OI oil.
        </p>

        {/* 3. Side-by-Side 2-Column Photo Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 max-w-4xl mx-auto mb-12 sm:mb-16 text-left">
          
          {/* Option 1 Column: Phytoceutical Scalp Therapy */}
          <div className="flex flex-col items-center">
            <div className="relative aspect-[4/3] w-full overflow-hidden shadow-xs bg-[#F5EDE6] border border-[#EADCCE]">
              <Image
                src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1000&q=80"
                alt="Davines Natural Tech Scalp Phytoceutical Therapy"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700 brightness-[1.01]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            
            {/* Caption */}
            <div className="mt-3.5 sm:mt-4 text-center">
              <p className="font-3 text-xs font-bold uppercase tracking-wider text-[#241815]">
                Option 1:
              </p>
              <p className="font-2 text-xs text-[#73615C] mt-0.5 font-light">
                Davines Natural Tech Targeted Mask: <strong className="font-semibold text-[#241815]">Phytoceutical Scalp Therapy</strong>
              </p>
            </div>
          </div>

          {/* Option 2 Column: Scalp Spa + Purifying Wash & Blowout */}
          <div className="flex flex-col items-center">
            <div className="relative aspect-[4/3] w-full overflow-hidden shadow-xs bg-[#F5EDE6] border border-[#EADCCE]">
              <Image
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=85"
                alt="Davines Complete Scalp Spa paired with Wash and Thermal Styling"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700 brightness-[1.02] contrast-[1.03]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            
            {/* Caption */}
            <div className="mt-3.5 sm:mt-4 text-center">
              <p className="font-3 text-xs font-bold uppercase tracking-wider text-[#241815]">
                Option 2:
              </p>
              <p className="font-2 text-xs text-[#73615C] mt-0.5 font-light">
                Complete Scalp Spa ritual paired: <strong className="font-semibold text-[#241815]">with</strong> botanical wash & signature blowout
              </p>
            </div>
          </div>

        </div>

        {/* 4. Stacked Dual Button Layout */}
        <div className="flex flex-col items-center gap-3 w-full max-w-sm sm:max-w-xs mx-auto">
          
          {/* Top Button: Solid Black */}
          <a
            href="#services-grid"
            className="font-3 w-full py-4 sm:py-4.5 bg-[#241815] text-white text-[11px] font-bold tracking-[0.22em] uppercase hover:bg-[#B45338] transition-colors duration-300 shadow-sm flex items-center justify-center text-center"
          >
            VIEW FULL MENU
          </a>

          {/* Bottom Button: Outlined */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-3 w-full py-4 sm:py-4.5 border border-[#241815] bg-[#FDF8F5] text-[#241815] text-[11px] font-bold tracking-[0.22em] uppercase hover:bg-[#241815] hover:text-white transition-all duration-300 shadow-xs flex items-center justify-center text-center"
          >
            RESERVE ON WHATSAPP
          </a>

        </div>

      </div>
    </section>
  );
}