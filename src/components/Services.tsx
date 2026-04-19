import checkupImg from "@/assets/service-checkup.jpg";
import labImg from "@/assets/service-lab.jpg";
import cardioImg from "@/assets/service-cardio.jpg";

const services = [
  {
    title: "Check-up Clínico",
    desc: "Avaliação preventiva completa com clínicos gerais experientes. Exames, anamnese e plano de cuidado individualizado.",
    img: checkupImg,
    alt: "Médica realizando check-up clínico em paciente",
  },
  {
    title: "Análises Laboratoriais",
    desc: "Laboratório próprio com tecnologia de ponta. Resultados rápidos, precisos e disponíveis online em até 24 horas.",
    img: labImg,
    alt: "Técnico em laboratório clínico moderno analisando amostras",
  },
  {
    title: "Cardiologia",
    desc: "Diagnóstico e acompanhamento cardiovascular. Eletrocardiograma, ecocardiograma e teste ergométrico no mesmo local.",
    img: cardioImg,
    alt: "Médico cardiologista analisando exame de ECG no monitor",
  },
];

export function Services() {
  return (
    <section id="servicos" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            O que oferecemos
          </span>
          <h2 className="mt-4 font-serif text-3xl text-foreground md:text-5xl">
            Serviços pensados para o seu bem-estar
          </h2>
          <p className="mt-4 text-muted-foreground">
            Estrutura completa em um só lugar — para que você não precise se deslocar entre vários
            consultórios para cuidar da sua saúde.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="group overflow-hidden rounded-3xl bg-card ring-1 ring-border transition hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={s.img}
                  alt={s.alt}
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl text-foreground">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
