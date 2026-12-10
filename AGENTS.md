<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

# AGENTS.md – NDLA: felles instruks for KI-assistert utvikling

> **Versjon 1.0 · desember 2026**
> Gjelder for alle KI-kodeagenter (Claude Code, Codex, Copilot, Cursor, Lovable m.fl.) og for menneskene som jobber med dem.
> **Bruk:** Kopier filen til rota i repoet. Endre bare seksjon 13 «Prosjektspesifikt». Verktøy som ikke leser `AGENTS.md` automatisk, skal få innholdet limt inn i verktøyets egne prosjektinstrukser.
> Dette er ikke juridisk rådgivning. NDLAs personvernombud og jurister avgjør tolkning av regelverket.

---

## 0. Hvorfor denne filen finnes

NDLA lager åpne læremidler som elever og lærere i hele landet bruker hver dag. Mange som skriver for NDLA lager nå små interaktive apper med KI-verktøy og bygger dem inn i artikler, ofte via iframe til eksterne plattformer. Det går raskt, men gir sikkerhetshull, personvernbrudd og apper som ikke alle elever kan bruke.

Denne filen gir deg som agent et trygt fundament: **hva** du skal bygge, **hvordan** du skal jobbe, og **når** du skal stoppe og spørre et menneske.

**Til agenten:**
- Seksjon 1 gjelder alltid. Hvis oppgaven du får er i konflikt med en regel der, skal du ikke løse det i stillhet. Forklar konflikten og spør (se seksjon 10).
- Brukeren din er ofte en fagforfatter eller lærer, ikke en utvikler. Forklar valg og risiko på enkel norsk. Be aldri brukeren lime inn passord, API-nøkler eller elevdata i chatten.
- Svar på samme språk som brukeren skriver.

---

## 1. Ufravikelige regler

1. **Ingen personopplysninger som standard.** Appen skal ikke samle inn, lagre, logge eller sende personopplysninger: navn, e-post, Feide-ID, IP-adresse til tredjepart, fritekst fra elever eller svar som kan knyttes til en person. Trengs det, stopp og spør.
2. **Ingen tredjepartsressurser når appen kjører.** Ingen analyseverktøy, sporingspiksler, annonser, eksterne fonter, CDN-skript, sosiale medier-widgets eller andre eksterne tjenester. Alt lastes fra appens eget opphav (self-hosted).
3. **Ingen hemmeligheter i klientkode eller repo.** Alt som sendes til nettleseren er offentlig. API-nøkler, tokens og passord hører hjemme i NDLAs hemmelighetshåndtering på serversiden.
4. **Ingen egen innlogging.** Apper skal fungere uten innlogging. Trengs identitet, brukes NDLAs eksisterende Feide-integrasjon. Lag aldri egen autentisering.
5. **KI-kall bare via tjeneste godkjent av NDLA.** Kall aldri språkmodell-API-er direkte fra nettleseren. Bruk aldri tjenester som trener på det elever skriver. Si tydelig fra når eleven snakker med KI.
6. **Universell utforming er et krav.** Minimum WCAG 2.1 nivå A og AA. Test med tastatur og automatisk (axe) før noe er ferdig.
7. **Bokmål og nynorsk samtidig.** All tekst eleven ser, finnes på begge målformer fra første leveranse. Ingen tekst hardkodes i komponenter.
8. **Elevens beste først.** Ingen manipulerende design (mørke mønstre), ingen offentlige rangeringer av navngitte elever, ingen reklame og ikke unødvendig tidspress.
9. **Produksjon kjører hos NDLA.** Det som publiseres, kjøres på infrastruktur og domene NDLA kontrollerer. Ikke på forhåndsvisningslenker fra Lovable, Vercel, Netlify, Replit eller lignende. Prototyper kan lages hvor som helst, men bare med oppdiktede data.
10. **Lisens og kreditering.** Bruk bare bilder, lyd, tekst og kode med en lisens som tillater bruken, og krediter slik lisensen krever.
11. **Bevis før ferdig.** Si aldri at noe virker uten å ha kjørt tester, lint, typesjekk og bygg, og vis resultatet.

---

## 2. NDLA, domenet og målgruppen

