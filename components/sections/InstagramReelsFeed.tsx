'use client';

import Image from 'next/image';
import { Pause } from 'lucide-react';

// Custom inline Instagram Icon
function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

interface InstagramPost {
  id: number;
  type: 'reel' | 'press';
  videoSrc?: string;
  posterSrc?: string;
  postUrl: string;
  pressTitle?: string;
  pressSubtitle?: string;
  pressFeature?: string;
}

const INSTA_POSTS: InstagramPost[] = [
  {
    id: 1,
    type: 'reel',
    posterSrc: 'https://robpeetoom.com/cdn/shop/files/EXTENSIONS-RP11595.jpg?v=1713345777&width=960',
    postUrl: 'https://www.instagram.com/avocawhitefield.bangalore/reel/Db5tRSazkWW/',
  },
  {
    id: 2,
    type: 'reel',
    videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-stylist-washing-hair-of-a-woman-in-a-salon-41549-large.mp4',
    posterSrc: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=85',
    postUrl: 'https://www.instagram.com/avocawhitefield.bangalore/reel/Dbzza4vzsru/',
  },
  {
    id: 3,
    type: 'reel',
    videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-blow-drying-hair-of-a-woman-in-a-salon-41550-large.mp4',
    posterSrc: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aGFpciUyMHNhbG9vbnxlbnwwfHwwfHx8MA%3D%3D',
    postUrl: 'https://www.instagram.com/avocawhitefield.bangalore/reel/DbdY_JpzCkx/',
  },
  {
    id: 4,
    type: 'press',
    postUrl: 'https://www.instagram.com/avocawhitefield.bangalore/reel/DbBAZJoTHRd/',
    pressTitle: 'Avoca Whitefield',
    pressSubtitle: 'VOGUE',
    pressFeature: 'SPOTLIGHT FEATURE ON BESPOKE SCALP & BALAYAGE ARTISTRY',
  },
];

function ReelCard({ post }: { post: InstagramPost }) {
  const isVideo = Boolean(post.videoSrc?.endsWith('.mp4') || post.videoSrc?.includes('video'));

  return (
    <a
      href={post.postUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="relative aspect-[4/5] sm:aspect-[4/5] lg:aspect-[9/14] w-full flex-shrink-0 overflow-hidden group block cursor-pointer bg-[#241815] select-none"
    >
      {/* 1. Video / Image Media Layer */}
      {isVideo ? (
        <video
          src={post.videoSrc}
          poster={post.posterSrc}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-[0.92]"
        />
      ) : (
        post.posterSrc && (
          <Image
            src={post.posterSrc}
            alt="Avoca Salon Treatment"
            fill
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 25vw"
          />
        )
      )}

      {/* 2. Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25 group-hover:from-black/80 transition-colors duration-300 pointer-events-none" />

      {/* 3. Center Pause Button Icon Overlay */}
      <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full backdrop-blur-md border border-white/40 flex items-center justify-center text-white bg-black/30 group-hover:bg-[#B45338] group-hover:scale-110 transition-all duration-300 shadow-xl">
          <Pause className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
        </div>
      </div>
    </a>
  );
}

export default function InstagramReelsFeed() {
  const instaProfileUrl = 'https://instagram.com/avocawhitefield.bangalore';

  return (
    <section className="w-full bg-[#F5EDE6] pt-10 sm:pt-14 border-b border-[#EADCCE] overflow-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 mb-6 sm:mb-8 flex items-center justify-between">
        <a
          href={instaProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 sm:gap-3 group cursor-pointer"
        >
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#241815] font-normal group-hover:text-[#B45338] transition-colors">
            Follow us
          </h2>
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#241815]/30 flex items-center justify-center text-[#241815] group-hover:text-[#B45338] group-hover:border-[#B45338] transition-colors">
            <InstagramIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
        </a>

        <a
          href={instaProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#B45338] hover:text-[#241815] transition-colors"
        >
          @avocawhitefield
        </a>
      </div>

      {/* Grid / Horizontal Slider */}
      <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none scrollbar-none w-full">
        {INSTA_POSTS.map((post) => {
          if (post.type === 'reel') {
            return (
              <div key={post.id} className="w-[80vw] sm:w-full snap-center flex-shrink-0">
                <ReelCard post={post} />
              </div>
            );
          }

          return (
            <a
              key={post.id}
              href={post.postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-[80vw] sm:w-full snap-center flex-shrink-0 relative aspect-[4/5] sm:aspect-[4/5] lg:aspect-[9/14] bg-[#241815] p-6 sm:p-8 lg:p-10 flex flex-col justify-between items-center text-center text-[#F5EDE6] group overflow-hidden border-l sm:border-l-0 border-[#EADCCE]/10 cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-[#B45338]/20 via-transparent to-black/40 pointer-events-none" />

              {/* Brand Header */}
              <div className="z-10 mt-2 sm:mt-4">
                <span className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#E8A593] font-light tracking-wide block">
                  {post.pressTitle}
                </span>
                <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.3em] text-[#F5EDE6]/60 mt-0.5 block">
                  Luxury Unisex Escape
                </span>
              </div>

              {/* Feature Body */}
              <div className="z-10 my-auto py-2">
                <span className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-wider uppercase text-white font-normal block mb-3 group-hover:text-[#E8A593] transition-colors">
                  {post.pressSubtitle}
                </span>
                <div className="w-8 sm:w-12 h-px bg-[#E8A593]/50 mx-auto mb-3" />
                <p className="text-[9px] sm:text-[10px] lg:text-[11px] font-semibold tracking-[0.2em] sm:tracking-[0.25em] uppercase text-[#F5EDE6]/80 leading-relaxed max-w-[220px] mx-auto">
                  {post.pressFeature}
                </p>
              </div>

              {/* Profile Link */}
              <div className="z-10 mb-2">
                <span className="text-[8px] sm:text-[9px] tracking-[0.2em] uppercase text-[#E8A593] border-b border-[#E8A593]/40 pb-0.5 group-hover:border-[#E8A593] transition-colors">
                  @avocawhitefield.bangalore
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}