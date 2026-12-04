# 3 Funksjoner – første, andre og tredje grad

## Læringsmål

Når du har arbeidet med kapittelet, skal du kunne:

- forklare hva en funksjon er, og skille mellom funksjonsuttrykk, verditabell og graf
- lese av en graf: finne \(y\) når \(x\) er gitt, og finne mulige \(x\)-verdier når \(y\) er gitt
- lage verditabeller og tegne grafer for første-, andre- og tredjegradsfunksjoner
- kjenne igjen funksjonsgrad og beskrive hvordan grafene oppfører seg
- finne skjæringspunkt med aksene, nullpunkter, toppunkt og bunnpunkt
- bruke standardform, faktorform og ekstremalform for andregradsfunksjoner
- faktorisere enkle tredjegradsuttrykk og bruke faktorene til å finne nullpunkter
- løse problemer ved å kombinere grafisk lesing, regning og funksjonsuttrykk
- lage og vurdere enkle matematiske modeller fra praktiske situasjoner

Funksjoner beskriver sammenhenger mellom størrelser. En funksjon kan for eksempel fortelle hvor langt en bil har kjørt etter en bestemt tid, eller hvor høyt en ball er over bakken etter et gitt antall sekunder.

I dette kapittelet arbeider vi særlig med polynomfunksjoner av første, andre og tredje grad. Vi går hele tiden mellom tre representasjoner: **situasjon – funksjonsuttrykk – graf**.

## 1. Hva er en funksjon?

En funksjon er en regel som gir nøyaktig én funksjonsverdi \(y\) for hver tillatte verdi av \(x\).

Vi skriver ofte

\[
y=f(x).
\]

Det betyr at funksjonen \(f\) gir verdien \(y\) når vi setter inn \(x\).

I uttrykket \(f(x)=2x+3\) er \(x\) den uavhengige variabelen. Funksjonsverdien \(f(x)\) avhenger av hvilken verdi vi velger for \(x\).

!!! important "Funksjonsnotasjon"

    \[
    f(x)=2x+3
    \]

    Når \(x=4\), får vi

    \[
    f(4)=2\cdot4+3=11.
    \]

    Punktet \((4,11)\) ligger derfor på grafen.

    **Husk:** \(f(4)\) betyr funksjonsverdien når \(x=4\). Det er ikke et produkt av \(f\) og 4.

### Fra uttrykk til verditabell

En verditabell viser noen valgte \(x\)-verdier og de tilhørende funksjonsverdiene. Hvert tallpar blir et punkt i koordinatsystemet.

!!! example "Eksempel 3.1.1 – Lag en verditabell"

    Vi har funksjonen

    \[
    f(x)=2x+1.
    \]

    Regn ut funksjonsverdiene for \(x=-2,-1,0,1,2\).

    | \(x\) | Utregning | \(f(x)\) |
    |---:|---|---:|
    | −2 | \(2\cdot(-2)+1\) | −3 |
    | −1 | \(2\cdot(-1)+1\) | −1 |
    | 0 | \(2\cdot0+1\) | 1 |
    | 1 | \(2\cdot1+1\) | 3 |
    | 2 | \(2\cdot2+1\) | 5 |

    Punktene er \((-2,-3),(-1,-1),(0,1),(1,3),(2,5)\).

    __Svar:__ Tabellen viser at funksjonsverdien øker med 2 når \(x\) øker med 1.

!!! question "Oppgave 3.1.1 – Finn funksjonsverdien"

    Bruk funksjonen \(f(x)=3x-2\).

    a) Finn \(f(0)\).

    b) Finn \(f(2)\).

    c) Finn \(f(-3)\).

    d) Hvilken funksjonsverdi får du når \(x=5\)?

    e) Hvilken av verdiene \(x=-1,0,1,2\) gir funksjonsverdien 4?

!!! question "Oppgave 3.1.2 – Les av en verditabell"

    Tabellen viser noen verdier av en funksjon.

    | \(x\) | −2 | −1 | 0 | 1 | 2 | 3 |
    |---:|---:|---:|---:|---:|---:|---:|
    | \(f(x)\) | 5 | 3 | 1 | −1 | −3 | −5 |

    a) Hva er \(f(2)\)?

    b) Hvilken \(x\)-verdi gir funksjonsverdien 3?

    c) Hvor mye endres funksjonsverdien når \(x\) øker med 1?

    d) Skriv et funksjonsuttrykk som passer til tabellen.

## 1.1 Proporsjonalitet – hva betyr ordene?

Ordene *proporsjonal* og *omvendt proporsjonal* går igjen i matematikk, naturfag og praktiske oppgaver. Mange blander dem. Nøkkelen er å undersøke **hva som skjer med y når x endres**.

### A. y er proporsjonal med x

Når vi sier at **y er proporsjonal med x**, betyr det:

- Hvis x dobles, dobles y.
- Hvis x tredobles, tredobles y.
- Hvis x halveres, halveres y.
- Forholdet mellom y og x er alltid det samme.

Vi skriver

\[
y=kx
\]

Tallet \(k\) kalles proporsjonalitetskonstanten. Det er det samme som forholdet \(y/x\).

!!! example "Eksempel 3.1.3 – Pris er proporsjonal med mengde"

    Epler koster 30 kr per kilogram. Prisen \(y\) avhenger av antall kilogram \(x\).

    \[
    y=30x
    \]

    | Mengde \(x\) (kg) | Pris \(y\) (kr) | \(y/x\) |
    |---:|---:|---:|
    | 1 | 30 | 30 |
    | 2 | 60 | 30 |
    | 3 | 90 | 30 |
    | 4 | 120 | 30 |

    Når mengden dobles fra 1 kg til 2 kg, dobles prisen fra 30 kr til 60 kr.

    __Svar:__ Prisen er proporsjonal med mengden. Konstanten er \(k=30\).

<figure class="math-graph-frame">
  <div class="math-graph" data-math-graph="directProportion" role="img" aria-label="Rett linje y lik 3x gjennom origo, med punktene en tre, to seks og tre ni."></div>
  <figcaption><strong>Figur 3.1.3.</strong> En proporsjonal sammenheng er en rett linje som alltid går gjennom origo \((0,0)\).</figcaption>
</figure>

!!! important "Slik kjenner du igjen proporsjonalitet"

    1. Grafen er en rett linje gjennom origo.
    2. Funksjonsuttrykket er \(y=kx\), uten et konstantledd som flytter linjen opp eller ned.
    3. Brøken \(y/x\) har samme verdi for alle punkter der \(x\ne0\).
    4. Dobler du \(x\), dobles \(y\).

    **Ikke bland:** \(y=3x+2\) er ikke proporsjonal med \(x\). Grafen er en rett linje, men den går ikke gjennom origo.

### B. y er omvendt proporsjonal med x

Når vi sier at **y er omvendt proporsjonal med x**, betyr det:

