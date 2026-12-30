import type { ReactNode } from "react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { MagicCard } from "@/components/magicui/magic-card";

const gridClass =
  "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:auto-rows-[clamp(150px,9vw,168px)] lg:grid-cols-12 lg:gap-5 xl:gap-6";

const cardMotion =
  "h-full w-full rounded-[clamp(22px,2vw,30px)] backdrop-blur-xl backdrop-saturate-150 transition-[translate,box-shadow] duration-500 ease-out lg:hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:lg:hover:translate-y-0";

const glassLight =
  "[--color-background:rgba(247,251,255,0.54)] [--color-border:rgba(255,255,255,0.86)] text-[#102431] shadow-[0_1px_0_rgba(255,255,255,0.92)_inset,0_26px_55px_-34px_rgba(31,77,104,0.38)] lg:hover:shadow-[0_38px_80px_-36px_rgba(31,77,104,0.48)]";

const sheenBlue =
  "pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.56)_0%,rgba(255,255,255,0.06)_42%,rgba(143,213,242,0.26)_100%)]";

const sheenCool =
  "pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.56)_0%,rgba(255,255,255,0.07)_46%,rgba(164,198,216,0.28)_100%)]";

const sheenPink =
  "pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.56)_0%,rgba(255,255,255,0.08)_44%,rgba(240,182,208,0.3)_100%)]";

const glassInk =
  "[--color-background:rgba(10,24,34,0.88)] [--color-border:rgba(158,217,242,0.24)] text-white shadow-[0_1px_0_rgba(255,255,255,0.12)_inset,0_34px_70px_-32px_rgba(8,26,38,0.65)] lg:hover:shadow-[0_44px_90px_-34px_rgba(8,26,38,0.72)]";

const aiTopics = [
  {
    short: "RL",
    name: "Reinforcement Learning",
    note: "learning from reward and consequence",
  },
  {
    short: "TR",
    name: "Transformers",
    note: "attention as the architecture",
  },
  {
    short: "WSP",
    name: "Weight-Space Programming",
    note: "programming inside the weights",
  },
  {
    short: "DL",
    name: "Deep Learning",
    note: "networks that find the pattern",
  },
];

const stack = ["TypeScript", "React", "Next.js", "Python", "C++"];

const engineering = [
  {
    name: "Robotics",
    note: "mechanisms, control, and careful iteration",
  },
  {
    name: "Computer Vision",
    note: "giving machines a way to see",
  },
  {
    name: "Embedded Systems",
    note: "software with a physical edge",
  },
];

const projects = ["Proly", "GeoTrans", "CodeMentor", "Personal Portfolio"];

const experiences = [
  { area: "Competitions", note: "think fast" },
  { area: "Camps", note: "learn deeply" },
  { area: "Tech communities", note: "build together" },
];

const beyond = ["Music", "Design", "Dance", "Curiosity"];

function CardMeta({
  index,
  label,
  dark = false,
}: {
  index: string;
  label: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`relative z-10 flex items-center gap-3 font-jetbrains text-[10px] font-medium uppercase tracking-[0.17em] ${
        dark ? "text-[#9ed9f2]" : "text-[#226b8b]"
      }`}
    >
      <span>{index}</span>
      <span
        aria-hidden="true"
        className={`h-px w-6 ${dark ? "bg-[#9ed9f2]/40" : "bg-[#226b8b]/35"}`}
      />
      <span className={dark ? "text-[#d6e8f0]" : "text-[#294a5c]"}>{label}</span>
    </div>
  );
}

function Reveal({
  children,
  className,
  delay,
  index,
}: {
  children: ReactNode;
  className: string;
  delay: number;
  index: number;
}) {
  return (
    <BlurFade
      className={className}
      data-bento-reveal={index}
      delay={delay}
      duration={0.6}
      offset={16}
      blur="5px"
      inView
      inViewMargin="-40px"
    >
      {children}
    </BlurFade>
  );
}

