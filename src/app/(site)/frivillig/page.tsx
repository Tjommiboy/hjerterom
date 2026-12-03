import type { Metadata } from "next";
import Link from "next/link";
import { VOLUNTEER_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Frivillig" };

const OPPGAVER = [
  {
    tittel: "I butikken",
    tekst:
      "Ta imot, sortere og prise varer som blir levert inn, og hjelpe til i åpningstiden.",
  },
  {
    tittel: "Utdeling",
    tekst:
      "Være med når vi deler ut gratis mat, klær, møbler og hygieneprodukter.",
  },
  {
    tittel: "Redesign og gjenbruk",
    tekst:
      "Gi nytt liv til tekstiler, møbler, europaller og maling – og dele det du kan med andre.",
  },
  {
    tittel: "Barn og unge",
    tekst:
      "Lede aktiviteter innen redesign, gjenbruk, dyrking og matproduksjon.",
  },
  {
    tittel: "Hage og garasje",
    tekst:
      "Hjelpe oss å gjøre hagen og garasjen om til et nyttig og bærekraftig område.",
  },
  {
    tittel: "Egne prosjekter",
    tekst:
      "Har du en idé? Vi ønsker frivillige som vil ta ansvar for og lede egne prosjekter.",
  },
];

export default function VolunteerPage() {
  const mail = `mailto:${VOLUNTEER_EMAIL}?subject=${encodeURIComponent("Jeg vil bli frivillig")}`;
  return (
    <section className="grid gap-8">
      <div className="grid gap-4">
        <h1 className="text-[clamp(2rem,5vw,3.2rem)] font-extrabold tracking-[-0.03em]">
          Bli frivillig
        </h1>
        <p className="max-w-2xl text-[1.06rem]">
          Hjerterom drives av folk som vil gjøre en forskjell. Som frivillig er
          du med på å ta vare på ting som ellers ville blitt kastet, og å dele
          dem med dem som trenger det mest. Forandring starter med små steg – og
          du bestemmer selv hvor mye tid du vil gi.
        </p>
      </div>

      <div className="grid gap-4">
        <h2 className="text-2xl font-extrabold tracking-[-0.02em]">
          Hva kan du hjelpe med?
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {OPPGAVER.map((o) => (
            <li
              key={o.tittel}
              className="grid gap-1.5 rounded-[10px] border border-line bg-surface p-5"
            >
              <div className="label">{o.tittel}</div>
              <p>{o.tekst}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid max-w-2xl gap-3 rounded-[10px] border border-line bg-surface p-5">
        <div className="label">Vil du være med?</div>
        <p>
          Send oss en e-post og fortell litt om deg selv, hva du har lyst til å
          bidra med og når du har tid. Skriv til{" "}
          <a
            href={`mailto:${VOLUNTEER_EMAIL}`}
            className="font-semibold break-all underline"
          >
            {VOLUNTEER_EMAIL}
          </a>
          .
        </p>
        <div className="flex flex-wrap gap-2.5">
          <a href={mail} className="btn btn-primary">
            Send oss en e-post
          </a>
          <Link href="/kontakt" className="btn">
            Andre spørsmål
          </Link>
        </div>
      </div>
    </section>
  );
}
