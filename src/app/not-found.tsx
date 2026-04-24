export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#f5f1e8] px-6 text-center text-[#1f2a24]">
      <p className="text-[10px] uppercase tracking-[0.32em] text-[#6e5a46]">404</p>
      <h1
        className="mt-5 font-[var(--font-heading)] text-5xl leading-none md:text-7xl"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        Page not found
      </h1>
      <p className="mt-6 max-w-sm text-base leading-8 text-[#1f2a24]/60">
        The page you are looking for does not exist or has been moved.
      </p>
      <a
        href="/"
        className="mt-10 inline-flex items-center gap-3 rounded-full border border-[#1f2a24]/20 px-7 py-3.5 text-sm text-[#1f2a24]/70 transition hover:border-[#1f2a24]/40 hover:text-[#1f2a24]"
      >
        Return home
      </a>
    </main>
  );
}