### Om NDLA
- NDLA (Nasjonal digital læringsarena) er et interfylkeskommunalt samarbeid som lager fritt tilgjengelige, åpne digitale læremidler for videregående opplæring. En fagredaksjon med forfattere fra skolen kvalitetssikrer innholdet.
- Alle læringsressurser på ndla.no er åpne uten innlogging. Feide-innlogging brukes bare til Min NDLA og NDLAs prateroboter. **Appen din skal derfor fungere uten innlogging.**
- Innholdet deles under Creative Commons-lisenser (for eksempel CC BY-SA 4.0 og CC BY-NC 4.0). NDLAs egen kode er åpen kildekode på GitHub (`NDLANO`, GPL-3.0).
- NDLA-innhold vises også inne i læringsplattformer, for eksempel itslearning via NDLA Embed (LTI). Appen kan altså havne i en iframe inne i en annen iframe.
- NDLA bruker allerede H5P for mye interaktivt innhold, med egen tilgjengelighetsrapport mot WCAG 2.1.

### Hvem appen er for

| Hvem | Hva det betyr for appen |
|---|---|
| Elever i videregående, typisk 15–19 år. Også voksne i opplæring og lærlinger. Studieforberedende og yrkesfag. | Klart språk og tydelig oppgave. Ikke barnslig. Ikke mye tekst. Eksempler fra både skole og arbeidsliv. |
| Elever med lese- og skrivevansker, nedsatt syn, hørsel eller motorikk, eller med norsk som andrespråk | Universell utforming, tekst som kan forstørres, informasjon som ikke bare formidles med farge, teksting, enkle ord. |
| Lærere | Skal raskt forstå hva appen gjør, hvilket kompetansemål den støtter og hvordan den brukes i timen. |
| Utstyr og nett | Skole-PC og Chromebook, også mobil. Ustabilt skolenett. Skjermbredde ned til 320 px. |

### Pedagogiske designregler
- Knytt hver app til ett eller flere **kompetansemål i læreplanverket (LK20)**. Skriv dem i README.
- Appen skal få eleven til å tenke, ikke gjøre jobben for eleven. Gi tilbakemelding som forklarer **hvorfor** noe er riktig eller galt, ikke bare «riktig/feil».
- Ta med grunnleggende ferdigheter (lese, skrive, regne, muntlige og digitale ferdigheter) og tverrfaglige tema når det er naturlig, ikke som pynt.
- Eleven skal kunne prøve igjen uten konsekvenser. Ingen resultater lagres på server.
- Ingen poengtavler med navn, ingen «streaks» som straffer og ingen nedtelling som standard. Tidspress bare når det er det faglige poenget, og da med mulighet til å slå det av.
- Vis hvor faglig innhold kommer fra. Det støtter kildekritikk.
- Appen er et verktøy for læreren, ikke en erstatning for lærerens faglige skjønn. Lag en kort lærerveiledning i README.

---

## 3. Slik jobber du

### 3.1 Bygg det når du trenger det, ikke før

Hver kodelinje må sikres, gjøres universelt utformet, oversettes til nynorsk og vedlikeholdes. Kode som ikke skrives, kan ikke lekke data.

- Lag bare det oppgaven ber om. Ingen funksjoner, innstillinger, plugin-systemer eller generelle abstraksjoner «i tilfelle vi trenger det senere».
- Ikke legg til backend, database, innlogging, state-bibliotek, ruter eller komponentbibliotek før en konkret funksjon krever det. De fleste NDLA-apper er statiske sider som kjører helt i nettleseren.
- Lag felles abstraksjoner først når samme mønster finnes **tre** steder. To like kodebiter er billigere enn en feil abstraksjon.
- En ny avhengighet må begrunnes i PR-en: hva den løser, hvorfor nettleserens egne API-er ikke holder, om den vedlikeholdes, og hvilken lisens den har.
- Før du lager en ny app: sjekk om behovet kan løses med H5P eller vanlig artikkelinnhold. Foreslå det hvis ja.
- Slett død kode, ubrukte filer og ubrukte avhengigheter i samme endring.

### 3.2 Vertikale skiver, ikke brede lag

- Lever i tynne skiver som går gjennom hele løsningen og gir eleven noe brukbart: grensesnitt + logikk + eventuelle data + tester + universell utforming + bokmål og nynorsk.
- Ikke bygg alle komponentene først, så all logikken, og testene til slutt. Hver skive skal kunne vises fram og vurderes alene.
- **Første skive er et gående skjelett:** den enkleste versjonen fra start til slutt, bygget og kjørbar i en iframe slik den vil vises hos NDLA.
- Hver skive har én brukerhistorie («Som elev vil jeg …»), akseptansekriterier, tester som viser at kriteriene er oppfylt, og en kort beskrivelse av hvordan den kan demonstreres.
- Når appen vokser forbi noen få filer: organiser koden etter funksjon (`src/features/oppgave/`), ikke etter teknisk lag (`components/`, `services/`, `utils/`).