const cardPadding = "p-[clamp(22px,2.1vw,34px)]";

// one-sided resting-snow lumps; `left` crowds mass to the left third, `right` to the right
function SnowCap({ variant }: { variant: "left" | "right" }) {
  const mass =
    variant === "left"
      ? "M1 8 C3 3.5 9 1.8 16 2.6 C22 3.3 26 5 30 4.2 C35 3.3 40 5.5 45 8 Z M56 8 C59 6.2 64 5.8 69 7.4 C70 7.7 71 8 72 8 Z M79 8 C81 7.2 83 7.4 85 8 Z"
      : "M16 8 C17 8 18 7.8 19.5 7.6 C24 6.9 28 6.8 31 8 Z M52 8 C55 6 58 4.2 63 3.6 C69 2.9 73 4.5 77 5.6 C83 7 90 7 95 8 Z";
  const shadows =
    variant === "left"
      ? [
          { cx: 13, rx: 6, ry: 0.9, op: 0.5 },
          { cx: 31, rx: 5, ry: 0.8, op: 0.4 },
        ]
      : [
          { cx: 79, rx: 6.5, ry: 0.9, op: 0.5 },
          { cx: 61, rx: 4.5, ry: 0.8, op: 0.4 },
        ];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 8"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -top-[9px] left-3 z-20 hidden h-[12px] w-[calc(100%-1.5rem)] transition-[translate] duration-500 ease-out sm:block lg:group-hover/bento:-translate-y-1.5"
    >
      <path d={mass} fill="#ffffff" fillOpacity="0.95" />
      {shadows.map((s) => (
        <ellipse
          key={s.cx}
          cx={s.cx}
          cy={7 - s.ry * 0.55}
          rx={s.rx}
          ry={s.ry}
          fill="#cfe6f2"
          opacity={s.op}
        />
      ))}
    </svg>
  );
}

