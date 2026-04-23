"use client";

import { useEffect } from "react";

const TOTAL_FRAMES = 4;

export default function BackgroundFrames() {
  useEffect(() => {
    const frames = document.querySelectorAll<HTMLElement>(".bg-frame");

    const handleScroll = () => {
      const pageHeight = document.body.scrollHeight - window.innerHeight;
      const scrollY = window.scrollY;
      const progress = Math.min(scrollY / Math.max(pageHeight, 1), 1);

      const rawIndex = progress * (frames.length - 1);
      const activeIndex = Math.round(rawIndex);

      frames.forEach((frame, i) => {
        const distance = Math.abs(rawIndex - i);
        frame.style.opacity = i === activeIndex ? "1" : "0";
        frame.style.filter = `blur(${Math.min(distance * 5, 5)}px)`;
        frame.style.transform = i === activeIndex ? "scale(1.02)" : "scale(1)";
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {Array.from({ length: TOTAL_FRAMES }).map((_, i) => (
        <img
          key={i}
          src={`/nails/frames/frame_${String(i + 1).padStart(4, "0")}.png`}
          alt=""
          className="bg-frame absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out"
          style={{
            opacity: i === 0 ? 1 : 0,
            filter: i === 0 ? "blur(0px)" : "blur(5px)",
            transform: i === 0 ? "scale(1.02)" : "scale(1)",
          }}
        />
      ))}
    </div>
  );
}