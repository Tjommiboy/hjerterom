import type { Metadata } from "next";
import { PARTNER_EMAIL, PARTNERS } from "@/lib/site";

export const metadata: Metadata = { title: "Samarbeidspartnere" };

export default function PartnersPage() {
  return (
    <section className="grid gap-5">
      <h1 className="mb-1 text-[clamp(2rem,5vw,3.2rem)] font-extrabold tracking-[-0.03em]">
        Samarbeidspartnere
      </h1>
      <p className="max-w-2xl text-[1.06rem]">
        Takk til bedriftene som gir varer og støtte, slik at mer blir brukt om
        igjen i stedet for å bli kastet.
      </p>
      <ul className="flex flex-wrap gap-2.5">
        {PARTNERS.map((name) => (
          <li
            key={name}
            className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm"
          >
            {name}
          </li>
        ))}
        <li className="px-1 py-1.5 text-sm">m.fl.</li>
      </ul>
      <div className="grid max-w-2xl gap-3 rounded-[10px] border border-line bg-surface p-5">
        <div className="label">Vil din bedrift bidra?</div>
        <p>
          Har bedriften din varer, overskuddslager eller annet som kan komme til
          nytte? Vi tar gjerne imot donasjoner og ønsker nye samarbeidspartnere
          velkommen. Skriv til{" "}
          <a
            href={`mailto:${PARTNER_EMAIL}`}
            className="font-semibold break-all underline"
          >
            {PARTNER_EMAIL}
          </a>
          .
        </p>
        <a
          href={`mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent("Samarbeid med Hjerterom")}`}
          className="btn btn-primary justify-self-start"
        >
          Send oss en e-post
        </a>
      </div>
    </section>
  );
}