- Hvis x dobles, halveres y.
- Hvis x tredobles, blir y en tredel.
- Hvis x halveres, dobles y.
- Produktet \(x\cdot y\) er alltid det samme.

Vi skriver

\[
y=\frac{k}{x}
\]

eller

\[
xy=k.
\]

Tallet \(k\) kalles også her en konstant. Men nå er det produktet \(xy\), ikke forholdet \(y/x\), som er konstant.

!!! example "Eksempel 3.1.4 – Arbeidstid og antall personer"

    En jobb krever 24 arbeidstimer totalt. Hvis alle arbeider like raskt, kan vi la \(x\) være antall personer og \(y\) være antall timer hver person må arbeide.

    \[
    y=\frac{24}{x}
    \]

    | Personer \(x\) | Timer per person \(y\) | Produkt \(xy\) |
    |---:|---:|---:|
    | 1 | 24 | 24 |
    | 2 | 12 | 24 |
    | 3 | 8 | 24 |
    | 4 | 6 | 24 |
    | 6 | 4 | 24 |

    Når antall personer dobles fra 2 til 4, halveres tiden fra 12 til 6 timer.

    __Svar:__ Tiden er omvendt proporsjonal med antall personer. Konstanten er \(k=24\).

<figure class="math-graph-frame">
  <div class="math-graph" data-math-graph="inverseProportion" role="img" aria-label="Grafen y lik 12 delt på x i første kvadrant, med punktene en tolv, to seks, tre fire og seks to."></div>
  <figcaption><strong>Figur 3.1.4.</strong> En omvendt proporsjonal sammenheng er en krum graf. Når x øker, minker y.</figcaption>
</figure>

!!! important "Slik kjenner du igjen omvendt proporsjonalitet"

    1. Grafen er en krum kurve, ikke en rett linje.
    2. Funksjonsuttrykket er \(y=k/x\).
    3. Produktet \(x\cdot y\) har samme verdi for alle punkter.
    4. Dobler du \(x\), halveres \(y\).

    **Husk:** \(y=12/x\) er ikke definert når \(x=0\). I mange praktiske situasjoner er både \(x\) og \(y\) positive.

### C. Sammenlign – ikke stol bare på ordene

|  | Proporsjonal | Omvendt proporsjonal |
|---|---|---|
| Formel | \(y=kx\) | \(y=k/x\) |
| Hva er konstant? | \(y/x\) | \(xy\) |
| Når x dobles | y dobles | y halveres |
| Graf | Rett linje gjennom origo | Krum kurve |
| Eksempel | Pris og mengde ved fast kilopris | Tid og fart for en fast strekning |

!!! example "Eksempel 3.1.5 – Finn typen sammenheng"

    Vi får oppgitt disse punktene:

    **Tabell A**

    | \(x\) | 2 | 4 | 6 |
    |---:|---:|---:|---:|
    | \(y\) | 5 | 10 | 15 |

    Forholdet \(y/x\) er \(2,5\) hver gang. Derfor er sammenhengen proporsjonal:

    \[
    y=2,5x.
    \]

    **Tabell B**

    | \(x\) | 2 | 4 | 8 |
    |---:|---:|---:|---:|
    | \(y\) | 12 | 6 | 3 |

    Produktet \(xy\) er 24 hver gang. Derfor er sammenhengen omvendt proporsjonal:

    \[
    y=\frac{24}{x}.
    \]

    __Svar:__ Tabell A er proporsjonal. Tabell B er omvendt proporsjonal.

### D. Tren på å oversette mellom tekst, tabell, formel og graf

!!! question "Oppgave 3.1.3 – Hva skjer med y?"

    Skriv om \(y\) dobles, halveres eller firedobles.

    a) \(y\) er proporsjonal med \(x\), og \(x\) dobles.

    b) \(y\) er omvendt proporsjonal med \(x\), og \(x\) dobles.

    c) \(y\) er proporsjonal med \(x\), og \(x\) halveres.

    d) \(y\) er omvendt proporsjonal med \(x\), og \(x\) halveres.

    e) \(y\) er omvendt proporsjonal med \(x\), og \(x\) firedobles.

!!! question "Oppgave 3.1.4 – Finn konstanten"

    a) \(y\) er proporsjonal med \(x\). Når \(x=4\), er \(y=20\). Finn \(k\) og skriv formelen.

    b) \(y\) er omvendt proporsjonal med \(x\). Når \(x=3\), er \(y=8\). Finn \(k\) og skriv formelen.

    c) For den proporsjonale sammenhengen i

    a), finn \(y\) når \(x=7\).

    d) For den omvendt proporsjonale sammenhengen i

    b), finn \(y\) når \(x=12\).

!!! question "Oppgave 3.1.5 – Finn sammenhengen fra tabellen"

    **Tabell A**

    | \(x\) | 1 | 2 | 3 | 5 |
    |---:|---:|---:|---:|---:|
    | \(y\) | 4 | 8 | 12 | 20 |

    **Tabell B**

    | \(x\) | 1 | 2 | 4 | 8 |
    |---:|---:|---:|---:|---:|
    | \(y\) | 16 | 8 | 4 | 2 |

    a) Hvilken tabell viser proporsjonalitet?

    b) Hvilken tabell viser omvendt proporsjonalitet?

    c) Vis med utregning hva som er konstant i hver tabell.

    d) Skriv en formel for hver tabell.

    e) Finn \(y\) når \(x=10\) i begge sammenhengene.

!!! question "Oppgave 3.1.6 – Hvilken graf passer?"

    Bruk figur 3.1.3 og figur 3.1.4.

    a) Hvilken graf viser proporsjonalitet?

    b) Hvilken graf viser omvendt proporsjonalitet?

    c) Les av \(y\) når \(x=2\) på begge grafene.

    d) Les av \(x\) når \(y=6\) på begge grafene.

    e) Forklar hvorfor den ene grafen er en rett linje og den andre er krum.

!!! question "Oppgave 3.1.7 – Tekstoppgaver"

    **a) Saftblanding**

    For å lage saft bruker vi 1 del saftkonsentrat til 4 deler vann. Mengden ferdig saft \(y\) er proporsjonal med mengden konsentrat \(x\).

    - Skriv en formel for sammenhengen.
    - Hvor mye ferdig saft får vi av 3 dl konsentrat?
    - Hvor mye konsentrat trenger vi for å lage 20 dl ferdig saft?

    **b) Kjøretur**

    En bil skal kjøre en fast strekning på 180 km. Vi ser bort fra pauser. Tiden \(y\) er omvendt proporsjonal med farten \(x\).

    - Skriv en formel for tiden.
    - Hvor lang tid tar turen ved 60 km/t?
    - Hvor lang tid tar turen ved 90 km/t?
    - Forklar hvorfor tiden blir mindre når farten øker.

