import ParallaxHero from "@/components/motion/ParallaxHero";
import ScrollReveal from "@/components/motion/ScrollReveal";
import FadeIn from "@/components/motion/FadeIn";
import TextReveal from "@/components/motion/TextReveal";
import TiltCard from "@/components/motion/TiltCard";

const wellness = [
  {
    title: "Wellness",
    text: "Moments of calm, restoration, and inner balance in a natural setting.",
    image: "/assets/experience/wellness/experience-wellness-01.jpg",
    tag: "Calm · Restore",
  },
  {
    title: "Stillness",
    text: "A quieter rhythm shaped by rest, care, and presence.",
    image: "/assets/experience/wellness/experience-wellness-02.jpg",
    tag: "Rest · Presence",
  },
  {
    title: "Restoration",
    text: "A gentle experience designed to help you slow down and reconnect.",
    image: "/assets/experience/wellness/experience-wellness-03.jpg",
    tag: "Breathe · Reconnect",
  },
];

const adventure = [
  {
    title: "Adventure",
    text: "Rivers, mountains, and the raw beauty of Akchour.",
    image: "/assets/experience/adventure/experience-adventure-01.jpeg",
    tag: "Wild · Free",
  },
  {
    title: "Trails",
    text: "Paths through nature that invite discovery and movement.",
    image: "/assets/experience/adventure/experience-adventure-02.jpg",
    tag: "Hike · Discover",
  },
  {
    title: "Landscape",
    text: "A landscape shaped by wild beauty, depth, and calm energy.",
    image: "/assets/experience/adventure/experience-adventure-03.jpg",
    tag: "Gorges · Light",
  },
];

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-[#f5f1e8] text-[#1f2a24]">

      {/* ── Hero ── */}
      <section className="relative flex min-h-[88vh] items-end overflow-hidden text-white">
        <ParallaxHero src="/assets/experience/experience-hero.jpg" alt="Experience at Ermitage d'Akchour" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <FadeIn delay={0.4} direction="none">
            <p className="text-[10px] uppercase tracking-[0.36em] text-[#d8c7af]/80">Experience</p>
          </FadeIn>
          <div className="mt-6">
            <TextReveal
              text="Between stillness and adventure"
              as="h1"
              className="max-w-4xl font-[var(--font-heading)] text-5xl leading-none md:text-7xl"
              delay={0.6}
              stagger={0.07}
            />
          </div>
          <FadeIn delay={1.4} direction="up">
            <p className="mt-7 max-w-xl text-base leading-8 text-white/72 md:text-lg">
              From restorative wellness to the raw beauty of the surrounding
              landscape, each experience brings you closer to the soul of Akchour.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Intro ── */}
      <section className="px-6 py-28 md:px-10 md:py-40">
        <ScrollReveal>
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-24">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#6e5a46]">The rhythm of the retreat</p>
              <div className="mt-1 h-px w-8 bg-[#6e5a46]/40 section-line" />
              <TextReveal
                text="A balance between restoration and discovery"
                as="h2"
                className="mt-7 font-[var(--font-heading)] text-4xl leading-none md:text-5xl xl:text-6xl"
                delay={0.1}
              />
            </div>
            <FadeIn delay={0.3} direction="up">
              <p className="max-w-2xl text-base leading-8 text-[#1f2a24]/68 md:text-lg md:leading-9">
                Experience at Ermitage is shaped by contrast in the best sense:
                moments of stillness and care, and moments of movement through
                the landscapes of Akchour. Together, they create a stay that feels
                both grounding and alive.
              </p>
            </FadeIn>
          </div>
        </ScrollReveal>
      </section>

      {/* ── Wellness ── */}
      <section className="px-6 pb-28 md:px-10 md:pb-28">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#6e5a46]">Wellness</p>
            <div className="mt-1 h-px w-8 bg-[#6e5a46]/40 section-line" />
            <TextReveal
              text="A slower rhythm for rest and restoration"
              as="h2"
              className="mt-7 max-w-2xl font-[var(--font-heading)] text-4xl leading-none md:text-5xl xl:text-6xl"
              delay={0.1}
            />

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {wellness.map((item, i) => (
                <FadeIn key={item.image} delay={i * 0.1} direction="up">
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
        </ScrollReveal>
      </section>

      {/* ── Wellness program CTA ── */}
      <section className="px-6 pb-28 md:px-10 md:pb-28">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl">
            <div className="flex items-center justify-between rounded-[32px] border border-[#1f2a24]/6 bg-white/50 px-10 py-10 shadow-[0_12px_40px_rgba(31,42,36,0.04)] backdrop-blur-sm">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#6e5a46]">Wellness Program</p>
                <p className="mt-2 font-[var(--font-heading)] text-2xl md:text-3xl">Discover our full wellness offerings</p>
              </div>
              <a
                href="/assets/documents/wellness-program.pdf"
                target="_blank"
                rel="noreferrer"
                className="hidden flex-shrink-0 items-center gap-2 rounded-full border border-[#1f2a24]/20 px-6 py-3 text-sm text-[#1f2a24]/70 transition hover:border-[#1f2a24]/40 hover:text-[#1f2a24] md:flex"
              >
                View program <span>↗</span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── Adventure ── */}
      <section className="px-6 pb-28 md:px-10 md:pb-36">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#6e5a46]">Adventure</p>
            <div className="mt-1 h-px w-8 bg-[#6e5a46]/40 section-line" />
            <TextReveal
              text="Nature, movement, and the wild beauty of Akchour"
              as="h2"
              className="mt-7 max-w-2xl font-[var(--font-heading)] text-4xl leading-none md:text-5xl xl:text-6xl"
              delay={0.1}
            />

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {adventure.map((item, i) => (
                <FadeIn key={item.image} delay={i * 0.1} direction="up">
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
        </ScrollReveal>
      </section>
    </main>
  );
}
