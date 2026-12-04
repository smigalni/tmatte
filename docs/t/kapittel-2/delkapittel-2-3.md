<a id="delkapittel-2-3"></a>

## 2.3 Kvadratsetningene

Kvadratsetningene gjør det mulig å gange parenteser raskt og sikkert. Du bør kunne bruke dem både fra venstre mot høyre og fra høyre mot venstre.

!!! important "De tre kvadratsetningene"
    **Første kvadratsetning**

    \[
    (a+b)^2=a^2+2ab+b^2
    \]

    **Andre kvadratsetning**

    \[
    (a-b)^2=a^2-2ab+b^2
    \]

    **Konjugatsetningen**

    \[
    (a+b)(a-b)=a^2-b^2
    \]

### Grafisk bevis med areal

Se på et kvadrat med sidelengde \(a+b\). Det store arealet er \((a+b)^2\). Når vi deler sidene i lengder \(a\) og \(b\), deles kvadratet i fire deler: et kvadrat med areal \(a^2\), to rektangler med areal \(ab\) hver, og et kvadrat med areal \(b^2\).

<figure>
  <svg viewBox="0 0 360 300" role="img" aria-label="Kvadrat med sidelengde a pluss b delt i fire deler: a kvadrat, to rektangler ab og b kvadrat.">
    <rect x="55" y="35" width="220" height="220" fill="#eef2ff" stroke="#283593" stroke-width="3"/>
    <rect x="55" y="35" width="145" height="145" fill="#c7d2fe" stroke="#283593" stroke-width="2"/>
    <rect x="200" y="35" width="75" height="145" fill="#bfdbfe" stroke="#283593" stroke-width="2"/>
    <rect x="55" y="180" width="145" height="75" fill="#bfdbfe" stroke="#283593" stroke-width="2"/>
    <rect x="200" y="180" width="75" height="75" fill="#fde68a" stroke="#283593" stroke-width="2"/>
    <g font-family="Arial,sans-serif" font-size="17" fill="#172033" text-anchor="middle"><text x="127" y="112">a²</text><text x="237" y="112">ab</text><text x="127" y="222">ab</text><text x="237" y="222">b²</text><text x="165" y="20">a + b</text><text x="165" y="280">a + b</text></g>
    <g stroke="#283593" stroke-width="2"><path d="M55 28V35 M200 28V35 M275 28V35 M55 255V263 M200 255V263 M275 255V263"/></g>
  </svg>
  <figcaption>Figur 2.3.1. Arealet av hele kvadratet er summen av de fire delarealene.</figcaption>
</figure>

Dermed får vi første kvadratsetning: \((a+b)^2=a^2+ab+ab+b^2=a^2+2ab+b^2\). Bytter vi pluss til minus, blir midterleddene negative, og vi får den andre kvadratsetningen. Når vi trekker et kvadrat med side \(b\) fra et kvadrat med side \(a\), får vi konjugatsetningen: differansen av to kvadrater er produktet \((a+b)(a-b)\).

### Visuelt bevis på andre kvadratsetning og konjugatsetningen

For den andre kvadratsetningen deler vi et kvadrat med side \(a\) opp i et indre kvadrat med side \(a-b\), to rektangler med areal \(b(a-b)\) og et lite kvadrat med areal \(b^2\). Derfor er
\[
a^2=(a-b)^2+2b(a-b)+b^2.
\]
Når vi forenkler, får vi \((a-b)^2=a^2-2ab+b^2\).