!!! question "Oppgave 3.1.8 – Finn feilen"

    En elev sier:

    «Når \(y\) er omvendt proporsjonal med \(x\), betyr det at hvis \(x\) øker med 2, så minker \(y\) med 2.»

    a) Forklar hvorfor dette ikke er riktig.

    b) Bruk \(y=24/x\) til å vise hva som skjer når \(x\) går fra 2 til 4.

    c) Skriv en riktig forklaring med egne ord.

!!! question "Oppgave 3.1.9 – Er det proporsjonalitet?"

    Undersøk hver sammenheng. Begrunn svaret ved å bruke forhold, produkt eller graf.

    a) \(y=5x\)

    b) \(y=5x+2\)

    c) \(y=30/x\)

    d) \(y=30/x+2\)

    e) \(y=x^2\)

    f) Hvilke av uttrykkene viser proporsjonalitet eller omvendt proporsjonalitet?

## 2. Slik leser du en graf

Dette er en av de viktigste ferdighetene i funksjonslære. Du må kunne lese grafen begge veier.

- **Gitt \(x\), finn \(y\):** Start på \(x\)-aksen, gå loddrett til grafen og deretter vannrett til \(y\)-aksen.
- **Gitt \(y\), finn \(x\):** Start på \(y\)-aksen, gå vannrett til grafen og deretter loddrett ned til \(x\)-aksen.
- En vannrett linje kan treffe grafen flere steder. Da finnes det flere \(x\)-verdier som gir samme \(y\)-verdi.

<figure class="math-graph-frame">
  <div class="math-graph" data-math-graph="linearRead" role="img" aria-label="Grafen til f av x lik 2x pluss 1 med markerte punkter og hjelpelinjer for å lese funksjonsverdier."></div>
  <figcaption><strong>Figur 3.2.1.</strong> På en rett linje har hver vannrette linje som treffer grafen, nøyaktig ett skjæringspunkt.</figcaption>
</figure>

!!! example "Eksempel 3.2.1 – Gitt x, finn y"

    Grafen viser \(f(x)=2x+1\). Finn \(f(2)\).

    **Steg 1:** Finn \(x=2\) på den vannrette aksen.

    **Steg 2:** Gå loddrett opp til grafen.

    **Steg 3:** Les av høyden. Vi får \(y=5\).

    __Svar:__ \(f(2)=5\).

!!! example "Eksempel 3.2.2 – Gitt y, finn x"

    Bruk samme graf. Finn \(x\) når \(f(x)=7\).

    **Steg 1:** Finn \(y=7\) på den loddrette aksen.

    **Steg 2:** Gå vannrett bort til grafen.

    **Steg 3:** Gå loddrett ned til \(x\)-aksen.

    __Svar:__ \(x=3\).

!!! important "Les av i riktig retning"

    | Spørsmål | Start på | Bevegelse til grafen | Les av |
    |---|---|---|---|
    | Hva er \(f(2)\)? | \(x=2\) | Loddrett | \(y\) |
    | Når er \(f(x)=5\)? | \(y=5\) | Vannrett | \(x\) |

!!! question "Oppgave 3.2.1 – Les av den rette linjen"

    Bruk grafen i figur 3.2.1.

    a) Les av \(f(0)\).

    b) Les av \(f(2)\).

    c) Finn \(x\) når \(f(x)=3\).

    d) Finn \(x\) når \(f(x)=7\).

    e) Finn \(x\) når \(f(x)=-3\).

    f) Kontroller to av svarene ved å bruke funksjonsuttrykket.

<figure class="math-graph-frame">
  <div class="math-graph" data-math-graph="quadraticRead" role="img" aria-label="Parabel med symmetriakse x lik 1, nullpunkter minus 1 og 3, og bunnpunkt 1 minus 4."></div>
  <figcaption><strong>Figur 3.2.2.</strong> En vannrett linje kan treffe en parabel i to punkter, ett punkt eller ikke i det hele tatt.</figcaption>
</figure>

!!! example "Eksempel 3.2.3 – Samme y-verdi kan gi to x-verdier"

    Grafen viser \(g(x)=x^2-2x-3\). Finn alle \(x\)-verdier når \(g(x)=0\).

    Den vannrette linjen \(y=0\) er x-aksen. Den treffer parabelen i to punkter: \(x=-1\) og \(x=3\).

    __Svar:__ \(x=-1\) eller \(x=3\).

!!! question "Oppgave 3.2.2 – Les av parabelen begge veier"

    Bruk figur 3.2.2.

    a) Finn \(g(1)\).

    b) Finn \(g(0)\).

    c) Finn alle \(x\)-verdier som gir \(g(x)=0\).

    d) Finn alle \(x\)-verdier som gir \(g(x)=5\). Bruk grafen og oppgi omtrentlige verdier.

    e) Hvor mange løsninger har likningen \(g(x)=-5\)?

    f) Forklar hvorfor en vannrett linje kan gi to løsninger for en andregradsfunksjon.

<figure class="math-graph-frame">
  <div class="math-graph" data-math-graph="cubicRead" role="img" aria-label="Tredjegradsfunksjon med flere skjæringer med vannrette linjer, grafen går ned mot venstre og opp mot høyre."></div>
  <figcaption><strong>Figur 3.2.3.</strong> En tredjegradsfunksjon kan ha én, to eller tre skjæringspunkter med en vannrett linje.</figcaption>
</figure>

!!! question "Oppgave 3.2.3 – Les av tredjegradsfunksjonen"

    Bruk figur 3.2.3.

    a) Finn \(h(0)\).

    b) Finn \(h(2)\).

    c) Finn alle nullpunktene.

    d) Finn omtrent hvilke \(x\)-verdier som gir \(h(x)=2\).

    e) Hvor mange løsninger har \(h(x)=-3\)?

    f) Beskriv med egne ord hvordan du leste av når \(y\)-verdien var gitt.

## 3. Førstegradsfunksjoner

En førstegradsfunksjon har funksjonsuttrykk

\[
f(x)=ax+b,\qquad a\ne0.
\]

Grafen er en rett linje.

- \(a\) er stigningstallet. Det forteller hvor mye \(y\) endres når \(x\) øker med 1.
- \(b\) er konstantleddet. Grafen skjærer y-aksen i punktet \((0,b)\).

<figure class="math-graph-frame">
  <div class="math-graph" data-math-graph="linearFamily" role="img" aria-label="Tre rette linjer med ulikt stigningstall og konstantledd."></div>
  <figcaption><strong>Figur 3.3.1.</strong> Stigningstallet bestemmer hvor bratt linjen er, og konstantleddet bestemmer hvor den treffer y-aksen.</figcaption>
</figure>

!!! important "Stigningstall"

    Når vi kjenner to punkter \((x_1,y_1)\) og \((x_2,y_2)\), er stigningstallet

    \[
    a=\frac{y_2-y_1}{x_2-x_1}.
    \]

    Deretter kan vi sette inn et av punktene i \(y=ax+b\) og finne \(b\).