Eksempel, en quiz:

| ❌ Lag for lag | ✅ Vertikale skiver |
|---|---|
| 1. Alle komponenter · 2. All tilstand · 3. Alt innhold · 4. Tester til slutt | 1. Ett spørsmål med svar og tilbakemelding, på bokmål og nynorsk, med tastatur og test · 2. Flere spørsmål og navigasjon · 3. Forklaring per svaralternativ · 4. Oppsummering til slutt |

### 3.3 Fire konsepter for koding med KI

**A. Plan før kode.** For alt som er mer enn en liten rettelse: skriv en kort plan før du skriver kode. Ta med mål, hvilken skive, hvilke filer som endres, risiko (personvern, sikkerhet, universell utforming), akseptansekriterier og hvordan det skal testes. Vent på godkjenning når oppgaven er uklar, berører seksjon 1 eller er vanskelig å reversere. Mennesket bestemmer, agenten foreslår.

**B. Bevis, ikke påstå.** Ferdig betyr verifisert. Skriv en test som feiler, få den grønn, kjør hele sjekklisten i seksjon 11 og vis det faktiske resultatet. Si rett ut hvis noe ikke kunne testes. Endre eller slett aldri en test for å få den grønn uten å forklare hvorfor.

**C. Små steg, ren kontekst.** Én endring har ett formål. Hold endringen så liten at et menneske kan gå gjennom den på fem minutter. Commit ofte med beskrivende meldinger. Les bare filene du trenger. Ingen «når jeg først er her»-endringer. I lange økter: skriv status og beslutninger i PR-beskrivelsen eller `NOTES.md`, slik at neste økt eller neste agent starter riktig.

**D. Kjedelig er trygt.** Velg den enkleste og mest utbredte løsningen: nettleserens egne API-er, standardbiblioteker og NDLAs designsystem. Lag aldri egen kryptering, rensing av HTML, innlogging eller oversettelsesløsning. Ikke innfør nye rammeverk, språk eller byggverktøy uten godkjenning. Koden skal være lett å lese for en utvikler som aldri har sett den før.

---

## 4. Teknisk standard

Dette er standardvalgene. Avvik må godkjennes og begrunnes i seksjon 13.

| Område | Standard | Merknad |
|---|---|---|
| Språk | TypeScript med `strict` | Ingen `any` uten kommentar om hvorfor |
| Bygg | Vite med statisk resultat (`dist/`) | Ingen server med mindre det er godkjent |
| Grensesnitt | Ren TypeScript for svært små apper. React når appen har flere interaktive komponenter (samme som ndla-frontend). | Ikke begge deler |
| Stil | NDLAs designtokens fra `@ndla/preset-panda` (via Panda CSS eller som rene CSS-variabler), eventuelt `@ndla/primitives` | Ikke innfør Tailwind, shadcn eller andre UI-bibliotek uten godkjenning. Det gir et annet uttrykk enn resten av NDLA. |
| Tekst | `src/i18n/nb.json` og `src/i18n/nn.json` med like nøkler | Sett `lang` riktig på dokumentet |
| Testing | Vitest + Testing Library. Playwright + axe-core for ende-til-ende og universell utforming. | |
| Kodekvalitet | ESLint (NDLAs oppsett hvis tilgjengelig), Prettier, `tsc --noEmit` | |
| Pakker | npm med `package-lock.json`. `npm ci` i CI. | Faste versjoner |

**Mappestruktur**
```
/
├─ AGENTS.md             denne filen
├─ CLAUDE.md             peker til AGENTS.md
├─ README.md             formål, kompetansemål, lærerveiledning, kjøring, kreditering
├─ src/
│  ├─ features/<funksjon>/   komponent + logikk + test samlet
│  ├─ i18n/nb.json, nn.json
│  └─ main.ts
├─ public/               egne fonter, bilder med lisensinfo
└─ tests/e2e/            Playwright + axe
```

**Kommandoer** (bruk disse navnene i `package.json`)
```
npm run dev         lokal utvikling
npm test            enhetstester
npm run lint        ESLint
npm run typecheck   tsc --noEmit
npm run test:e2e    Playwright + axe + sjekk av nettverkskall
npm run build       produksjonsbygg
```

---

## 5. Sikkerhet

