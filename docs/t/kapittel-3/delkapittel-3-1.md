<a id="delkapittel-3-1"></a>

## 3.1 Hva er en funksjon?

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

    Figuren viser grafen til funksjonen \(f(x)=3x-2\). Bruk både grafen og funksjonsuttrykket.

    <figure class="math-graph-frame">
      <svg viewBox="0 0 360 260" role="img" aria-label="Koordinatsystem med grafen y lik 3x minus 2, gjennom punktene 0 minus 2, 1 og 1, og 2 og 4.">
        <g stroke="#d1d5db" stroke-width="1"><path d="M40 20V230 M80 20V230 M120 20V230 M160 20V230 M200 20V230 M240 20V230 M280 20V230 M320 20V230 M40 30H320 M40 70H320 M40 110H320 M40 150H320 M40 190H320 M40 230H320"/></g>
        <g stroke="currentColor" stroke-width="2" fill="none"><path d="M40 150H330 M160 230V15"/><path d="M330 150l-8 -4v8z M160 15l-4 8h8z" fill="currentColor"/></g>
        <path d="M120 250L240 70" stroke="#2563a6" stroke-width="3" fill="none"/>
        <g fill="#2563a6"><circle cx="160" cy="190" r="4"/><circle cx="200" cy="130" r="4"/><circle cx="240" cy="70" r="4"/></g>
        <g font-family="Arial,sans-serif" font-size="12" fill="currentColor"><text x="330" y="168">x</text><text x="170" y="20">y</text><text x="154" y="166">0</text><text x="196" y="166">1</text><text x="236" y="166">2</text><text x="20" y="194">−2</text><text x="20" y="110">2</text><text x="20" y="70">4</text><text x="245" y="24">y = 3x − 2</text></g>
      </svg>
      <figcaption>Figur 3.1.1. Grafen til \(f(x)=3x-2\). Punktene viser hvordan funksjonsverdiene hører til x-verdiene.</figcaption>
    </figure>

    Bruk funksjonen \(f(x)=3x-2\).

    a) Finn \(f(0)\).

    b) Finn \(f(2)\).

    c) Finn \(f(-3)\).

    d) Hvilken funksjonsverdi får du når \(x=5\)?

    e) Hvilken av verdiene \(x=-1,0,1,2\) gir funksjonsverdien 4?



!!! note "Fasit 3.1.1"

    a) \(f(0)=3\cdot0-2=-2\).

        b) \(f(2)=3\cdot2-2=4\).

        c) \(f(-3)=3\cdot(-3)-2=-11\).

        d) \(f(5)=3\cdot5-2=13\).

        e) \(3x-2=4\Rightarrow x=2\).

        **Svar:** a) −2, b) 4, c) −11, d) 13, e) \(x=2\).

!!! question "Oppgave 3.1.2 – Les av en verditabell"

    Tabellen viser noen verdier av en funksjon.

    | \(x\) | −2 | −1 | 0 | 1 | 2 | 3 |
    |---:|---:|---:|---:|---:|---:|---:|
    | \(f(x)\) | 5 | 3 | 1 | −1 | −3 | −5 |

    a) Hva er \(f(2)\)?

    b) Hvilken \(x\)-verdi gir funksjonsverdien 3?

    c) Hvor mye endres funksjonsverdien når \(x\) øker med 1?

    d) Skriv et funksjonsuttrykk som passer til tabellen.

### Proporsjonalitet – hva betyr ordene?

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



!!! note "Fasit 3.1.2"

    a) \(f(2)=-3\).

        b) \(x=-1\).

        c) Funksjonsverdien minker med 2.

        d) \(f(x)=-2x+1\).

        **Svar:** −3, −1, −2 og \(f(x)=-2x+1\).

!!! question "Oppgave 3.1.3 – Hva skjer med y?"

    Skriv om \(y\) dobles, halveres eller firedobles.

    a) \(y\) er proporsjonal med \(x\), og \(x\) dobles.

    b) \(y\) er omvendt proporsjonal med \(x\), og \(x\) dobles.

    c) \(y\) er proporsjonal med \(x\), og \(x\) halveres.

    d) \(y\) er omvendt proporsjonal med \(x\), og \(x\) halveres.

    e) \(y\) er omvendt proporsjonal med \(x\), og \(x\) firedobles.



!!! note "Fasit 3.1.3"

    a) \(y\) dobles. b) \(y\) halveres. c) \(y\) halveres. d) \(y\) dobles. e) \(y\) blir en firedel.

