const acuityBookingLink =
  "https://izzysclawz.as.me/schedule/78845d2b";

export default function BookingSection() {
  return (
    <section id="contact" className="px-5 py-16">
      <div className="mx-auto max-w-md overflow-hidden rounded-[2rem] border border-[#efd6e0] bg-[#fbe4ef]/80 p-6 shadow-[0_12px_40px_rgba(205,153,177,0.18)] backdrop-blur-md">
        
        {/* Booking */}
        <div className="text-center">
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

        {/* Divider */}
        <div className="my-8 h-px bg-[#d9b8c7]/70" />

        {/* Contact */}
        <div>
          <p className="text-[11px] uppercase tracking-[0.35em] text-[#9a7286]">
            Contact
          </p>

          <h3 className="mt-3 text-[32px] leading-tight text-[#2d1b25] [font-family:var(--font-script)]">
            Questions Before Booking?
          </h3>

          <p className="mt-3 text-sm leading-6 text-[#6e5261]">
            Have a question about a service, design, or appointment? Reach out
            to Izzy directly.
          </p>

          <div className="mt-6 grid gap-3">
            <a
            href="sms:+19014034536"
            className="flex items-center justify-between rounded-full bg-[#2d1b25] px-5 py-3 text-sm text-white transition hover:-translate-y-0.5 hover:bg-[#3a2531] active:scale-[0.98]"
          >
            <span>Text Izzy</span>
            <span aria-hidden="true">→</span>
          </a>

            <a
              href="https://www.instagram.com/izzys.clawz/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-full border border-[#e7cbd7] bg-white/60 px-5 py-3 text-sm text-[#2d1b25] transition hover:-translate-y-0.5 hover:bg-white/80 active:scale-[0.98]"
            >
              <span>Instagram</span>
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="https://www.tiktok.com/@izzys.clawz"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-full border border-[#e7cbd7] bg-white/60 px-5 py-3 text-sm text-[#2d1b25] transition hover:-translate-y-0.5 hover:bg-white/80 active:scale-[0.98]"
            >
              <span>TikTok</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}