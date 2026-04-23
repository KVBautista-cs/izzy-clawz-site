const featuredServices = [
  {
    title: "Freestyle Sets",
    text: "Bold, creative sets with Izzy touch.",
  },
  {
    title: "Basic Fullsets",
    text: "Clean, polished sets for an everyday luxe look.",
  },
  {
    title: "Nail Art Sets",
    text: "Detailed designs, hand painted art, and statement looks.",
  },
  {
    title: "Shorties",
    text: "Cute short sets with personality.",
  },
  {
    title: "Fill Ins",
    text: "For returning clients who need a refresh.",
  },
  {
    title: "Acrylic Toes",
    text: "Toe services with the same polished finish.",
  },
];

export default function ServicesSection() {
  return (
        <section className="px-5 py-16">
      <div className="mx-auto max-w-md rounded-[2rem] bg-white/76 p-6 backdrop-blur-md">
        <p className="text-[11px] uppercase tracking-[0.35em] text-[#9a7286]">
          Services
        </p>

        <h2 className="mt-3 font-serif text-3xl leading-tight text-[#2d1b25]">
          Featured services
        </h2>

        <div className="mt-8 space-y-4">
          {featuredServices.map((service) => (
            <article
              key={service.title}
              className="rounded-[2rem] border border-[#efd6e0] bg-white/80 p-5 shadow-[0_8px_30px_rgba(205,153,177,0.12)]"
            >
              <p className="font-serif text-xl text-[#2d1b25]">
                {service.title}
              </p>
              <p className="mt-2 text-sm leading-6 text-[#6e5261]">
                {service.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}