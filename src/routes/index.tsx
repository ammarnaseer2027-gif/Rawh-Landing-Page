import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import logoNavy from "@/assets/rawh-mark-navy.png.asset.json";
import logoLight from "@/assets/rawh-mark-light.png.asset.json";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GrowLine, LineReveal, Reveal, useCountUp, useInView, useScrollMeta } from "@/components/Reveal";

// Store links: replace with the real ones once the owner sends them.
const APP_STORE_URL = "#download";
const GOOGLE_PLAY_URL = "#download";

const arabicNum = new Intl.NumberFormat("ar-EG");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "رَوْح — حمّل التطبيق" },
      { name: "description", content: "تطبيق رَوْح: أذكار، سبحة، ومحتوى إيماني موثوق بأسلوب هادئ وقريب من القلب." },
      { property: "og:title", content: "رَوْح — حمّل التطبيق" },
      { property: "og:description", content: "أذكار، سبحة، ومحتوى إيماني موثوق في تطبيق واحد." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  { t: "الأذكار", d: "أذكار الصباح والمساء والنوم وغيرها، لكل ذكر عدّاده الخاص." },
  { t: "السبحة", d: "سبّح في أي وقت، والعدّاد يحفظ حصيلتك على جهازك." },
  { t: "منشورات موثوقة", d: "محتوى يومي بكلمة هادئة وعلم موثّق يعينك على الطريق المستقيم." },
  { t: "مجاني بالكامل", d: "بلا إعلانات مزعجة وبلا اشتراكات، رَوْح متاح للجميع." },
];

function StoreButtons({ light = false }: { light?: boolean }) {
  const base =
    "inline-flex items-center gap-3 rounded-2xl px-6 py-3.5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_var(--navy)]";
  const solid = light ? "bg-background text-foreground" : "bg-ink text-ink-foreground";
  return (
    <div className="flex flex-wrap gap-3">
      <a href={APP_STORE_URL} className={`${base} ${solid}`}>
        <svg viewBox="0 0 24 24" className="size-7 fill-current" aria-hidden><path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.97-3.46-1.07-1.57-2.74-1.78-3.33-1.8-1.42-.15-2.77.83-3.49.83-.72 0-1.83-.81-3.01-.79-1.55.02-2.98.9-3.78 2.29-1.61 2.8-.41 6.94 1.16 9.21.77 1.11 1.68 2.36 2.88 2.31 1.16-.05 1.6-.75 3-.75s1.79.75 3.01.72c1.25-.02 2.04-1.13 2.8-2.25.88-1.29 1.25-2.54 1.27-2.6-.03-.01-2.44-.94-2.48-3.71ZM14.06 5.84c.64-.77 1.07-1.85.95-2.92-.92.04-2.03.61-2.69 1.38-.59.68-1.11 1.78-.97 2.83 1.02.08 2.07-.52 2.71-1.29Z"/></svg>
        <span className="text-start leading-tight"><span className="block text-xs opacity-75">حمّله من</span><span className="block text-lg font-bold" dir="ltr">App Store</span></span>
      </a>
      <a href={GOOGLE_PLAY_URL} className={`${base} bg-primary text-primary-foreground ${light ? "ring-2 ring-primary-foreground/60" : ""}`}>
        <svg viewBox="0 0 24 24" className="size-7 fill-current" aria-hidden><path d="M3.6 1.8c-.3.3-.4.7-.4 1.2v18c0 .5.1.9.4 1.2l10-10.2-10-10.2Zm11.3 8.9 2.9-2.9L5.4.6c-.4-.2-.8-.3-1.1-.2l10.6 10.3Zm0 2.6L4.3 23.6c.3.1.7 0 1.1-.2l12.4-7.2-2.9-2.9Zm3.9-4.9-3 3 3 3 3.5-2c1-.6 1-1.5 0-2.1l-3.5-1.9Z"/></svg>
        <span className="text-start leading-tight"><span className="block text-xs opacity-75">احصل عليه من</span><span className="block text-lg font-bold" dir="ltr">Google Play</span></span>
      </a>
    </div>
  );
}

