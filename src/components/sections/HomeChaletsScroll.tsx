import TiltCard from "@/components/motion/TiltCard";
import TextReveal from "@/components/motion/TextReveal";
import FadeIn from "@/components/motion/FadeIn";
import HorizontalScrollSection from "@/components/motion/HorizontalScrollSection";

const chalets = [
  {
    title: "Ermitage Chalet",
    text: "A quiet retreat shaped by wood, stone, and mountain calm.",
    image: "/assets/home/chalets/home-chalets-ermitage.jpg",
  },
  {
    title: "Swedish Chalet",
    text: "A warm wooden hideaway open to nature and stillness.",
    image: "/assets/home/chalets/home-chalets-swedish-chalet.jpg",
  },
  {
    title: "Zaytouna Suite",
    text: "A spacious suite designed for intimate moments and reconnection.",
    image: "/assets/home/chalets/home-chalets-zaytouna-suite.jpg",
  },
  {
    title: "Swedish Suite",
    text: "A peaceful space to slow down, rest, and recharge.",
    image: "/assets/home/chalets/home-chalets-swedish-suite.jpg",
  },
  {
    title: "River Suite",
    text: "A riverside stay made for quiet mornings and flowing views.",
    image: "/assets/home/chalets/home-chalets-river-suite.jpg",
  },
  {
    title: "Borj Suite",
    text: "An elevated escape with a more creative and secluded spirit.",
    image: "/assets/home/chalets/home-chalets-borj-suite.jpg",
  },
];

const header = (
  <div className="mx-auto max-w-7xl flex max-w-5xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
    <div>
      <p className="text-[10px] uppercase tracking-[0.3em] text-[#6e5a46]">Chalets</p>
      <div className="mt-1 h-px w-8 bg-[#6e5a46]/40 section-line" />
      <TextReveal
        text="Spaces designed for rest, reflection, and reconnection"
        as="h2"
        className="mt-7 max-w-md font-[var(--font-heading)] text-4xl leading-none md:text-5xl xl:text-6xl"
        delay={0.1}
      />
    </div>
    <FadeIn delay={0.3} direction="up">
      <p className="max-w-sm text-base leading-8 text-[#1f2a24]/65">
        Built in harmony with nature, our chalets bring together wood,
        stone, mountain light, and quiet comfort.
      </p>
    </FadeIn>
  </div>
);

export default function HomeChaletsScroll() {
  return (
    <HorizontalScrollSection header={header}>
      {chalets.map((chalet) => (
        <TiltCard
          key={chalet.title}
          className="min-w-[320px] md:min-w-[430px] shrink-0"
          innerClassName="overflow-hidden rounded-[32px] border border-[#1f2a24]/6 bg-white/55 shadow-[0_16px_48px_rgba(31,42,36,0.06)]"
        >
          <div className="relative overflow-hidden rounded-[32px]" style={{ height: "var(--card-h, 480px)" }}>
            <img
              src={chalet.image}
              alt={chalet.title}
              className="h-full w-full object-cover transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="max-w-[290px] rounded-[26px] border border-white/20 bg-white/12 p-4 text-white backdrop-blur-md">
                <p className="text-[10px] uppercase tracking-[0.28em] text-white/60">Chalet</p>
                <h3 className="mt-2 font-[var(--font-heading)] text-2xl leading-none">{chalet.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/75">{chalet.text}</p>
              </div>
            </div>
          </div>
        </TiltCard>
      ))}
    </HorizontalScrollSection>
  );
}
