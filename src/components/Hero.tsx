import heroImg from "@/assets/hero-clinic.jpg";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--cream)] via-[var(--cream)] to-[var(--sage-soft)]/40" />
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[var(--sage)]/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[var(--sage-soft)]/60 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-secondary-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Cuidado integral desde 2005
          </span>
          <h1 className="mt-6 font-serif text-4xl leading-[1.1] text-foreground md:text-6xl">
            Saúde com{" "}
            <span className="italic text-primary">serenidade</span>,
            atendimento com propósito.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
            Na Ace MedCenter, unimos medicina baseada em evidências a um ambiente acolhedor.
            Especialistas dedicados a cuidar de você e sua família em todas as fases da vida.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contato"
              className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-soft)] transition hover:opacity-90"
            >
              Marcar consulta
            </a>
            <a
              href="#servicos"
              className="rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition hover:bg-secondary"
            >
              Conhecer serviços
            </a>
          </div>
          <div className="mt-10 flex gap-8 border-t border-border pt-6">
            <div>
              <div className="font-serif text-2xl font-bold text-foreground">20+</div>
              <div className="text-xs text-muted-foreground">Anos de experiência</div>
            </div>
            <div>
              <div className="font-serif text-2xl font-bold text-foreground">15k</div>
              <div className="text-xs text-muted-foreground">Pacientes atendidos</div>
            </div>
            <div>
              <div className="font-serif text-2xl font-bold text-foreground">12</div>
              <div className="text-xs text-muted-foreground">Especialidades</div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[var(--sage)]/40 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl shadow-[var(--shadow-soft)] ring-1 ring-border">
            <img
              src={heroImg}
              alt="Recepção da clínica Ace MedCenter, ambiente acolhedor com tons verdes e creme"
              width={1600}
              height={1024}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