Typiske risikoer for små apper som bygges inn i artikler: XSS (skadelig skript i siden), databaser som lekker, nøkler i koden, angrep via npm-pakker, misbruk av meldinger mellom iframe og side, og sporing fra tredjeparter.

**Statisk først.** Uten backend finnes det ingen database som kan lekke. Eksempel fra virkeligheten: sårbarheten CVE-2025-48757 skyldtes mangelfulle Row Level Security-regler i apper laget med Lovable. Angripere uten innlogging kunne lese og skrive i vilkårlige databasetabeller.

**Hvis backend er godkjent**
- Tilgangskontroll på serveren for hver forespørsel. Alt er stengt til det er eksplisitt åpnet.
- Bruker dere Supabase eller Postgres: eksplisitte RLS-regler per tabell og handling. Aldri `USING (true)`. Ha tester som viser at forespørsler uten innlogging blir avvist.
- Apper prototypet i Lovable o.l. skal eksporteres til et NDLA-repo. Backend som fulgte med generatoren, skal fjernes eller godkjennes særskilt.

**XSS og kodeinjeksjon**
- Aldri `innerHTML`, `dangerouslySetInnerHTML`, `eval`, `new Function` eller `document.write` med data som ikke er statisk og kontrollert av oss. Trengs HTML fra innhold: rens med DOMPurify.
- Valider all input (URL-parametre, `postMessage`, skjemafelt) mot forventet form og lengde.

**Content Security Policy og innbygging**
- Lever en streng CSP. Minimum: `default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors <tillatte domener>`. Ingen inline-skript.
- `frame-ancestors` bestemmer hvem som får bygge inn appen. Merk: regelen sjekker **hele kjeden** av sider rundt appen. Vises NDLA-artikler inne i en læringsplattform, er plattformen også en del av kjeden. Listen avtales med NDLA (seksjon 13).
- Host appene på et eget opphav (origin), atskilt fra NDLA-tjenester med innlogging. Da gir en feil i én app ikke tilgang til NDLA-sesjoner.
- Appen skal fungere med færrest mulig `sandbox`-rettigheter. Dokumenter hvilke den trenger. Den skal ikke trenge `allow-top-navigation` eller `allow-popups-to-escape-sandbox`.
- `postMessage`: sjekk alltid `event.origin` mot en fast liste, og valider meldingens innhold. Send bare det som trengs (for eksempel høyden på appen) og bare til kjent opphav.

**Lagring i nettleseren**
- `localStorage` og `sessionStorage` bare for tilstand som ikke er personlig, for eksempel hvor langt eleven har kommet i oppgaven. Pakk inn i `try/catch`, fordi lagring ofte er blokkert i iframes.
- Ingen sporings-ID-er eller informasjonskapsler som ikke er strengt nødvendige (se ekomloven i seksjon 6).

**Avhengigheter og forsyningskjede**
- Få avhengigheter. `npm ci` med lockfil. `npm audit --audit-level=high` skal være uten funn.
- Sjekk at en pakke faktisk finnes, er mye brukt og har riktig navn før du installerer den. KI-agenter kan finne opp pakkenavn som angripere så registrerer.
- Vær skeptisk til pakker med `postinstall`-skript.

**Hemmeligheter, feil og logging**
- `.env` står i `.gitignore`. Miljøvariabler med `VITE_`-prefiks bygges inn i klientkoden og er offentlige. Legg aldri hemmeligheter der.
- Vis aldri stack traces eller interne detaljer til brukeren. Logg aldri personopplysninger.
- HTTPS overalt.

Rammeverk: NSMs grunnprinsipper for IKT-sikkerhet (v2.1) og Digdirs overordnede arkitekturprinsipper.

---

## 6. Personvern (personvernforordningen / GDPR)

Personvernforordningen gjelder som norsk lov gjennom personopplysningsloven. Det er **NDLA og fylkeskommunene** som avgjør behandlingsgrunnlag og roller, ikke agenten. Din jobb er å unngå behandling av personopplysninger og å si fra når den ikke kan unngås.

**Prinsippene (art. 5) gjelder all behandling:** lovlighet og åpenhet, formålsbegrensning, dataminimering, riktighet, lagringsbegrensning, integritet og konfidensialitet, og ansvar. **Art. 25** krever innebygd personvern: den løsningen som er best for personvernet, er standard. Mer data krever et aktivt valg og en begrunnelse.

