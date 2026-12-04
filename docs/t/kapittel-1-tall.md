# 1 Tall

## Læringsmål

Når du har arbeidet med kapittelet, skal du kunne:

- skille mellom naturlige tall, heltall, rasjonale tall og reelle tall
- bruke mengdesymboler og beskrive mengder med intervaller, ulikheter og listeform
- regne med fortegn, potenser og kvadratrøtter
- faktorisere naturlige tall i primfaktorer
- bruke tallmønstre og figurtall til å lage generelle uttrykk
- lese, skrive og forstå enkle programmer med løkker

Tall er grunnlaget for mye av matematikken. I dette kapittelet arbeider vi både med hvordan tall kan sorteres og beskrives, og med hvordan tallmønstre kan undersøkes og uttrykkes generelt.

## 1. Tallmengder

Tall kan deles inn i ulike mengder. Hvilken tallmengde et tall tilhører, forteller noe om hvordan vi kan bruke det.

!!! important "De viktigste tallmengdene"

    **Naturlige tall**: \\(\\mathbb N=\\{1,2,3,\\ldots\\}\\). I denne boka bruker vi \\(\\mathbb N\\) om naturlige tall uten null.

    **Naturlige tall med null**: \\(\\mathbb N_0=\\{0,1,2,3,\\ldots\\}\\). Indeksen 0 viser at null er med.

    **Heltall**: \\(\\mathbb Z=\\{\\ldots,-2,-1,0,1,2,\\ldots\\}\\). Symbolet \\(\\mathbb Z\\) kommer fra det tyske ordet *Zahlen*, som betyr tall.

    **Rasjonale tall**: \\(\\mathbb Q\\) er tall som kan skrives som en brøk \\(\\frac ab\\), der \\(a,b\\in\\mathbb Z\\) og \\(b\\ne0\\). Symbolet \\(\\mathbb Q\\) viser til kvotient, altså en brøk.

    **Reelle tall**: \\(\\mathbb R\\) er alle tallene på tallinja. Her finner vi både rasjonale og irrasjonale tall. \\(\\mathbb R\\) står for reelle tall.

    Symbolet \\(\\in\\) betyr «er et element i», mens \\(\\subset\\) betyr «er en delmengde av». For eksempel betyr \\(3\\in\\mathbb N\\) at 3 er et naturlig tall.

    Mengdene ligger inni hverandre. Det betyr at alle naturlige tall også er heltall, alle heltall er rasjonale tall, og alle rasjonale tall er reelle tall:

    \\[
    \\mathbb N\\subset\\mathbb Z\\subset\\mathbb Q\\subset\\mathbb R
    \\]

    Figuren viser mengdene som sirkler inni hverandre. Et tall som ligger i den innerste sirkelen, ligger dermed også i alle de større mengdene.

    <figure>
      <svg viewBox="0 0 640 390" role="img" aria-label="Fire sirkler inni hverandre viser tallmengdene. Innerst ligger naturlige tall N, deretter heltall Z, rasjonale tall Q og ytterst reelle tall R." xmlns="http://www.w3.org/2000/svg">
        <circle cx="270" cy="195" r="178" fill="#e8eaf6" stroke="#3949ab" stroke-width="3"/>
        <circle cx="270" cy="205" r="140" fill="#dcedf7" stroke="#1976a3" stroke-width="3"/>
        <circle cx="270" cy="220" r="100" fill="#d9f0e8" stroke="#16836b" stroke-width="3"/>
        <circle cx="270" cy="235" r="58" fill="#fff0c2" stroke="#b7791f" stroke-width="3"/>
        <g font-family="Arial, sans-serif" font-size="19" font-weight="bold" fill="#172033">
          <text x="270" y="239" text-anchor="middle">ℕ</text>
          <text x="270" y="177" text-anchor="middle">ℤ</text>
          <text x="270" y="104" text-anchor="middle">ℚ</text>
          <text x="270" y="37" text-anchor="middle">ℝ</text>
        </g>
        <g font-family="Arial, sans-serif" font-size="14" fill="#172033">
          <text x="350" y="250">1, 2, 3, …</text>
          <text x="375" y="185">…, −2, −1, 0, 1, …</text>
          <text x="415" y="112">1/2, −3/4, …</text>
          <text x="455" y="43">√2, π, …</text>
        </g>
      </svg>
      <figcaption>Figur 1.1 – Tallmengdene. Hver sirkel ligger inni mengden den er en del av.</figcaption>
    </figure>

    Null er ikke med i \\(\\mathbb N\\), men er med i \\(\\mathbb N_0\\) og \\(\\mathbb Z\\). Derfor gjelder \\(\\mathbb N_0\\subset\\mathbb Z\\) også.