// The navy mark on light surfaces, the light mark on dark ones.
function Logo({ className = "" }: { className?: string }) {
  return (
    <>
      <img src={logoNavy.url} alt="رَوْح" className={`dark:hidden ${className}`} />
      <img src={logoLight.url} alt="رَوْح" className={`hidden dark:block ${className}`} />
    </>
  );
}

function Phone() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const count = useCountUp(33, inView, 1600);

  return (
    <div ref={ref} className="relative mx-auto w-64 md:w-72">
      <div className="halo pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(circle_at_50%_45%,var(--brand),transparent_62%)] opacity-25 blur-2xl" />
      {/* light-surface: the phone keeps the site's white look in dark mode too. */}
      <div className="light-surface float-slow relative rounded-[2.75rem] border-[10px] border-navy bg-background p-5 text-foreground shadow-2xl">
        <div className="mx-auto mb-6 h-5 w-24 rounded-full bg-navy" />
        <img src={logoNavy.url} alt="رَوْح" className="h-9 w-auto" />
        <p className="mt-1 text-sm text-muted-foreground">أذكار الصباح</p>
        <div className="mt-6 rounded-3xl bg-accent p-5 text-center">
          <p className="font-serif text-lg leading-relaxed">سُبْحَانَ اللهِ وَبِحَمْدِهِ</p>
          <p className="mt-4 font-display text-6xl font-bold text-primary tabular-nums">{arabicNum.format(count)}</p>
          <p className="text-xs text-muted-foreground">من ١٠٠</p>
          <div className="mx-auto mt-4 h-1.5 w-full max-w-[12rem] overflow-hidden rounded-full bg-background">
            <div
              className="h-full rounded-full bg-primary"
              style={{
                width: inView ? "33%" : "0%",
                transition: "width 1600ms cubic-bezier(.16,.84,.3,1)",
              }}
            />
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl bg-ink p-3 text-ink-foreground">السبحة</div>
          <div className="rounded-2xl bg-muted p-3">المنشورات</div>
        </div>
      </div>
    </div>
  );
}

