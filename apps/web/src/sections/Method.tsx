const steps = [
  {
    index: '01',
    title: 'Assess',
    body: 'Movement screen, strength baseline, nutrition intake, schedule reality. Programming starts from data, not a template.',
  },
  {
    index: '02',
    title: 'Program',
    body: 'Periodized training blocks written for the individual. Load, volume, and progression tracked session by session.',
  },
  {
    index: '03',
    title: 'Fuel',
    body: 'Macro targets periodized alongside the training block. For fighters: weight-cut and refeed protocols built around the camp calendar.',
  },
  {
    index: '04',
    title: 'Review',
    body: 'Weekly review of training data and body metrics. Adjustments come from evidence, not mood.',
  },
]

export default function Method() {
  return (
    <section id="method" className="border-b border-border bg-card">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-vermillion">
          The Method
        </p>
        <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight md:text-5xl">
          A system, not a workout.
        </h2>
        <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
          Training and nutrition run as one loop. Each phase feeds the next;
          nothing is improvised.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-px bg-border md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.index} className="bg-card p-8">
              <span className="font-mono text-sm text-vermillion">{s.index}</span>
              <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-tight">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
