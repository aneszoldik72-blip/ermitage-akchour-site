"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

type Tag = "h1" | "h2" | "h3" | "h4" | "p" | "span";

interface TextRevealProps {
  text: string;
  className?: string;
  as?: Tag;
  delay?: number;
  stagger?: number;
}

export default function TextReveal({
  text,
  className = "",
  as: Tag = "h2",
  delay = 0,
  stagger = 0.055,
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-6% 0px",
  });

  const words = text.split(" ");

  return (
    <Tag ref={ref as unknown as React.RefObject<HTMLHeadingElement>} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden"
          style={{ marginRight: "0.28em", verticalAlign: "bottom" }}
        >
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{
              duration: 0.85,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
