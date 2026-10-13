import Image from 'next/image';

export default function AboutPassion() {
  return (
    <section className="w-full bg-[#F5EDE6] border-y border-[#EADCCE] overflow-hidden">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 items-stretch min-h-[720px]">
        
        {/* 1. Left Side: Stylist / Team Image with Floating Philosophy Badge */}
        <div className="relative w-full min-h-[460px] sm:min-h-[560px] lg:min-h-full bg-[#EADCCE]">
          <Image
            src="/hair1.JPG"
            alt="Avoca Whitefield Senior Stylists and Hair Artists"
            fill
            priority
            className="object-cover object-[center_20%]"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />

          {/* Subtle floating badge */}
          <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 bg-[#FDF8F5]/90 backdrop-blur-md border border-[#EADCCE] px-5 py-3.5 rounded-md shadow-sm">
            <div className="flex items-center gap-2">
              <span className="font-3 text-xs tracking-[0.2em] uppercase font-bold text-[#241815]">
                Bespoke Care
              </span>
              <span className="w-1 h-1 rounded-full bg-[#B45338]" />
              <span className="font-2 text-xs text-[#73615C] font-light">
                Consult First • Always
              </span>
            </div>
          </div>
        </div>

        {/* 2. Right Side: Editorial Content Area */}
        <div className="flex flex-col justify-center px-8 sm:px-14 md:px-16 lg:px-20 py-16 lg:py-24 max-w-2xl">
          
          {/* Eyebrow Tag */}
          <span className="font-3 text-[10px] tracking-[0.3em] uppercase text-[#B45338] font-bold mb-3 block">
            About • Siddapura, Whitefield
          </span>

          {/* Main Title */}
          <h2 className="font-1 text-3xl sm:text-4xl md:text-5xl lg:text-[54px] text-[#241815] font-normal leading-[1.14] mb-6">
            We&apos;re Avoca Whitefield.<br />
            <span className="font-1 italic text-2xl sm:text-3xl md:text-4xl text-[#73615C]">
              And we take what we do seriously.
            </span>
          </h2>

          {/* Editorial Copy */}
          <div className="space-y-4 mb-8">
            <p className="font-2 text-xs sm:text-[13.5px] md:text-sm text-[#73615C] font-light leading-relaxed">
              Not in a stiff, corporate way. In a  - we genuinely care about your hair, your skin, your nails, your time  - kind of way.
            </p>

            <div className="border-l-2 border-[#B45338]/40 pl-4 sm:pl-5 space-y-2.5 font-2 text-xs sm:text-[13.5px] md:text-sm text-[#73615C] font-light leading-relaxed">
              <p>
                Every product we chose was intentional.
                <br />
                Every treatment we offer was curated.
                <br />
                Every person on our team was handpicked.
              </p>
              <p>
                We use <strong className="font-medium text-[#241815]">Davines</strong> because your hair deserves Italian luxury.
                We use <strong className="font-medium text-[#241815]">Casmara</strong> because your skin deserves clinical precision.
                We consult before we touch  - always.
              </p>
            </div>

            {/* Closing Statement */}
            <div className="pt-1 font-2 text-xs sm:text-[13.5px] md:text-sm text-[#241815] font-normal leading-relaxed">
              <p>
                This isn&apos;t a conveyor belt salon. It&apos;s a space where you slow down.
              </p>
              <p className="font-1 italic text-base sm:text-lg text-[#B45338] mt-1.5">
                And leave looking like you meant it.
              </p>
            </div>
          </div>

          {/* Buttons Group */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href="#services-grid"
              className="font-3 inline-block px-8 py-3.5 bg-[#B45338] text-white text-[11px] font-bold tracking-[0.2em] uppercase rounded-md border border-[#B45338] hover:bg-white hover:text-[#B45338] transition-colors duration-300 shadow-sm text-center"
            >
              VIEW OUR SERVICES
            </a>
            <a
              href="https://wa.me/919187537735?text=Hi%20Avoca%20Whitefield,%20I'd%20like%20to%20book%20an%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="font-3 inline-block px-8 py-3.5 bg-transparent text-[#241815] text-[11px] font-bold tracking-[0.2em] uppercase rounded-md border border-[#EADCCE] hover:border-[#B45338] hover:text-[#B45338] transition-colors duration-300 text-center"
            >
              BOOK ON WHATSAPP
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}