!!! example "Eksempel 3.3.1 – Finn funksjonen fra to punkter"

    En rett linje går gjennom \(A(1,4)\) og \(B(3,10)\).

    **Steg 1:** Finn stigningstallet.

    \[
    a=\frac{10-4}{3-1}=\frac62=3.
    \]

    **Steg 2:** Sett inn punktet \((1,4)\).

    \[
    4=3\cdot1+b\quad\Rightarrow\quad b=1.
    \]

    __Svar:__

    \[
    f(x)=3x+1.
    \]

!!! question "Oppgave 3.3.1 – Stigningstall og konstantledd"

    For hver funksjon skal du oppgi stigningstall og skjæring med y-aksen.

    a) \(f(x)=4x+2\)

    b) \(g(x)=-2x+5\)

    c) \(h(x)=\frac12x-3\)

    d) \(p(x)=-x\)

!!! question "Oppgave 3.3.2 – Finn funksjonen fra to punkter"

    En rett linje går gjennom punktene \(A(-2,1)\) og \(B(2,9)\).

    a) Finn stigningstallet.

    b) Finn konstantleddet.

    c) Skriv funksjonsuttrykket.

    d) Finn nullpunktet.

!!! question "Oppgave 3.3.3 – Tegn selv"

    Tegn grafene til

    \[
    f(x)=2x-4,\qquad g(x)=-x+2.
    \]

    a) Lag en verditabell for hver funksjon med minst tre verdier.

    b) Tegn begge grafene i samme koordinatsystem.

    c) Finn skjæringspunktet mellom grafene ved å lese av.

    d) Kontroller skjæringspunktet ved å løse likningen \(2x-4=-x+2\).

## 4. Andregradsfunksjoner

En andregradsfunksjon har formen

\[
f(x)=ax^2+bx+c,\qquad a\ne0.
\]

Grafen er en parabel.

- Når \(a>0\), vender parabelen oppover og har et bunnpunkt.
- Når \(a<0\), vender parabelen nedover og har et toppunkt.
- Konstantleddet \(c\) er skjæringen med y-aksen.
- Parabelen er symmetrisk om en loddrett linje gjennom topp- eller bunnpunktet.

<figure class="math-graph-frame">
  <div class="math-graph" data-math-graph="quadraticDirection" role="img" aria-label="To parabler, en som vender oppover og en som vender nedover, med bunnpunkt og toppunkt."></div>
  <figcaption><strong>Figur 3.4.1.</strong> Fortegnet til koeffisienten foran \(x^2\) avgjør hvilken vei parabelen vender.</figcaption>
</figure>

### Tre former for andregradsfunksjoner

Vi bruker tre former fordi de gjør ulike egenskaper lette å lese.

!!! important "Standardform"

    \[
    f(x)=ax^2+bx+c
    \]

    - Konstantleddet \(c\) gir skjæringen med y-aksen.
    - Formen er nyttig når vi skal regne ut funksjonsverdier og sammenligne koeffisienter.

!!! important "Faktorform"

    \[
    f(x)=a(x-x_1)(x-x_2)
    \]

    - Nullpunktene er \(x_1\) og \(x_2\).
    - Formen er nyttig når vi kjenner nullpunktene.

!!! important "Ekstremalform"

    \[
    f(x)=a(x-p)^2+q
    \]

    - Topp- eller bunnpunktet er \((p,q)\).
    - Symmetriaksen er \(x=p\).
    - Formen er nyttig når vi kjenner ekstremalpunktet.

### Nullpunkter, toppunkt og bunnpunkt

Nullpunktene er de \(x\)-verdiene der grafen krysser eller berører x-aksen. Vi finner dem ved å løse

\[
f(x)=0.
\]

Topp- eller bunnpunktet er grafens høyeste eller laveste punkt. Fra ekstremalformen kan vi lese det direkte.

!!! example "Eksempel 3.4.1 – Les egenskapene fra faktorform"

    Vi har

    \[
    f(x)=(x+1)(x-3).
    \]

    Nullpunktene er \(x=-1\) og \(x=3\).

    Symmetriaksen ligger midt mellom nullpunktene:

    \[
    x=\frac{-1+3}{2}=1.
    \]

    Funksjonsverdien der er

    \[
    f(1)=(1+1)(1-3)=2\cdot(-2)=-4.
    \]

    __Svar:__ Bunnpunktet er \((1,-4)\).

!!! example "Eksempel 3.4.2 – Finn funksjonen fra bunnpunkt og punkt"

    En parabel har bunnpunkt \((2,-3)\) og går gjennom \((4,5)\).

    **Steg 1:** Bruk ekstremalformen.

    \[
    f(x)=a(x-2)^2-3.
    \]

    **Steg 2:** Sett inn punktet \((4,5)\).

    \[
    5=a(4-2)^2-3
    \]

    \[
    8=4a\quad\Rightarrow\quad a=2.
    \]

    __Svar:__

    \[
    f(x)=2(x-2)^2-3.
    \]

!!! question "Oppgave 3.4.1 – Les av parabelen"

    Bruk figur 3.2.2.

    a) Hva er bunnpunktet?

    b) Hva er symmetriaksen?

    c) Hvilke nullpunkter har funksjonen?

    d) Hva er skjæringen med y-aksen?

    e) Hvilke \(x\)-verdier gir funksjonsverdien 0?

    f) Hvilke \(x\)-verdier gir funksjonsverdien 5, omtrent?

!!! question "Oppgave 3.4.2 – Bytt mellom formene"

    Funksjonen er gitt ved

    \[
    f(x)=x^2-6x+5.
    \]

    a) Faktoriser uttrykket og skriv faktorformen.

    b) Finn nullpunktene.

    c) Fullfør kvadratet og skriv ekstremalformen.

    d) Finn bunnpunktet og symmetriaksen.

    e) Kontroller at standardform, faktorform og ekstremalform gir samme verdi når \(x=0\).

!!! question "Oppgave 3.4.3 – Bestem funksjonen"

    En andregradsfunksjon har nullpunktene \(-2\) og \(4\), og grafen går gjennom punktet \((0,-8)\).

    a) Sett opp faktorformen med en ukjent faktor \(a\).

    b) Bruk punktet til å bestemme \(a\).

    c) Skriv funksjonen på standardform.

    d) Finn bunnpunktet.

## 5. Tredjegradsfunksjoner

En tredjegradsfunksjon har formen

\[
f(x)=ax^3+bx^2+cx+d,\qquad a\ne0.
\]

Grafen er en tredjegradskurve. Den kan ha én eller tre nullpunkter, og den kan ha både et toppunkt og et bunnpunkt.

- Når \(a>0\), går grafen ned mot venstre og opp mot høyre.
- Når \(a<0\), går grafen opp mot venstre og ned mot høyre.
- Konstantleddet \(d\) er skjæringen med y-aksen.

