import type { Metadata } from "next";
import Link from "next/link";
import { paragraphs } from "@/lib/format";
import { sanityFetch } from "@/sanity/client";
import { SETTINGS_QUERY } from "@/sanity/queries";
import type { SiteSettings } from "@/sanity/types";
import { PARTNER_EMAIL, PARTNERS } from "@/lib/site";

export const metadata: Metadata = { title: "Om oss" };

const FALLBACK =
  "Hjerterom er en bruktbutikk og et fellesskap. Målet er å redusere forbruket og bidra til et bedre miljø.";

export default async function AboutPage() {
  const settings = await sanityFetch<SiteSettings | null>({
    query: SETTINGS_QUERY,
    tags: ["siteSettings"],
  });
  return (
    <>
      <section className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <h1 className="mb-5 text-[clamp(2rem,5vw,3.2rem)] font-extrabold tracking-[-0.03em]">
            Om oss
          </h1>
          <div className="grid max-w-2xl gap-3.5 text-[1.06rem]">
            {paragraphs(settings?.about || FALLBACK).map((p, i) => (
              <p key={i} className="whitespace-pre-line">
                {p}
              </p>
            ))}
          </div>
        </div>
        <aside className="grid gap-3.5 rounded-[10px] border border-line bg-surface p-5">
          <div className="label">Slik fungerer det</div>
          <p>
            Lever inn ting du ikke bruker i åpningstiden. Vi sorterer, priser og
            setter det ut i butikken.
          </p>
          <p>Overskuddet går tilbake til driften og arrangementene våre.</p>
          <Link href="/kontakt" className="btn justify-self-start">
            Kontakt oss
          </Link>
        </aside>
      </section>

      <section aria-labelledby="samarbeid" className="mt-14 grid gap-5">
        <h2
          id="samarbeid"
          className="text-2xl font-extrabold tracking-[-0.02em]"
        >
          Samarbeidspartnere
        </h2>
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
            Har bedriften din varer, overskuddslager eller annet som kan komme
            til nytte? Vi tar gjerne imot donasjoner og ønsker nye
            samarbeidspartnere velkommen. Skriv til{" "}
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
    </>
  );
}
