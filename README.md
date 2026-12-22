# Blandeøving – treff v/c-tallet

En interaktiv øving for byggfag vg1 der elevene blander vann og sement i et blandekar og prøver å treffe et v/c-tall mellom 0,4 og 0,7. Karet starter med en tilfeldig mengde vann (1–20 liter), og elevene fyller på med bøtter (10 L), litermål (1 L) og sementsekker (20 kg). Når blandingen røres om, tilsettes tilslag automatisk etter sementmengden. Grunnoppskriften for 1 m³ er 900 kg sand, 900 kg stein, 400 kg sement og 200 liter vann. Én sekk på 20 kg gir dermed 45 kg sand og 45 kg stein; ekstra vann endrer v/c-tallet, ikke tilslagsmengden. Kartegningen bruker et illustrert løst volum, ikke en måling av ferdig betongvolum. Resultatet vises som tørr, ok eller rennende betong, med tilbakemelding og en teller for riktige blandinger på rad.

**Live app**: https://betongblander.lovable.app
**Nynorsk**: https://betongblander.lovable.app/?lang=nn

## Funksjoner

- Tilfeldig startmengde vann ved hver ny runde (1–20 liter)
- Tre verktøy for påfylling: bøtte (10 L), litermål (1 L) og sementsekk (20 kg)
- Maks 60 liter vann og 100 kg sement i karet
- Automatisk beregning av tilslag (stein og sand) i volum og vekt
- Animert blandekar som viser fylling, blanding og sluttresultat (tørr / ok / rennende)
- v/c-måler med målområdet 0,4–0,7
- Teller for riktige blandinger på rad
- Bokmål og nynorsk, valgt via nettadressen
- ©-knapp i nedre høyre hjørne som viser opphavsinformasjonen
- Visningsknapp ved siden av ©: åpner samme adresse i ny fane når appen er innbygd, ellers fullskjerm, som i Bananfluer. Språkvalget følger med.
- Tilbakemeldingstekstene leses opp av skjermlesere og følger samme språkvalg

## Språk: bokmål og nynorsk

Appen har to komplette målformer. Bokmål er standard, og nynorsk velges ved å legge til `?lang=nn` bakerst i nettadressen:

```text
https://betongblander.lovable.app/           # bokmål
https://betongblander.lovable.app/?lang=nn   # nynorsk
```

Valget følger med videre når brukeren navigerer, og det påvirker alt fra overskrifter og knapper til skjermleseropplesingen, sidetittelen og 404-/feilsidene. Alle tekstene ligger samlet i `src/lib/i18n.ts`, så begge målformene holdes i takt.

## Tilgjengelighet

- Full tastaturnavigasjon med synlig fokus
- Skjermleseropplesing av påfyll, ingrediensmengder, resultat og opptelling via et fast statusområde
- Regnetegn som `/` og `=` leses opp som «delt på» og «er lik», og `kg`/`L` som «kilo»/«liter», uten at den synlige teksten endres
- «v/c-tall» og «v/c-tallet» leses som «vc-tall» og «vc-tallet»
- Fokus flyttes til overskriften «1. Fyll blandekaret» ved «Prøv igjen» og «Tøm karet»
- Respekterer «reduser bevegelse» i styresystemet
- ©-knappen ligger helt sist i DOM, slik at skjermleseren ikke møter den underveis
- Sidene er sperret for søkemotorer (`public/robots.txt` og `X-Robots-Tag`), og sporingsverktøy er ikke tatt i bruk

## Teknologi