<figure class="math-graph-frame">
  <div class="math-graph" data-math-graph="cubicDirection" role="img" aria-label="To tredjegradsfunksjoner med motsatt endeadferd."></div>
  <figcaption><strong>Figur 3.5.1.</strong> Fortegnet til koeffisienten foran \(x^3\) bestemmer hvilken vei endene går.</figcaption>
</figure>

### Nullpunkter ved faktorisering

Hvis vi kan skrive funksjonen som et produkt, er det lettere å finne nullpunktene.

!!! important "Faktorform for tredjegrad"

    \[
    f(x)=a(x-r_1)(x-r_2)(x-r_3)
    \]

    Nullpunktene er \(r_1,r_2,r_3\), dersom faktorene er ulike.

!!! example "Eksempel 3.5.1 – Finn nullpunktene"

    Vi har

    \[
    f(x)=x^3-4x.
    \]

    Trekk først ut felles faktor:

    \[
    f(x)=x(x^2-4).
    \]

    Bruk konjugatsetningen:

    \[
    f(x)=x(x-2)(x+2).
    \]

    Sett hver faktor lik null:

    \[
    x=0,\quad x=2,\quad x=-2.
    \]

    __Svar:__ Nullpunktene er \(-2,0,2\).

<figure class="math-graph-frame">
  <div class="math-graph" data-math-graph="cubicThreeRoots" role="img" aria-label="Grafen til x i tredje minus fire x med nullpunktene minus to, null og to."></div>
  <figcaption><strong>Figur 3.5.2.</strong> Tre nullpunkter betyr at grafen krysser x-aksen tre steder.</figcaption>
</figure>

!!! question "Oppgave 3.5.1 – Faktoriser og finn nullpunktene"

    a) \(f(x)=x^3-9x\)

    b) \(g(x)=x^3+2x^2\)

    c) \(h(x)=x^3-4x^2+3x\)

    d) Kontroller nullpunktene ved å sette dem inn i uttrykkene.

!!! question "Oppgave 3.5.2 – Les av tredjegradsfunksjonen"

    Bruk figur 3.5.2.

    a) Finn nullpunktene.

    b) Finn skjæringen med y-aksen.

    c) Finn \(f(1)\) fra grafen.

    d) Finn alle \(x\)-verdier som gir \(f(x)=0\).

    e) Forklar hvorfor grafen må krysse x-aksen tre ganger.

## 6. Skjæringspunkter mellom grafer

Når to grafer krysser hverandre, har funksjonene samme funksjonsverdi for den aktuelle \(x\)-verdien.

Hvis

\[
f(x)=g(x),
\]

finner vi skjæringspunktene ved å løse likningen. Vi kan også lese omtrentlige koordinater fra grafen.

<figure class="math-graph-frame">
  <div class="math-graph" data-math-graph="intersectionLineParabola" role="img" aria-label="En rett linje og en parabel som skjærer hverandre i to punkter."></div>
  <figcaption><strong>Figur 3.6.1.</strong> Skjæringspunktene har samme x- og y-verdi på begge grafene.</figcaption>
</figure>

!!! example "Eksempel 3.6.1 – Finn skjæringspunktene"

    Finn skjæringspunktene mellom

    \[
    f(x)=x^2-1,\qquad g(x)=x+1.
    \]

    Sett funksjonene lik hverandre:

    \[
    x^2-1=x+1
    \]

    Flytt alt til én side:

    \[
    x^2-x-2=0.
    \]

    Faktoriser:

    \[
    (x-2)(x+1)=0.
    \]

    Dermed er \(x=2\) eller \(x=-1\).

    Finn y-verdiene ved å sette inn:

    \[
    g(2)=3,\qquad g(-1)=0.
    \]

    __Svar:__ Skjæringspunktene er \((2,3)\) og \((-1,0)\).

!!! question "Oppgave 3.6.1 – Les av og regn ut"

    Bruk figur 3.6.1.

    a) Les av omtrent hvor grafene skjærer hverandre.

    b) Sett funksjonsuttrykkene lik hverandre og finn x-verdiene nøyaktig.

    c) Finn koordinatene til skjæringspunktene.

    d) Forklar hva et skjæringspunkt betyr i en praktisk situasjon der grafene viser to kostnadsmodeller.

## 7. Funksjoner i praktiske situasjoner

En matematisk modell beskriver en situasjon ved hjelp av et uttrykk, en tabell eller en graf. Vi må alltid tenke over hva variablene betyr, hvilke verdier som er mulige, og om modellen gir mening i situasjonen.

### Lineær modell – fast pris og pris per enhet

!!! example "Eksempel 3.7.1 – Leie av sykkel"

    Det koster 80 kr å leie en sykkel, og deretter 35 kr per time.

    La \(x\) være antall timer og \(K(x)\) være totalprisen.

    \[
    K(x)=35x+80.
    \]

    - Stigningstallet 35 betyr at prisen øker med 35 kr per time.
    - Konstantleddet 80 er startprisen.
    - Etter 4 timer er prisen \(K(4)=35\cdot4+80=220\) kr.

    Modellen gjelder for \(x\ge0\).

!!! question "Oppgave 3.7.1 – Sammenlign to tilbud"

    To utleiere tilbyr sykler:

    - Tilbud A: 50 kr i startpris og 40 kr per time.
    - Tilbud B: 110 kr i startpris og 25 kr per time.

    a) Sett opp en funksjon for hvert tilbud.

    b) Finn prisen for 2 timer hos begge.

    c) Finn hvor mange timer som gir samme pris.

    d) Hvilket tilbud er billigst ved 1 time? Ved 6 timer?

    e) Forklar hva skjæringspunktet mellom grafene betyr.

### Andregradsmodell – høyde og kast

En ball som kastes oppover, kan ofte beskrives omtrent med en andregradsfunksjon i en begrenset tidsperiode.

<figure class="math-graph-frame">
  <div class="math-graph" data-math-graph="ballModel" role="img" aria-label="Parabel som viser høyden til en ball som kastes opp fra bakken, med toppunkt og nullpunkter."></div>
  <figcaption><strong>Figur 3.7.1.</strong> Høyden øker først, når et toppunkt og synker deretter.</figcaption>
</figure>

!!! example "Eksempel 3.7.2 – Høyden til en ball"

    Høyden over bakken er modellert ved

    \[
    h(t)=-5t^2+20t.
    \]

    Her er \(t\) tid i sekunder og \(h(t)\) høyde i meter.

    **Når er ballen på bakken?**

    \[
    -5t^2+20t=0
    \]

    \[
    -5t(t-4)=0.
    \]

    Dermed er \(t=0\) eller \(t=4\). Ballen starter på bakken og treffer bakken igjen etter 4 sekunder.

    **Når er ballen høyest?**

    Symmetriaksen ligger midt mellom nullpunktene:

    \[
    t=\frac{0+4}{2}=2.
    \]

    \[
    h(2)=-5\cdot2^2+20\cdot2=20.
    \]

    __Svar:__ Ballen er høyest 20 meter over bakken etter 2 sekunder.

