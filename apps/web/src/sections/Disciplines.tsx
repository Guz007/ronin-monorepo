const disciplines = [
  {
    index: '01',
    title: 'Personal Training',
    body: 'Strength and conditioning built from an initial assessment — movement screen, force baseline, training history. Programmed in blocks, reviewed weekly.',
    status: 'Now enrolling',
  },
  {
    index: '02',
    title: 'Combat Athlete Development',
    body: 'Fight-camp preparation: strength and power work, energy-system conditioning, and weight-cut protocols synchronized to the camp calendar.',
    status: 'Now enrolling',
  },
  {
    index: '03',
    title: 'BJJ / MMA',
    body: 'Technical instruction and positional training for grapplers and mixed martial artists. Fundamentals first, pressure-tested live.',
    status: 'Now enrolling',
  },
  {
    index: '04',
    title: 'Firearms / CQB',
    body: 'A future program in design. Safety, fundamentals, and decision-making under stress — held to the same evidence-first standard.',
    status: 'In development — waitlist',
  },
]

export default function Disciplines() {
  return (
    <section id="disciplines" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-vermillion">
          Disciplines
        </p>
        <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight md:text-5xl">
          What we train.
        </h2>

        <div className="mt-12">
          {disciplines.map((d) => (
            <div
              key={d.index}
              className="group grid grid-cols-1 gap-4 border-t border-border py-8 transition-colors last:border-b hover:bg-card md:grid-cols-[80px_1fr_2fr] md:gap-8 md:px-4"
            >
              <span className="font-mono text-sm text-vermillion">{d.index}</span>
              <div>
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight">
                  {d.title}
                </h3>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {d.status}
                </p>
              </div>
              <p className="max-w-xl leading-relaxed text-muted-foreground">{d.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
