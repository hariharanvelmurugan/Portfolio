import { MapPin, Search, Star } from 'lucide-react';
import { PreviewFrame, type PreviewPalette } from './PreviewFrame';

const palette: PreviewPalette = {
  bg: '#fffdf7',
  bar: '#f7f3e8',
  border: '#e8e0cc',
  text: '#1c2f27',
  muted: '#6b7a72',
  accent: '#0f766e',
};

const HOTELS = [
  { name: 'Sea Breeze Villa', area: 'Rock Beach', price: '₹4,200', rating: '4.8', gradient: 'linear-gradient(135deg,#fbbf24,#f97316 55%,#0ea5e9)' },
  { name: 'Palm Cove Stay', area: 'Serenity Beach', price: '₹3,650', rating: '4.6', gradient: 'linear-gradient(135deg,#34d399,#0d9488 60%,#0369a1)' },
  { name: 'Heritage Courtyard', area: 'White Town', price: '₹5,100', rating: '4.9', gradient: 'linear-gradient(135deg,#fda4af,#fb923c 55%,#7c3aed)' },
];

/** Travel & hotel booking preview for Pondicherry Hunt. */
export function PondicherryPreview({ className }: { className?: string }) {
  return (
    <PreviewFrame
      label="pondicherryhunt / stays / explore"
      description="Pondicherry Hunt travel platform with destination banner and hotel listings"
      palette={palette}
      className={className}
    >
      <div aria-hidden="true">
        <div className="flex items-center gap-1.5">
          <span className="flex flex-1 items-center gap-1.5 rounded-full border border-[#e8e0cc] bg-white px-2.5 py-1.5">
            <Search className="h-2.5 w-2.5 text-[#0f766e]" />
            <span className="text-[7.5px] text-[#6b7a72]">Where to? Pondicherry</span>
          </span>
          <span className="rounded-full bg-[#0f766e] px-2 py-1.5 font-mono text-[6.5px] text-white">Search</span>
        </div>

        {/* Destination banner */}
        <div className="relative mt-2 overflow-hidden rounded-lg">
          <div className="relative h-[64px] w-full" style={{ background: 'linear-gradient(180deg,#fde68a 0%,#fbbf24 42%,#38bdf8 43%,#0ea5e9 100%)' }}>
            <span className="absolute right-4 top-2 h-6 w-6 rounded-full bg-[#fff7d6] shadow-[0_0_18px_6px_rgba(254,240,138,0.65)]" />
            <svg className="absolute bottom-0 left-0 h-6 w-full" viewBox="0 0 400 24" preserveAspectRatio="none">
              <path d="M0 12 Q 20 4 40 12 T 80 12 T 120 12 T 160 12 T 200 12 T 240 12 T 280 12 T 320 12 T 360 12 T 400 12 V24 H0 Z" fill="#0f766e" opacity="0.35" />
              <path d="M0 18 Q 25 11 50 18 T 100 18 T 150 18 T 200 18 T 250 18 T 300 18 T 350 18 T 400 18 V24 H0 Z" fill="#0b5c55" opacity="0.55" />
            </svg>
            <div className="absolute bottom-1.5 left-2.5">
              <p className="font-display text-[10px] font-semibold text-white drop-shadow">Discover Pondicherry</p>
              <p className="flex items-center gap-1 font-mono text-[6px] text-white/90">
                <MapPin className="h-2 w-2" /> Paradise Beach · White Town
              </p>
            </div>
          </div>
        </div>

        {/* Hotel cards */}
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {HOTELS.map((hotel) => (
            <div key={hotel.name} className="overflow-hidden rounded-md border border-[#e8e0cc] bg-white">
              <div className="relative h-9" style={{ background: hotel.gradient }}>
                <span className="absolute bottom-1 left-1 rounded-sm bg-black/30 px-1 py-px font-mono text-[5.5px] text-white backdrop-blur-sm">
                  {hotel.area}
                </span>
              </div>
              <div className="p-1.5">
                <p className="truncate text-[7px] font-medium text-[#1c2f27]">{hotel.name}</p>
                <div className="mt-0.5 flex items-center justify-between">
                  <span className="font-mono text-[6.5px] text-[#0f766e]">{hotel.price}</span>
                  <span className="flex items-center gap-0.5 font-mono text-[6px] text-[#6b7a72]">
                    <Star className="h-1.5 w-1.5 fill-[#f59e0b] text-[#f59e0b]" /> {hotel.rating}
                  </span>
                </div>
                <span className="mt-1 block rounded-sm bg-[#f0fdfa] px-1 py-0.5 text-center font-mono text-[5.5px] text-[#0f766e]">
                  Book room
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between font-mono text-[6px] text-[#6b7a72]">
          <span>Secure checkout · Stripe</span>
          <span className="flex gap-1">
            <span className="rounded-sm border border-[#e8e0cc] px-1 py-px">2 guests</span>
            <span className="rounded-sm border border-[#e8e0cc] px-1 py-px">1 room</span>
          </span>
        </div>
      </div>
    </PreviewFrame>
  );
}
