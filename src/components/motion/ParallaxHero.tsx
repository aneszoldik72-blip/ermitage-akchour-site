"use client";

import { useRef, useEffect, useState } from "react";

interface ParallaxHeroProps {
  src: string;
  alt: string;
}

export default function ParallaxHero({ src, alt }: ParallaxHeroProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const img = imgRef.current;
    if (!img) return;

    const onScroll = () => {
      const scrolled = window.scrollY;
      img.style.transform = `scale(1.08) translateY(${scrolled * 0.22}px)`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        style={{
          transform: "scale(1.08)",
          transition: mounted ? "none" : "opacity 1.8s ease",
          opacity: 1,
          willChange: "transform",
        }}
      />
    </div>
  );
}