!!! question "Oppgave 3.1.4 – Finn konstanten"

    a) \(y\) er proporsjonal med \(x\). Når \(x=4\), er \(y=20\). Finn \(k\) og skriv formelen.

    b) \(y\) er omvendt proporsjonal med \(x\). Når \(x=3\), er \(y=8\). Finn \(k\) og skriv formelen.

    c) For den proporsjonale sammenhengen i

    a), finn \(y\) når \(x=7\).

    d) For den omvendt proporsjonale sammenhengen i

    b), finn \(y\) når \(x=12\).



!!! note "Fasit 3.1.4"

    a) \(k=20/4=5\), altså \(y=5x\).

        b) \(k=3\cdot8=24\), altså \(y=24/x\).

        c) \(y=5\cdot7=35\).

        d) \(y=24/12=2\).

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



!!! note "Fasit 3.1.5"

    a) Tabell A viser proporsjonalitet.

        b) Tabell B viser omvendt proporsjonalitet.

        c) A: \(y/x=4\). B: \(xy=16\).

        d) A: \(y=4x\). B: \(y=16/x\).

        e) Når \(x=10\): A gir \(y=40\), B gir \(y=1,6\).

!!! question "Oppgave 3.1.6 – Hvilken graf passer?"

    Bruk figur 3.1.3 og figur 3.1.4.

    a) Hvilken graf viser proporsjonalitet?

    b) Hvilken graf viser omvendt proporsjonalitet?

    c) Les av \(y\) når \(x=2\) på begge grafene.

    d) Les av \(x\) når \(y=6\) på begge grafene.

    e) Forklar hvorfor den ene grafen er en rett linje og den andre er krum.



!!! note "Fasit 3.1.6"

    a) Figur 3.1.3.

        b) Figur 3.1.4.

        c) Ved \(x=2\): \(y=6\) på begge grafene.

        d) Ved \(y=6\): \(x=2\) på begge grafene.

        e) Proporsjonalitet har formen \(y=kx\), som gir en rett linje. Omvendt proporsjonalitet har formen \(y=k/x\), som gir en krum graf.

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



!!! note "Fasit 3.1.7"

    **a) Saftblanding:** \(y=5x\). 3 dl konsentrat gir 15 dl ferdig saft. For 20 dl ferdig saft trengs 4 dl konsentrat.

        **b) Kjøretur:** \(y=180/x\) timer. Ved 60 km/t tar turen 3 timer; ved 90 km/t tar den 2 timer. Når farten øker for en fast strekning, minker tiden tilsvarende.

!!! question "Oppgave 3.1.8 – Finn feilen"

    En elev sier:

    «Når \(y\) er omvendt proporsjonal med \(x\), betyr det at hvis \(x\) øker med 2, så minker \(y\) med 2.»

    a) Forklar hvorfor dette ikke er riktig.

    b) Bruk \(y=24/x\) til å vise hva som skjer når \(x\) går fra 2 til 4.

    c) Skriv en riktig forklaring med egne ord.



!!! note "Fasit 3.1.8"

    a) Omvendt proporsjonalitet betyr at produktet \(xy\) er konstant, ikke at forskjellen mellom tallene er konstant.

        b) Når \(x=2\), er \(y=24/2=12\). Når \(x=4\), er \(y=24/4=6\). x dobles, og y halveres.

        c) En riktig forklaring: «Når x dobles, halveres y, fordi produktet xy er konstant.»

!!! question "Oppgave 3.1.9 – Er det proporsjonalitet?"

    Undersøk hver sammenheng. Begrunn svaret ved å bruke forhold, produkt eller graf.

    a) \(y=5x\)

    b) \(y=5x+2\)

    c) \(y=30/x\)

    d) \(y=30/x+2\)

    e) \(y=x^2\)

    f) Hvilke av uttrykkene viser proporsjonalitet eller omvendt proporsjonalitet?


!!! note "Fasit 3.1.9"

    a) Proporsjonal: \(y=5x\).

        b) Verken proporsjonal eller omvendt proporsjonal.

        c) Omvendt proporsjonal: \(y=30/x\).

        d) Verken proporsjonal eller omvendt proporsjonal.

        e) Verken proporsjonal eller omvendt proporsjonal.

        f) a) viser proporsjonalitet; c) viser omvendt proporsjonalitet.

