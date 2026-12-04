<a id="delkapittel-1-6"></a>

## 1.6 Tallfølger og figurtall

En tallfølge er en ordnet rekke tall. Ofte følger tallene et mønster. Målet er å oppdage mønsteret og beskrive det med en regel.

En tallfølge kan for eksempel være

\[
4,7,10,13,16,\ldots
\]

Her øker hvert ledd med 3. Det neste leddet er derfor 19.

Når vi nummererer leddene med \(n=1,2,3,\ldots\), kan vi ofte finne et uttrykk for ledd nummer \(n\).

!!! example "Eksempel 1.6.1 – Finn formelen for en tallfølge"

    Tallfølgen er

    \[
    5,8,11,14,17,\ldots
    \]

    Første ledd er 5, og differansen mellom to ledd etter hverandre er 3.

    Vi starter med \(3n\). Når \(n=1\), får vi 3. Vi må legge til 2 for å få første ledd 5.

    \[
    a_n=3n+2
    \]

    Kontroll: Når \(n=4\), får vi \(a_4=3\cdot4+2=14\).

    **Svar:**

    \(\underline{\underline{a_n=3n+2}}\)

### Figurtall

Figurtall er tall som kan illustreres med geometriske mønstre. Når figuren vokser fra trinn til trinn, teller vi elementene og beskriver mønsteret med ord og en formel. Figuren er en del av forklaringen – ikke bare pynt.

Trekanttallene er

<figure>
  <svg viewBox="0 0 420 150" role="img" aria-label="Tre trekanttallfigurer: trinn 1 har én prikk, trinn 2 har tre prikker i to rader, trinn 3 har seks prikker i tre rader.">
    <g fill="#2563a6"><circle cx="45" cy="65" r="6"/><circle cx="155" cy="45" r="6"/><circle cx="140" cy="70" r="6"/><circle cx="170" cy="70" r="6"/><circle cx="265" cy="25" r="6"/><circle cx="250" cy="50" r="6"/><circle cx="280" cy="50" r="6"/><circle cx="235" cy="75" r="6"/><circle cx="265" cy="75" r="6"/><circle cx="295" cy="75" r="6"/></g>
    <g font-family="Arial,sans-serif" font-size="14" fill="currentColor" text-anchor="middle"><text x="45" y="110">Trinn 1</text><text x="155" y="110">Trinn 2</text><text x="265" y="110">Trinn 3</text></g>
  </svg>
  <figcaption>Figur 1.6.1. Trekanttall bygges opp med én ny rad med én prikk mer enn forrige rad.</figcaption>
</figure>

\[
1,3,6,10,15,21,\ldots
\]

Hvert nytt trekanttall får vi ved å legge til ett tall mer enn forrige gang:

\[
T_n=1+2+3+\cdots+n
\]

Dette gir formelen

\[
T_n=\frac{n(n+1)}2.
\]

Formelen kan også forstås grafisk. To like trekantfigurer kan settes sammen til et rektangel med \(n\) rader og \(n+1\) kolonner. Rektangelet har \(n(n+1)\) prikker, så én trekant har halvparten:
\[
T_n=\frac{n(n+1)}2.
\]

<figure>
  <svg viewBox="0 0 360 190" role="img" aria-label="To like trekantfigurer settes sammen til et rektangel med fire rader og fem kolonner. Hver trekant har ti prikker, og rektangelet har tjue.">
    <g fill="#2563a6">
      <circle cx="55" cy="35" r="6"/><circle cx="95" cy="35" r="6"/><circle cx="135" cy="35" r="6"/><circle cx="175" cy="35" r="6"/><circle cx="215" cy="35" r="6"/>
      <circle cx="55" cy="70" r="6"/><circle cx="95" cy="70" r="6"/><circle cx="135" cy="70" r="6"/><circle cx="175" cy="70" r="6"/><circle cx="215" cy="70" r="6"/>
      <circle cx="55" cy="105" r="6"/><circle cx="95" cy="105" r="6"/><circle cx="135" cy="105" r="6"/><circle cx="175" cy="105" r="6"/><circle cx="215" cy="105" r="6"/>
      <circle cx="55" cy="140" r="6"/><circle cx="95" cy="140" r="6"/><circle cx="135" cy="140" r="6"/><circle cx="175" cy="140" r="6"/><circle cx="215" cy="140" r="6"/>
    </g>
    <path d="M35 15L235 160" stroke="#b45309" stroke-width="3" stroke-dasharray="5 4"/>
    <g font-family="Arial,sans-serif" font-size="13" fill="currentColor"><text x="250" y="75">n rader</text><text x="250" y="95">n + 1</text><text x="250" y="115">kolonner</text></g>
  </svg>
  <figcaption>Figur 1.6.4. To like trekanttallfigurer gir et rektangel med dobbelt så mange prikker.</figcaption>