function Index() {
  const { progress, scrolled } = useScrollMeta();
  // The feature card the visitor pressed; pressing it again puts it back.
  const [activeFeature, setActiveFeature] = useState<number | null>(null);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
      {/* scroll progress */}
      <div className="fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent">
        <div
          className="h-full origin-right bg-linear-to-l from-primary via-primary to-ink"
          style={{ transform: `scaleX(${progress})`, transition: "transform 120ms linear" }}
        />
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled ? "border-b border-border/70 bg-background/80 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <div className={`mx-auto flex max-w-6xl items-center justify-between px-6 transition-all duration-500 ${scrolled ? "py-3" : "py-6"}`}>
          <Logo className={`w-auto transition-all duration-500 ${scrolled ? "h-8" : "h-10"}`} />
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a href="#download" className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-ink-foreground transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_var(--navy)]">
              حمّل التطبيق
            </a>
          </div>
        </div>
      </header>

      <section className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-24 pt-10 md:grid-cols-[1.2fr_1fr]">
        {/* ambient light */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="drift-slow absolute -top-24 right-[-10%] size-[34rem] rounded-full bg-[radial-gradient(circle,var(--brand),transparent_65%)] opacity-[0.13] blur-3xl" />
          <div className="drift-slower absolute bottom-[-20%] left-[-12%] size-[30rem] rounded-full bg-[radial-gradient(circle,var(--navy),transparent_65%)] opacity-[0.12] blur-3xl" />
        </div>

        <div className="relative">
          <Reveal delay={80}>
            <p className="mb-5 inline-block rounded-full bg-accent px-4 py-1.5 text-sm text-primary">
              تأسست رَوْح في ١ سبتمبر ٢٠٢٥
            </p>
          </Reveal>
          <h1 className="font-display text-5xl font-bold leading-[1.25] md:text-7xl">
            <LineReveal delay={160}>
              طمأنينة <span className="text-primary">لروحك</span>،
            </LineReveal>
            <LineReveal delay={320}>في جيبك.</LineReveal>
          </h1>
          <Reveal delay={520}>
            <p className="mt-6 max-w-lg font-serif text-lg leading-loose text-muted-foreground">
              نساعدك تفهم دينك وتلقى الهداية للطريق المستقيم، بكلمة هادئة وعلم موثّق وأسلوب قريب من القلب.
            </p>
          </Reveal>
          <Reveal delay={680} className="mt-9">
            <StoreButtons />
          </Reveal>
        </div>

        <Reveal delay={260} y={48} scale={0.96}>
          <Phone />
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-navy py-24 text-center text-navy-foreground">
        <div className="pointer-events-none absolute inset-0">
          <div className="drift-slow absolute -top-1/3 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--brand),transparent_60%)] opacity-30 blur-3xl" />
        </div>
        <div className="relative">
          <Reveal>
            <img src={logoLight.url} alt="رَوْح" className="mx-auto mb-8 h-12 w-auto" />
          </Reveal>
          <LineReveal delay={140} className="font-display text-4xl leading-relaxed md:text-6xl">
            ﴿ وَقُل رَّبِّ زِدْنِي عِلْمًا ﴾
          </LineReveal>
          <GrowLine delay={520} width="7rem" className="mx-auto mt-8 h-px bg-navy-foreground/40" />
          <Reveal delay={640}>
            <p className="mt-6 text-sm opacity-70">سورة طه — الآية ١١٤</p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-bold md:text-5xl">كل ما تحتاجه في مكان واحد</h2>
          <GrowLine delay={180} width="6rem" className="mt-5 h-px bg-primary/40" />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.t} delay={120 + i * 110} y={36}>
              <button
                type="button"
                aria-pressed={activeFeature === i}
                data-active={activeFeature === i}
                onClick={() => setActiveFeature((current) => (current === i ? null : i))}
                className="group block h-full w-full cursor-pointer rounded-3xl border bg-card p-7 text-start transition duration-500 hover:border-primary/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring active:scale-[0.97] data-[active=true]:-translate-y-2 data-[active=true]:border-primary/40 data-[active=true]:shadow-[0_30px_70px_-35px_var(--brand)]"
              >
                <span className="block h-px w-0 bg-primary transition-all duration-700 group-data-[active=true]:w-full" />
                <span className="inline-block origin-right font-display text-3xl font-bold text-primary transition-all duration-500 group-data-[active=true]:scale-125">
                  ٠{["١", "٢", "٣", "٤"][i]}
                </span>
                <span className="mt-4 block text-xl font-bold">{f.t}</span>
                <span className="mt-2 block leading-relaxed text-muted-foreground">{f.d}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="download" className="mx-auto mb-20 max-w-6xl px-6">
        <Reveal y={40} blur={false}>
          <div className="sheen relative overflow-hidden rounded-[2.5rem] bg-brand px-8 py-16 text-brand-foreground md:px-16">
            <div className="drift-slow pointer-events-none absolute -top-1/2 right-[-15%] size-[30rem] rounded-full bg-[radial-gradient(circle,var(--navy),transparent_60%)] opacity-40 blur-3xl" />
            <div className="relative">
              <h2 className="font-display text-4xl font-bold md:text-5xl">ابدأ رحلتك مع رَوْح اليوم</h2>
              <p className="mt-4 max-w-xl text-lg opacity-85">مجاني، خفيف، ومتاح على آيفون وأندرويد.</p>
              <div className="mt-8">
                <StoreButtons light />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="border-t py-10 text-center text-sm text-muted-foreground">
        <Reveal rootMargin="0px">
          <Logo className="mx-auto mb-4 h-8 w-auto" />
          <p>© رَوْح ٢٠٢٦ — جميع الحقوق محفوظة</p>
        </Reveal>
      </footer>
    </div>
  );
}