export default function BeyondBento() {
  return (
    <div className={gridClass}>
      <Reveal
        index={1}
        delay={0}
        className="group/bento relative min-h-[460px] sm:col-span-2 sm:min-h-[430px] lg:col-span-6 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:min-h-0"
      >
        <MagicCard
          className={`${cardMotion} ${glassInk}`}
          gradientColor="#6fc4e8"
          gradientOpacity={0.16}
          gradientFrom="#9adcf7"
          gradientTo="#f2b6cf"
          gradientSize={320}
        >
          <article
            aria-labelledby="bento-who-title"
            className={`relative flex h-full flex-col overflow-hidden ${cardPadding}`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -bottom-14 h-[clamp(16rem,28vw,26rem)] w-[clamp(16rem,28vw,26rem)] rounded-full bg-[#4ba8d0]/25 blur-3xl"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -bottom-8 select-none font-imperial text-[clamp(9rem,17vw,16rem)] leading-none text-white/[0.07]"
            >
              Wesley
            </span>

            <CardMeta index="01" label="Who Am I" dark />

            <div className="relative z-10 mt-auto pt-10">
              <h3
                id="bento-who-title"
                className="font-bakudai text-[clamp(2.2rem,3.45vw,4rem)] leading-[1.02] tracking-[-0.01em] text-balance text-white"
              >
                A student first.
                <br />
                <span className="text-[#9ed9f2]">A builder by habit.</span>
              </h3>
              <p className="mt-5 max-w-[54ch] text-pretty text-[clamp(0.95rem,1vw,1.0625rem)] leading-[1.68] text-[#d5e4ec]">
                I&apos;m Wesley Chen, a high school student who likes understanding how
                things work, then rebuilding them to see what else is possible. Most of my
                time goes into learning, shipping small projects, and asking better
                questions.
              </p>
            </div>

            <ul className="relative z-10 mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-8 font-jetbrains text-[10px] font-medium uppercase tracking-[0.16em] text-[#a9c9d9]">
              <li>High school student</li>
              <li aria-hidden="true" className="text-[#9ed9f2]/45">
                /
              </li>
              <li>Developer</li>
              <li aria-hidden="true" className="text-[#9ed9f2]/45">
                /
              </li>
              <li>AI &amp; ML</li>
            </ul>
          </article>
        </MagicCard>
        <SnowCap variant="left" />
      </Reveal>

      <Reveal
        index={2}
        delay={0.055}
        className="min-h-[280px] sm:col-span-1 sm:min-h-[300px] lg:col-span-3 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:min-h-0"
      >
        <MagicCard
          className={`${cardMotion} ${glassLight}`}
          gradientColor="#a9dcf3"
          gradientOpacity={0.24}
          gradientFrom="#7cc8ea"
          gradientTo="#efb5cf"
          gradientSize={260}
        >
          <article
            aria-labelledby="bento-status-title"
            className={`relative flex h-full flex-col ${cardPadding}`}
          >
            <span aria-hidden="true" className={sheenBlue} />
            <CardMeta index="02" label="Current Status" />
            <div className="relative z-10 mt-5">
              <p className="font-imperial text-[clamp(2.9rem,4.6vw,5rem)] leading-[0.82] text-[#1d7195]">
                Student
              </p>
              <h3
                id="bento-status-title"
                className="mt-3 font-bakudai text-[clamp(1.55rem,2.05vw,2.2rem)] leading-none text-[#102431]"
              >
                in progress
              </h3>
            </div>
            <p className="relative z-10 mt-auto pt-6 text-pretty text-[0.875rem] leading-[1.65] text-[#415968]">
              Balancing coursework with self-directed work in AI, software, and
              engineering. Usually somewhere between a notebook and a browser tab.
            </p>
          </article>
        </MagicCard>
      </Reveal>

      <Reveal
        index={3}
        delay={0.11}
        className="min-h-[470px] sm:col-span-1 sm:min-h-[460px] lg:col-span-3 lg:col-start-10 lg:row-span-4 lg:row-start-1 lg:min-h-0"
      >
        <MagicCard
          className={`${cardMotion} ${glassLight}`}
          gradientColor="#a9dcf3"
          gradientOpacity={0.28}
          gradientFrom="#7cc8ea"
          gradientTo="#efb5cf"
          gradientSize={280}
        >
          <article
            aria-labelledby="bento-ai-title"
            className={`relative flex h-full flex-col overflow-hidden ${cardPadding}`}
          >
            <span aria-hidden="true" className={sheenBlue} />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-14 h-52 w-52 rounded-full bg-[#8fd5f4]/35 blur-3xl"
            />
            <CardMeta index="03" label="AI & Machine Learning" />
            <h3
              id="bento-ai-title"
              className="relative z-10 mt-5 font-bakudai text-[clamp(1.65rem,2.35vw,2.55rem)] leading-[1.05] text-balance text-[#102431]"
            >
              Learning how machines learn.
            </h3>
            <p className="relative z-10 mt-3.5 text-pretty text-[0.875rem] leading-[1.62] text-[#405867]">
              From trial and error to attention, I&apos;m drawn to the ideas that let a
              model do something it could not do before.
            </p>
            <ul className="relative z-10 mt-auto border-t border-[#102431]/10 pt-1.5">
              {aiTopics.map((topic) => (
                <li
                  key={topic.short}
                  className="grid grid-cols-[2.1rem_minmax(0,1fr)] gap-2.5 border-b border-[#102431]/10 py-2.5 last:border-b-0"
                >
                  <span className="pt-0.5 font-jetbrains text-[10px] font-medium tracking-[0.12em] text-[#1f6787]">
                    {topic.short}
                  </span>
                  <span>
                    <span className="block text-[0.88rem] leading-snug font-semibold text-[#102431]">
                      {topic.name}
                    </span>
                    <span className="mt-0.5 block text-[0.75rem] leading-snug text-[#4b6372]">
                      {topic.note}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </MagicCard>
      </Reveal>

      <Reveal
        index={4}
        delay={0.165}
        className="min-h-[290px] sm:col-span-1 sm:min-h-[290px] lg:col-span-3 lg:col-start-7 lg:row-span-2 lg:row-start-3 lg:min-h-0"
      >
        <MagicCard
          className={`${cardMotion} ${glassLight}`}
          gradientColor="#b9e2f5"
          gradientOpacity={0.24}
          gradientFrom="#7cc8ea"
          gradientTo="#efb5cf"
          gradientSize={250}
        >
          <article
            aria-labelledby="bento-dev-title"
            className={`relative flex h-full flex-col ${cardPadding}`}
          >
            <span aria-hidden="true" className={sheenBlue} />
            <CardMeta index="04" label="Development" />
            <h3
              id="bento-dev-title"
              className="relative z-10 mt-5 font-bakudai text-[clamp(1.7rem,2.2vw,2.4rem)] leading-[1.05] text-[#102431]"
            >
              From sketch to shipped.
            </h3>
            <p className="relative z-10 mt-3 text-pretty text-[0.875rem] leading-[1.62] text-[#405867]">
              Interfaces, tools, and experiments, built to feel right and hold up.
            </p>
            <ul
              aria-label="Languages and tools"
              className="relative z-10 mt-auto flex flex-wrap items-center gap-y-2 pt-5 font-jetbrains text-[10.5px] font-medium uppercase tracking-[0.11em] text-[#173b4e]"
            >
              {stack.map((item, itemIndex) => (
                <li key={item} className="flex items-center">
                  <span>{item}</span>
                  {itemIndex < stack.length - 1 && (
                    <span aria-hidden="true" className="mx-2.5 text-[#1f6787]/50">
                      /
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </article>
        </MagicCard>
      </Reveal>

      <Reveal
        index={5}
        delay={0.22}
        className="min-h-[420px] sm:col-span-1 sm:min-h-[420px] lg:col-span-3 lg:col-start-7 lg:row-span-4 lg:row-start-5 lg:min-h-0"
      >
        <MagicCard
          className={`${cardMotion} ${glassLight}`}
          gradientColor="#b7d9e9"
          gradientOpacity={0.24}
          gradientFrom="#7cc8ea"
          gradientTo="#c7a6c0"
          gradientSize={280}
        >
          <article
            aria-labelledby="bento-research-title"
            className={`relative flex h-full flex-col overflow-hidden ${cardPadding}`}
          >
            <span aria-hidden="true" className={sheenCool} />
            <CardMeta index="05" label="Research & Engineering" />
            <h3
              id="bento-research-title"
              className="relative z-10 mt-5 font-bakudai text-[clamp(1.65rem,2.35vw,2.55rem)] leading-[1.05] text-balance text-[#102431]"
            >
              Where code meets the physical world.
            </h3>
            <p className="relative z-10 mt-3.5 text-pretty text-[0.875rem] leading-[1.62] text-[#405867]">
              I like problems that leave the screen: machines that move, cameras that
              interpret, and boards that talk back.
            </p>
            <ul className="relative z-10 mt-6 border-t border-[#102431]/10">
              {engineering.map((field) => (
                <li key={field.name} className="border-b border-[#102431]/10 py-3 last:border-b-0">
                  <span className="block text-[0.9rem] leading-snug font-semibold text-[#102431]">
                    {field.name}
                  </span>
                  <span className="mt-0.5 block text-[0.75rem] leading-snug text-[#4b6372]">
                    {field.note}
                  </span>
                </li>
              ))}
            </ul>

            <div className="relative z-10 mt-auto w-full max-w-[300px] pt-5">
              <svg viewBox="0 0 280 96" className="h-auto w-full" aria-hidden="true">
                <defs>
                  <linearGradient id="beyond-signal-fill" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0" stopColor="#8fd5f4" stopOpacity="0.22" />
                    <stop offset="1" stopColor="#e7b2cb" stopOpacity="0.28" />
                  </linearGradient>
                  <linearGradient id="beyond-signal-line" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0" stopColor="#2b7fa2" />
                    <stop offset="0.55" stopColor="#3a6f88" />
                    <stop offset="1" stopColor="#b57393" />
                  </linearGradient>
                </defs>
                <path
                  d="M8 62 C44 62 48 24 88 24 S130 68 172 56 S220 28 272 20 L272 82 L8 82 Z"
                  fill="url(#beyond-signal-fill)"
                />
                <path
                  d="M8 62 C44 62 48 24 88 24 S130 68 172 56 S220 28 272 20"
                  fill="none"
                  stroke="url(#beyond-signal-line)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <line x1="88" x2="88" y1="24" y2="80" stroke="#2b7fa2" strokeOpacity="0.25" strokeDasharray="2 4" />
                <line x1="172" x2="172" y1="56" y2="80" stroke="#2b7fa2" strokeOpacity="0.25" strokeDasharray="2 4" />
                <line x1="272" x2="272" y1="20" y2="80" stroke="#b57393" strokeOpacity="0.3" strokeDasharray="2 4" />
                <circle cx="88" cy="24" r="3.2" fill="#2b7fa2" />
                <circle cx="172" cy="56" r="3.2" fill="#3a6f88" />
                <circle cx="272" cy="20" r="3.2" fill="#b57393" />
                <text x="8" y="91" fontFamily="'JetBrains Mono', monospace" fontSize="7" letterSpacing="1.2" fill="#3d6579">
                  SENSE
                </text>
                <text x="88" y="91" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="7" letterSpacing="1.2" fill="#3d6579">
                  THINK
                </text>
                <text x="272" y="91" textAnchor="end" fontFamily="'JetBrains Mono', monospace" fontSize="7" letterSpacing="1.2" fill="#87506a">
                  ACT
                </text>
              </svg>
            </div>
          </article>
        </MagicCard>
      </Reveal>

      <Reveal
        index={6}
        delay={0.275}
        className="group/bento relative min-h-[440px] sm:col-span-2 sm:min-h-[420px] lg:col-span-6 lg:col-start-1 lg:row-span-3 lg:row-start-6 lg:min-h-0"
      >
        <MagicCard
          className={`${cardMotion} ${glassLight}`}
          gradientColor="#b8e1f4"
          gradientOpacity={0.26}
          gradientFrom="#7cc8ea"
          gradientTo="#efb5cf"
          gradientSize={360}
        >
          <article
            aria-labelledby="bento-projects-title"
            className={`relative flex h-full flex-col ${cardPadding}`}
          >
            <span aria-hidden="true" className={sheenBlue} />
            <CardMeta index="06" label="Current Projects" />
            <div className="relative z-10 mt-5 flex items-end justify-between gap-4">
              <h3
                id="bento-projects-title"
                className="font-bakudai text-[clamp(1.85rem,2.75vw,3rem)] leading-none text-[#102431]"
              >
                In progress.
              </h3>
              <span
                aria-hidden="true"
                className="hidden pr-1 font-imperial text-[clamp(2.3rem,3.1vw,3.4rem)] leading-[0.7] text-[#1f6787] sm:block"
              >
                building
              </span>
            </div>
            <p className="relative z-10 mt-3 max-w-[44ch] text-pretty text-[0.875rem] leading-[1.62] text-[#405867]">
              Four builds currently taking shape. Each one is its own excuse to learn
              something new.
            </p>
            <ul className="relative z-10 mt-auto grid border-t border-[#102431]/10 pt-1.5 sm:grid-cols-2 sm:gap-x-8">
              {projects.map((project, projectIndex) => (
                <li
                  key={project}
                  className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-[#102431]/10 py-2.5 sm:py-3"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-jetbrains text-[10px] font-medium text-[#1f6787]">
                      {String(projectIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="font-bakudai text-[clamp(1.2rem,1.55vw,1.65rem)] leading-none text-[#102431]">
                      {project}
                    </span>
                  </span>
                  <span className="font-jetbrains text-[9px] font-medium uppercase tracking-[0.14em] text-[#475f6e]">
                    {project === "Personal Portfolio" ? "this site" : "current"}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </MagicCard>
        <SnowCap variant="right" />
      </Reveal>

      <Reveal
        index={7}
        delay={0.33}
        className="min-h-[330px] sm:col-span-1 sm:min-h-[340px] lg:col-span-6 lg:col-start-1 lg:row-span-2 lg:row-start-4 lg:min-h-0"
      >
        <MagicCard
          className={`${cardMotion} ${glassLight}`}
          gradientColor="#c2e3f2"
          gradientOpacity={0.24}
          gradientFrom="#8ccfea"
          gradientTo="#efb5cf"
          gradientSize={340}
        >
          <article
            aria-labelledby="bento-experiences-title"
            className={`relative flex h-full flex-col ${cardPadding}`}
          >
            <span aria-hidden="true" className={sheenBlue} />
            <CardMeta index="07" label="Experiences" />
            <div className="relative z-10 mt-5 grid gap-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end lg:gap-8">
              <h3
                id="bento-experiences-title"
                className="font-bakudai text-[clamp(1.8rem,2.55vw,2.8rem)] leading-[1.03] text-balance text-[#102431]"
              >
                Learning beyond the classroom.
              </h3>
              <ul className="border-t border-[#102431]/10">
                {experiences.map((item) => (
                  <li
                    key={item.area}
                    className="flex items-baseline justify-between gap-4 border-b border-[#102431]/10 py-2.5 last:border-b-0"
                  >
                    <span className="text-[0.9rem] leading-snug font-semibold text-[#102431]">
                      {item.area}
                    </span>
                    <span className="font-imperial text-[1.25rem] leading-none text-[#1f6787]">
                      {item.note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="relative z-10 mt-auto pt-5 text-pretty text-[0.875rem] leading-[1.62] text-[#405867]">
              Different rooms, same habit: stay curious, contribute, and leave with better
              questions than I arrived with.
            </p>
          </article>
        </MagicCard>
      </Reveal>

      <Reveal
        index={8}
        delay={0.385}
        className="min-h-[380px] sm:col-span-1 sm:min-h-[380px] lg:col-span-3 lg:col-start-10 lg:row-span-4 lg:row-start-5 lg:min-h-0"
      >
        <MagicCard
          className={`${cardMotion} ${glassLight}`}
          gradientColor="#f4c4d8"
          gradientOpacity={0.3}
          gradientFrom="#efb5cf"
          gradientTo="#7cc8ea"
          gradientSize={280}
        >
          <article
            aria-labelledby="bento-beyond-title"
            className={`relative flex h-full flex-col overflow-hidden ${cardPadding}`}
          >
            <span aria-hidden="true" className={sheenPink} />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-12 h-48 w-48 rounded-full bg-[#f0b6d0]/45 blur-3xl"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-14 -left-12 h-48 w-48 rounded-full bg-[#9dd7ef]/40 blur-3xl"
            />
            <CardMeta index="08" label="Beyond Technology" />
            <h3
              id="bento-beyond-title"
              className="relative z-10 mt-6 font-imperial text-[clamp(3.3rem,5.2vw,5.5rem)] leading-[0.78] text-[#154158]"
            >
              Off the clock.
            </h3>
            <p className="relative z-10 mt-5 text-pretty text-[0.875rem] leading-[1.65] text-[#304a5a]">
              The parts of me that do not compile: music on repeat, design in the details,
              and dance as a way to think without words.
            </p>
            <ul className="relative z-10 mt-auto grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#102431]/10 pt-4 font-bakudai text-[clamp(1.3rem,1.7vw,1.75rem)] leading-none text-[#102431]">
              {beyond.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </article>
        </MagicCard>
      </Reveal>
    </div>
  );
}
