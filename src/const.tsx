import type { ReactNode } from "react";

export const SITE_URL = "https://mysamassaggi.it";

export const contatti = {
  telefono: "+39 339 2935151",
  telefonoHref: "tel:+393392935151",
  ricevimento: "Si riceve su appuntamento.",
  email: "info@mysamassaggi.it",
  via: "Via Rima, 21",
  cap: "34077",
  citta: "Ronchi dei Legionari",
  provincia: "GO",
  partitaIva: "01278190317",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Mysa+Massaggi+Via+Rima+21+Ronchi+dei+Legionari",
};

/** WhatsApp chat link with Susanna, optionally with a pre-filled message. */
export function whatsappHref(messaggio = "Ciao Susanna! Ho visto il sito di Mysa e vorrei qualche informazione sui tuoi massaggi. Quando avresti disponibilità per un appuntamento? Grazie!") {
  return `https://wa.me/393392935151?text=${encodeURIComponent(messaggio)}`;
}

export const DISCLAIMER_BENESSERE =
  "I trattamenti sono finalizzati al benessere della persona e non sostituiscono visite, diagnosi o terapie mediche.";

export type Massaggio = {
  slug: string;
  titolo: string;
  descrizioneLite: string;
  descrizione: ReactNode;
  /** Foto del trattamento. Vuoto finché non ci sono foto dedicate. */
  images: string[];
};

