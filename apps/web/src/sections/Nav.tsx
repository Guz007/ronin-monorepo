const links = [
  { label: 'Disciplines', href: '#disciplines' },
  { label: 'Method', href: '#method' },
  { label: 'Standards', href: '#standards' },
  // Relative path — works on any deploy mount (root or project subpath)
  { label: 'Nutrition Calculator', href: 'nutrition/' },
]

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="font-display text-lg font-bold tracking-tight">
          RONIN<span className="text-vermillion">.</span>CONCEPTS
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="bg-vermillion px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-vermillion-hot"
        >
          Book Assessment
        </a>
      </div>
    </header>
  )
}
