import ParallaxHero from "@/components/motion/ParallaxHero";
import ScrollReveal from "@/components/motion/ScrollReveal";
import FadeIn from "@/components/motion/FadeIn";
import TextReveal from "@/components/motion/TextReveal";
import TiltCard from "@/components/motion/TiltCard";

const chaletTypes = [
  {
    title: "Ermitage Chalet",
    text: "A quiet retreat shaped by wood, stone, and mountain calm.",
    image: "/assets/chalets/ermitage/ermitage-01.jpg",
    tag: "Forest · Privacy",
  },
  {
    title: "Swedish Chalet",
    text: "A warm wooden hideaway open to nature and stillness.",
    image: "/assets/chalets/swedish-chalet/swedish-chalet-01.jpg",
    tag: "Wood · Warmth",
  },
  {
    title: "Zaytouna Suite",
    text: "A spacious suite designed for intimate moments and reconnection.",
    image: "/assets/chalets/zaytouna-suite/zaytouna-suite-01.jpg",
    tag: "Garden · Space",
  },
  {
    title: "Swedish Suite",
    text: "A peaceful space to slow down, rest, and recharge.",
    image: "/assets/chalets/swedish-suite/swedish-suite-01.jpg",
    tag: "Calm · Rest",
  },
  {
    title: "River Suite",
    text: "A riverside stay made for quiet mornings and flowing views.",
    image: "/assets/chalets/river-suite/river-suite-01.jpg",
    tag: "River · Views",
  },
  {
    title: "Borj Suite",
    text: "An elevated escape with a more creative and secluded spirit.",
    image: "/assets/chalets/borj-suite/borj-suite-01.jpg",
    tag: "Tower · Seclusion",
  },
];

export default function ChaletsPage() {
  return (
    <main className="min-h-screen bg-[#f5f1e8] text-[#1f2a24]">

      {/* ── Hero ── */}
      <section className="relative flex min-h-[88vh] items-end overflow-hidden text-white">
        <ParallaxHero src="/assets/chalets/chalets-hero.jpg" alt="Chalets at Ermitage d'Akchour" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <FadeIn delay={0.4} direction="none">
            <p className="text-[10px] uppercase tracking-[0.36em] text-[#d8c7af]/80">Chalets</p>
          </FadeIn>
          <div className="mt-6">
            <TextReveal
              text="Spaces designed for rest, reflection, and reconnection"
              as="h1"
              className="max-w-4xl font-[var(--font-heading)] text-5xl leading-none md:text-7xl"
              delay={0.6}
              stagger={0.065}
            />
          </div>
          <FadeIn delay={1.4} direction="up">
            <p className="mt-7 max-w-xl text-base leading-8 text-white/72 md:text-lg">
              Discover the different stays at Ermitage d&apos;Akchour — each one
              shaped by nature, comfort, and a quiet sense of retreat.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Intro ── */}
      <section className="px-6 py-28 md:px-10 md:py-40">
        <ScrollReveal>
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-24">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#6e5a46]">
                A refined stay in nature
              </p>
              <div className="mt-1 h-px w-8 bg-[#6e5a46]/40 section-line" />
              <TextReveal
                text="Each chalet offers its own mood, rhythm, and atmosphere"
                as="h2"
                className="mt-7 font-[var(--font-heading)] text-4xl leading-none md:text-5xl xl:text-6xl"
                delay={0.1}
              />
            </div>
            <FadeIn delay={0.3} direction="up">
              <p className="max-w-2xl text-base leading-8 text-[#1f2a24]/68 md:text-lg md:leading-9">
                Built in harmony with the landscape, the chalets at Ermitage
                combine natural materials, mountain light, and quiet comfort.
                Whether you are drawn to intimacy, spaciousness, riverside calm,
                or elevated views, each stay is designed to feel grounded,
                soothing, and deeply restorative.
              </p>
            </FadeIn>
          </div>
        </ScrollReveal>
      </section>

      {/* ── Grid ── */}
      <section className="px-6 pb-28 md:px-10 md:pb-36">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {chaletTypes.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.08} direction="up">
                <TiltCard
                  innerClassName="overflow-hidden rounded-[32px] border border-[#1f2a24]/6 bg-white/55 shadow-[0_16px_48px_rgba(31,42,36,0.06)]"
                >
                  <div className="relative h-[500px] overflow-hidden rounded-[32px]">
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
      </section>

      {/* ── CTA ── */}
      <section className="px-6 pb-28 md:px-10 md:pb-36">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col items-center gap-6 rounded-[40px] border border-[#1f2a24]/6 bg-white/50 px-10 py-16 text-center shadow-[0_16px_48px_rgba(31,42,36,0.05)] backdrop-blur-sm">
              <p className="text-[10px] uppercase tracking-[0.32em] text-[#6e5a46]">Reserve</p>
              <TextReveal
                text="Find your perfect stay"
                as="h2"
                className="max-w-lg font-[var(--font-heading)] text-4xl leading-none md:text-5xl"
                delay={0.1}
              />
              <FadeIn delay={0.4} direction="up">
                <a
                  href="https://via.eviivo.com/dakchour91000"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-3 rounded-full bg-[#1f2a24] px-8 py-4 text-sm font-medium text-[#d8c7af] transition-all duration-500 hover:bg-[#2e3d35] hover:shadow-[0_14px_40px_rgba(31,42,36,0.25)]"
                >
                  Check availability
                  <span>→</span>
                </a>
              </FadeIn>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
