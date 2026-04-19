import { createFileRoute } from "@tanstack/react-router";
import "@fontsource/libre-baskerville/400.css";
import "@fontsource/libre-baskerville/700.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";

import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Team } from "@/components/Team";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ace MedCenter — Clínica de saúde integrada em São Paulo" },
      {
        name: "description",
        content:
          "Ace MedCenter: clínica multidisciplinar com check-up, laboratório e cardiologia. Atendimento humano, equipe especializada e agendamento fácil.",
      },
      { property: "og:title", content: "Ace MedCenter — Saúde com serenidade" },
      {
        property: "og:description",
        content: "Cuidado integral, equipe especializada e ambiente acolhedor para toda a família.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Services />
        <Team />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