!!! question "Oppgave 3.7.2 – Undersøk ballmodellen"

    Bruk modellen \(h(t)=-5t^2+20t\).

    a) Finn høyden etter 1 sekund.

    b) Finn høyden etter 3 sekunder.

    c) Når er ballen på bakken?

    d) Når er ballen på sitt høyeste?

    e) Hvor høyt kommer ballen?

    f) Hvorfor gir det ikke mening å bruke modellen for negative tider?

### Tredjegradsmodell – volum

Tredjegradsfunksjoner kan oppstå når vi multipliserer tre lengder som alle avhenger av samme variabel.

!!! example "Eksempel 3.7.3 – En åpen eske"

    Vi klipper kvadrater med side \(x\) fra hvert hjørne av et rektangel som er 20 cm langt og 12 cm bredt. Sidene brettes opp til en åpen eske.

    Lengden blir \(20-2x\), bredden blir \(12-2x\), og høyden blir \(x\).

    Volumet er

    \[
    V(x)=x(20-2x)(12-2x).
    \]

    Dette er en tredjegradsmodell. Den er bare gyldig når alle sidene er positive:

    \[
    0<x<6.
    \]

    Vi må altså ikke bruke hele grafen ukritisk. Bare den delen som passer til den fysiske situasjonen, er relevant.

!!! question "Oppgave 3.7.3 – Esken"

    Bruk modellen fra eksemplet.

    a) Finn volumet når \(x=2\).

    b) Finn volumet når \(x=3\).

    c) Hvorfor må \(x\) være større enn 0 og mindre enn 6?

    d) Hvilke verdier gir volum lik null?

    e) Forklar hvorfor en løsning utenfor det gyldige området ikke kan brukes i situasjonen.

## 8. Nullpunkter, fortegn og ulikheter

Nullpunktene deler tallinja inn i intervaller. I hvert intervall kan funksjonen være positiv eller negativ.

For andregradsfunksjoner henger dette sammen med andregradsulikheter. For tredjegradsfunksjoner kan faktorisering også hjelpe oss med å undersøke fortegnet.

<figure class="math-graph-frame">
  <div class="math-graph" data-math-graph="quadraticSign" role="img" aria-label="Parabel som viser positive funksjonsverdier utenfor nullpunktene og negative funksjonsverdier mellom nullpunktene."></div>
  <figcaption><strong>Figur 3.8.1.</strong> Grafen ligger under x-aksen mellom nullpunktene og over x-aksen utenfor.</figcaption>
</figure>

!!! example "Eksempel 3.8.1 – Løs en andregradsulikhet grafisk og algebraisk"

    Løs

    \[
    x^2-4x+3<0.
    \]

    Faktoriser:

    \[
    (x-1)(x-3)<0.
    \]

    Nullpunktene er 1 og 3. Grafen vender oppover og ligger under x-aksen mellom nullpunktene.

    __Svar:__

    \[
    1<x<3.
    \]

!!! question "Oppgave 3.8.1 – Les fortegnet fra grafen"

    Bruk figur 3.8.1.

    a) For hvilke x-verdier er funksjonen positiv?

    b) For hvilke x-verdier er funksjonen negativ?

    c) For hvilke x-verdier er funksjonen lik null?

    d) Skriv svarene som intervaller.

!!! question "Oppgave 3.8.2 – Løs ulikhetene"

    Løs ved å faktorisere og bruke fortegnet til faktorene.

    a) \(x^2-5x+6>0\)

    b) \(x^2-9\le0\)

    c) \(-x^2+4x+5\ge0\)

    d) Forklar hvordan du kan kontrollere svarene ved å se på grafene.

## 9. Velg representasjon og metode

En god problemløser velger den representasjonen som gjør oppgaven enklest. Noen ganger er grafen best for å forstå situasjonen, mens et uttrykk er best for å regne nøyaktig.

!!! important "Hvilken form hjelper deg?"

    | Du vet | En god start |
    |---|---|
    | To punkter på en rett linje | Stigningstall og konstantledd |
    | Nullpunktene til en parabel | Faktorform |
    | Topp- eller bunnpunktet til en parabel | Ekstremalform |
    | Tre nullpunkter til en tredjegradsfunksjon | Faktorform |
    | En funksjonsgraf og en bestemt x-verdi | Les av y-verdien |
    | En funksjonsgraf og en bestemt y-verdi | Les av alle mulige x-verdier |
    | To grafer som krysser hverandre | Skjæringspunkt / likning |

!!! question "Oppgave 3.9.1 – Velg en smart metode"

    Forklar hvilken metode du vil bruke før du regner.

    a) Du kjenner nullpunktene til en parabel og ett punkt på grafen.

    b) Du kjenner bunnpunktet til en parabel og ett annet punkt.

    c) Du kjenner to punkter på en rett linje.

    d) Du har en graf og skal finne alle x-verdier som gir \(y=4\).

    e) Du har to funksjonsuttrykk og skal finne hvor grafene krysser hverandre.

!!! question "Oppgave 3.9.2 – Finn feilen"

    En elev får oppgitt

    \[
    f(x)=(x-2)(x+3)
    \]

    og skriver at nullpunktene er \(x=2\) og \(x=3\).

    a) Forklar feilen.

    b) Finn de riktige nullpunktene.

    c) Kontroller ved å sette begge verdiene inn i funksjonen.

## 10. Blandet trening

!!! question "Oppgave 3.10.1 – Fra uttrykk til graf"

    Gitt funksjonene

    \[
    f(x)=2x-1,\quad g(x)=x^2-4,\quad h(x)=x^3-x.
    \]

    a) Bestem graden til hver funksjon.

    b) Regn ut alle funksjonene for \(x=-1,0,1,2\).

    c) Lag en verditabell.

    d) Skisser grafene i hvert sitt koordinatsystem.

    e) Finn nullpunktene til hver funksjon.

!!! question "Oppgave 3.10.2 – Fra graf til uttrykk"

    En parabel har nullpunktene \(-1\) og \(3\), og går gjennom \((0,-6)\).

    a) Sett opp faktorformen.

    b) Bestem konstanten foran parentesene.

    c) Skriv standardformen.

    d) Finn bunnpunktet.

!!! question "Oppgave 3.10.3 – Tredjegrad med parameter"

    En tredjegradsfunksjon er gitt ved

    \[
    f(x)=x^3+ax^2-4x-4a.
    \]

    a) Faktoriser ved å gruppere ledd.

    b) Vis at \(x=-a\) er et nullpunkt.

    c) Finn de to andre nullpunktene.

    d) Forklar hvorfor faktorisering er nyttig når vi skal skissere grafen.