Et tall kan tilhøre flere mengder samtidig. For eksempel er \(5\) både et naturlig tall, et heltall, et rasjonalt tall og et reelt tall.

Tallet \(-3\) er et heltall, men ikke et naturlig tall. Det kan også skrives som \(-\frac31\), og er derfor rasjonalt.

Tallet \(\sqrt2\) er reelt, men ikke rasjonalt. Det kan ikke skrives nøyaktig som en brøk mellom to heltall.

!!! example "Eksempel 1.1.1 – Finn den minste tallmengden"

    Hvilken av mengdene \(\mathbb N,\mathbb Z,\mathbb Q,\mathbb R\) er den minste som inneholder hvert tall?

    **a)** \(-8\)

    \(-8\) er et heltall. Det er ikke naturlig.

    **Svar:**

    \(\underline{\underline{-8\in\mathbb Z}}\)

    **b)** \(\frac34\)

    Tallet er en brøk mellom heltall, men ikke et heltall.

    **Svar:**

    \(\underline{\underline{\frac34\in\mathbb Q}}\)

    **c)** \(\sqrt{11}\)

    11 er ikke et kvadrattall. Kvadratroten kan derfor ikke skrives som en brøk mellom heltall.

    **Svar:**

    \(\underline{\underline{\sqrt{11}\in\mathbb R}}\)

!!! question "Oppgave 1.1.1 – Plasser tallene"

    Velg den minste tallmengden som inneholder tallet. Bruk \(\mathbb N,\mathbb Z,\mathbb Q\) eller \(\mathbb R\).

    a) \(12\)

    b) \(-7\)

    c) \(\frac{5}{8}\)

    d) \(\sqrt{3}\)

    e) \(0\)

    f) \(-\frac{18}{3}\)

!!! question "Oppgave 1.1.2 – Sant eller usant?"

    Begrunn svarene kort.

    a) Alle naturlige tall er heltall.

    b) Alle heltall er naturlige tall.

    c) Alle rasjonale tall kan skrives som brøk.

    d) \(\sqrt{25}\) er et naturlig tall.

    e) \(\pi\) er et rasjonalt tall.

    f) Et tall kan tilhøre flere tallmengder samtidig.

## 2. Intervaller, ulikheter og listeform

Et intervall beskriver alle reelle tall mellom bestemte grenser. Vi kan beskrive det samme området på flere måter:

- med intervallnotasjon
- med en ulikhet
- med en markering på tallinja

Det er viktig å se forskjellen på et endepunkt som er med i intervallet, og et endepunkt som ikke er med.

!!! important "Intervallnotasjon"

    **Lukket intervall:** Begge endepunktene er med.

    \[
    [2,6]=\{x\in\mathbb R\mid 2\le x\le6\}
    \]

    **Åpent intervall:** Ingen av endepunktene er med.

    \[
    \langle2,6\rangle=\{x\in\mathbb R\mid 2<x<6\}
    \]

    **Halvåpne intervaller:**

    \[
    [2,6\rangle:\quad 2\le x<6
    \]

    \[
    \langle2,6]:\quad 2<x\le6
    \]

    Uendelighet er aldri et endepunkt som er med:

    \[
    \langle-\infty,4]\quad\text{og}\quad[3,\infty\rangle
    \]

I dette faget bruker vi vinkelparenteser for åpne intervallender. Ikke bruk notasjonen \(]a,b[\).

### Tallinje og endepunkter

På en tallinje viser en markering om endepunktet er med. En fylt markering betyr at endepunktet er med. En åpen markering betyr at det ikke er med. Piler viser at intervallet fortsetter uten grense.

