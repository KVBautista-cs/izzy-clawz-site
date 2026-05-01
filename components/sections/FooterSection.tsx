export default function FooterSection() {
  return (
    <footer className="px-5 pb-10 pt-8">
      <div className="mx-auto max-w-md border-t border-[#efd6e0]/80 pt-6">
        <p className="text-3xl text-[#2d1b25] [font-family:var(--font-script)]">
          Izzy’s Clawz
        </p>

        <p className="mt-2 text-sm text-[#6e5261]">Bartlett, Tennessee</p>

        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 text-sm text-[#2d1b25]">
          <a
            href="https://www.instagram.com/izzys.clawz/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-white/45 px-3 py-2 backdrop-blur-sm transition hover:bg-white/70 active:scale-[0.97]"
          >
            <span>📸</span>
            <span>Instagram</span>
          </a>

          <a
            href="https://www.tiktok.com/@izzys.clawz"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-white/45 px-3 py-2 backdrop-blur-sm transition hover:bg-white/70 active:scale-[0.97]"
          >
            <span>♪</span>
            <span>TikTok</span>
          </a>

          <a
            href="tel:+19014034536"
            className="flex items-center gap-2 rounded-full bg-white/45 px-3 py-2 backdrop-blur-sm transition hover:bg-white/70 active:scale-[0.97]"
          >
            <span>☎</span>
            <span>Call / Text</span>
          </a>

          <a
            href="https://izzysclawz.as.me/schedule/78845d2b"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-[#2d1b25]/90 px-3 py-2 text-white backdrop-blur-sm transition hover:bg-[#2d1b25] active:scale-[0.97]"
          >
            <span>♡</span>
            <span>Book Now</span>
          </a>
        </div>

        <div className="mt-6 space-y-1">
          <p className="text-xs text-[#9a7286]">
            © {new Date().getFullYear()} Izzy’s Clawz
          </p>

          <p className="text-[11px] text-[#b08a9c]">
            Built by{" "}
            <a
              href="https://your-portfolio-link.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              Bautista Tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}