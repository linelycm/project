export function Footer() {
  return (
    <footer className="border-t border-border bg-[var(--cream)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground font-serif text-sm">
            A
          </span>
          <span className="font-serif text-base text-foreground">Ace MedCenter</span>
        </div>
        <p>© {new Date().getFullYear()} Ace MedCenter. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
