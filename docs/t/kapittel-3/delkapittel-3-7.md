<a id="delkapittel-3-7"></a>

## 3.7 Funksjoner i praktiske situasjoner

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
