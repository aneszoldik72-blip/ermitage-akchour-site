import ParallaxHero from "@/components/motion/ParallaxHero";
import ScrollReveal from "@/components/motion/ScrollReveal";
import FadeIn from "@/components/motion/FadeIn";
import TextReveal from "@/components/motion/TextReveal";
import TiltCard from "@/components/motion/TiltCard";

const values = [
  { label: "Nature", text: "Everything at Ermitage is shaped by its setting — the mountains, the river, the light." },
  { label: "Presence", text: "We believe in slowing down, being here, and letting the landscape do its work." },
  { label: "Hospitality", text: "Genuine warmth, thoughtful care, and spaces that feel like they were made for you." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f5f1e8] text-[#1f2a24]">

      {/* ── Hero ── */}
      <section className="relative flex min-h-[88vh] items-end overflow-hidden text-white">
        <ParallaxHero src="/assets/about/about-hero.jpg" alt="About Ermitage d'Akchour" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <FadeIn delay={0.4} direction="none">
            <p className="text-[10px] uppercase tracking-[0.36em] text-[#d8c7af]/80">About</p>
          </FadeIn>
          <div className="mt-6">
            <TextReveal
              text="More than a stay, a place to reconnect"
              as="h1"
              className="max-w-4xl font-[var(--font-heading)] text-5xl leading-none md:text-7xl"
              delay={0.6}
              stagger={0.065}
            />
          </div>
          <FadeIn delay={1.4} direction="up">
            <p className="mt-7 max-w-xl text-base leading-8 text-white/72 md:text-lg">
              Ermitage d&apos;Akchour is shaped by nature, calm, beauty, and a
              slower, more soulful way of living.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Intro ── */}
      <section className="px-6 py-28 md:px-10 md:py-40">
        <ScrollReveal>
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-end md:gap-24">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#6e5a46]">
                The spirit of the place
              </p>
              <div className="mt-1 h-px w-8 bg-[#6e5a46]/40 section-line" />
              <TextReveal
                text="Rooted in nature, presence, and quiet beauty"
                as="h2"
                className="mt-7 font-[var(--font-heading)] text-4xl leading-none md:text-5xl xl:text-6xl"
                delay={0.1}
              />
            </div>
            <FadeIn delay={0.3} direction="up">
              <p className="max-w-2xl text-base leading-8 text-[#1f2a24]/68 md:text-lg md:leading-9">
                Tucked away in Akchour, Ermitage invites a deeper connection with
                the landscape, with stillness, and with yourself. It is a place
                shaped by mountain light, natural textures, thoughtful
                hospitality, and a sense of retreat that feels both intimate and
                restorative.
              </p>
            </FadeIn>
          </div>
        </ScrollReveal>
      </section>

      {/* ── Main image ── */}
      <section className="px-6 pb-28 md:px-10 md:pb-36">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl">
            <TiltCard
              innerClassName="overflow-hidden rounded-[36px] border border-[#1f2a24]/6 shadow-[0_20px_60px_rgba(31,42,36,0.08)]"
              intensity={3}
            >
              <img
                src="/assets/about/about-main-01.webp"
                alt="About Ermitage d'Akchour"
                className="h-[580px] w-full rounded-[36px] object-cover"
              />
            </TiltCard>
          </div>
        </ScrollReveal>
      </section>

      {/* ── Values ── */}
      <section className="px-6 pb-28 md:px-10 md:pb-36">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#6e5a46]">
              What guides us
            </p>
            <div className="mt-1 h-px w-8 bg-[#6e5a46]/40 section-line" />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {values.map((v, i) => (
                <FadeIn key={v.label} delay={i * 0.12} direction="up">
                  <div className="rounded-[28px] border border-[#1f2a24]/6 bg-white/60 p-8 shadow-[0_12px_40px_rgba(31,42,36,0.04)] transition-all duration-500 hover:shadow-[0_20px_56px_rgba(31,42,36,0.08)]">
                    <p className="font-[var(--font-heading)] text-3xl text-[#6e5a46]/50">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-4 font-[var(--font-heading)] text-2xl">{v.label}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#1f2a24]/65">{v.text}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── CTA ── */}
      <section className="px-6 pb-28 md:px-10 md:pb-36">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl">
            <div className="relative overflow-hidden rounded-[40px] bg-[#1a1108] px-10 py-20 text-center text-white md:px-20 md:py-28">
              <div
                className="absolute inset-0 opacity-30"
                style={{ backgroundImage: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(110,90,70,0.25) 0%, transparent 65%)" }}
              />
              <FadeIn direction="none">
                <p className="relative text-[10px] uppercase tracking-[0.36em] text-[#d8c7af]/60">Come stay with us</p>
              </FadeIn>
              <TextReveal
                text="Experience the spirit of Akchour"
                as="h2"
                className="relative mx-auto mt-6 max-w-xl font-[var(--font-heading)] text-4xl leading-none text-white md:text-6xl"
                delay={0.1}
              />
              <FadeIn delay={0.5} direction="up">
                <a
                  href="https://via.eviivo.com/dakchour91000"
                  target="_blank"
                  rel="noreferrer"
                  className="relative mt-10 inline-flex items-center gap-3 rounded-full bg-[#d8c7af] px-8 py-4 text-sm font-medium text-[#1a1108] transition-all duration-500 hover:bg-[#ecdec8] hover:shadow-[0_14px_40px_rgba(216,199,175,0.35)]"
                >
                  Book your retreat
                  <span className="text-[#6e5a46]">→</span>
                </a>
              </FadeIn>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
