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

Figurtall er tall som kan illustreres med geometriske mønstre. Når figuren vokser fra trinn til trinn, kan vi undersøke hvor mange elementer den inneholder.

Trekanttallene er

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

Kvadrattallene er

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

    a) Skriv de fem første trekanttallene.

    b) Finn trekanttall nummer 12.

    c) Finn kvadrattall nummer 15.

    d) Forklar hvorfor trekanttall nummer \(n\) kan skrives som \(\frac{n(n+1)}2\).

!!! question "Oppgave 1.6.3 – Et sammensatt figurtall"

    Et mønster består av et kvadrat med \(n\) rader og \(n\) kolonner, og en trekant med \(n-1\) rader plassert ved siden av.

    a) Skriv et uttrykk for antall prikker i kvadratet.

    b) Skriv et uttrykk for antall prikker i trekanten.

    c) Lag et uttrykk for totalt antall prikker.

    d) Finn antallet når \(n=8\).
