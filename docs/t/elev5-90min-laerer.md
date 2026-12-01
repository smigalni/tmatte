# Lærerplan – Elev 5

**T-matte 1T · 90 minutter · arbeidsbranch `experiment/tentamen-kap1-3`**

## Mål for økten

Eleven skal kunne:

- kjenne igjen og sammenligne første-, andre- og tredjegradsfunksjoner.
- gå mellom standardform, faktorform og ekstremalform for andregradsfunksjoner.
- knytte faktorer til nullpunkter og ekstremalform til topp-/bunnpunkt.
- tegne og tolke grafer, inkludert nullpunkter, ekstremalpunkter og skjæringspunkter.
- forstå en enkel numerisk metode for å finne nullpunkter ved hjelp av Python.

## Plan for 90 minutter

| Tid | Aktivitet | Oppgaver / lærerfokus |
|---|---|---|
| 0–5 | Start og mål | Si at vi skal koble sammen uttrykk, faktorer og grafer. Be eleven forklare hva første-, andre- og tredjegrad betyr. |
| 5–15 | Rask diagnostikk | 3.1.1 og 3.1.2. Ikke bruk tid på rutine eleven allerede mestrer. Be eleven begrunne grafvalget. |
| 15–30 | Andregrad og graf | 3.1.4. Eleven må lage verditabell og tegne parabel for hånd. Følg særlig med på symmetri, nullpunkter og bunnpunkt. |
| 30–45 | Former og faktorisering | 3.1.7, 3.1.8 og 3.1.10. Velg 2 av 3 etter framdrift. Krev forklaring på når hver form er mest nyttig. |
| 45–60 | Tredjegrad | 3.1.5 og 3.1.9 e. Få fram faktorisering, nullpunkter, grafens form, lokale topp-/bunnpunkt og vendepunkt ved grafisk lesing. Ikke krev derivasjon dersom dette ikke er lært. |
| 60–75 | Programmering – 15 min | Ny oppgave 3.3.2. Bruk ferdig kode. Eleven skal forklare while-betingelsen, kjøre med tre startverdier og tolke intervallene. Ikke la koding ta over matematikkøkten. |
| 75–85 | Skjæringspunkter | Ny oppgave 3.3.1. Først grafisk, deretter algebraisk. Knytt likningen f(x)=g(x) til skjæringspunktene. |
| 85–90 | Oppsummering | Be eleven forklare: Hvilken form viser nullpunktene? Hvilken viser bunnpunktet? Hvordan finner vi skjæringspunkt mellom to grafer? Hva gjør while-programmet? |

**Fleksibilitet:** Dersom eleven trenger mer tid til å tegne parabelen for hånd, kort ned tredjegradsdelen før du kutter skjæringspunkter eller programmeringsdelen. Programmering er avgrenset til 15 minutter.

## Utvalg fra eksisterende oppgavebank

| ID | Bruk | Begrunnelse |
|---|---|---|
| 3.1.1 | Kort oppvarming | Gradsbegrepet |
| 3.1.2 | Kort oppvarming | Koble uttrykk og graf |
| 3.1.4 | Hovedoppgave | Håndtegning, verditabell, nullpunkter og bunnpunkt |
| 3.1.7 | Hovedoppgave | Faktorform fra nullpunkter |
| 3.1.8 | Hovedoppgave | Ekstremalform og standardform |
| 3.1.10 | Ved tid | Velge form og fullføre kvadratet |
| 3.1.5 | Hovedoppgave | Tredjegradsfunksjon, faktorisering og graf |
| 3.1.9 e | Kort deloppgave | Faktorisering av tredjegradsuttrykk |
| 3.3.1 | Ny | Skjæringspunkter grafisk og algebraisk |
| 3.3.2 | Ny | Numerisk nullpunktssøk med while |

Ikke gjennomfør alle oppgavene mekanisk. Bruk elevens svar til å velge dybde. Oppgaver 3.1.3, 3.1.6 og 3.1.12 er reserve dersom eleven trenger repetisjon av førstegrad.

## Løsningsforslag – nye oppgaver

### Løsning – skjæringspunkt mellom en parabel og en rett linje

Vi har

\[
f(x)=x^2-4,\qquad g(x)=2x-4.
\]

Skjæringspunktene finnes ved å sette funksjonene lik hverandre:

\[
\begin{aligned}
x^2-4&=2x-4\\
x^2-2x&=0\\
x(x-2)&=0.
\end{aligned}
\]

Dermed er \(x=0\) eller \(x=2\).

For \(x=0\): \(f(0)=g(0)=-4\).  
For \(x=2\): \(f(2)=g(2)=0\).

**Svar:**

\[
\underline{\underline{(0,-4)\text{ og }(2,0)}}
\]

Grafisk skal eleven se de samme punktene. Kontroller at x- og y-aksen har samme visuelle målestokk.

### Løsning – numerisk nullpunktssøk med Python

Løkka fortsetter mens produktet \(f(a)\cdot f(a+0.01)\) er positivt. Det betyr at de to funksjonsverdiene har samme fortegn. Når produktet blir null eller negativt, har programmet funnet et punkt der funksjonen er null eller et intervall der fortegnet skifter.

Omtrentlige intervaller med steglengde 0,01:

- Start \(a=-1\): intervallet \([-0.66,-0.65]\).
- Start \(a=0\): intervallet \([0.78,0.79]\).
- Start \(a=3\): intervallet \([3.86,3.87]\).

De tilhørende nullpunktene er omtrent \(-0.6554\), \(0.7892\) og \(3.8662\).

**Viktig presisering:** Metoden finner første fortegnendring fra valgt startverdi. Den finner ikke alle nullpunktene i ett kjør. Hvis funksjonen berører x-aksen uten å skifte fortegn, kan denne testen også overse nullpunktet.

## Observasjonspunkter etter økten

Registrer kort etter timen:

1. Klarte eleven å tegne en parabel fra verditabell uten hjelp?
2. Knyttet eleven faktorform til nullpunkter uten hint?
3. Kunne eleven bruke ekstremalform til å lese av bunnpunktet?
4. Forstod eleven forskjellen mellom nullpunkt og skjæringspunkt mellom to grafer?
5. Kunne eleven forklare while-betingelsen med egne ord?
6. Hvilke feil var begrepsfeil, og hvilke var rene regnefeil?

## Udir-kobling

Opplegget støtter særlig kompetansemålene i MAT09-01 om å:

- utforske strategier for å løse likninger og argumentere for framgangsmåter.
- forklare forskjellen mellom algebraisk uttrykk, likning og funksjon.
- utforske sammenhenger mellom andregradslikninger, andregradsfunksjoner og kvadratsetningene.
- utforske og beskrive egenskaper ved polynomfunksjoner.
- formulere og løse problemer ved hjelp av algoritmisk tenkning, problemløsing, digitale verktøy og programmering.

Udir foreskriver ikke akkurat disse oppgavene eller at de tre formene for andregradsfunksjoner skal behandles som separate kompetansemål. Dette er vår pedagogiske konkretisering av læreplanmålene.

Kilde: https://www.udir.no/lk20/mat09-01/kompetansemaal-og-vurdering/kv42