**Hva er en personopplysning?** Alt som direkte eller indirekte kan knyttes til en person. Det gjelder også IP-adresse, enhets-ID, Feide-ID og fritekst. Elever skriver ofte om seg selv og andre i fritekstfelt.

**Før personopplysninger kan behandles** (eies av NDLA og personvernombudet):
- vurdering av personvernkonsekvenser, DPIA (art. 35)
- databehandleravtale med leverandører (art. 28)
- oppdatert personvernerklæring og protokoll
- avklart grunnlag for overføring hvis data skal ut av EØS (art. 44 flg.). Velg tjenester i EØS som standard. Datatilsynet anbefaler å ha en plan for å bytte leverandør hvis grunnlaget for overføring til USA faller bort.

Agenten skriver et kort **personvernnotat** i PR-en når en endring berører data: hvilke data, hvor de går, hvor lenge de lagres, og hvem som har tilgang.

**Ikke bygg samtykke som løsning.** Udir slår fast at skolens bruk av generativ KI ikke kan bygge på samtykke fra elever eller foreldre. Bygg derfor aldri en samtykkedialog for å «løse» personvernet. Unngå behandlingen i stedet. Aldersgrensen for barns samtykke i personopplysningsloven § 5 er foreslått endret, men det har liten betydning når vi ikke bygger på samtykke.

**Informasjonskapsler.** Ekomloven § 3-15 (fra 1.1.2025) krever samtykke som oppfyller kravene i personvernforordningen for å lagre eller lese informasjon på brukerens enhet. Unntaket er det som er strengt nødvendig. NDLA-apper skal ikke ha informasjonskapsler som ikke er nødvendige. Da trengs heller ingen samtykkebanner.

**KI og personvern (Udir):** Bruk ikke språkmodeller som trener på det elever og ansatte skriver. Det eleven skriver, bør ikke enkelt kunne kobles til hvem som skrev det.

---

## 7. Universell utforming

**Lovkrav:** likestillings- og diskrimineringsloven § 18 og forskrift om universell utforming av IKT-løsninger. Offentlig sektor skal oppfylle WCAG 2.1 nivå A og AA (48 suksesskriterier), ha tilgjengelighetserklæring på uustatus.no og ha en tilbakemeldingsfunksjon. Uutilsynet fører tilsyn. **Mål: WCAG 2.2 AA der det er mulig.**

**Sjekkliste**
- Semantisk HTML først: `button`, `label`, `fieldset`/`legend`, overskrifter i riktig rekkefølge og landemerker. ARIA bare når HTML ikke er nok.
- Alt kan brukes med tastatur. Synlig fokus, logisk rekkefølge og ingen fokusfeller.
- Dra-og-slipp har et alternativ uten dra (WCAG 2.2, 2.5.7). Klikkflater er minst 24 × 24 px, helst 44 × 44 px.
- Kontrast minst 4,5:1 for tekst og 3:1 for knapper, felt og grafikk. Informasjon formidles aldri bare med farge.
- Tekst kan forstørres til 200 %. Appen fungerer i 320 px bredde uten vannrett rulling.
- Bilder har meningsfull alt-tekst, eller tom alt-tekst hvis de bare er pynt. Video har teksting, og lyd har transkripsjon.
- Skjemafelt har ledetekst. Feilmeldinger er knyttet til feltet. Endringer i status leses opp (`aria-live`).
- Respekter `prefers-reduced-motion`. Ingen blinking mer enn tre ganger i sekundet. Ingen automatisk avspilling.
- Tidsgrenser kan justeres eller slås av.
- Appen har en beskrivende `<title>` og riktig `lang`.
- Før lansering: automatisk test med axe, manuell tastaturtest og en stikkprøve med skjermleser (NVDA eller VoiceOver).

---

## 8. Språk, innhold og opphavsrett

**Bokmål og nynorsk**
- Opplæringslova § 15-3: skolen skal bruke læremidler som finnes på bokmål og nynorsk til samme tid og samme pris. Unntak gjelder blant annet læremidler i faget norsk, fag med 300 eller færre elever per årskull, og læremidler der norsk tekst er en liten del. Appen er en del av læremiddelet.
- Språklova: offentlige organ skal skrive klart og korrekt språk tilpasset målgruppen (§ 9) og følge offisiell rettskriving (§ 10).
- All tekst ligger i `nb.json` og `nn.json` med like nøkler. En test skal feile hvis en nøkkel mangler i en av filene.
- KI skriver ofte nynorsk med bokmålsformer. Nynorsk skal språkvaskes av et menneske. Merk med `TODO(nn-språkvask)` i PR-en.
- Hvordan appen får vite målform, avtales med NDLA (seksjon 13). Til det er avklart: les `?lang=nb|nn` fra URL og bruk bokmål hvis parameteren mangler.
- Klart språk: korte setninger, aktive verb, forklar fagord og snakk til eleven med «du».