export const massaggi: Massaggio[] = [
  {
    slug: "massaggio-connettivale",
    titolo: "Massaggio Connettivale Riflessogeno",
    descrizioneLite:
      "Tecnica manuale che lavora sul tessuto connettivo con trazioni lente e profonde, per sciogliere le tensioni e favorire circolazione e rilassamento.",
    descrizione: (
      <>
        <p>
          Il massaggio connettivale riflessogeno è una tecnica manuale che
          consiste in trazioni della cute effettuate con i polpastrelli, agendo
          sul tessuto connettivo.
        </p>
        <p>
          Si applicano manovre profonde e lente, in particolare nelle zone in
          cui si percepiscono tensioni. Questa forma di massaggio si basa
          sull&apos;idea che il tessuto connettivo non abbia solo un ruolo di
          supporto strutturale, ma partecipi anche alla comunicazione tra le
          diverse parti del corpo.
        </p>
        <h4>Benefici del massaggio connettivale riflessogeno</h4>
        <ul>
          <li>Favorisce la circolazione e il drenaggio dei liquidi</li>
          <li>Aiuta a sciogliere tensioni muscolari e rigidità</li>
          <li>Favorisce il rilassamento e una postura più sciolta</li>
          <li>
            Ha un effetto rilassante che aiuta a ridurre lo stress, promuovendo
            una sensazione generale di benessere
          </li>
        </ul>
      </>
    ),
    images: [
      "/image/massaggi/CONNETTIVALE.jpeg",
      "/image/massaggi/CONNETTIVALE2.jpeg",
    ],
  },
  {
    slug: "massaggio-bionaturale",
    titolo: "Massaggio Bionaturale",
    descrizioneLite:
      "Pratica olistica che combina diverse tecniche di massaggio e l'uso di elementi naturali per promuovere il benessere fisico, mentale ed emozionale.",
    descrizione: (
      <>
        <p>
          Il massaggio bionaturale è una pratica olistica che combina diverse
          tecniche di massaggio e l&apos;uso di elementi naturali, tra cui oli
          essenziali. L&apos;obiettivo è promuovere il benessere fisico,
          mentale ed emozionale, favorendo il rilassamento e la riduzione dello
          stress.
        </p>
        <h4>Caratteristiche del massaggio bionaturale</h4>
        <ol>
          <li>
            <strong>Tecniche varie:</strong> può includere massaggio svedese,
            linfodrenaggio, riflessologia, tecniche miofasciali e altre
            tecniche, adattandosi alle esigenze di ogni persona.
          </li>
          <li>
            <strong>Oli essenziali:</strong> si utilizzano oli essenziali
            naturali, scelti in base alle loro proprietà (rilassanti,
            energizzanti…) e miscelati con oli vettori per un&apos;applicazione
            delicata sulla pelle.
          </li>
          <li>
            <strong>Approccio olistico:</strong> si considera la persona nella
            sua totalità — corpo, mente e spirito — per ritrovare armonia ed
            equilibrio interiore.
          </li>
          <li>
            <strong>Benefici:</strong> aiuta a ridurre la tensione, favorisce
            la circolazione, scioglie le tensioni muscolari, migliora la
            qualità del riposo e dona una sensazione generale di benessere.
          </li>
        </ol>
      </>
    ),
    images: [
      "/image/massaggi/BIONATURALE.jpeg",
      "/image/massaggi/BIONATURALE2.jpeg",
    ],
  },
  {
    slug: "chakra-balancing-massage",
    titolo: "Chakra Balancing Massage",
    descrizioneLite:
      "Tecnica di massaggio che si basa sull'interazione delle fasce muscolari e l'energia vitale corrispondente ai 7 Chakra principali, connettendo l'essere dell'individuo su vari piani.",
    descrizione: (
      <>
        <p>
          Il Chakra Balancing Massage è una tecnica di massaggio che si basa
          sull&apos;interazione delle fasce muscolari e l&apos;energia vitale
          corrispondente ai 7 Chakra principali. La finalità di questo massaggio
          è connettere tutto l&apos;essere della persona sul piano fisico,
          psicologico, emozionale ed energetico.
        </p>
        <p>
          Le manovre fluide e continue permettono all&apos;operatore di
          &quot;sentire&quot; le tensioni superficiali e profonde del ricevente,
          innescando una comunicazione sensoriale. Questo dialogo profondo
          produce un rilascio delle tensioni e un piacevole abbandono,
          accompagnando il ricevente in uno stato di benessere profondo.
        </p>
      </>
    ),
    images: [
      "/image/massaggi/CHAKRABLANCING.jpeg",
      "/image/massaggi/CHAKRABALANCING2.jpeg",
    ],
  },
  {
    slug: "riflessologia-plantare-cinese",
    titolo: "Riflessologia Plantare Cinese (On Zon Su)",
    descrizioneLite:
      "Antico massaggio cinese del piede basato sulla filosofia taoista: stimola il flusso di energia del Qi, riequilibrando mente e corpo.",
    descrizione: (
      <>
        <p>
          L&apos;On Zon Su è un antico massaggio cinese del piede basato sulla
          filosofia taoista. Stimola il flusso di energia del Qi, riequilibrando
          mente e corpo. Favorisce il rilassamento, aiuta a ridurre la tensione
          emotiva e il suo effetto armonizzante promuove il benessere fisico e
          mentale.
        </p>
        <p>
          Secondo la mappa riflessologica, ogni area del piede corrisponde a
          specifiche zone del corpo. Stimolando questi punti, l&apos;On Zon Su
          mira a liberare eventuali blocchi energetici e a contribuire al
          riequilibrio della persona.
        </p>
        <p>
          La sessione può includere tecniche di pressione, frizione e
          allungamento, applicate con diversi livelli di intensità a seconda
          delle esigenze. Questo approccio personalizzato tiene conto non solo
          della condizione fisica del ricevente, ma anche del suo stato
          emotivo, creando un&apos;esperienza olistica.
        </p>
        <p>
          La pratica regolare di questo tipo di riflessologia può contribuire a
          mantenere un equilibrio duraturo tra corpo e mente.
        </p>
      </>
    ),
    images: [
      "/image/massaggi/RIFLESSOLOGIA.jpeg",
      "/image/massaggi/RIFLESSOLOGIA2.jpeg",
    ],
  },
  {
    slug: "metodo-osteonat",
    titolo: "Metodo OsteoNat",
    descrizioneLite:
      "Un approccio integrato che combina tecniche manuali, addominali e posturali per migliorare il benessere psicofisico.",
    descrizione: (
      <>
        <p>
          Il metodo OsteoNat si distingue per l&apos;integrazione di diverse
          tecniche, con un approccio globale al benessere. Attraverso tecniche
          manuali moderne, manovre dolci sull&apos;addome e la posturologia
          applicata al wellness, il metodo considera il corpo nella sua
          totalità, favorendo un benessere psicofisico duraturo.
        </p>
        <h4>Tecniche manuali muscolo-scheletriche</h4>
        <ul>
          <li>
            <strong>Tecniche articolari indirette:</strong> favoriscono la
            mobilità senza forzare le articolazioni.
          </li>
          <li>
            <strong>Pompage miofasciale:</strong> movimenti ritmici per il
            rilascio delle tensioni.
          </li>
          <li>
            <strong>Tecniche a energia muscolare:</strong> contrazione
            volontaria per il rilassamento muscolare.
          </li>
        </ul>
        <h4>Manovre addominali</h4>
        <ul>
          <li>Manovre dolci sull&apos;addome per favorire il rilassamento.</li>
          <li>Stimolazione della circolazione e del drenaggio dei liquidi.</li>
        </ul>
        <h4>Posturologia applicata al wellness</h4>
        <ul>
          <li>Osservazione della postura con percorsi personalizzati.</li>
          <li>Manovre e consigli per una postura più consapevole.</li>
        </ul>
      </>
    ),
    images: ["/image/massaggi/OSTEONAT.jpeg", "/image/massaggi/OSTEONAT2.jpeg"],
  },
  {
    slug: "massaggio-decontratturante-sportivo",
    titolo: "Massaggio Decontratturante Sportivo",
    descrizioneLite:
      "Massaggio mirato a sciogliere le contratture muscolari, migliorando mobilità e circolazione.",
    descrizione: (
      <>
        <p>
          Il massaggio decontratturante aiuta a sciogliere le contratture
          muscolari e a ritrovare scioltezza nei movimenti. Viene eseguito su
          aree specifiche con tecniche come sfioramento, frizione,
          impastamento, percussione, rilascio miofasciale e pressione sui punti
          trigger.
        </p>
        <ul>
          <li>Riduzione della rigidità muscolare.</li>
          <li>Maggiore scioltezza nei movimenti.</li>
          <li>Stimolazione della circolazione sanguigna e linfatica.</li>
          <li>Promozione del rilassamento.</li>
        </ul>
      </>
    ),
    images: [
      "/image/massaggi/DECONTRATTURANTE.jpeg",
      "/image/massaggi/DECONTRATTURANTE2.jpeg",
    ],
  },
  {
    slug: "massaggio-in-gravidanza",
    titolo: "Massaggio in Gravidanza",
    descrizioneLite:
      "Massaggio pensato per accompagnare il corpo della donna durante la gravidanza, alleviando tensioni e stress.",
    descrizione: (
      <>
        <p>
          Il massaggio in gravidanza è un trattamento delicato, pensato per
          accompagnare i cambiamenti del corpo della futura mamma. Aiuta a
          ridurre stress, tensioni muscolari e sensazione di gonfiore, favorisce
          la circolazione e il rilassamento, rafforzando il legame
          madre-bambino.
        </p>
        <p>È consigliato consultare il proprio medico prima di iniziare.</p>
      </>
    ),
    images: [
      "/image/massaggi/GRAVIDANZA.jpeg",
      "/image/massaggi/GRAVIDANZA2.jpeg",
    ],
  },
  {
    slug: "massaggio-lomi-lomi",
    titolo: "Massaggio Lomi Lomi Hawaiano",
    descrizioneLite:
      "Tecnica tradizionale hawaiana che utilizza movimenti fluidi e profondi per favorire il rilassamento totale.",
    descrizione: (
      <p>
        Il massaggio Lomi Lomi, originario delle Hawaii, utilizza palmi,
        avambracci e gomiti in movimenti ritmici che ricordano le onde del mare.
        Si basa su principi olistici per stimolare il benessere fisico, emotivo
        e spirituale, favorendo il rilascio delle tensioni muscolari e la
        circolazione.
      </p>
    ),
    images: ["/image/massaggi/LOMILOMI.jpeg", "/image/massaggi/LOMILOMI2.jpeg"],
  },
  {
    slug: "massaggio-linfatico",
    titolo: "Massaggio Circolatorio Linfatico",
    descrizioneLite:
      "Tecnica che stimola la circolazione linfatica per drenare i liquidi in eccesso e donare una sensazione di leggerezza.",
    descrizione: (
      <>
        <p>
          Il massaggio linfatico stimola il drenaggio dei liquidi, aiuta a
          contrastare la ritenzione idrica e favorisce la circolazione. Si
          utilizza una pressione leggera e ritmica lungo il percorso dei vasi
          linfatici.
        </p>
        <ul>
          <li>Aiuta a contrastare la ritenzione idrica.</li>
          <li>Stimola la circolazione sanguigna e linfatica.</li>
          <li>Riduce la sensazione di gonfiore e di gambe pesanti.</li>
          <li>Favorisce il rilassamento muscolare.</li>
        </ul>
      </>
    ),
    images: [
      "/image/massaggi/LINFATICO.jpeg",
      "/image/massaggi/LINFODRENAGGIO2.jpeg",
    ],
  },
  {
    slug: "massaggio-body-shaping",
    titolo: "Massaggio Body Shaping",
    descrizioneLite:
      "Aiuta a contrastare gli inestetismi della cellulite e la ritenzione idrica, stimolando il tessuto connettivo e la circolazione.",
    descrizione: (
      <p>
        Il massaggio body shaping aiuta a contrastare gli inestetismi della
        cellulite e a favorire il drenaggio dei liquidi. Si concentra su aree
        come cosce, glutei e addome, combinando manovre delicate ed energiche
        per stimolare la circolazione e migliorare l&apos;aspetto della pelle.
      </p>
    ),
    images: [
      "/image/massaggi/BODY_SHAPING.jpeg",
      "/image/massaggi/BODY_SHAPING2.jpeg",
      "/image/massaggi/CELLULITE.jpeg",
      "/image/massaggi/CELLULITE2.jpeg",
    ],
  },
  {
    slug: "massaggio-viso",
    titolo: "Massaggio al Viso",
    descrizioneLite:
      "Rilassa i muscoli del viso e migliora l'aspetto della pelle, contribuendo anche a ridurre lo stress.",
    descrizione: (
      <p>
        Il massaggio del viso scioglie le tensioni dei muscoli facciali e
        stimola la microcircolazione, donando alla pelle un aspetto più tonico,
        disteso e luminoso. È un momento di relax che aiuta ad attenuare i
        segni della stanchezza e dello stress.
      </p>
    ),
    images: ["/image/massaggi/VISO.jpeg", "/image/massaggi/VISO2.jpeg"],
  },
  {
    slug: "massaggio-ayurveda",
    titolo: "Massaggio Ayurveda",
    descrizioneLite:
      "Trattamento olistico che ricerca l'equilibrio tra corpo, mente e spirito usando oli e tecniche della tradizione indiana.",
    descrizione: (
      <p>
        Il massaggio ayurvedico è una tecnica millenaria indiana basata
        sull&apos;Ayurveda. Utilizza movimenti lenti e oli scelti in base al
        dosha della persona per stimolare la circolazione, ridurre lo stress e
        favorire un rilassamento profondo. Rilassa, tonifica e dona alla pelle
        un aspetto più morbido.
      </p>
    ),
    images: [],
  },
];
