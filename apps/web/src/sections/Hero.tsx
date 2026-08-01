export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden border-b border-border"
    >
      {/* 浪人 watermark — typography, not imagery */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 select-none font-cjk text-[42vw] leading-none text-foreground/[0.045] md:text-[26vw]"
      >
        浪人
      </span>

      <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-32">
        <p className="animate-fade-up font-mono text-xs uppercase tracking-[0.3em] text-vermillion">
          Ronin Concepts LLC — Gilbert, Arizona
        </p>
        <h1
          className="mt-6 max-w-4xl animate-fade-up font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight md:text-7xl lg:text-8xl"
          style={{ animationDelay: '120ms' }}
        >
          Strength. Skill.
          <br />
          Precision nutrition.
          <br />
          <span className="text-vermillion">Nothing else.</span>
        </h1>
        <p
          className="mt-8 max-w-xl animate-fade-up text-lg leading-relaxed text-muted-foreground"
          style={{ animationDelay: '240ms' }}
        >
          Integrated training for combat athletes and working professionals
          across Mesa, Gilbert, and Chandler. Every session programmed. Every
          calorie accounted for. No empty hype.
        </p>
        <div
          className="mt-10 flex animate-fade-up flex-wrap gap-4"
          style={{ animationDelay: '360ms' }}
        >
          <a
            href="#contact"
            className="bg-vermillion px-6 py-3 font-mono text-sm uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-vermillion-hot"
          >
            Book an Assessment
          </a>
          <a
            href="#method"
            className="border border-border px-6 py-3 font-mono text-sm uppercase tracking-[0.2em] text-foreground transition-colors hover:border-foreground"
          >
            See the Method
          </a>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 border-t border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          <span>Serving Mesa — Gilbert — Chandler</span>
          <span className="hidden md:inline">Integrated Training · Precision Nutrition</span>
        </div>
      </div>
    </section>
  )
}