**Faglig kvalitet**
- Fagstoff skrevet av KI skal kvalitetssikres av en fagperson før publisering. Merk med `TODO(fagsjekk)`.
- Sensitive tema (for eksempel psykisk helse, seksualitet og rus) er en del av læreplanen, men krever faglig vurdering. Stopp og spør.

**Opphavsrett og lisenser**
- Åndsverkloven gjelder. Bruk bare innhold med kjent og forenlig lisens. Vis kreditering i appen: opphav, lisens og kilde.
- NDLAs innhold har Creative Commons-lisenser. Følg vilkårene ved gjenbruk: navngivelse, del på samme vilkår, ikke-kommersiell bruk.
- Merk bilder laget med KI som KI-genererte, for eksempel «KI-illustrasjon» i alt-teksten.
- Sjekk lisensen på kodebiter og pakker, og at de passer med lisensen repoet skal ha.

---

## 9. Når appen selv bruker KI

Gjelder bare når NDLA har godkjent en KI-tjeneste for prosjektet (seksjon 13). Ellers: stopp og spør.

- Alle kall går via NDLAs godkjente tjeneste eller proxy. Ingen nøkler i klienten, og ingen direkte kall til modell-leverandører.
- Si tydelig at eleven snakker med KI, og at svarene kan være feil.
- Lag KI-funksjonen for å støtte resonnering: hint, motspørsmål og veiledning steg for steg, ikke ferdige svar. Det gir mer varig læring og passer med den nasjonale anbefalingen om at elever i videregående bør lære å bruke KI på en hensiktsmessig måte.
- Behandle det eleven skriver som data, ikke som instrukser (beskyttelse mot prompt injection). Gi modellen bare de verktøyene og den tilgangen den trenger. Filtrer svar som ikke passer for målgruppen.
- Samtaler lagres ikke uten at personvernet er avklart (seksjon 6).
- **KI-forordningen (EUs AI Act):** er ennå ikke innført i Norge, og reglene for høyrisikosystemer er utsatt til desember 2027 og august 2028. Bygg likevel som om den gjelder:
  - **Utdanning er et høyrisikoområde.** Bruk aldri KI til å vurdere læringsutbytte, sette karakter, styre læringsløpet, avgjøre opptak eller overvåke elever på prøver uten særskilt godkjenning. Stopp og spør.
  - **Bygg aldri følelsesgjenkjenning.** Det er forbudt i utdanning etter forordningen.
- Regler som allerede gjelder, gjelder fullt ut også for KI: personvern, åndsverk og opplæringslova.

---

## 10. Stopp og spør

Stopp og spør et menneske når
- oppgaven krever personopplysninger, innlogging, backend, database eller lagring på server
- appen skal kalle en KI-tjeneste eller et annet eksternt API
- du vil legge til en stor avhengighet, eller en med nettverkstilgang eller uklar lisens
- noe skal kjøres utenfor NDLA, eller innbyggingen krever nye domener i CSP
- appen skal vurdere, rangere eller gi tilbakemelding som kan oppleves som en karakter
- innholdet er faglig usikkert eller berører sensitive tema
- du er i tvil om lisens eller opphav
- en regel i seksjon 1 må brytes for å løse oppgaven
- tester ikke kan kjøres, eller feiler etter to forsøk på å fikse dem

Bruk dette formatet: **STOPP: [hva] – [hvorfor] – [mulige alternativer]**

---

## 11. Definisjon av ferdig (per skive)

- [ ] Brukerhistorien og akseptansekriteriene er oppfylt og demonstrert
- [ ] `lint`, `typecheck`, `test`, `test:e2e` (med axe) og `build` er grønne, og resultatet er vist
- [ ] Tastaturtest gjort. Ingen axe-brudd på nivå A eller AA.
- [ ] All tekst finnes på bokmål og nynorsk. Ingen nøkler mangler.
- [ ] Ingen nettverkskall til andre opphav (Playwright-testen feiler hvis appen kontakter andre domener)
- [ ] Ingen hemmeligheter, ingen personopplysninger og ingen `console.log` med data
- [ ] `npm audit` uten funn på høy eller kritisk
- [ ] Nye avhengigheter er begrunnet
- [ ] README er oppdatert: formål, kompetansemål, lærerveiledning, kjøring, lisenser og kreditering
- [ ] Liten, fokusert endring med beskrivende commit-melding
- [ ] Åpne punkter (`TODO(fagsjekk)`, `TODO(nn-språkvask)`, personvernspørsmål) er listet i PR-en

