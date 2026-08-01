const standards = [
  { index: 'S.01', statement: 'Evidence before opinion.' },
  { index: 'S.02', statement: 'Technique before load.' },
  { index: 'S.03', statement: 'Consistency before intensity.' },
  { index: 'S.04', statement: 'Data before narrative.' },
]

export default function Standards() {
  return (
    <section id="standards" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-vermillion">
          Standards
        </p>
        <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight md:text-5xl">
          What we hold the line on.
        </h2>

        <div className="mt-12">
          {standards.map((s) => (
            <div
              key={s.index}
              className="flex items-baseline gap-6 border-t border-border py-6 last:border-b md:gap-12"
            >
              <span className="font-mono text-sm text-muted-foreground">{s.index}</span>
              <p className="font-display text-2xl font-bold uppercase tracking-tight md:text-4xl">
                {s.statement}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
