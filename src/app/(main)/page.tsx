import ScrollReveal from "@/components/motion/ScrollReveal";
import FadeIn from "@/components/motion/FadeIn";
import TextReveal from "@/components/motion/TextReveal";
import TiltCard from "@/components/motion/TiltCard";
import ParallaxHero from "@/components/motion/ParallaxHero";
import HomeChaletsScroll from "@/components/sections/HomeChaletsScroll";
import HorizontalScrollSection from "@/components/motion/HorizontalScrollSection";

const dining = [
  {
    title: "Atmosphere",
    text: "A dining setting shaped by warmth, nature, and quiet elegance.",
    image: "/assets/home/dining/home-dining-atmosphere-01.jpg",
  },
  {
    title: "Signature Dish",
    text: "Seasonal ingredients and vibrant flavors presented with care.",
    image: "/assets/home/dining/home-dining-dish-01.jpeg",
  },
  {
    title: "Table Setting",
    text: "A sensory experience designed to be savored slowly.",
    image: "/assets/home/dining/home-dining-table-01.jpg",
  },
];

const experiences = [
  {
    title: "Wellness",
    text: "Moments of calm, restoration, and inner balance in a natural setting.",
    image: "/assets/home/experience/home-experience-wellness.jpg",
  },
  {
    title: "Adventure",
    text: "Rivers, mountains, trails, and the wild beauty of Akchour.",
    image: "/assets/home/experience/home-experience-adventure.jpg",
  },
];

const gallery = [
  "/assets/home/gallery/home-gallery-01.jpg",
  "/assets/home/gallery/home-gallery-02.jpg",
  "/assets/home/gallery/home-gallery-03.jpg",
  "/assets/home/gallery/home-gallery-04.jpg",
];

const testimonials = [
  {
    name: "Guest Review",
    text: "A beautiful place to disconnect from the noise of everyday life and reconnect with nature and yourself.",
  },
  {
    name: "Guest Review",
    text: "An amazing retreat in the middle of nature, with peace, beauty, and genuine warmth.",
  },
  {
    name: "Guest Review",
    text: "The atmosphere is incredibly cozy, the team is wonderful, and the whole experience makes you want to come back.",
  },
];