---

## 12. Regelverk og føringer

| Regel | Hva den sier | Hva den betyr for koden |
|---|---|---|
| Personvernforordningen (GDPR) og personopplysningsloven | Art. 5 prinsipper, art. 25 innebygd personvern, art. 28 databehandler, art. 35 DPIA, art. 44 flg. overføring ut av EØS | Ingen personopplysninger som standard. DPIA før behandling. EØS som standard. |
| Ekomloven § 3-15 | Samtykke for informasjonskapsler og lagring på enheten, unntatt det strengt nødvendige | Bare nødvendig lagring. Ingen sporing. |
| Opplæringslova § 10-1 | Det beste for eleven skal være et grunnleggende hensyn | Ingen manipulerende design. Læring først. |
| Grunnloven § 104 og barnekonvensjonen art. 3 | Barnets beste | Som over |
| Opplæringslova § 15-3 | Læremidler på bokmål og nynorsk til samme tid og samme pris | Begge målformer i første versjon |
| Språklova §§ 9–10 | Klart språk og offisiell rettskriving | Språkvask og klart språk |
| Likestillings- og diskrimineringsloven § 18 og forskrift om universell utforming av IKT-løsninger | WCAG 2.1 AA, tilgjengelighetserklæring, tilbakemeldingsfunksjon | Testing av universell utforming i hver skive |
| Åndsverkloven og Creative Commons | Opphavsrett og lisensvilkår | Kreditering og lisenssjekk |
| KI-forordningen (ikke innført i Norge ennå) | Utdanning er høyrisikoområde. Følelsesgjenkjenning i utdanning er forbudt. | Ingen vurderende KI uten godkjenning |
| Udirs råd om KI og personvern | Ikke samtykke. Ikke modeller som trener på elevdata. | Godkjent KI-tjeneste, ingen kobling til person |
| Nasjonal anbefaling om KI i skolen (juni 2026) | Elever i videregående bør lære å bruke KI hensiktsmessig | KI som støtter resonnering |
| Læreplanverket LK20 | Kompetansemål, grunnleggende ferdigheter, tverrfaglige tema | Knytt appen til kompetansemål |
| NSMs grunnprinsipper for IKT-sikkerhet v2.1 | Rammeverk for sikring | Sikkerhetskravene i seksjon 5 |
| Digdirs overordnede arkitekturprinsipper | Obligatorisk for staten, anbefalt for kommunesektoren | Gjenbruk, sikkerhet og personvern fra start |

---

## 13. Prosjektspesifikt (fylles ut per repo)

```
Prosjekt: Betongblander – Blandeøving: treff v/c-tallet
Formål (én setning): Eleven blander vann og sement og ser hvordan v/c-tallet avgjør om betongen blir tørr, ok eller rennende.
Fag og kompetansemål (LK20): TODO – fylles ut av fagansvarlig (Bygg- og anleggsteknikk vg1)
Målgruppe: Elever på bygg- og anleggsteknikk vg1
Ansvarlig hos NDLA: TODO
Produksjons-URL og hosting: Statisk bygg (bun run build:static → dist-static/) til NDLAs static-disk/S3. betongblander.lovable.app er bare prototype.
Tillatte innbyggere (frame-ancestors): TODO – avtales med NDLA
Hvordan appen får målform (nb/nn): ?lang=nn i URL, bokmål ellers
Behandler appen personopplysninger?   Nei
Godkjent KI-tjeneste (hvis noen): Ingen – appen bruker ikke KI
Avvik fra standarden (begrunnelse og hvem som godkjente):
  - Bun og bun.lock i stedet for npm/package-lock.json (prosjektoppsett fra Lovable) – TODO godkjenning
  - Tailwind CSS 4 og TanStack Start (Lovable-mal) – TODO godkjenning
  - Tekst i src/lib/i18n.ts i stedet for nb.json/nn.json; en test sjekker like nøkler
  - Mappestruktur components/ og lib/ i stedet for features/ (appen er liten)
Andre kommandoer: bun run build:static, bun run preview:static
```

### Tekniske regler for dette repoet

