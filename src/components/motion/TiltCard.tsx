"use client";

import { useRef, ReactNode, MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  intensity?: number;
}

export default function TiltCard({
  children,
  className = "",
  innerClassName = "",
  intensity = 5,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);

  const rotateX = useSpring(rx, { stiffness: 280, damping: 30 });
  const rotateY = useSpring(ry, { stiffness: 280, damping: 30 });
  const glowX = useSpring(gx, { stiffness: 280, damping: 30 });
  const glowY = useSpring(gy, { stiffness: 280, damping: 30 });

  const shine = useTransform(
    [glowX, glowY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(255,248,235,0.12) 0%, rgba(216,199,175,0.06) 35%, transparent 65%)`
  );

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    rx.set(-(y - 0.5) * intensity * 2);
    ry.set((x - 0.5) * intensity * 2);
    gx.set(x * 100);
    gy.set(y * 100);
  };

  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    gx.set(50);
    gy.set(50);
  };

  return (
    <div className={`${className}`} style={{ perspective: "1400px" }}>
      <motion.div
        ref={ref}
        className={`relative tilt-card-inner ${innerClassName}`}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        whileHover={{ scale: 1.015 }}
        transition={{ scale: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
      >
        {children}
        <motion.div
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
          style={{ background: shine }}
        />
      </motion.div>
    </div>
  );
}
