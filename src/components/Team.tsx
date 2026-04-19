import t1 from "@/assets/team-1.jpg";
import t2 from "@/assets/team-2.jpg";
import t3 from "@/assets/team-3.jpg";

const team = [
  {
    name: "Dra. Helena Marques",
    role: "Clínica Geral · Diretora Médica",
    img: t1,
    alt: "Retrato da Dra. Helena Marques, clínica geral",
  },
  {
    name: "Dr. Rafael Tavares",
    role: "Cardiologista",
    img: t2,
    alt: "Retrato do Dr. Rafael Tavares, cardiologista",
  },
  {
    name: "Enf. Camila Souza",
    role: "Enfermeira-Chefe",
    img: t3,
    alt: "Retrato da enfermeira Camila Souza",
  },
];

export function Team() {
  return (
    <section id="equipe" className="relative bg-[var(--sage-soft)]/40 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Quem cuida de você
          </span>
          <h2 className="mt-4 font-serif text-3xl text-foreground md:text-5xl">
            Profissionais que fazem a diferença
          </h2>
          <p className="mt-4 text-muted-foreground">
            Uma equipe multidisciplinar comprometida com escuta atenta, ética e atualização contínua.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {team.map((m) => (
            <article key={m.name} className="text-center">
              <div className="mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-3xl ring-1 ring-border shadow-[var(--shadow-card)]">
                <img
                  src={m.img}
                  alt={m.alt}
                  width={768}
                  height={768}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-6 font-serif text-xl text-foreground">{m.name}</h3>
              <p className="mt-1 text-sm text-primary">{m.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