</figure>

Kvadrattallene er

<figure>
  <svg viewBox="0 0 420 150" role="img" aria-label="Kvadrattallfigurer: ett prikk, et kvadrat med to rader og to kolonner, og et kvadrat med tre rader og tre kolonner.">
    <g fill="#16836b"><circle cx="45" cy="55" r="6"/><circle cx="145" cy="35" r="6"/><circle cx="165" cy="35" r="6"/><circle cx="145" cy="55" r="6"/><circle cx="165" cy="55" r="6"/><circle cx="255" cy="25" r="6"/><circle cx="275" cy="25" r="6"/><circle cx="295" cy="25" r="6"/><circle cx="255" cy="45" r="6"/><circle cx="275" cy="45" r="6"/><circle cx="295" cy="45" r="6"/><circle cx="255" cy="65" r="6"/><circle cx="275" cy="65" r="6"/><circle cx="295" cy="65" r="6"/></g>
    <g font-family="Arial,sans-serif" font-size="14" fill="currentColor" text-anchor="middle"><text x="45" y="110">Trinn 1</text><text x="155" y="110">Trinn 2</text><text x="275" y="110">Trinn 3</text></g>
  </svg>
  <figcaption>Figur 1.6.2. Kvadrattall nummer n har n rader med n prikker, altså n² prikker.</figcaption>
</figure>

\[
1,4,9,16,25,36,\ldots
\]

Formelen for kvadrattall nummer \(n\) er

\[
K_n=n^2.
\]

!!! example "Eksempel 1.6.2 – Finn trekanttall nummer 10"

    Bruk formelen

    \[
    T_n=\frac{n(n+1)}2.
    \]

    Sett inn \(n=10\):

    \[
    T_{10}=\frac{10\cdot11}{2}=55.
    \]

    **Svar:**

    \(\underline{\underline{T_{10}=55}}\)

!!! question "Oppgave 1.6.1 – Finn mønsteret"

    Tallfølgen er \(6,10,14,18,\ldots\).

    a) Hva er differansen mellom to ledd?

    b) Skriv de to neste leddene.

    c) Finn et uttrykk for ledd nummer \(n\).

    d) Hvilket leddnummer har tallet 42?

!!! question "Oppgave 1.6.2 – Figurtall"

    Bruk figur 1.6.1 og 1.6.2. Tegn også neste trinn for hvert mønster.

    a) Skriv de fem første trekanttallene.

    b) Finn trekanttall nummer 12.

    c) Finn kvadrattall nummer 15.

    d) Forklar hvorfor trekanttall nummer \(n\) kan skrives som \(\frac{n(n+1)}2\).

!!! question "Oppgave 1.6.3 – Et sammensatt figurtall"

    <figure>
      <svg viewBox="0 0 300 150" role="img" aria-label="Sammensatt figurtall med et kvadrat av fire prikker og en trekant med tre prikker ved siden av.">
        <g fill="#2563a6"><circle cx="35" cy="35" r="6"/><circle cx="55" cy="35" r="6"/><circle cx="35" cy="55" r="6"/><circle cx="55" cy="55" r="6"/><circle cx="115" cy="35" r="6"/><circle cx="135" cy="35" r="6"/><circle cx="125" cy="55" r="6"/></g>
        <g font-family="Arial,sans-serif" font-size="13" fill="currentColor"><text x="20" y="95">Kvadrat</text><text x="105" y="95">Trekant</text></g>
      </svg>
      <figcaption>Figur 1.6.3. Delene i det sammensatte mønsteret telles hver for seg og legges sammen.</figcaption>
    </figure>

    Et mønster består av et kvadrat med \(n\) rader og \(n\) kolonner, og en trekant med \(n-1\) rader plassert ved siden av.

    a) Skriv et uttrykk for antall prikker i kvadratet.

    b) Skriv et uttrykk for antall prikker i trekanten.

    c) Lag et uttrykk for totalt antall prikker.

    d) Finn antallet når \(n=8\).
