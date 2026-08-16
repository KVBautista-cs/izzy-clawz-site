"use client";

import { useEffect, useState } from "react";

const menuItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Signature Looks", href: "#signature" },
  { label: "The Nail Vault", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function NavigationMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [showMenuButton, setShowMenuButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowMenuButton(window.scrollY > 250);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Hamburger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        className={`fixed left-5 top-5 z-50 flex h-10 w-10 flex-col items-center justify-center gap-[4px] rounded-full border border-white/50 bg-white/45 shadow-sm backdrop-blur-md transition-all duration-300 active:scale-95 ${
            showMenuButton
            ? "translate-y-0 opacity-100"
            : "-translate-y-3 pointer-events-none opacity-0"
        }`}
        >
        <span className="h-[1.5px] w-4 bg-[#2d1b25]" />
        <span className="h-[1.5px] w-4 bg-[#2d1b25]" />
        <span className="h-[1.5px] w-4 bg-[#2d1b25]" />
        </button>

      {/* Menu */}
      <div
        className={`fixed inset-0 z-[60] transition ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Darkened background */}
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMenu}
          className={`absolute inset-0 bg-[#2d1b25]/40 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Sliding panel */}
        <nav
          className={`absolute left-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-[#f9edf2]/95 px-7 pb-8 pt-8 shadow-2xl backdrop-blur-xl transition-transform duration-300 ease-out ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-3xl text-[#c85f90] [font-family:var(--font-script)]">
              Izzy’s Clawz
            </p>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/60 text-xl text-[#2d1b25]"
            >
              ×
            </button>
          </div>

          <div className="mt-12 flex flex-col">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="border-b border-[#e5cbd6] py-5 text-2xl text-[#2d1b25] transition hover:pl-2 hover:text-[#c85f90] [font-family:var(--font-playfair)]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="https://izzysclawz.as.me/schedule/78845d2b"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto rounded-full bg-[#2d1b25] px-6 py-4 text-center text-sm text-white transition active:scale-[0.98]"
          >
            Book Appointment
          </a>

          <p className="mt-4 text-center text-[10px] uppercase tracking-[0.25em] text-[#9a7286]">
            Bartlett, Tennessee
          </p>
        </nav>
      </div>
    </>
  );
}