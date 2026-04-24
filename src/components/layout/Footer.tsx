"use client";

import Link from "next/link";
import FadeIn from "@/components/motion/FadeIn";

const links = [
  { label: "Chalets", href: "/chalets" },
  { label: "Dining", href: "/dining" },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#1a1108] text-white">
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(ellipse 80% 60% at 50% 100%, #6e5a4622 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid gap-16 md:grid-cols-[1.2fr_1fr_1fr] md:gap-12">
          <FadeIn delay={0}>
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-white/40">
                Ermitage d&apos;Akchour
              </p>
              <h3 className="mt-4 max-w-xs font-[var(--font-heading)] text-3xl font-light leading-tight text-white/90 md:text-4xl">
                A sanctuary shaped by mountains and river.
              </h3>
              <div className="mt-8">
                <a
                  href="https://via.eviivo.com/dakchour91000"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 text-[13px] tracking-wide text-white/80 transition-all duration-500 hover:border-[#d8c7af]/60 hover:bg-[#d8c7af]/8 hover:text-white"
                >
                  Reserve your stay
                  <span className="text-[#d8c7af]">→</span>
                </a>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-white/35">
                Navigate
              </p>
              <nav className="mt-6 flex flex-col gap-3">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="w-fit text-sm text-white/55 transition-all duration-300 hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </FadeIn>

          <FadeIn delay={0.18}>
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-white/35">
                Find us
              </p>
              <div className="mt-6 space-y-4">
                <p className="text-sm leading-7 text-white/50">
                  Akchour, Chefchaouen<br />
                  Talassemtane National Park<br />
                  Morocco
                </p>
                <a
                  href="https://mail.google.com/mail/?view=cm&to=akchour.ermitage@gmail.com"
                  target="_blank"
                  rel="noreferrer"
                  className="block text-sm text-white/50 transition hover:text-white"
                >
                  Contact us
                </a>
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-white/8 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-[11px] text-white/25">
            © {new Date().getFullYear()} Ermitage d&apos;Akchour. All rights reserved.
          </p>
          <p className="text-[11px] text-white/20">
            Akchour · Chefchaouen · Morocco
          </p>
        </div>
      </div>
    </footer>
  );
}
