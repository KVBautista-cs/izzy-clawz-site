export default function AboutSection() {
  return (
    <section id="about" className="px-5 py-16">
      <div className="mx-auto max-w-md rounded-[2rem] bg-white/72 p-6 backdrop-blur-md">
        
        <p className="text-[11px] uppercase tracking-[0.35em] text-[#9a7286]">
          About
        </p>

        <h2 className="mt-3 text-[34px] leading-[1.2] text-[#2d1b25] [font-family:var(--font-script)]">
          Soft glam. Custom nails.
        </h2>

        <p className="mt-5 text-sm leading-7 text-[#6e5261]">
          I’m a licensed nail technician with over five years of experience specializing in Gel-X and acrylic enhancements.
          I provide a private, suite-based experience in Bartlett, focused on quality, cleanliness, and attention to detail.
          From simple sets to detailed custom designs, every service is tailored to fit your style.
        </p>

        <a
          href="https://izzysclawz.as.me/schedule/78845d2b"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-block rounded-full bg-[#2d1b25] px-6 py-3 text-sm text-white shadow-lg shadow-[#d7a8bc]/40 transition hover:-translate-y-1 active:scale-[0.97]"
        >
          Book with Izzy
        </a>

      </div>
    </section>
  );
}