!!! question "Oppgave 3.10.4 – Undersøk en modell"

    En bedrift beskriver overskuddet sitt med modellen

    \[
    O(x)=-2x^2+80x-500,
    \]

    der \(x\) er antall produserte enheter per dag.

    a) Finn overskuddet ved 10 produserte enheter.

    b) Finn nullpunktene til modellen.

    c) Når er overskuddet positivt?

    d) Finn produksjonsmengden som gir størst overskudd.

    e) Forklar hvorfor modellen bare bør brukes for relevante, ikke-negative produksjonsmengder.

## 11. Målrettet trening: definisjonsmengde, parameter og funksjonsuttrykk

Oppgavene samler flere sentrale ferdigheter. Vis framgangsmåte, og kontroller svarene ved å sette dem inn i de opprinnelige opplysningene.

!!! question "Oppgave 3.11.1 – Definisjonsmengde og verdimengde"

    En funksjon er gitt ved

    \[
    f(x)=-(x-2)^2+7.
    \]

    a) Bestem definisjonsmengden.

    b) Bestem verdimengden.

    c) Forklar hvordan du kan lese verdimengden fra grafen.

!!! question "Oppgave 3.11.2 – Finn funksjonsuttrykket fra grafopplysninger"

    Grafen til en andregradsfunksjon har bunnpunkt \((1,-4)\) og går gjennom \((3,4)\).

    a) Skriv funksjonen på ekstremalform.

    b) Bestem funksjonsuttrykket.

    c) Skriv svaret på standardform.

!!! question "Oppgave 3.11.3 – Parameter og nøyaktig én løsning"

    Finn verdiene av \(b\) som gjør at likningen

    \[
    2x^2+bx+8=0
    \]

    har nøyaktig én reell løsning.

    b) Undersøk også \\(-2x^2+bx+5=0\\). Finnes det en reell verdi av \\(b\\) som gir nøyaktig én reell løsning? Begrunn med diskriminanten.

!!! question "Oppgave 3.11.4 – Bevis y-verdien til ekstremalpunktet"

    Gitt

    \[
    f(x)=ax^2+bx+c,\qquad a\ne0.
    \]

    Vis ved å sette ekstremalpunktets x-koordinat inn i funksjonen at y-verdien er

    \[
    y_E=c-\frac{b^2}{4a}.
    \]

!!! question "Oppgave 3.11.5 – Bestem parametere i en tredjegradsfunksjon"

    En funksjon er gitt ved

    \[
    f(x)=2x^3-bx+d.
    \]

    Grafen går gjennom punktene \((1,3)\) og \((2,10)\).

    Bestem \(b\) og \(d\). Vis hvordan du lager og løser et likningssystem.

## 12. Oppsummering

!!! important "Dette bør du kunne"

    **Funksjon:** \(y=f(x)\). Sett inn en x-verdi for å finne y.

    **Førstegrad:** \(f(x)=ax+b\). Grafen er en rett linje.

    **Andregrad:** \(f(x)=ax^2+bx+c\). Grafen er en parabel.

    **Tredjegrad:** \(f(x)=ax^3+bx^2+cx+d\). Grafen er en tredjegradskurve.

    **Nullpunkt:** Løs \(f(x)=0\).

    **Skjæring med y-aksen:** Sett \(x=0\).

    **Skjæringspunkt mellom to grafer:** Løs \(f(x)=g(x)\).

    **Les graf:** Gitt x – les y. Gitt y – finn alle x.

    **Modell:** Tolk variablene og vurder hvilket område modellen er gyldig i.

## 13. Fasit

??? note "Fasit – oppgave 3.1.1"

    a) −2.

    b) 4.

    c) −11.

    d) 13.

    e) \(x=2\).

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.1.2"

    a) −3.

    b) \(x=-1\).

    c) Funksjonsverdien minker med 2.

    d) \(f(x)=-2x+1\).

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.1.3"

    a) y dobles.

    b) y halveres.

    c) y halveres.

    d) y dobles.

    e) y blir en firedel.

??? note "Fasit – oppgave 3.1.4"

    a) \(k=5\), \(y=5x\).

    b) \(k=24\), \(y=24/x\).

    c) \(y=35\).

    d) \(y=2\).

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.1.5"

    a) Tabell A er proporsjonal.

    b) Tabell B er omvendt proporsjonal.

    c) A: \(y/x=4\). B: \(xy=16\).

    d) A: \(y=4x\). B: \(y=16/x\).

    e) A: 40. B: 1,6.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.1.6"

    a) Figur 3.1.3.

    b) Figur 3.1.4.

    c) A: 6. B: 6.

    d) A: \(x=2\). B: \(x=2\).

    e) \(y=3x\) gir en rett linje. \(y=12/x\) gir en krum graf.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.1.7"

    a) \(y=5x\). 3 dl gir 15 dl ferdig saft. 20 dl ferdig saft krever 4 dl konsentrat.

    b) \(y=180/x\). Ved 60 km/t tar turen 3 timer. Ved 90 km/t tar turen 2 timer.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.1.8"

    a) Omvendt proporsjonal betyr at produktet \(xy\) er konstant, ikke at forskjellen er konstant.

    b) \(y(2)=12\) og \(y(4)=6\). Når x dobles, halveres y.

    c) Eksempel: Når x dobles, blir y halvparten så stor.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.1.9"

    a) Proporsjonal.

    b) Ingen av delene.

    c) Omvendt proporsjonal.

    d) Ingen av delene.

    e) Ingen av delene.
    f) a er proporsjonal og c er omvendt proporsjonal.

??? note "Fasit – oppgave 3.2.1"

    a) 1.

    b) 5.

    c) \(x=1\).

    d) \(x=3\).

    e) \(x=-2\). f) Sett verdiene inn i \(f(x)=2x+1\).

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.2.2"

    a) −4.

    b) −3.

    c) \(x=-1\) og \(x=3\).

    d) Omtrent \(x=-1,6\) og \(x=3,6\).

    e) Ingen reelle løsninger. f) En vannrett linje over bunnpunktet kan treffe parabelen to steder.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.2.3"

    a) 0.

    b) 2.

    c) \(-\sqrt3,0,\sqrt3\).

    d) \(x=-1\) og \(x=2\).

    e) Én reell løsning, omtrent \(x\approx-2,1\). f) Start på y-aksen, gå vannrett til grafen og loddrett ned til x-aksen.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.3.1"

    a) Stigningstall 4, y-skjæring 2.

    b) −2 og 5.

    c) \(1/2\) og −3.

    d) −1 og 0.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.3.2"

    a) \(a=2\).

    b) \(b=5\).

    c) \(f(x)=2x+5\).

    d) \(x=-2,5\).

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.3.3"

    a)–b) Tegn grafene.

    c) \((2,0)\).

    d) \(2x-4=-x+2\Rightarrow x=2\), og y=0.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.4.1"

    a) \((1,-4)\).

    b) \(x=1\).

    c) −1 og 3.

    d) −3.

    e) −1 og 3. f) Omtrent −2 og 4.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.4.2"

    a) \((x-1)(x-5)\).

    b) 1 og 5.

    c) \((x-3)^2-4\).

    d) Bunnpunkt \((3,-4)\), symmetriakse \(x=3\).

    e) Alle former gir 5.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.4.3"

    a) \(f(x)=a(x+2)(x-4)\).

    b) \(-8=a\cdot2\cdot(-4)\Rightarrow a=1\).

    c) \(x^2-2x-8\).

    d) Bunnpunkt \((1,-9)\).

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.5.1"

    a) \(x(x-3)(x+3)\), nullpunkter −3, 0, 3.

    b) \(x^2(x+2)\), nullpunkter 0 (dobbelt) og −2.

    c) \(x(x-1)(x-3)\), nullpunkter 0, 1, 3.

    d) Sett verdiene inn.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.5.2"

    a) −2, 0 og 2.

    b) 0.

    c) −3.

    d) −2, 0 og 2.

    e) Grafen krysser x-aksen i de tre nullpunktene.

