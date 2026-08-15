import Image from 'next/image';

export default function AboutPassion() {
  return (
    <section className="w-full bg-[#F5EDE6] border-y border-[#EADCCE] overflow-hidden">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 items-stretch min-h-[680px]">
        
        {/* 1. Left Side: Original Stylist / Team Image */}
        <div className="relative w-full min-h-[420px] sm:min-h-[520px] lg:min-h-full bg-[#EADCCE]">
          <Image
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85"
            alt="Avoca Whitefield Senior Stylists and Hair Artists"
            fill
            priority
            className="object-cover object-[center_20%]"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        {/* 2. Right Side: Editorial Content Area */}
        <div className="flex flex-col justify-center px-8 sm:px-14 md:px-16 lg:px-20 py-16 lg:py-24 max-w-2xl">
          
          {/* Eyebrow Tag (font-3) */}
          <span className="font-3 text-[10px] tracking-[0.3em] uppercase text-[#B45338] font-bold mb-3 block">
            A Bespoke Salon Experience • Siddapura, Whitefield
          </span>

          {/* Main Title (font-1 Migra) */}
          <h2 className="font-1 text-4xl sm:text-5xl lg:text-6xl text-[#241815] font-normal leading-[1.12] mb-6">
            Your hair is our<br />
            <span className="font-1 italic">passion.</span>
          </h2>

          {/* Body Paragraphs (font-2) */}
          <div className="font-2 text-[#73615C] text-xs sm:text-[13px] md:text-sm font-light leading-relaxed space-y-4 mb-10">
            <p>
              Coco Chanel once said, <em className="italic font-medium text-[#241815]">&ldquo;A woman who cuts her hair is about to change her life.&rdquo;</em> So many factors come into play while choosing the perfect look - length, natural texture, face silhouette, and personal style. At Avoca Whitefield, our Creative Directors and Senior Stylists curate tailored looks that elevate you effortlessly.
            </p>
            <p>
              We’ve searched every corner for the world&apos;s finest clean formulations: sustainable Italian <strong>Davines Natural Tech</strong> phytoceuticals for scalp longevity, Spanish <strong>Casmara</strong> oxygen cellular care, and Brazilian <strong>QOD Max Prime</strong> protein alignment. 
            </p>
            <p>
              Whether you are here for a sun-kissed French Balayage, a 7-step Algae Marine pedicure, or an unhurried rosemary scalp massage, we deliver a moment of quiet luxury designed to restore and renew.
            </p>
          </div>

          {/* Solid Black Rectangular Button */}
          <div>
            <a
              href="#services"
              className="font-3 inline-block px-10 py-4 bg-[#241815] text-white text-[11px] font-bold tracking-[0.22em] uppercase hover:bg-[#B45338] transition-colors duration-300 shadow-sm"
            >
              VIEW OUR SERVICES
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}