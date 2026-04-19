export function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground font-serif text-lg">
            A
          </span>
          <span className="font-serif text-lg font-bold text-foreground">Ace MedCenter</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-foreground/80 md:flex">
          <a href="#servicos" className="hover:text-primary transition-colors">Serviços</a>
          <a href="#equipe" className="hover:text-primary transition-colors">Equipe</a>
          <a href="#contato" className="hover:text-primary transition-colors">Contato</a>
        </nav>
        <a
          href="#contato"
          className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90"
        >
          Agendar
        </a>
      </div>
    </header>
  );
}
