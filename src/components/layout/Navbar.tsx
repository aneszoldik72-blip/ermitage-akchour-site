"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Home", href: "/" },
  { label: "Chalets", href: "/chalets" },
  { label: "Dining", href: "/dining" },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto max-w-7xl px-6 py-5 md:px-10">
        <div
          className="rounded-[30px] border px-5 py-3 text-white shadow-[0_14px_40px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-all duration-700"
          style={{
            background: scrolled ? "rgba(15,10,5,0.55)" : "rgba(0,0,0,0.22)",
            borderColor: scrolled ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.08)",
          }}
        >
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2.5"
              onClick={() => setOpen(false)}
            >
              <span className="text-sm font-medium uppercase tracking-[0.28em] text-white">
                Ermitage
              </span>
              <span className="hidden text-[10px] uppercase tracking-[0.22em] text-white/40 md:inline">
                d&apos;Akchour
              </span>
            </Link>

            <nav className="hidden items-center gap-1 md:flex">
              {links.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative rounded-full px-4 py-2 text-[13px] tracking-wide transition-all duration-300 ${
                      isActive
                        ? "bg-white/14 text-white"
                        : "text-white/65 hover:bg-white/8 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden md:block">
              <a
                href="https://via.eviivo.com/dakchour91000"
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden rounded-full bg-[#d8c7af] px-5 py-2.5 text-[13px] font-medium text-[#1f2a24] transition-all duration-500 hover:bg-[#ecdec8] hover:shadow-[0_8px_24px_rgba(216,199,175,0.35)]"
              >
                Book Now
              </a>
            </div>

            <button
              type="button"
              onClick={() => setOpen((p) => !p)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-white/10 md:hidden"
              aria-label="Toggle menu"
            >
              <motion.span
                className="text-lg leading-none"
                animate={{ rotate: open ? 45 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {open ? "×" : "☰"}
              </motion.span>
            </button>
          </div>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-4 border-t border-white/10 pt-4 md:hidden">
                  <nav className="flex flex-col gap-1.5">
                    {links.map((link, i) => {
                      const isActive = pathname === link.href;
                      return (
                        <motion.div
                          key={link.href}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <Link
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className={`block rounded-2xl px-4 py-3 text-sm transition ${
                              isActive
                                ? "bg-white/12 text-white"
                                : "text-white/75 hover:bg-white/8 hover:text-white"
                            }`}
                          >
                            {link.label}
                          </Link>
                        </motion.div>
                      );
                    })}
                    <a
                      href="https://via.eviivo.com/dakchour91000"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 rounded-2xl bg-[#d8c7af] px-4 py-3 text-center text-sm font-medium text-[#1f2a24]"
                    >
                      Book Now
                    </a>
                  </nav>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
}