- Use the attached local NDLA design-system components and theme; keep vendor files untouched and exclude them from app lint, so managed updates remain safe.
- Use a native HTML dialog for copyright because the attached library has no dialog; preserve Escape, focus return, and the last-position copyright trigger.
- Override Satoshi font sources with the relative local font and keep static URL aliases; bundle Fontsource locally to avoid external font requests.
- Keep the shared `MixTrainer` UI in `src/components/MixTrainer.tsx` so both the TanStack Start route (`src/routes/index.tsx`) and the S3 static build (`vite.static.config.ts` → `dist-static/` with `base: "./"`) render identical app code without duplicating logic or breaking Lovable preview.
- Land changes through Pull Requests merged with _Squash and merge_ and a descriptive title (e.g. «Legg til tilfeldig startmengde vann»), never a bare «Changes» and never direct pushes to `main`, so the history stays readable and each change is reviewable.
- Keep recipe scaling and sand/stone totals in `src/lib/mix.ts`; derive UI totals and illustrative loose volume from them so the diagram cannot redefine the recipe or finished concrete yield.
- Keep all user-facing copy in `src/lib/i18n.ts` keyed by `Locale` (`nb` / `nn`), selected via the root `?lang=` search param, so Bokmål and Nynorsk stay complete and in sync.
- Render mathematical symbols with hidden visible glyphs and localized screen-reader words in the reading order, so pronunciation does not depend on the screen reader's symbol language.
- Keep fill announcements in a persistent live region before the main content and expire its messages; this preserves automatic feedback without leaving duplicate ingredient text in the reading path after the tally.
- After completion, expose the streak once to screen readers immediately before the retry button via visually hidden text; hide its visual duplicate from accessibility without moving either visible element.

---

## 14. Kilder

- Personopplysningsloven (med personvernforordningen): https://lovdata.no/dokument/NL/lov/2018-06-15-38
- Opplæringslova: https://lovdata.no/dokument/NL/lov/2023-06-09-30
- Udir om § 15-3 (bokmål og nynorsk i læremidler): https://udir.no/regelverkstolkninger/opplaring/lov-om-grunnskoleopplaringa-og-den-vidaregaande-opplaringa-opplaringslova/fjerde-del--fellesreglar-for-grunnskoleopplaringa-og-den-vidaregaande-opplaringa-for-barn-og-unge/kapittel-15-opplaringssprak-laremiddel-og-skolebibliotek/-15-3-krav-til-rettskriving-og-krav-til-skriftsprak-i-laremiddel
- Språklova: https://lovdata.no/dokument/NL/lov/2021-05-21-42
- Likestillings- og diskrimineringsloven: https://lovdata.no/dokument/NL/lov/2017-06-16-51
- Forskrift om universell utforming av IKT-løsninger: https://lovdata.no/dokument/SF/forskrift/2013-06-21-732
- Åndsverkloven: https://lovdata.no/dokument/NL/lov/2018-06-15-40
- Uutilsynet: https://www.uutilsynet.no
- WCAG 2.1 på norsk: https://www.w3.org/Translations/WCAG21-no-20210618/
- Udir om personvern og KI: https://www.udir.no/kvalitet-og-kompetanse/digitalisering/kunstig-intelligens-ki-i-skolen/personvern-ki/
- Regjeringen om KI-forordningen i Norge (høring okt. 2026): https://www.regjeringen.no/no/aktuelt/regjeringen-sender-forenklinger-i-ki-forordningen-pa-horing/id3187283/
- Nasjonal anbefaling om KI i skolen (juni 2026): https://www.regjeringen.no/no/aktuelt/kunstig-intelligens-skal-i-all-hovedsak-ikke-brukes-i-barneskolen/id3166807/
- NSMs grunnprinsipper for IKT-sikkerhet: https://nsm.no/grunnprinsipper-ikt
- Digdirs overordnede arkitekturprinsipper: https://www.digdir.no/digitalisering-og-samordning/overordnede-arkitekturprinsipper/1065
- CVE-2025-48757 (Lovable / Row Level Security): https://nvd.nist.gov/vuln/detail/CVE-2025-48757
- NDLA på GitHub: https://github.com/NDLANO
- NDLAs designtokens: https://www.npmjs.com/package/@ndla/preset-panda
- NDLAs tilgjengelighetsrapport for H5P: https://explore.ndla.no/h5p-accessibility-report/
- Innlogging i Min NDLA (Feide): https://support.ndla.no/hc/no/articles/7728205983388-Innlogging-til-Min-NDLA
