const acuityBookingLink = "https://izzysclawz.as.me/schedule/78845d2b";

export default function BookingSection() {
  return (
    <section className="px-5 py-16">
      <div className="mx-auto max-w-md overflow-hidden rounded-[2rem] border border-[#efd6e0] bg-[#fbe4ef]/80 p-6 text-center shadow-[0_12px_40px_rgba(205,153,177,0.18)] backdrop-blur-md">
        <p className="text-[11px] uppercase tracking-[0.35em] text-[#9a7286]">
          Ready to book?
        </p>

        <h2 className="mt-3 text-[40px] leading-tight text-[#2d1b25] [font-family:var(--font-script)]">
          Book Your Set
        </h2>

        <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-[#6e5261]">
          Choose your service, pick your time, and secure your appointment
          through Izzy’s booking site.
        </p>

        <a
          href={acuityBookingLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex rounded-full bg-[#2d1b25] px-7 py-3 text-sm text-white shadow-lg shadow-[#d7a8bc]/40 transition hover:-translate-y-1 hover:bg-[#3a2531] active:scale-[0.97]"
        >
          Schedule Appointment
        </a>

        <p className="mt-4 text-xs text-[#9a7286]">
          Opens Acuity in a new tab.
        </p>
      </div>
    </section>
  );
}