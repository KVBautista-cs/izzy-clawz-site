"use client";

import Lottie from "lottie-react";
import butterflyAnimation from "@/animations/butterfly.json";

export default function FloatingButterfly() {
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      <div className="absolute left-1/2 top-1/2 w-16 animate-[butterflyFloat_18s_ease-in-out_infinite]">
        <Lottie animationData={butterflyAnimation} loop autoplay />
      </div>
    </div>
  );
}