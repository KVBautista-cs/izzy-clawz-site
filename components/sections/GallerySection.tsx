"use client";

import { useEffect, useState } from "react";

const galleryImages = [
  "/gallery/gallery1.jpg",
  "/gallery/gallery2.jpg",
  "/gallery/gallery3.jpg",
  "/gallery/gallery4.jpg",
  "/gallery/gallery5.jpg",
  "/gallery/gallery6.jpg",
];

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    galleryImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <section id="gallery" className="px-5 py-16">
      <div className="mx-auto max-w-md rounded-[2rem] bg-white/76 p-6 backdrop-blur-md">
        <p className="text-[11px] uppercase tracking-[0.35em] text-[#9a7286]">
          Gallery
        </p>

        <h2 className="mt-3 text-[38px] leading-tight text-[#2d1b25] [font-family:var(--font-script)]">
          The Nail Vault
        </h2>

        <p className="mt-3 text-sm tracking-wide text-[#9a7286]">
          Nailed & Noticed
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4">
          {galleryImages.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setSelectedImage(src)}
              className="aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-[#efd6e0] bg-[#fbe4ef] p-1.5 shadow-[0_8px_24px_rgba(205,153,177,0.12)] transition active:scale-[0.97]"
            >
              <div className="h-full overflow-hidden rounded-[1.15rem] border border-white/70 bg-white/50">
                <img
                  src={src}
                  alt={`Nail set ${index + 1}`}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition duration-500 hover:scale-105"
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2d1b25]/80 px-5 backdrop-blur-sm animate-[fadeIn_120ms_ease-out]"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-[2rem] animate-[popIn_140ms_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/80 px-3 py-1 text-sm text-[#2d1b25] backdrop-blur-sm cursor-pointer hover:-translate-y-1 transition"
            >
              Close
            </button>

            <img
              src={selectedImage}
              alt="Expanded nail set"
              className="max-h-[82vh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}