!!! example "Eksempel 1.2.1 – Fra intervall til ulikhet"

    Skriv intervallet \([ -2,5\rangle\) som en ulikhet.

    Venstre endepunkt er med, derfor bruker vi \(\le\). Høyre endepunkt er ikke med, derfor bruker vi \(<\).

    \[
    -2\le x<5
    \]

    **Svar:**

    \(\underline{\underline{-2\le x<5}}\)

!!! example "Eksempel 1.2.2 – Fra ulikhet til intervall"

    Skriv ulikheten \(x>3\) med intervallnotasjon.

    Vi tar med alle reelle tall som er større enn 3. Tallet 3 er ikke med, og intervallet fortsetter mot uendelig.

    **Svar:**

    \(\underline{\underline{x\in\langle3,\infty\rangle}}\)

### Listeform

Listeform bruker vi når vi skal skrive opp elementene i en mengde. Det er særlig nyttig når vi bare skal ta med heltallene i et intervall.

!!! example "Eksempel 1.2.3 – Fra intervall til listeform"

    Skriv alle heltallene i intervallet \(\langle-2,4]\).

    Heltallene må være større enn \(-2\), og de kan være lik 4.

    **Svar:**

    \(\underline{\underline{\{-1,0,1,2,3,4\}}}\)

    Merk at intervallet inneholder uendelig mange reelle tall. Listeformen over viser bare heltallene i intervallet.

!!! question "Oppgave 1.2.1 – Skriv på tre måter"

    Skriv hvert område som ulikhet og intervall. Skriv også heltallene i området med listeform.

    a) Fra og med \(-3\) til, men ikke med, 2.

    b) Større enn 1 og mindre enn eller lik 5.

    c) Alle tall som er mindre enn 4.

    d) Alle tall fra og med \(-2\).

!!! question "Oppgave 1.2.2 – Les og sammenlign intervaller"

    a) Forklar forskjellen mellom \([1,7]\) og \(\langle1,7\rangle\).

    b) Hvilke heltall ligger i \(\langle-3,2]\)?

    c) Skriv \(x\le -1\) med intervallnotasjon.

    d) Skriv \(x\in[4,\infty\rangle\) som en ulikhet.

!!! question "Oppgave 1.2.3 – Finn feilen"

    En elev skriver at \(\langle2,6]\) betyr \(2\le x<6\).

    a) Forklar hva eleven har byttet om.

    b) Skriv den riktige ulikheten.

    c) Hvilke heltall ligger i intervallet?

## 3. Regning med fortegn og potenser

Regnerekkefølgen bestemmer hvilken operasjon vi utfører først. Potenser regnes før multiplikasjon og divisjon, som igjen regnes før addisjon og subtraksjon. Parenteser kommer først.

!!! important "Regnerekkefølge"

    1. Parenteser
    2. Potenser og røtter
    3. Multiplikasjon og divisjon
    4. Addisjon og subtraksjon

    Potenser med negativt grunntall må behandles nøye:

    \[
    (-3)^2=9,\qquad -3^2=-9
    \]

    I det første uttrykket er minustegnet med i potensen. I det andre opphøyes bare 3 i andre.

!!! example "Eksempel 1.3.1 – Regn med parenteser og potenser"

    Regn ut

    \[
    8-2(3-5)^2.
    \]

    **Steg 1:** Regn ut parentesen.

    \[
    8-2(-2)^2
    \]

    **Steg 2:** Regn ut potensen.

    \[
    8-2\cdot4
    \]

    **Steg 3:** Multipliser før du trekker fra.

    \[
    8-8=0
    \]

    **Svar:**

    \(\underline{\underline{0}}\)

### Potensregler

En potens er en kort skrivemåte for gjentatt multiplikasjon. I \(a^n\) kaller vi \(a\) grunntallet og \(n\) eksponenten.

!!! important "Potensreglene"

    For grunntall som gjør uttrykkene definerte, gjelder:

    \[
    a^m\cdot a^n=a^{m+n}
    \]

    \[
    \frac{a^m}{a^n}=a^{m-n},\qquad a\ne0
    \]

    \[
    (a^m)^n=a^{mn}
    \]

    \[
    (ab)^n=a^n b^n
    \]

    \[
    a^0=1,\qquad a\ne0
    \]

    \[
    a^{-n}=\frac1{a^n},\qquad a\ne0
    \]

Når vi multipliserer potenser med samme grunntall, legger vi sammen eksponentene. Når vi dividerer, trekker vi eksponentene fra hverandre.

!!! example "Eksempel 1.3.2 – Skriv på potensform"

    Forenkle

    \[
    2^3\cdot2^5.
    \]

    Grunntallet er det samme. Vi legger sammen eksponentene:

    \[
    2^3\cdot2^5=2^{3+5}=2^8.
    \]

    **Svar:**

    \(\underline{\underline{2^8}}\)

