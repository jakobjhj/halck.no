# halck.no

Porteføljen til Jakob Halck Johannsen, med samme utseende som den gamle Webflow-siden. Bygget med [Astro](https://astro.build) og publisert gratis på GitHub Pages. Domenet ligger fortsatt hos one.com.

## Slik fungerer det

1. Alt innhold ligger som vanlige filer i `src/content/`.
2. Når du pusher til `main` på GitHub, bygger GitHub siden og legger den ut på halck.no (tar 1 til 4 minutter, se fanen **Actions**).
3. Bildene skaleres og komprimeres automatisk. Last opp i full kvalitet, gjerne opptil ca. 2400 px bredde.

## Legge til et nytt prosjekt

1. Kopier mappen `maler/nytt-prosjekt` inn i `src/content/prosjekter/` og gi den et kort navn uten mellomrom, for eksempel `masteroppgave`. Mappenavnet blir adressen: `halck.no/prosjekter/masteroppgave/`.
2. Legg bildene i samme mappe.
3. Fyll ut toppen av `index.md`:
   - `title`: navnet på prosjektet (vises i menyen og som overskrift)
   - `rekkefolge`: plassering i menyen til venstre (lavest først)
   - `del_av: "rabagast-studio"`: bare hvis prosjektet hører til Rabagast Studio. Da får det «....» foran navnet
   - `ingress`: teksten som vises på forsiden
   - `dato`: tas med på forsiden når den er satt (nyeste øverst). Uten dato vises prosjektet bare i menyen
   - `detaljer`: linjene under overskriften, to og to med | mellom
   - `forsidebilde`: det blå bildet på forsiden og nederst på prosjektsiden
   - `galleri`: ekstra bilder i bildegalleriet som åpnes fra bildet nederst (valgfritt)
   - `skjult: true`: skjuler prosjektet uten å slette det
4. Skriv teksten under den andre `---`. Tom linje gir nytt avsnitt.
   - Bilde: `![](./filnavn.jpg)` blir sentrert, som standard i Webflow.
     Legg til `"normal"`, `"full"`, `"venstre"` eller `"hoyre"` for andre plasseringer: `![](./filnavn.jpg "normal")`
   - Bildetekst: en linje i `*stjerner*` rett under bildet.
   - Ekstra luft: en linje med bare `&nbsp;` (tilsvarer de tomme avsnittene i Webflow).

## Endre Om meg og Utmerkelser

- `src/content/sider/om-meg/index.md`: presentasjon, tidslinje og programvare. I tidslinjen blir linjer som starter med `_` vist i kursiv, de andre i fet skrift. `niva` på programvare går fra 0 til 50.
- `src/content/sider/utmerkelser/index.md`: bilder med bildetekst.

## Se siden lokalt før du publiserer

Krever [Node.js](https://nodejs.org) 22 eller nyere.

```
npm install
npm run dev
```

Åpne http://localhost:4321. Endringer vises med en gang du lagrer.

## Gamle lenker

Gamle Webflow-adresser som `halck.no/posts/watercave` sendes automatisk videre til `halck.no/prosjekter/watercave/`, så lenker fra ArchDaily, Divisare og andre virker fortsatt. Listen står i `astro.config.mjs`.

## Utseende

Stilarket fra Webflow ligger uendret i `src/styles/webflow.css`, og egne små tillegg i `src/styles/halck.css`. Fonten (Anonymous Pro) ligger i `public/fonts`.

## Hosting og domene

- Siden ligger på GitHub Pages. Oppsettet står i `.github/workflows/publiser.yml`.
- `public/CNAME` forteller GitHub at siden skal svare på halck.no.
- DNS hos one.com peker på GitHub:

| Type  | Navn  | Verdi                 |
|-------|-------|-----------------------|
| A     | @     | 185.199.108.153       |
| A     | @     | 185.199.109.153       |
| A     | @     | 185.199.110.153       |
| A     | @     | 185.199.111.153       |
| AAAA  | @     | 2606:50c0:8000::153   |
| AAAA  | @     | 2606:50c0:8001::153   |
| AAAA  | @     | 2606:50c0:8002::153   |
| AAAA  | @     | 2606:50c0:8003::153   |
| CNAME | www   | BRUKERNAVN.github.io  |