??? note "Fasit – oppgave 3.6.1"

    a) Omtrent \((-1,0)\) og \((2,3)\).

    b) \(x^2-1=x+1\Rightarrow(x-2)(x+1)=0\).

    c) \((-1,0)\) og \((2,3)\).

    d) Samme pris for begge modeller ved disse tidspunktene.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.7.1"

    a) \(A(x)=40x+50\), \(B(x)=25x+110\).

    b) 130 kr og 160 kr.

    c) \(40x+50=25x+110\Rightarrow x=4\).

    d) A er billigst etter 1 time; B er billigst etter 6 timer.

    e) Skjæringspunktet viser samme pris ved samme leietid.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.7.2"

    a) 15 m.

    b) 15 m.

    c) 0 og 4 sekunder.

    d) 2 sekunder.

    e) 20 m. f) Tid før kastet er ikke del av modellen.

??? note "Fasit – oppgave 3.7.3"

    a) \(2\cdot16\cdot8=256\text{ cm}^3\).

    b) \(3\cdot14\cdot6=252\text{ cm}^3\).

    c) Alle eskeveggene må ha positiv lengde.

    d) \(x=0,6,10\), men bare 0 og 6 er endepunkter i det fysiske grenseområdet; x=10 ligger utenfor det gyldige intervallet.

    e) En negativ bredde kan ikke beskrive en eske.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.8.1"

    a) \(x<-1\) eller \(x>3\).

    b) \(-1<x<3\).

    c) −1 og 3.

    d) Positiv: \(\langle-\infty,-1\rangle\cup\langle3,\infty\rangle\); negativ: \(\langle-1,3\rangle\).

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.8.2"

    a) \(x<2\) eller \(x>3\).

    b) \(-3\le x\le3\).

    c) \(-1\le x\le5\).

    d) Kontroller hvor grafen ligger over eller under x-aksen.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.9.1"

    a) Faktorform.

    b) Ekstremalform.

    c) Stigningstallformel.

    d) Les vannrett fra y-verdien til grafen, deretter loddrett ned.

    e) Sett uttrykkene lik hverandre.

??? note "Fasit – oppgave 3.9.2"

    a) Faktoren \(x+3\) blir null når \(x=-3\).

    b) 2 og −3.

    c) Begge gir funksjonsverdien 0.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.10.1"

    a) Første, andre og tredje grad.

    b) \(f\): −3, −1, 1, 3. \(g\): −3, −4, −3, 0. \(h\): 0, 0, 0, 6.

    c) Lag tabell av verdiene.

    d) Skisser.

    e) \(f\): \(x=1/2\). \(g\): \(x=\pm2\). \(h\): \(x=-1,0,1\).

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.10.2"

    a) \(f(x)=a(x+1)(x-3)\).

    b) \(-6=a\cdot1\cdot(-3)\Rightarrow a=2\).

    c) \(2x^2-4x-6\).

    d) Bunnpunkt \((1,-8)\).

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.10.3"

    a) \(x^3-4x+a x^2-4a=(x^2-4)(x+a)\).

    b) \(x=-a\) er nullpunkt.

    c) \(x=-2\) og \(x=2\).

    d) Faktorene gir nullpunktene direkte.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.11.1"

    a) \\(D_f=\mathbb R\\).

    b) \\(V_f=\langle-\infty,7]\\).

    c) Parabelen vender nedover og har toppunkt \\((2,7)\\), så ingen funksjonsverdi er større enn 7.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.11.2"

    a) \\(f(x)=a(x-1)^2-4\\).

    b) \\(4=4a-4\\), altså \\(a=2\\).

    c) \\(f(x)=2(x-1)^2-4=2x^2-4x-2\\).

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.11.3"

    Nøyaktig én reell løsning krever \\(D=0\\). Dermed \\(b^2-4\cdot2\cdot8=0\\), så \\(b^2=64\\) og \\(b=\pm8\\).

    b) \\(D=b^2-4(-2)\cdot5=b^2+40\\). Dette er positivt for alle reelle \\(b\\), så likningen har alltid to reelle løsninger. Det finnes ingen reell verdi av \\(b\\) som gir nøyaktig én løsning.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.11.4"

    Ekstremalpunktets x-koordinat er \\(x_E=-\frac{b}{2a}\\). Sett inn:

    \[
    y_E=a\left(-\frac{b}{2a}\right)^2+b\left(-\frac{b}{2a}\right)+c
    =\frac{b^2}{4a}-\frac{b^2}{2a}+c
    =c-\frac{b^2}{4a}.
    \]

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.11.5"

    Punktene gir \\(2-b+d=3\\) og \\(16-2b+d=10\\). Altså \(-b+d=1\\) og \(-2b+d=-6\\). Subtraksjon gir \(b=7\\), og deretter \(d=8\\).

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 3.10.4"

    a) \(O(10)=100\).

    b) \(x=20-5\sqrt6\) og \(x=20+5\sqrt6\), omtrent 7,75 og 32,25.

    c) \(20-5\sqrt6<x<20+5\sqrt6\).

    d) Toppunkt ved \(x=20\), overskudd 300.

    e) Produksjonsmengden kan ikke være negativ.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)
    
---

## Før du går videre

- [ ] Jeg kan regne ut \(f(x)\) når \(x\) er gitt.
- [ ] Jeg kan lese av \(x\) når funksjonsverdien \(y\) er gitt, også når det finnes flere svar.
- [ ] Jeg kan lage verditabeller og tegne grafer.
- [ ] Jeg kjenner igjen første-, andre- og tredjegradsfunksjoner.
- [ ] Jeg kan finne nullpunkter, skjæringer og ekstremalpunkter.
- [ ] Jeg kan velge mellom standardform, faktorform og ekstremalform.
- [ ] Jeg kan bruke funksjoner i praktiske situasjoner og vurdere modellens gyldighetsområde.