!!! example "Eksempel 1.3.3 – Negativ eksponent"

    Skriv \(5^{-2}\) uten negativ eksponent.

    En negativ eksponent betyr at vi tar den omvendte verdien:

    \[
    5^{-2}=\frac{1}{5^2}=\frac1{25}.
    \]

    **Svar:**

    \(\underline{\underline{\frac1{25}}}\)

!!! question "Oppgave 1.3.1 – Regnerekkefølge"

    Regn ut. Vis mellomregning.

    a) \(6+2\cdot5^2\)

    b) \((6+2)\cdot5^2\)

    c) \(-4^2\)

    d) \((-4)^2\)

    e) \(3-2(4-7)^2\)

!!! question "Oppgave 1.3.2 – Potensform"

    Skriv så enkelt som mulig. Bruk potensform der det passer.

    a) \(3^4\cdot3^2\)

    b) \(7^8:7^3\)

    c) \((2^3)^4\)

    d) \(5^{-2}\)

    e) \(\frac{a^7}{a^3}\), der \(a\ne0\)

## 4. Kvadratrøtter

Kvadratroten av et tall er det ikke-negative tallet som ganget med seg selv gir tallet under rottegnet.

!!! important "Kvadratroten"

    \[
    \sqrt{a}=b\quad\text{betyr at}\quad b^2=a
    \]

    For reelle tall må \(a\ge0\), og kvadratroten er alltid ikke-negativ.

    Eksempler:

    \[
    \sqrt{49}=7,\qquad \sqrt{0}=0
    \]

Det er nyttig å kjenne kvadrattallene:

\[
1,4,9,16,25,36,49,64,81,100,\ldots
\]

Vi kan forenkle røtter ved å skrive tallet under rottegnet som et produkt der én faktor er et kvadrattall.

!!! example "Eksempel 1.4.1 – Forenkle en kvadratrot"

    Forenkle \(\sqrt{72}\).

    Vi leter etter et kvadrattall som er en faktor i 72:

    \[
    72=36\cdot2
    \]

    Da får vi

    \[
    \sqrt{72}=\sqrt{36\cdot2}=\sqrt{36}\cdot\sqrt2=6\sqrt2.
    \]

    **Svar:**

    \(\underline{\underline{6\sqrt2}}\)

!!! example "Eksempel 1.4.2 – Regn med røtter"

    Forenkle \(\sqrt{12}+\sqrt{27}\).

    Vi skriver begge røttene med samme rotfaktor:

    \[
    \sqrt{12}=\sqrt{4\cdot3}=2\sqrt3
    \]

    \[
    \sqrt{27}=\sqrt{9\cdot3}=3\sqrt3
    \]

    Dermed får vi

    \[
    2\sqrt3+3\sqrt3=5\sqrt3.
    \]

    **Svar:**

    \(\underline{\underline{5\sqrt3}}\)

!!! question "Oppgave 1.4.1 – Forenkle røttene"

    Skriv så enkelt som mulig.

    a) \(\sqrt{20}\)

    b) \(\sqrt{45}\)

    c) \(\sqrt{80}\)

    d) \(\sqrt{98}\)

!!! question "Oppgave 1.4.2 – Regn med røtter"

    Forenkle.

    a) \(\sqrt8+\sqrt{18}\)

    b) \(\sqrt{50}-\sqrt8\)

    c) \(\sqrt6\cdot\sqrt{24}\)

    d) \(\frac{\sqrt{75}}{\sqrt3}\)

## 5. Primtall og primtallsfaktorisering

Et primtall er et helt tall større enn 1 som bare er delelig med 1 og seg selv. Tallene 2, 3, 5, 7 og 11 er primtall. Tallet 1 er ikke et primtall.

Alle naturlige tall større enn 1 kan skrives som et produkt av primtall. Dette kalles primtallsfaktorisering.

!!! example "Eksempel 1.5.1 – Faktoriser 84 i primtall"

    Vi deler tallet på primtall til vi står igjen med 1:

    \[
    84=2\cdot42
    \]

    \[
    42=2\cdot21
    \]

    \[
    21=3\cdot7
    \]

    Samlet får vi

    \[
    84=2\cdot2\cdot3\cdot7=2^2\cdot3\cdot7.
    \]

    **Svar:**

    \(\underline{\underline{84=2^2\cdot3\cdot7}}\)