const stats = [
  { value: "6", label: "Unique Stays" },
  { value: "1", label: "Mountain Retreat" },
  { value: "∞", label: "Natural Calm" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f5f1e8] text-[#1f2a24]">

      {/* ── Hero ── */}
      <section className="relative flex min-h-screen items-end overflow-hidden text-white">
        <ParallaxHero src="/assets/home/home-hero-image.jpg" alt="Ermitage d'Akchour" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <FadeIn delay={0.6} direction="none">
            <p className="text-[10px] uppercase tracking-[0.36em] text-[#d8c7af]/80">
              Ermitage d&apos;Akchour · Morocco
            </p>
          </FadeIn>

          <div className="mt-6">
            <TextReveal
              text="An Ecolodge Lost in the Mountains"
              as="h1"
              className="max-w-4xl font-[var(--font-heading)] text-5xl leading-none md:text-7xl xl:text-[5.5rem]"
              delay={0.8}
              stagger={0.07}
            />
          </div>

          <FadeIn delay={1.5} direction="up">
            <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">
              A premium nature retreat where mountains, river, stillness, and
              soulful hospitality come together.
            </p>
          </FadeIn>

          <FadeIn delay={1.9} direction="up">
            <div className="mt-10 flex items-center gap-8">
              <a
                href="https://via.eviivo.com/dakchour91000"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-[#d8c7af] px-7 py-3.5 text-sm font-medium text-[#1f2a24] transition-all duration-500 hover:bg-[#ecdec8] hover:shadow-[0_12px_32px_rgba(216,199,175,0.4)]"
              >
                Reserve your stay
                <span className="text-[#6e5a46]">→</span>
              </a>
              <div className="flex flex-col items-center gap-2">
                <span className="text-[9px] uppercase tracking-[0.4em] text-white/40">Scroll</span>
                <div className="scroll-indicator-line h-10 w-px bg-gradient-to-b from-white/50 to-transparent" />
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Floating badge */}
        <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 lg:block">
          <div className="relative h-24 w-24">
            <div
              className="badge-rotate absolute inset-0 rounded-full border border-white/15"
              style={{
                background: "conic-gradient(from 0deg, transparent 0%, rgba(255,255,255,0.03) 50%, transparent 100%)",
              }}
            />
            <svg viewBox="0 0 100 100" className="badge-rotate absolute inset-0 h-full w-full">
              <defs>
                <path id="circle" d="M 50,50 m -30,0 a 30,30 0 1,1 60,0 a 30,30 0 1,1 -60,0" />
              </defs>
              <text className="fill-white/40 text-[8.5px]" style={{ fontSize: "8.5px", letterSpacing: "3px" }}>
                <textPath href="#circle">AKCHOUR · MOROCCO · NATURE ·</textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-1.5 w-1.5 rounded-full bg-[#d8c7af]/60" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Intro ── */}
      <section className="px-6 py-28 md:px-10 md:py-40">
        <ScrollReveal>
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-24">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#6e5a46]">
                A sanctuary in communion with nature
              </p>
              <div className="mt-1 h-px w-8 bg-[#6e5a46]/40 section-line" />
              <TextReveal
                text="A slower, more soulful escape"
                as="h2"
                className="mt-7 max-w-lg font-[var(--font-heading)] text-4xl leading-none md:text-5xl xl:text-6xl"
                delay={0.1}
              />
            </div>
            <FadeIn delay={0.25} direction="up">
              <p className="max-w-2xl text-base leading-8 text-[#1f2a24]/68 md:text-lg md:leading-9">
                Tucked away in the heart of Akchour, Ermitage d&apos;Akchour
                offers a peaceful retreat shaped by nature, simplicity, and
                presence. Here, the sound of the river, the beauty of the
                mountains, and the warmth of meaningful hospitality come
                together to create a stay that feels grounding, intimate, and
                unforgettable.
              </p>
            </FadeIn>
          </div>
        </ScrollReveal>
      </section>

      {/* ── Stats ── */}
      <ScrollReveal>
        <section className="px-6 pb-28 md:px-10 md:pb-36">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-3 gap-8 rounded-[36px] border border-[#1f2a24]/6 bg-white/40 px-10 py-12 shadow-[0_16px_48px_rgba(31,42,36,0.04)] backdrop-blur-sm md:px-16 md:py-14">
              {stats.map((stat, i) => (
                <FadeIn key={stat.label} delay={i * 0.12} direction="up">
                  <div className="flex flex-col items-center gap-2 text-center">
                    <span className="font-[var(--font-heading)] text-4xl text-[#1f2a24] md:text-6xl">
                      {stat.value}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.28em] text-[#6e5a46]">
                      {stat.label}
                    </span>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Chalets ── */}
      <HomeChaletsScroll />

      {/* ── Dining ── */}
      <HorizontalScrollSection
        header={
          <div className="mx-auto max-w-7xl flex max-w-5xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#6e5a46]">Dining</p>
              <div className="mt-1 h-px w-8 bg-[#6e5a46]/40 section-line" />
              <TextReveal
                text="Seasonal flavors in a setting shaped by nature"
                as="h2"
                className="mt-7 max-w-md font-[var(--font-heading)] text-4xl leading-none md:text-5xl xl:text-6xl"
                delay={0.1}
              />
            </div>
            <FadeIn delay={0.3} direction="up">
              <p className="max-w-sm text-base leading-8 text-[#1f2a24]/65">
                At Ermitage, dining is part of the experience — warm, sensory,
                and deeply connected to the atmosphere of the place.
              </p>
            </FadeIn>
          </div>
        }
      >
        {dining.map((item) => (
          <TiltCard
            key={item.title}
            className="min-w-[320px] md:min-w-[430px] shrink-0"
            innerClassName="overflow-hidden rounded-[32px] border border-[#1f2a24]/6 bg-white/55 shadow-[0_16px_48px_rgba(31,42,36,0.06)]"
          >
            <div className="relative overflow-hidden rounded-[32px]" style={{ height: "var(--card-h, 500px)" }}>
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="max-w-[290px] rounded-[26px] border border-white/20 bg-white/12 p-4 text-white backdrop-blur-md">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-white/60">Dining</p>
                  <h3 className="mt-2 font-[var(--font-heading)] text-2xl leading-none">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/75">{item.text}</p>
                </div>
              </div>
            </div>
          </TiltCard>
        ))}
      </HorizontalScrollSection>

      {/* ── Experience ── */}
      <section className="px-6 pb-28 md:px-10 md:pb-36">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl">
            <div className="flex max-w-5xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#6e5a46]">Experience</p>
                <div className="mt-1 h-px w-8 bg-[#6e5a46]/40 section-line" />
                <TextReveal
                  text="Between stillness and adventure"
                  as="h2"
                  className="mt-7 max-w-md font-[var(--font-heading)] text-4xl leading-none md:text-5xl xl:text-6xl"
                  delay={0.1}
                />
              </div>
              <FadeIn delay={0.3} direction="up">
                <p className="max-w-sm text-base leading-8 text-[#1f2a24]/65">
                  From restorative wellness to the raw beauty of the surrounding
                  landscape, each experience brings you closer to the soul of Akchour.
                </p>
              </FadeIn>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {experiences.map((item) => (
                <TiltCard
                  key={item.title}
                  innerClassName="overflow-hidden rounded-[34px] border border-[#1f2a24]/6 shadow-[0_16px_48px_rgba(31,42,36,0.06)]"
                >
                  <div className="relative h-[560px] overflow-hidden rounded-[34px]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="max-w-[330px] rounded-[28px] border border-white/20 bg-white/12 p-5 text-white backdrop-blur-md">
                        <p className="text-[10px] uppercase tracking-[0.28em] text-white/60">Experience</p>
                        <h3 className="mt-2 font-[var(--font-heading)] text-3xl leading-none">{item.title}</h3>
                        <p className="mt-3 text-sm leading-6 text-white/75">{item.text}</p>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── About ── */}
      <section className="px-6 pb-28 md:px-10 md:pb-36">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-end md:gap-24">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#6e5a46]">About</p>
                <div className="mt-1 h-px w-8 bg-[#6e5a46]/40 section-line" />
                <TextReveal
                  text="More than a stay, a place to reconnect"
                  as="h2"
                  className="mt-7 max-w-md font-[var(--font-heading)] text-4xl leading-none md:text-5xl xl:text-6xl"
                  delay={0.1}
                />
              </div>
              <FadeIn delay={0.3} direction="up">
                <p className="max-w-2xl text-base leading-8 text-[#1f2a24]/68 md:text-lg">
                  Rooted in nature, beauty, and presence, Ermitage d&apos;Akchour
                  invites a slower way of living shaped by contemplation,
                  warmth, and the quiet energy of the mountains.
                </p>
              </FadeIn>
            </div>

            <div className="mt-14">
              <TiltCard
                innerClassName="overflow-hidden rounded-[36px] border border-[#1f2a24]/6 shadow-[0_16px_48px_rgba(31,42,36,0.06)]"
                intensity={3}
              >
                <img
                  src="/assets/home/about/home-about-main.webp"
                  alt="About Ermitage d'Akchour"
                  className="h-[560px] w-full rounded-[36px] object-cover"
                />
              </TiltCard>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── Gallery strip ── */}
      <HorizontalScrollSection
        header={
          <div className="mx-auto max-w-7xl flex max-w-5xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#6e5a46]">Gallery</p>
              <div className="mt-1 h-px w-8 bg-[#6e5a46]/40 section-line" />
              <TextReveal
                text="A glimpse into the atmosphere of Ermitage"
                as="h2"
                className="mt-7 max-w-md font-[var(--font-heading)] text-4xl leading-none md:text-5xl xl:text-6xl"
                delay={0.1}
              />
            </div>
            <FadeIn delay={0.3} direction="up">
              <p className="max-w-sm text-base leading-8 text-[#1f2a24]/65">
                Mountains, river, interiors, quiet details — a visual journey
                through the spirit of the retreat.
              </p>
            </FadeIn>
          </div>
        }
      >
        {gallery.map((image, index) => (
          <TiltCard
            key={image}
            className="min-w-[340px] md:min-w-[520px] shrink-0"
            innerClassName="overflow-hidden rounded-[34px] border border-[#1f2a24]/6 shadow-[0_16px_48px_rgba(31,42,36,0.06)]"
            intensity={3}
          >
            <div className="overflow-hidden rounded-[34px]" style={{ height: "var(--card-h, 440px)" }}>
              <img
                src={image}
                alt={`Gallery image ${index + 1}`}
                className="h-full w-full object-cover transition duration-700"
              />
            </div>
          </TiltCard>
        ))}
      </HorizontalScrollSection>

      {/* ── Testimonials ── */}
      <section className="px-6 pb-28 md:px-10 md:pb-36">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl">
            <div className="flex max-w-5xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#6e5a46]">Testimonials</p>
                <div className="mt-1 h-px w-8 bg-[#6e5a46]/40 section-line" />
                <TextReveal
                  text="Words from those who stayed with us"
                  as="h2"
                  className="mt-7 max-w-md font-[var(--font-heading)] text-4xl leading-none md:text-5xl xl:text-6xl"
                  delay={0.1}
                />
              </div>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {testimonials.map((item, index) => (
                <FadeIn key={index} delay={index * 0.1} direction="up">
                  <div className="h-full rounded-[30px] border border-[#1f2a24]/6 bg-white/65 p-8 shadow-[0_12px_40px_rgba(31,42,36,0.05)] transition-all duration-500 hover:shadow-[0_20px_56px_rgba(31,42,36,0.09)]">
                    <p className="font-[var(--font-heading)] text-4xl leading-none text-[#6e5a46]/60">"</p>
                    <p className="mt-5 text-base leading-8 text-[#1f2a24]/72">{item.text}</p>
                    <div className="mt-8 flex items-center gap-3">
                      <div className="h-px flex-1 bg-[#6e5a46]/15" />
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[#6e5a46]">{item.name}</p>
                    </div>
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
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(110,90,70,0.25) 0%, transparent 65%)",
                }}
              />
              <p className="relative text-[10px] uppercase tracking-[0.36em] text-[#d8c7af]/60">
                Reserve your stay
              </p>
              <TextReveal
                text="Begin your retreat in Akchour"
                as="h2"
                className="relative mx-auto mt-6 max-w-2xl font-[var(--font-heading)] text-4xl leading-none text-white md:text-6xl"
                delay={0.1}
              />
              <FadeIn delay={0.5} direction="up">
                <p className="relative mx-auto mt-6 max-w-md text-base leading-8 text-white/50">
                  Six unique stays in the mountains of Chefchaouen, shaped by
                  nature, calm, and presence.
                </p>
                <a
                  href="https://via.eviivo.com/dakchour91000"
                  target="_blank"
                  rel="noreferrer"
                  className="relative mt-10 inline-flex items-center gap-3 rounded-full bg-[#d8c7af] px-8 py-4 text-sm font-medium text-[#1a1108] transition-all duration-500 hover:bg-[#ecdec8] hover:shadow-[0_14px_40px_rgba(216,199,175,0.35)]"
                >
                  Check availability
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
