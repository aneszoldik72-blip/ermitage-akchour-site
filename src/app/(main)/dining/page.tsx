import ParallaxHero from "@/components/motion/ParallaxHero";
import ScrollReveal from "@/components/motion/ScrollReveal";
import FadeIn from "@/components/motion/FadeIn";
import TextReveal from "@/components/motion/TextReveal";
import TiltCard from "@/components/motion/TiltCard";

const diningMoments = [
  {
    title: "Atmosphere",
    text: "A dining setting shaped by warmth, nature, and quiet elegance.",
    image: "/assets/dining/dining-atmosphere-01.jpg",
    tag: "Ambiance · Light",
  },
  {
    title: "Signature Dish",
    text: "Seasonal ingredients and vibrant flavors presented with care.",
    image: "/assets/dining/dining-dish-01.jpeg",
    tag: "Seasonal · Local",
  },
  {
    title: "Table Setting",
    text: "A sensory experience designed to be savored slowly.",
    image: "/assets/dining/dining-table-01.jpg",
    tag: "Detail · Craft",
  },
];

const highlights = [
  { value: "100%", label: "Local ingredients" },
  { value: "Open", label: "Air terrace" },
  { value: "Daily", label: "Fresh menu" },
];

export default function DiningPage() {
  return (
    <main className="min-h-screen bg-[#f5f1e8] text-[#1f2a24]">

      {/* ── Hero ── */}
      <section className="relative flex min-h-[88vh] items-end overflow-hidden text-white">
        <ParallaxHero src="/assets/dining/dining-hero.jpg" alt="Dining at Ermitage d'Akchour" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <FadeIn delay={0.4} direction="none">
            <p className="text-[10px] uppercase tracking-[0.36em] text-[#d8c7af]/80">Dining</p>
          </FadeIn>
          <div className="mt-6">
            <TextReveal
              text="Seasonal flavors in a setting shaped by nature"
              as="h1"
              className="max-w-4xl font-[var(--font-heading)] text-5xl leading-none md:text-7xl"
              delay={0.6}
              stagger={0.065}
            />
          </div>
          <FadeIn delay={1.4} direction="up">
            <p className="mt-7 max-w-xl text-base leading-8 text-white/72 md:text-lg">
              At Ermitage d&apos;Akchour, dining is part of the experience —
              warm, sensory, and deeply connected to the atmosphere of the place.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Intro ── */}
      <section className="px-6 py-28 md:px-10 md:py-40">
        <ScrollReveal>
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-24">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#6e5a46]">Dining at Ermitage</p>
              <div className="mt-1 h-px w-8 bg-[#6e5a46]/40 section-line" />
              <TextReveal
                text="A warm and sensory experience shaped by atmosphere"
                as="h2"
                className="mt-7 font-[var(--font-heading)] text-4xl leading-none md:text-5xl xl:text-6xl"
                delay={0.1}
              />
            </div>
            <FadeIn delay={0.3} direction="up">
              <p className="max-w-2xl text-base leading-8 text-[#1f2a24]/68 md:text-lg md:leading-9">
                More than a meal, dining at Ermitage is part of the retreat
                itself. It is a moment shaped by light, textures, seasonal
                ingredients, and a quiet sense of presence — designed to be
                enjoyed slowly and remembered for its feeling as much as its
                flavors.
              </p>
            </FadeIn>
          </div>
        </ScrollReveal>
      </section>

      {/* ── Highlights stats ── */}
      <ScrollReveal>
        <section className="px-6 pb-28 md:px-10 md:pb-36">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-3 gap-8 rounded-[36px] border border-[#1f2a24]/6 bg-white/40 px-10 py-12 shadow-[0_16px_48px_rgba(31,42,36,0.04)] backdrop-blur-sm md:px-16 md:py-14">
              {highlights.map((h, i) => (
                <FadeIn key={h.label} delay={i * 0.12} direction="up">
                  <div className="flex flex-col items-center gap-2 text-center">
                    <span className="font-[var(--font-heading)] text-4xl text-[#1f2a24] md:text-5xl">{h.value}</span>
                    <span className="text-[10px] uppercase tracking-[0.28em] text-[#6e5a46]">{h.label}</span>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Moments grid ── */}
      <section className="px-6 pb-28 md:px-10 md:pb-36">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-6 md:grid-cols-3">
              {diningMoments.map((item, i) => (
                <FadeIn key={item.title} delay={i * 0.1} direction="up">
                  <TiltCard
                    innerClassName="overflow-hidden rounded-[32px] border border-[#1f2a24]/6 bg-white/55 shadow-[0_16px_48px_rgba(31,42,36,0.06)]"
                  >
                    <div className="relative h-[520px] overflow-hidden rounded-[32px]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <div className="max-w-[300px] rounded-[26px] border border-white/20 bg-white/12 p-4 text-white backdrop-blur-md">
                          <p className="text-[10px] uppercase tracking-[0.28em] text-[#d8c7af]/70">{item.tag}</p>
                          <h2 className="mt-2 font-[var(--font-heading)] text-2xl leading-none">{item.title}</h2>
                          <p className="mt-3 text-sm leading-6 text-white/72">{item.text}</p>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </FadeIn>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── Menu CTA ── */}
      <section className="px-6 pb-28 md:px-10 md:pb-36">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col items-center gap-6 rounded-[40px] border border-[#1f2a24]/6 bg-white/50 px-10 py-16 text-center shadow-[0_16px_48px_rgba(31,42,36,0.05)] backdrop-blur-sm">
              <p className="text-[10px] uppercase tracking-[0.32em] text-[#6e5a46]">Our Menu</p>
              <TextReveal
                text="Discover the flavors of Ermitage"
                as="h2"
                className="max-w-lg font-[var(--font-heading)] text-4xl leading-none md:text-5xl"
                delay={0.1}
              />
              <FadeIn delay={0.4} direction="up">
                <div className="flex flex-wrap justify-center gap-4">
                  <a
                    href="/assets/documents/dining-menu-ermitage.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 rounded-full bg-[#1f2a24] px-7 py-3.5 text-sm font-medium text-[#d8c7af] transition-all duration-500 hover:bg-[#2e3d35] hover:shadow-[0_14px_40px_rgba(31,42,36,0.25)]"
                  >
                    View menu
                    <span>↗</span>
                  </a>
                  <a
                    href="https://via.eviivo.com/dakchour91000"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 rounded-full border border-[#1f2a24]/20 px-7 py-3.5 text-sm text-[#1f2a24]/70 transition-all duration-500 hover:border-[#1f2a24]/40 hover:text-[#1f2a24]"
                  >
                    Reserve a table
                  </a>
                </div>
              </FadeIn>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
