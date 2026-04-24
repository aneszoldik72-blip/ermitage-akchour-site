import ParallaxHero from "@/components/motion/ParallaxHero";
import ScrollReveal from "@/components/motion/ScrollReveal";
import FadeIn from "@/components/motion/FadeIn";
import TextReveal from "@/components/motion/TextReveal";
import TiltCard from "@/components/motion/TiltCard";

const galleryImages = [
  { src: "/assets/gallery/gallery-02.jpg", span: "tall" },
  { src: "/assets/gallery/gallery-03.jpg", span: "normal" },
  { src: "/assets/gallery/gallery-04.jpg", span: "normal" },
  { src: "/assets/gallery/gallery-05.jpg", span: "wide" },
  { src: "/assets/gallery/gallery-06.jpg", span: "normal" },
  { src: "/assets/gallery/gallery-07.jpg", span: "tall" },
  { src: "/assets/gallery/gallery-08.jpg", span: "normal" },
  { src: "/assets/gallery/gallery-09.jpg", span: "normal" },
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-[#f5f1e8] text-[#1f2a24]">

      {/* ── Hero ── */}
      <section className="relative flex min-h-screen items-end overflow-hidden text-white">
        <ParallaxHero src="/assets/gallery/gallery-01.jpg" alt="Gallery at Ermitage d'Akchour" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/35" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 md:px-10">
          <FadeIn delay={0.4} direction="none">
            <p className="text-[10px] uppercase tracking-[0.36em] text-[#d8c7af]/80">Gallery</p>
          </FadeIn>
          <div className="mt-6">
            <TextReveal
              text="A visual journey through Ermitage d'Akchour"
              as="h1"
              className="max-w-4xl font-[var(--font-heading)] text-5xl leading-none md:text-7xl"
              delay={0.6}
              stagger={0.06}
            />
          </div>
          <FadeIn delay={1.4} direction="up">
            <p className="mt-7 max-w-xl text-base leading-8 text-white/72 md:text-lg">
              A collection of spaces, textures, landscapes, and quiet moments
              that express the atmosphere of the retreat.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Intro ── */}
      <section className="px-6 py-28 md:px-10 md:py-40">
        <ScrollReveal>
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-24">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#6e5a46]">Visual atmosphere</p>
              <div className="mt-1 h-px w-8 bg-[#6e5a46]/40 section-line" />
              <TextReveal
                text="A gallery shaped by light, nature, and stillness"
                as="h2"
                className="mt-7 font-[var(--font-heading)] text-4xl leading-none md:text-5xl xl:text-6xl"
                delay={0.1}
              />
            </div>
            <FadeIn delay={0.3} direction="up">
              <p className="max-w-2xl text-base leading-8 text-[#1f2a24]/68 md:text-lg md:leading-9">
                Through mountain views, river moments, interiors, and quiet
                details, the gallery reflects the mood of Ermitage d&apos;Akchour
                beyond words.
              </p>
            </FadeIn>
          </div>
        </ScrollReveal>
      </section>

      {/* ── Masonry Grid ── */}
      <section className="px-6 pb-28 md:px-10 md:pb-36">
        <div className="mx-auto max-w-7xl">

          {/* Row 1: tall left + 2 stacked right */}
          <div className="mb-6 grid gap-6 md:grid-cols-[1fr_1fr_1fr]">
            <FadeIn delay={0} direction="up">
              <TiltCard
                innerClassName="overflow-hidden rounded-[32px] border border-[#1f2a24]/6 shadow-[0_16px_48px_rgba(31,42,36,0.06)]"
                intensity={3}
              >
                <div className="overflow-hidden rounded-[32px]">
                  <img
                    src={galleryImages[0].src}
                    alt="Gallery 1"
                    className="h-[560px] w-full object-cover transition duration-700"
                  />
                </div>
              </TiltCard>
            </FadeIn>
            <div className="flex flex-col gap-6">
              <FadeIn delay={0.1} direction="up">
                <TiltCard
                  innerClassName="overflow-hidden rounded-[32px] border border-[#1f2a24]/6 shadow-[0_16px_48px_rgba(31,42,36,0.06)]"
                  intensity={3}
                >
                  <div className="overflow-hidden rounded-[32px]">
                    <img
                      src={galleryImages[1].src}
                      alt="Gallery 2"
                      className="h-[268px] w-full object-cover transition duration-700"
                    />
                  </div>
                </TiltCard>
              </FadeIn>
              <FadeIn delay={0.18} direction="up">
                <TiltCard
                  innerClassName="overflow-hidden rounded-[32px] border border-[#1f2a24]/6 shadow-[0_16px_48px_rgba(31,42,36,0.06)]"
                  intensity={3}
                >
                  <div className="overflow-hidden rounded-[32px]">
                    <img
                      src={galleryImages[2].src}
                      alt="Gallery 3"
                      className="h-[268px] w-full object-cover transition duration-700"
                    />
                  </div>
                </TiltCard>
              </FadeIn>
            </div>
            <FadeIn delay={0.25} direction="up">
              <TiltCard
                innerClassName="overflow-hidden rounded-[32px] border border-[#1f2a24]/6 shadow-[0_16px_48px_rgba(31,42,36,0.06)]"
                intensity={3}
              >
                <div className="overflow-hidden rounded-[32px]">
                  <img
                    src={galleryImages[3].src}
                    alt="Gallery 4"
                    className="h-[560px] w-full object-cover transition duration-700"
                  />
                </div>
              </TiltCard>
            </FadeIn>
          </div>

          {/* Row 2: 3 equal */}
          <div className="grid gap-6 md:grid-cols-3">
            {galleryImages.slice(4).map((img, i) => (
              <FadeIn key={img.src} delay={i * 0.1} direction="up">
                <TiltCard
                  innerClassName="overflow-hidden rounded-[32px] border border-[#1f2a24]/6 shadow-[0_16px_48px_rgba(31,42,36,0.06)]"
                  intensity={3}
                >
                  <div className="overflow-hidden rounded-[32px]">
                    <img
                      src={img.src}
                      alt={`Gallery ${i + 5}`}
                      className="h-[420px] w-full object-cover transition duration-700"
                    />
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
              <p className="text-[10px] uppercase tracking-[0.32em] text-[#6e5a46]">Come experience it</p>
              <TextReveal
                text="The retreat awaits"
                as="h2"
                className="max-w-md font-[var(--font-heading)] text-4xl leading-none md:text-5xl"
                delay={0.1}
              />
              <FadeIn delay={0.35} direction="up">
                <a
                  href="https://via.eviivo.com/dakchour91000"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-3 rounded-full bg-[#1f2a24] px-8 py-4 text-sm font-medium text-[#d8c7af] transition-all duration-500 hover:bg-[#2e3d35] hover:shadow-[0_14px_40px_rgba(31,42,36,0.25)]"
                >
                  Reserve your stay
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
