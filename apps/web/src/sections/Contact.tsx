const covers = [
  'Movement screen and training history',
  'Strength and conditioning baseline',
  'Nutrition intake review',
  'Goals, schedule, and camp calendar',
]

export default function Contact() {
  return (
    <section id="contact" className="border-b border-border bg-card">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-vermillion">
          Contact
        </p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold uppercase tracking-tight md:text-5xl">
          Start with an assessment call.
        </h2>
        <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
          No sales pitch. The assessment establishes your baseline and decides
          whether the system fits you.
        </p>

        <ul className="mt-8 grid max-w-2xl grid-cols-1 gap-3 md:grid-cols-2">
          {covers.map((c) => (
            <li
              key={c}
              className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground"
            >
              <span className="h-px w-6 bg-vermillion" aria-hidden />
              {c}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="https://cal.com/ricardo-guzman-drtj79/30min"
            target="_blank"
            rel="noreferrer"
            className="bg-vermillion px-6 py-3 font-mono text-sm uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-vermillion-hot"
          >
            Book Assessment — 30 min
          </a>
          <a
            href="https://cal.com/ricardo-guzman-drtj79/15min"
            target="_blank"
            rel="noreferrer"
            className="border border-border px-6 py-3 font-mono text-sm uppercase tracking-[0.2em] text-foreground transition-colors hover:border-foreground"
          >
            15-min Intro Call
          </a>
          {/* TODO: replace with the real business inbox */}
          <a
            href="mailto:train@roninconcepts.com"
            className="font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
          >
            train@roninconcepts.com
          </a>
        </div>

        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          Gilbert, Arizona — serving Mesa · Gilbert · Chandler
        </p>
      </div>
    </section>
  )
}
