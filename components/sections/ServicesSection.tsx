const featuredServices = [
  {
    title: "Freestyle Sets",
    text: "Bold, creative sets with Izzy’s signature touch.",
    link: "https://izzysclawz.as.me/schedule/78845d2b/category/Freestyle%2520sets%25F0%259F%25A6%2584%25F0%259F%2592%259E",
  },
  {
    title: "Nail Art Sets",
    text: "Detailed designs, hand-painted art, and statement looks.",
    link: "https://izzysclawz.as.me/schedule/78845d2b/category/Nail%2520art%2520fullsets",
  },
  {
    title: "Shorties",
    text: "Cute short sets with personality.",
    link: "https://izzysclawz.as.me/schedule/78845d2b/category/Shorties%25F0%259F%2598%25AD%25F0%259F%2598%25AD%252FShorties%2520freestyle",
  },
  {
    title: "Fill Ins",
    text: "For returning clients who need a refresh.",
    link: "https://izzysclawz.as.me/schedule/78845d2b/category/Fill%2520ins%25F0%259F%2595%25BA%25F0%259F%258F%25BD%2520(my%2520work%2520only)%2520",
  },
  {
    title: "Acrylic Toes",
    text: "Toe services with the same polished finish.",
    link: "https://izzysclawz.as.me/schedule/78845d2b/category/Acrylic%2520toes%2520%25F0%259F%25A6%25B6%25F0%259F%258F%25BE%25F0%259F%25A7%259A%25F0%259F%258F%25BD%25E2%2580%258D%25E2%2599%2580%25EF%25B8%258F",
  },
  {
    title: "Photo Recreation Sets",
    text: "Have a photo of a set you’d like me to recreate?",
    link: "https://izzysclawz.as.me/schedule/78845d2b/category/Photo%2520recreation%2520set%25F0%259F%2592%2595%25F0%259F%2592%259C",
  },
  {
  title: "Natural Nails",
  text: "Gel manicures, natural nails, and soak offs.",
  link: "https://izzysclawz.as.me/schedule/78845d2b/category/Gel%2520manicures%252Fnatural%2520nails%252Fsoak%2520offs",
  },
  {
    title: "Basic Full Sets",
    text: "Clean, crisp sets for an everyday luxe look.",
    link: "https://izzysclawz.as.me/schedule/78845d2b/category/Basic%2520Fullset%25F0%259F%25A5%25B5",

  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="px-5 py-16">
      <div className="mx-auto max-w-md rounded-[2rem] bg-white/76 p-6 backdrop-blur-md">
        <p className="text-[11px] uppercase tracking-[0.35em] text-[#9a7286]">
          Services
        </p>

        <h2 className="mt-3 text-[38px] leading-tight text-[#2d1b25] [font-family:var(--font-script)]">
          Featured Services
        </h2>

        <div className="mt-8 space-y-4">
          {featuredServices.map((service) => (
            <a
              key={service.title}
              href={service.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <article className="rounded-[2rem] border border-[#efd6e0] bg-white/80 p-5 shadow-[0_8px_30px_rgba(205,153,177,0.12)] transition hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(205,153,177,0.2)]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl text-[#2d1b25] [font-family:var(--font-playfair)]">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#6e5261]">
                      {service.text}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full bg-[#f7d7e6] px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-[#8f3f69]">
                    Book
                  </span>
                </div>
              </article>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}