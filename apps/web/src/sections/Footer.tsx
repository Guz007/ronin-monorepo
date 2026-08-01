export default function Footer() {
  return (
    <footer>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-lg font-bold tracking-tight">
            RONIN<span className="text-vermillion">.</span>CONCEPTS
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Integrated training and precision nutrition. Discipline,
            evidence-based systems, elite performance.
          </p>
        </div>
        <div className="md:text-right">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            Ronin Supply · Ronin Quant · RR&amp;CS Co.
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.25em] text-vermillion">
            Forthcoming
          </p>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          <span>© 2026 Ronin Concepts LLC</span>
          <span>Built under the Ronin Quant banner</span>
        </div>
      </div>
    </footer>
  )
}
