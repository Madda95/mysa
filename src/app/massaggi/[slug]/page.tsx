import { Footer, Navbar } from "@/components";
import { TreatmentContent } from "@/components/TreatmentContent";
import { massaggi } from "@/const";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: { slug: string } };

function findMassaggio(slug: string) {
  return massaggi.find((massaggio) => massaggio.slug === slug);
}

export const dynamicParams = false;

export function generateStaticParams() {
  return massaggi.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const massaggio = findMassaggio(params.slug);
  if (!massaggio) return {};
  const title = `${massaggio.titolo} | Mysa Massaggi`;
  return {
    title,
    description: massaggio.descrizioneLite,
    alternates: { canonical: `/massaggi/${massaggio.slug}` },
    // A page-level openGraph replaces the inherited one, share image included.
    openGraph: {
      title,
      description: massaggio.descrizioneLite,
      url: `/massaggi/${massaggio.slug}`,
      images: massaggio.images[0] ?? "/opengraph-image.jpg",
    },
  };
}

export default function MassaggioPage({ params }: Props) {
  const massaggio = findMassaggio(params.slug);
  if (!massaggio) notFound();

  return (
    <>
      <Navbar />
      <main className="treatment-page site-shell">
        <Link className="text-link" href="/#trattamenti"><span aria-hidden="true">←</span> Tutti i massaggi</Link>
        <h1>{massaggio.titolo}</h1>
        <TreatmentContent massaggio={massaggio} />
      </main>
      <Footer />
    </>
  );
}
