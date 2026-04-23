export default function AboutSection() {
  return (
        <section className="px-5 py-16">
      <div className="mx-auto max-w-md rounded-[2rem] bg-white/72 p-6 backdrop-blur-md">
        <p className="text-[11px] uppercase tracking-[0.35em] text-[#9a7286]">
          About
        </p>

        <h2 className="mt-3 font-serif text-3xl leading-tight text-[#2d1b25]">
          Custom nail artistry with a soft glam edge.
        </h2>

        <p className="mt-4 text-sm leading-7 text-[#6e5261]">
          Based in Bartlett, Izzy Clawz creates playful, polished sets that feel
          feminine, fresh, and made to get noticed.
        </p>

        <button className="mt-6 rounded-full bg-[#2d1b25] px-6 py-3 text-sm text-white shadow-lg shadow-[#d7a8bc]/40">
          Book with Izzy
        </button>
      </div>
    </section>
  );
}