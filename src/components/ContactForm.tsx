import { useState, type FormEvent } from "react";

const ESTADOS = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS",
  "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC",
  "SP", "SE", "TO",
];

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <section id="contato" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-2 md:items-start">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Fale com a gente
          </span>
          <h2 className="mt-4 font-serif text-3xl text-foreground md:text-5xl">
            Vamos conversar sobre sua saúde
          </h2>
          <p className="mt-4 text-muted-foreground">
            Preencha o formulário e nossa equipe entrará em contato para entender sua necessidade
            e agendar sua consulta no melhor horário.
          </p>

          <dl className="mt-10 space-y-6 text-sm">
            <div>
              <dt className="font-serif text-base text-foreground">Endereço</dt>
              <dd className="mt-1 text-muted-foreground">Av. Paulista, 1500 — São Paulo, SP</dd>
            </div>
            <div>
              <dt className="font-serif text-base text-foreground">Horário</dt>
              <dd className="mt-1 text-muted-foreground">Seg a Sex · 7h às 20h · Sáb · 8h às 14h</dd>
            </div>
            <div>
              <dt className="font-serif text-base text-foreground">Contato</dt>
              <dd className="mt-1 text-muted-foreground">contato@acemedcenter.com · (11) 4002-8922</dd>
            </div>
          </dl>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-card p-8 ring-1 ring-border shadow-[var(--shadow-card)]"
        >
          <div className="space-y-5">
            <div>
              <label htmlFor="nome" className="block text-sm font-medium text-foreground">
                Nome completo
              </label>
              <input
                id="nome"
                name="nome"
                type="text"
                required
                placeholder="Seu nome"
                className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground">
                E-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="voce@email.com"
                className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-[1fr_120px]">
              <div>
                <label htmlFor="cidade" className="block text-sm font-medium text-foreground">
                  Cidade
                </label>
                <input
                  id="cidade"
                  name="cidade"
                  type="text"
                  required
                  placeholder="Sua cidade"
                  className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label htmlFor="estado" className="block text-sm font-medium text-foreground">
                  Estado
                </label>
                <select
                  id="estado"
                  name="estado"
                  required
                  defaultValue=""
                  className="mt-2 w-full rounded-xl border border-input bg-background px-3 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="" disabled>UF</option>
                  {ESTADOS.map((uf) => (
                    <option key={uf} value={uf}>{uf}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-soft)] transition hover:opacity-90"
            >
              Enviar mensagem
            </button>

            {sent && (
              <p
                role="status"
                className="rounded-xl bg-secondary px-4 py-3 text-center text-sm text-secondary-foreground"
              >
                Recebemos seus dados! Entraremos em contato em breve.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
