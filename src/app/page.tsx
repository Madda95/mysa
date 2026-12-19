import { Footer, Navbar } from "@/components";
import { contatti, massaggi, SITE_URL } from "@/const";
import Hero from "./hero";
import Projects from "./projects";
import Resume from "./resume";

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "Mysa Massaggi",
  description: "Massaggi per il benessere psicofisico a Ronchi dei Legionari.",
  url: SITE_URL,
  image: `${SITE_URL}/image/hero.jpg`,
  logo: `${SITE_URL}/icon-512.png`,
  telephone: contatti.telefono,
  email: contatti.email,
  vatID: `IT${contatti.partitaIva}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: contatti.via,
    postalCode: contatti.cap,
    addressLocality: contatti.citta,
    addressRegion: contatti.provincia,
    addressCountry: "IT",
  },
  hasMap: contatti.mapsUrl,
  employee: { "@type": "Person", name: "Susanna Miotti", jobTitle: "Massaggiatrice" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Massaggi",
    itemListElement: massaggi.map((massaggio) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: massaggio.titolo,
        description: massaggio.descrizioneLite,
        url: `${SITE_URL}/massaggi/${massaggio.slug}`,
      },
    })),
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main>
        <Hero />
        <Resume />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