Primtallsfaktorisering kan brukes til å finne felles faktorer, forkorte brøker og undersøke delelighet.

!!! question "Oppgave 1.5.1 – Primtallsfaktoriser"

    Skriv tallene som produkt av primtall.

    a) \(36\)

    b) \(54\)

    c) \(90\)

    d) \(120\)

!!! question "Oppgave 1.5.2 – Undersøk tallene"

    a) Hvilke av tallene 1, 2, 9, 13, 21 og 29 er primtall?

    b) Forklar hvorfor 1 ikke er et primtall.

    c) Et tall har primtallsfaktoriseringen \(2^2\cdot3\cdot5\). Hvilket tall er det?

## 6. Tallfølger og figurtall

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

## 7. Programmering med løkker

Programmering kan brukes til å undersøke tallfølger og regne ut store figurtall. En løkke gjentar en eller flere instruksjoner.

### while-løkke

En \(while\)-løkke gjentar instruksjonene så lenge en betingelse er sann. Variabelen må endres slik at løkken etter hvert kan stoppe.

!!! example "Eksempel 1.7.1 – Skriv ut partall"

    Programmet skriver ut partall fra 2 til og med 10.

    ```python
    tall = 2

    while tall <= 10:
        print(tall)
        tall = tall + 2
    ```

    Variabelen \(tall\) øker med 2 for hver runde. Når den blir 12, er betingelsen usann, og løkken stopper.

### for-løkke

En \(for\)-løkke brukes når vi vet hvor mange ganger vi vil gjenta noe, eller når vi går gjennom en bestemt rekke verdier.

!!! example "Eksempel 1.7.2 – Samme utskrift med for-løkke"

    ```python
    for tall in range(2, 11, 2):
        print(tall)
    ```

    I \(range(2,11,2)\) er startverdien 2, stoppverdien 11 (som ikke tas med), og steglengden 2.

!!! question "Oppgave 1.7.1 – Følg løkka"

    Se på programmet:

    ```python
    tall = 3

    while tall < 15:
        print(tall)
        tall = tall + 4
    ```

    a) Hvilke tall blir skrevet ut?

    b) Hvor mange ganger kjører løkka?

    c) Hva er verdien til \(tall\) når løkka stopper?

!!! question "Oppgave 1.7.2 – Skriv en løkke"

    a) Skriv en \(while\)-løkke som skriver ut oddetallene fra 1 til og med 19.

    b) Skriv det samme programmet med en \(for\)-løkke og \(range\).

!!! question "Oppgave 1.7.3 – Beregn trekanttall"

    Lag et program som bruker en løkke til å beregne summen

    \[
    1+2+3+\cdots+20.
    \]

    a) Skriv programmet med en \(for\)-løkke.

    b) Hva blir summen?

    c) Forklar hva som skjer med sum-variabelen for hver runde.

## 8. Fasit

Prøv oppgavene først. Bruk fasiten til å kontrollere svarene etterpå. På oppgaver der du skal forklare eller begrunne, kan andre formuleringer også være riktige dersom matematikken er korrekt.

