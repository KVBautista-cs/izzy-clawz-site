export default function NailHero() {
  return (
    <section className="relative h-screen overflow-hidden text-[#2b1d26]">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(247,233,239,0.42)_0%,rgba(247,233,239,0.10)_30%,rgba(247,233,239,0.18)_65%,rgba(247,233,239,0.45)_100%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.30),transparent_40%)]" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col px-5 pb-6 pt-5">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.35em] text-[#8f6379]">
              Bartlett, Tennessee
            </p>
            <p className="mt-1 font-serif text-2xl">Izzy Clawz</p>
          </div>

          <button className="rounded-full border border-white/50 bg-white/30 px-4 py-2 text-sm backdrop-blur-sm">
            Book
          </button>
        </header>

        <div className="mt-10 max-w-[12rem]">
          <h1 className="font-serif text-5xl leading-[0.95] text-[#2d1b25]">
            Cute sets. Luxe finish.
          </h1>

          <p className="mt-4 text-sm leading-6 text-[#5f4654]">
            Custom nail sets with a feminine, elevated feel made to stand out.
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between text-xs uppercase tracking-[0.28em] text-[#8f6379]">
          <span>Scroll to explore</span>
          <span>01</span>
        </div>
      </div>
    </section>
  );
}