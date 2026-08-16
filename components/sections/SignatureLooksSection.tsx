"use client";

import { useState } from "react";

const signatureLooks = [
  {
    title: "French Tip",
    image: "/signature/french-tip.jpg",
  },
  {
    title: "Bold ",
    image: "/signature/bold-creative.jpg",
  },
  {
    title: "Luxury + Glam",
    image: "/signature/luxury-glam.jpg",
  },
  {
    title: "Freestyle",
    image: "/signature/freestyle.jpg",
  },
  {
    title: "Seasonal Nails",
    image: "/signature/seasonal.jpg",
  },
  {
    title: "Character Art",
    image: "/signature/character-nail-art.jpg",
  },
];

export default function SignatureLooksSection() {
  const [selectedLook, setSelectedLook] = useState<null | {
    title: string;
    image: string;
  }>(null);

  return (
    <section id="signature" className="px-5 py-16">
      <div className="mx-auto max-w-md">
        <p className="text-[11px] uppercase tracking-[0.35em] text-[#9a7286]">
          Choose your vibe
        </p>

        <h2 className="mt-3 text-[38px] leading-tight text-[#2d1b25] [font-family:var(--font-script)]">
          Signature Looks
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-4">
          {signatureLooks.map((look) => (
            <button
              key={look.title}
              type="button"
              onClick={() => setSelectedLook(look)}
              className="group relative flex min-h-40 overflow-hidden rounded-[1.75rem] border border-[#ead0db] shadow-[0_8px_30px_rgba(205,153,177,0.14)] transition active:scale-[0.97]"
            >
              <img
                src={look.image}
                alt={look.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#2d1b25]/70 via-[#2d1b25]/20 to-transparent" />

              <div className="relative z-10 mt-auto p-4 text-left">
                <p className="text-lg text-white [font-family:var(--font-playfair)]">
                  {look.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedLook && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2d1b25]/80 px-5 backdrop-blur-sm animate-[fadeIn_200ms_ease-out]"
          onClick={() => setSelectedLook(null)}
        >
          <div
          className="relative w-full max-w-md overflow-hidden rounded-[2rem] animate-[popIn_220ms_ease-out]"
          onClick={(e) => e.stopPropagation()}
        >
            <button
              type="button"
              onClick={() => setSelectedLook(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/80 px-3 py-1 text-sm text-[#2d1b25] backdrop-blur-sm"
            >
              Close
            </button>

            <img
              src={selectedLook.image}
              alt={selectedLook.title}
              className="max-h-[80vh] w-full object-contain"
            />

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#2d1b25]/80 to-transparent p-5">
              <p className="text-2xl text-white [font-family:var(--font-playfair)]">
                {selectedLook.title}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}