??? note "Fasit – oppgave 1.1.1"

    a) \(\mathbb N\)

    b) \(\mathbb Z\)

    c) \(\mathbb Q\)

    d) \(\mathbb R\)

    e) \(\mathbb N\)

    f) \(\mathbb Z\)

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 1.1.2"

    a) Sant.

    b) Usant. Negative heltall er ikke naturlige tall.

    c) Sant.

    d) Sant, fordi \(\sqrt{25}=5\).

    e) Usant. \(\pi\) er irrasjonalt.

    f) Sant. For eksempel tilhører 4 alle de fire mengdene.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 1.2.1"

    a) \(-3\le x<2\), \([-3,2\rangle\), heltall: \(\{-3,-2,-1,0,1\}\).

    b) \(1<x\le5\), \(\langle1,5]\), heltall: \(\{2,3,4,5\}\).

    c) \(x<4\), \(\langle-\infty,4\rangle\). Heltallene fortsetter uendelig mot venstre.

    d) \(x\ge-2\), \([-2,\infty\rangle\). Heltallene fortsetter uendelig mot høyre.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 1.2.2"

    a) I \([1,7]\) er både 1 og 7 med. I \(\langle1,7\rangle\) er ingen av endepunktene med.

    b) \(\{-2,-1,0,1,2\}\).

    c) \(x\in\langle-\infty,-1]\).

    d) \(x\ge4\).

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 1.2.3"

    a) Eleven har byttet om hvilket endepunkt som er med.

    b) \(2<x\le6\).

    c) \(\{3,4,5,6\}\).

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 1.3.1"

    a) \(56\)

    b) \(200\)

    c) \(-16\)

    d) \(16\)

    e) \(-15\)

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 1.3.2"

    a) \(3^6\)

    b) \(7^5\)

    c) \(2^{12}\)

    d) \(\frac1{25}\)

    e) \(a^4\)

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 1.4.1"

    a) \(2\sqrt5\)

    b) \(3\sqrt5\)

    c) \(4\sqrt5\)

    d) \(7\sqrt2\)

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 1.4.2"

    a) \(5\sqrt2\)

    b) \(3\sqrt2\)

    c) \(12\)

    d) \(5\)

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 1.5.1"

    a) \(2^2\cdot3^2\)

    b) \(2\cdot3^3\)

    c) \(2\cdot3^2\cdot5\)

    d) \(2^3\cdot3\cdot5\)

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 1.5.2"

    a) 2, 13 og 29.

    b) 1 har bare én positiv divisor og oppfyller ikke definisjonen på primtall.

    c) \(2^2\cdot3\cdot5=60\).

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 1.6.1"

    a) 4.

    b) 22 og 26.

    c) \(a_n=4n+2\).

    d) \(4n+2=42\), altså \(n=10\).

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 1.6.2"

    a) 1, 3, 6, 10, 15.

    b) \(T_{12}=\frac{12\cdot13}{2}=78\).

    c) \(K_{15}=15^2=225\).

    d) Summen av tallene fra 1 til \(n\) kan pares fra hver sin ende. Hvert par gir \(n+1\), og det er \(n/2\) par. Dermed blir summen \(\frac{n(n+1)}2\). (For oddetall kan midterste ledd stå alene.)

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 1.6.3"

    a) \(n^2\).

    b) \(\frac{n(n-1)}2\).

    c) \(n^2+\frac{n(n-1)}2=\frac{3n^2-n}{2}\).

    d) \(\frac{3\cdot8^2-8}{2}=92\).

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

!!! question "Oppgave 1.7.4 – Les Python-kode for nullpunkter"

    Programmet bruker diskriminanten til å finne nullpunktene til en andregradsfunksjon.

    ```python
    from math import sqrt

    a = 1
    b = -5
    c = 6

    D = b**2 - 4*a*c
    x1 = (-b - sqrt(D)) / (2*a)
    x2 = (-b + sqrt(D)) / (2*a)

    print(x1, x2)
    ```

    a) Hva skriver programmet ut?

    b) Hvilke nullpunkter har funksjonen \(f(x)=x^2-5x+6\)?

    c) Hvilken del av koden beregner diskriminanten?

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 1.7.4"

    a) \(2.0\ 3.0\) (Python skriver tallene som flyttall).

    b) Nullpunktene er \(x=2\) og \(x=3\).

    c) Linjen `D = b**2 - 4*a*c`.

    __Svar:__ \(\underline{\underline{\text{Svarene står i punktene over}}}\)

??? note "Fasit – oppgave 1.7.1"

    a) 3, 7 og 11.

    b) 3 ganger.

    c) 15.

??? note "Fasit – oppgave 1.7.2"

    a)
    ```python
    tall = 1
    while tall <= 19:
        print(tall)
        tall = tall + 2
    ```

    b)
    ```python
    for tall in range(1, 20, 2):
        print(tall)
    ```

??? note "Fasit – oppgave 1.7.3"

    a)
    ```python
    sum = 0
    for tall in range(1, 21):
        sum = sum + tall
    print(sum)
    ```

    b) 210.

    c) Hver runde legger programmet det neste heltallet til summen som allerede er lagret.

---

## Før du går videre

Du bør kunne gjøre følgende uten å se på eksemplene:

- [ ] Plassere tall i riktig tallmengde og begrunne valget.
- [ ] Veksle mellom intervallnotasjon, ulikhet og listeform.
- [ ] Regne sikkert med fortegn, potenser og kvadratrøtter.
- [ ] Primtallsfaktorisere naturlige tall.
- [ ] Finne og beskrive mønstre i tallfølger og figurtall.
- [ ] Følge og skrive enkle programmer med løkker.
