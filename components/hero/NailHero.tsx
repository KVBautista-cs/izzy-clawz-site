export default function NailHero() {
  return (
    <section id="home"className="relative h-screen overflow-hidden text-[#2b1d26]">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(247,233,239,0.42)_0%,rgba(247,233,239,0.10)_30%,rgba(247,233,239,0.18)_65%,rgba(247,233,239,0.45)_100%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.30),transparent_40%)]" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col px-5 pb-6 pt-5">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.35em] text-[#8f6379]">
              Bartlett, Tennessee
            </p>
            <p className="mt-1 text-3xl text-[#c85f90] [font-family:var(--font-script)]">
              Izzy’s Clawz
            </p>
          </div>

          <a
            href="https://izzysclawz.as.me/schedule/78845d2b"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/50 bg-white/30 px-4 py-2 text-sm backdrop-blur-sm transition hover:bg-white/50 active:scale-[0.97]"
          >
            Book
          </a>
        </header>

        <div className="mt-10 max-w-[12rem]">
          <h1 className="text-5xl leading-[0.95] text-[#2d1b25] [font-family:var(--font-playfair)]">
            Where Nails Meet Luxury
          </h1>

          
        </div>

        <div className="mt-auto flex items-center justify-between text-xs uppercase tracking-[0.28em] text-[#8f6379]">
          <span>Scroll to explore</span>
          <span>01</span>
        </div>
      </div>
    </section>
  );
}