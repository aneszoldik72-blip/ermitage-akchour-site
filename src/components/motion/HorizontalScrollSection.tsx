"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionStyle,
} from "framer-motion";

type TrackStyle = MotionStyle & {
  "--card-h"?: string;
};

interface Props {
  header?: ReactNode;
  children: ReactNode;
}

export default function HorizontalScrollSection({
  header,
  children,
}: Props) {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  const [overflow, setOverflow] = useState(0);
  const [cardH, setCardH] = useState(480);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const vh = window.innerHeight;
      const headerH = headerRef.current?.offsetHeight ?? 0;

      setCardH(Math.max(220, vh - headerH - 80 - 32));
      setOverflow(Math.max(0, track.scrollWidth - window.innerWidth));
    };

    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(track);

    if (headerRef.current) {
      ro.observe(headerRef.current);
    }

    window.addEventListener("resize", measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -overflow]);

  const trackStyle: TrackStyle = {
    x,
    "--card-h": `${cardH}px`,
  };

  return (
    <div
      ref={outerRef}
      style={{ height: `calc(100vh + ${overflow}px)` }}
      className="mb-28 md:mb-36"
    >
      <div
        className="sticky top-0 flex h-screen flex-col py-10"
        style={{ overflowX: "clip" }}
      >
        {header && (
          <div ref={headerRef} className="mb-8 flex-none px-6 md:px-10">
            {header}
          </div>
        )}

        <div
          className="flex min-h-0 flex-1 items-center"
          style={{ overflowX: "clip" }}
        >
          <motion.div
            ref={trackRef}
            className="flex gap-6 px-6 md:px-10"
            style={trackStyle}
          >
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}