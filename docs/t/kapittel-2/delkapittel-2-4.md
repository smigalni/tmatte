<a id="delkapittel-2-4"></a>

## 2.4 Faktorisering

Å faktorisere betyr å skrive et uttrykk som et produkt av faktorer. Det er på mange måter det motsatte av å gange inn i parenteser.

For eksempel kan \(6x+12\) skrives som \(6(x+2)\). Begge uttrykkene har samme verdi, men den faktoriserte formen viser produktet tydelig.

### Trekk ut felles faktor

Se først etter en faktor som alle leddene har til felles.

!!! example "Eksempel 2.4.1 – Trekk ut felles faktor"

    Faktoriser

    \[
    8x^2+12x.
    \]

    Begge leddene kan deles på \(4x\).

    \[
    8x^2+12x=4x(2x+3)
    \]

    **Svar:**

    \[
    \underline{\underline{4x(2x+3)}}
    \]

    **Kontroll:** Ganger vi \(4x\) inn igjen, får vi \(8x^2+12x\).

### Faktoriser ved hjelp av kvadratsetningene

Kvadratsetningene kan også brukes baklengs:

\[
x^2+2ax+a^2=(x+a)^2
\]

\[
x^2-2ax+a^2=(x-a)^2
\]

\[
x^2-a^2=(x+a)(x-a)
\]

!!! example "Eksempel 2.4.2 – Faktoriser en differanse av kvadrater"

    Faktoriser

    \[
    9x^2-25.
    \]

    Begge leddene er kvadrater:

    \[
    9x^2=(3x)^2,\qquad 25=5^2.
    \]

    Bruk konjugatsetningen baklengs:

    \[
    (3x)^2-5^2=(3x+5)(3x-5).
    \]

    **Svar:**

    \[
    \underline{\underline{(3x+5)(3x-5)}}
    \]

### Fullstendig kvadrat

Fullstendig kvadrat betyr å skrive et uttrykk på formen \(x^2+bx+c\) som et kvadrat av en parentes, eventuelt med et tall lagt til eller trukket fra. Vi deler koeffisienten til \(x\) i to, og kvadrerer resultatet.

For eksempel:

\[
x^2+6x+5=(x^2+6x+9)-9+5=(x+3)^2-4.
\]

Dette virker fordi \(x^2+6x+9=(x+3)^2\). Vi la til 9 for å lage et perfekt kvadrat, og trakk deretter fra det samme tallet slik at verdien ikke endret seg.

<figure>
  <svg viewBox="0 0 360 240" role="img" aria-label="Et kvadrat med sidelengde x pluss 3 delt i x kvadrat, to rektangler med areal 3x og et lite kvadrat med areal 9.">
    <rect x="45" y="30" width="220" height="180" fill="#eef2ff" stroke="#283593" stroke-width="3"/>
    <rect x="45" y="30" width="160" height="120" fill="#c7d2fe" stroke="#283593" stroke-width="2"/>
    <rect x="205" y="30" width="60" height="120" fill="#bfdbfe" stroke="#283593" stroke-width="2"/>
    <rect x="45" y="150" width="160" height="60" fill="#bfdbfe" stroke="#283593" stroke-width="2"/>
    <rect x="205" y="150" width="60" height="60" fill="#fde68a" stroke="#283593" stroke-width="2"/>
    <g font-family="Arial,sans-serif" font-size="15" fill="#172033" text-anchor="middle"><text x="125" y="95">x²</text><text x="235" y="95">3x</text><text x="125" y="185">3x</text><text x="235" y="185">9</text><text x="155" y="20">x + 3</text><text x="155" y="232">x + 3</text></g>
  </svg>
  <figcaption>Figur 2.4.1. Arealoppdelingen viser hvorfor \((x+3)^2=x^2+6x+9\).</figcaption>
</figure>

!!! example "Eksempel 2.4.3 – Fullstendig kvadrat"

    Skriv \(x^2+8x+7\) på formen \((x+p)^2+q\).

    Halvparten av 8 er 4, og \(4^2=16\). Legg til og trekk fra 16:

    \[
    \begin{aligned}
    x^2+8x+7&=x^2+8x+16-16+7\\
    &=(x+4)^2-9.
    \end{aligned}
    \]

    **Svar:** \(\underline{\underline{(x+4)^2-9}}\).

### En god rekkefølge for faktorisering

1. Se om du kan trekke ut en felles faktor.
2. Se etter en kvadratsetning.
3. Kontroller ved å gange faktorene sammen igjen.

!!! question "Oppgave 2.4.1 – Faktoriser"

    Faktoriser så langt som mulig.

    a) \(6x+18\)

    b) \(10x^2-15x\)

    c) \(x^2+8x+16\)

    d) \(x^2-10x+25\)

    e) \(x^2-49\)

    f) \(4x^2-81\)

    g) \(3x^2+12x\)