<figure>
  <svg viewBox="0 0 360 270" role="img" aria-label="Et stort kvadrat med side a delt i et indre kvadrat med side a minus b, to rektangler med bredde b og et lite kvadrat med areal b i andre.">
    <rect x="55" y="30" width="220" height="220" fill="#eef2ff" stroke="#283593" stroke-width="3"/>
    <rect x="55" y="30" width="165" height="165" fill="#c7d2fe" stroke="#283593" stroke-width="2"/>
    <rect x="220" y="30" width="55" height="165" fill="#bfdbfe" stroke="#283593" stroke-width="2"/>
    <rect x="55" y="195" width="165" height="55" fill="#bfdbfe" stroke="#283593" stroke-width="2"/>
    <rect x="220" y="195" width="55" height="55" fill="#fde68a" stroke="#283593" stroke-width="2"/>
    <g font-family="Arial,sans-serif" font-size="14" fill="#172033" text-anchor="middle"><text x="137" y="112">(a−b)²</text><text x="247" y="112">b(a−b)</text><text x="137" y="225">b(a−b)</text><text x="247" y="225">b²</text><text x="165" y="20">a</text><text x="165" y="266">a</text></g>
  </svg>
  <figcaption>Figur 2.3.2. Det store arealet er summen av de fire delarealene.</figcaption>
</figure>

Konjugatsetningen kan forstås som arealet av et stort kvadrat med side \(a\), der et mindre kvadrat med side \(b\) er tatt bort. Restarealet kan omformes til et rektangel med sidene \(a-b\) og \(a+b\). Derfor er
\[
a^2-b^2=(a-b)(a+b).
\]

<figure>
  <svg viewBox="0 0 360 180" role="img" aria-label="Et kvadrat med areal a i andre minus et mindre kvadrat med areal b i andre sammenlignes med et rektangel med sidene a minus b og a pluss b.">
    <rect x="25" y="25" width="110" height="110" fill="#c7d2fe" stroke="#283593" stroke-width="2"/>
    <rect x="25" y="25" width="55" height="55" fill="#fde68a" stroke="#283593" stroke-width="2"/>
    <rect x="175" y="45" width="145" height="70" fill="#bfdbfe" stroke="#283593" stroke-width="2"/>
    <g font-family="Arial,sans-serif" font-size="14" fill="#172033" text-anchor="middle"><text x="80" y="105">a²−b²</text><text x="52" y="57">b²</text><text x="247" y="85">(a−b)(a+b)</text></g>
    <path d="M145 80H165 M159 74L165 80L159 86" stroke="currentColor" stroke-width="2" fill="none"/>
  </svg>
  <figcaption>Figur 2.3.3. Arealet som står igjen, kan skrives som differansen av kvadrater eller som et rektangelareal.</figcaption>
</figure>

### Hvorfor kommer det et midterledd?

Se på \((x+3)^2\). Det betyr \((x+3)(x+3)\), ikke bare at hvert ledd opphøyes i andre.

\[
\begin{aligned}
(x+3)^2&=(x+3)(x+3)\\
&=x^2+3x+3x+9\\
&=x^2+6x+9
\end{aligned}
\]

Midterleddet kommer fra de to produktene \(3x\) og \(3x\).

!!! example "Eksempel 2.3.1 – Bruk første kvadratsetning"

    Utvid \((2x+5)^2\).

    Her er \(a=2x\) og \(b=5\).

    \[
    (a+b)^2=a^2+2ab+b^2
    \]

    Sett inn:

    \[
    (2x)^2+2\cdot2x\cdot5+5^2
    \]

    Regn ut hvert ledd:

    \[
    4x^2+20x+25
    \]

    **Svar:**

    \[
    \underline{\underline{4x^2+20x+25}}
    \]

!!! example "Eksempel 2.3.2 – Bruk konjugatsetningen"

    Regn ut

    \[
    (3x+4)(3x-4).
    \]

    Dette er konjugatsetningen med \(a=3x\) og \(b=4\):

    \[
    (3x)^2-4^2=9x^2-16.
    \]

    **Svar:**

    \[
    \underline{\underline{9x^2-16}}
    \]

!!! question "Oppgave 2.3.1 – Kvadratsetningene"

    Regn ut og forenkle.

    a) \((x+4)^2\)

    b) \((x-6)^2\)

    c) \((2x+3)^2\)

    d) \((3x-2)^2\)

    e) \((x+7)(x-7)\)

    f) \((5a+2)(5a-2)\)
