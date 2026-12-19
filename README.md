# Mysa Massaggi

Sito di [Mysa Massaggi](https://mysamassaggi.it), centro massaggi di Susanna Miotti a Ronchi dei Legionari (GO).

Costruito con Next.js 14 (App Router), React 18 e Tailwind CSS. Nato dal template *NextJS Tailwind Portfolio Page* di Creative Tim (licenza MIT, vedi `LICENSE.md`).

## Sviluppo

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm start
```

## Dove stanno le cose

| Cosa | File |
| --- | --- |
| Massaggi (testi, foto, slug), contatti, disclaimer | `src/const.tsx` |
| Home: hero, chi sono, benefici, massaggi, dove siamo | `src/app/page.tsx`, `hero.tsx`, `resume.tsx`, `projects.tsx` |
| Pagina di ogni massaggio (`/massaggi/<slug>`) | `src/app/massaggi/[slug]/page.tsx` |
| Privacy e cookie | `src/app/privacy-policy/page.tsx` |
| Consenso cookie (banner, mappa Google caricata solo dopo "Accetta") | `src/components/cookie-consent.ts`, `CookieBanner.tsx`, `MapEmbed.tsx` |
| SEO: metadata, sitemap, robots, manifest, icone, immagine di condivisione | `src/app/layout.tsx`, `sitemap.ts`, `robots.ts`, `manifest.ts`, `favicon.ico`, `apple-icon.png`, `opengraph-image.jpg` |
| Stili | `src/app/globals.css` |

### Aggiungere un massaggio

Aggiungi un elemento a `massaggi` in `src/const.tsx` con uno `slug` unico e le foto in `public/image/massaggi/`. La pagina dedicata, la sitemap e i dati strutturati si aggiornano da soli. Se non ci sono ancora foto, lascia `images: []`: la card mostra il logo.