- [React 19](https://react.dev) med [TanStack Start](https://tanstack.com/start) (SSR, filbasert ruting)
- [Tailwind CSS 4](https://tailwindcss.com) med [NDLAs designsystem](https://design.ndla.no) (lokal kopi i `src/design-system/ndla-designsystem-2be42c/`)
- [Vitest](https://vitest.dev) og [Testing Library](https://testing-library.com) for enhetstester
- [ESLint](https://eslint.org) og [Prettier](https://prettier.io) for kodekontroll og formatering
- [GitHub Actions](https://github.com/features/actions) med automatiske kontroller ved push og Pull Request
- [Vite](https://vite.dev) som byggverktøy
- Alle fonter laster lokalt (Satoshi fra `src/assets/fonts/`, Source Serif 4 og Source Code Pro via `@fontsource/*`)

## Kom i gang

Du trenger [Bun](https://bun.sh) (eller Node.js med npm).

```sh
git clone <repository-url>
cd <repository-name>
bun install
bun dev
```

Appen kjører nå på http://localhost:8080.

## Scripts

| Kommando                 | Beskrivelse                                        |
| ------------------------ | -------------------------------------------------- |
| `bun dev`                | Starter utviklingsserveren                         |
| `bun run build`          | Bygger fullversjon for TanStack Start / Lovable    |
| `bun run build:static`   | Bygger rene statiske filer til `dist-static/` (S3) |
| `bun run preview`        | Forhåndsviser produksjonsbygget                    |
| `bun run preview:static` | Forhåndsviser det statiske S3-bygget               |
| `bun test`               | Kjører testene                                     |
| `bun run test:watch`     | Kjører testene ved hver endring                    |
| `bun run lint`           | Sjekker koden med ESLint                           |
| `bun run format`         | Formaterer koden med Prettier                      |

## Statisk publisering (S3 / NDLA static-disk)

Appen trenger ingen Node-server. Kjør `bun run build:static` for å bygge en ren statisk mappe i `dist-static/` med relative filstier (`./`). Last opp hele innholdet i `dist-static/` til ønsket mappe på S3 eller static-disk — appen fungerer både på roten av et domene og i en undermappe, og støtter `?lang=nn` for nynorsk. Nettleserikonet er NDLAs originale «N»-ikon fra ndla.no, lagret lokalt i `public/ndla-favicon.png` slik at både forhåndsvisningen og den statiske leveransen bruker det i stedet for Lovable-ikonet. Merk at `X-Robots-Tag`-headeren fra `src/server.ts` krever server- eller CDN-oppsett, men `<meta name="robots" content="noindex, ...">` og `robots.txt` følger med i de statiske filene.

## Prosjektstruktur

```text
src/
├── assets/fonts/       # Lokal Satoshi-font (pakkes med relative stier)
├── design-system/       # Tilkoblet NDLA-designsystem (leverandørkode)
├── components/
│   ├── MixTrainer.tsx  # Selve blandingsøvingen (delt mellom TanStack Start og statisk S3-bygg)
│   └── MixArt.tsx      # SVG-grafikk for blandekar og verktøy
├── routes/
│   ├── __root.tsx      # App-shell, språkvalg, feil- og 404-sider
│   └── index.tsx       # Rute som kobler URL-språk til MixTrainer
├── lib/
│   ├── mix.ts          # Blandingslogikk: v/c-tall, tilslag, klassifisering
│   ├── i18n.ts         # All tekst på bokmål og nynorsk
│   ├── math-text.tsx   # Opplesing av regnetegn for skjermlesere
│   ├── use-ingredient-announcement.ts  # Statusmeldinger ved påfyll og tømming
│   ├── static-document.ts  # Språk og metadata i statisk S3-bygg
│   ├── error-page.ts   # Norsk innhold på feilsider
│   ├── error-capture.ts
│   └── lovable-error-reporting.ts
├── test/
│   ├── mix.test.ts     # Blandingslogikk
│   ├── i18n.test.ts    # Språktekster og språkformer
│   ├── math-text.test.tsx
│   ├── ingredient-announcement.test.tsx
│   ├── feedback-title.test.tsx
│   ├── retry-focus.test.tsx
│   ├── static-document.test.ts
│   ├── app-routing.test.tsx
│   └── setup.ts
└── styles.css          # Design-tokens og animasjoner
static/
├── index.html          # HTML-inngang for statisk S3-bygg
└── main.tsx            # Klientoppstart for statisk S3-bygg
vite.static.config.ts   # Vite-oppsett for bun run build:static (dist-static/)
```

All faglogikk (v/c-beregning, tilslagsmengder, klassifisering av blandingen) ligger i `src/lib/mix.ts` og er dekket av tester i `src/test/mix.test.ts`. All tekst ligger i `src/lib/i18n.ts`, og en test sjekker at bokmål og nynorsk har nøyaktig de samme tekstnøklene.

## Automatiske kontroller

`.github/workflows/ci.yml` kjører ESLint, TypeScript-typer, tester og produksjonsbygg ved hver endring. Se sjekklisten i `.github/pull_request_template.md` før kodegjennomgang.

## Slik jobber vi

Endringer lands gjennom Pull Requests og blir slått saman med _Squash and merge_, slik at hver endring blir ett commit på `main`. Pull Request-tittelen blir commit-meldinga og må beskrive endringa, til dømes «Legg til tilfeldig startmengde vann» – ikkje «Changes». Dei automatiske kontrollane (lint, typer, tester og bygg) må vere grøne, og koden må gjennomgåast av ein annan før sammenslåing.

## Utviklet med Lovable

Prosjektet er koblet til [Lovable](https://lovable.dev). Endringer som pushes til `main` synkroniseres tilbake til [Lovable-editoren](https://lovable.dev/projects/a6782d1c-87ea-46fc-bbf6-71dc698fc6db), og omvendt.

## Lisens

Tekst og design er lisensiert under [Creative Commons Navngivelse-DelPåSammeVilkår 4.0 Internasjonal (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/deed.no). Se [LICENSE](./LICENSE) for fullstendig lisenstekst. Kildekoden er lisensiert under [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html). Opphavsinformasjonen vises også i appen via ©-knappen i nedre høyre hjørne.

## Tilkoblet designsystem

Appen bruker knapper, tilbakemeldinger og tema fra det tilkoblede NDLA-designsystemet. Leverandørfilene endres ikke lokalt. Opphavsrett vises i en innebygd HTML-dialog med Escape og fokusretur. Appens fontdefinisjoner peker temaets Satoshi-filer til den eksisterende lokale fonten, slik at også det statiske bygget har relative fontstier.

Nye pakker er bare designsystemets nødvendige Radix-komponenter (MIT), klasseverktøy (MIT), Lucide-ikoner (ISC), animasjonsstil (MIT) og Fontsource-fontpakker (SIL OFL). De erstatter de tidligere NDLA-pakkene; ingen nye eksterne kjøretidstjenester er innført.
