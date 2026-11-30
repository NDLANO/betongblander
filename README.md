# Blandeøving – treff v/c-tallet

En interaktiv øving for byggfag vg1 der elevene blander vann og sement i et blandekar og prøver å treffe et v/c-tall mellom 0,4 og 0,7. Karet starter med en tilfeldig mengde vann (1–20 liter), og elevene fyller på med bøtter (10 L), litermål (1 L) og sementsekker (20 kg). Når blandingen røres om, tilsettes tilslag automatisk etter sementmengden. Grunnoppskriften for 1 m³ er 900 kg sand, 900 kg stein, 400 kg sement og 200 liter vann. Én sekk på 20 kg gir dermed 45 kg sand og 45 kg stein; ekstra vann endrer v/c-tallet, ikke tilslagsmengden. Kartegningen bruker et illustrert løst volum, ikke en måling av ferdig betongvolum. Resultatet vises som tørr, ok eller rennende betong, med tilbakemelding og en teller for riktige blandinger på rad.

**Live app**: https://lag-project-home.lovable.app

## Funksjoner

- Tilfeldig startmengde vann ved hver ny runde
- Tre verktøy for påfylling: bøtte (10 L), litermål (1 L) og sementsekk (20 kg)
- Automatisk beregning av tilslag (stein og sand) i volum og vekt
- Animert blandekar som viser fylling, blanding og sluttresultat (tørr / ok / rennende)
- v/c-måler med målområdet 0,4–0,7
- Teller for riktige blandinger på rad
- Tilgjengelighetsstøtte: skjermleservennlig, respekterer «reduser bevegelse», full tastaturnavigasjon

## Teknologi

- [React 19](https://react.dev) med [TanStack Start](https://tanstack.com/start) (SSR, filbasert ruting)
- [Tailwind CSS 4](https://tailwindcss.com) med [NDLAs designsystem](https://design.ndla.no) (`@ndla/primitives`, `@ndla/preset-panda`, `@ndla/icons`)
- [Vitest](https://vitest.dev) for enhetstester
- [Vite](https://vite.dev) som byggverktøy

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

| Kommando | Beskrivelse |
| --- | --- |
| `bun dev` | Starter utviklingsserveren |
| `bun run build` | Bygger for produksjon |
| `bun run preview` | Forhåndsviser produksjonsbygget |
| `bun test` | Kjører testene |
| `bun run lint` | Sjekker koden med ESLint |
| `bun run format` | Formaterer koden med Prettier |

## Prosjektstruktur

```text
src/
├── routes/
│   ├── __root.tsx      # App-shell, feil- og 404-sider
│   └── index.tsx       # Selve blandingsøvingen
├── lib/
│   └── mix.ts          # Blandingslogikk: v/c-tall, tilslag, klassifisering
├── test/
│   └── mix.test.ts     # Tester for blandingslogikken
└── styles.css          # Design-tokens og animasjoner
```

All faglogikk (v/c-beregning, tilslagsmengder, klassifisering av blandingen) ligger i `src/lib/mix.ts` og er dekket av tester i `src/test/mix.test.ts`.

## Slik jobber vi

Endringer lands gjennom Pull Requests og blir slått saman med *Squash and merge*, slik at hver endring blir ett commit på `main`. Pull Request-tittelen blir commit-meldinga og må beskrive endringa, til dømes «Legg til tilfeldig startmengde vann» – ikkje «Changes». Dei automatiske kontrollane (lint, typer, tester og bygg) må vere grøne, og koden må gjennomgåast av ein annan før sammenslåing.

## Utviklet med Lovable

Prosjektet er koblet til [Lovable](https://lovable.dev). Endringer som pushes til `main` synkroniseres tilbake til [Lovable-editoren](https://lovable.dev/projects/a6782d1c-87ea-46fc-bbf6-71dc698fc6db), og omvendt.

## Lisens

Prosjektet er lisensiert under [Creative Commons Navngivelse-DelPåSammeVilkår 4.0 Internasjonal (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/deed.no). Se [LICENSE](./LICENSE) for fullstendig lisenstekst.
