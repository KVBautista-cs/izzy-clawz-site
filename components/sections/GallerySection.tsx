const galleryPlaceholders = [1, 2, 3, 4, 5, 6];

export default function GallerySection() {
  return (
    <section className="px-5 py-16">
  <div className="mx-auto max-w-md rounded-[2rem] bg-white/76 p-6 backdrop-blur-md">
        <p className="text-[11px] uppercase tracking-[0.35em] text-[#9a7286]">
          Gallery
        </p>

        <h2 className="mt-3 font-serif text-3xl leading-tight text-[#2d1b25]">
          Sets that speak for themselves
        </h2>

        <p className="mt-4 text-sm leading-7 text-[#6e5261]">
          Swap these placeholders with real photography once you get the final
          images.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4">
          {galleryPlaceholders.map((item) => (
            <div
              key={item}
              className="aspect-[3/4] rounded-[1.75rem] border border-[#efd6e0] bg-gradient-to-b from-[#f7dce8] to-[#fff4f8] p-3 shadow-[0_8px_30px_rgba(205,153,177,0.1)]"
            >
              <div className="flex h-full items-center justify-center rounded-[1.25rem] border border-dashed border-[#d8b4c4] bg-white/60 text-center text-sm leading-5 text-[#815f70]">
                Photo {item}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}