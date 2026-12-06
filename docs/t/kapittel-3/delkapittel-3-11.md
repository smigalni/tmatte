<a id="delkapittel-3-11"></a>

## 3.11 Målrettet trening: definisjonsmengde, parameter og funksjonsuttrykk

Oppgavene samler flere sentrale ferdigheter. Vis framgangsmåte, og kontroller svarene ved å sette dem inn i de opprinnelige opplysningene.

!!! question "Oppgave 3.11.1 – Definisjonsmengde og verdimengde"

    En funksjon er gitt ved

    \\
    f(x)=-(x-2)^2+7.
    \\

    a) Bestem definisjonsmengden.

    b) Bestem verdimengden.

    c) Forklar hvordan du kan lese verdimengden fra grafen.

??? note "Fasit – oppgave 3.11.1"

    Funksjonen er et polynom og er derfor definert for alle reelle tall.

    \\
    D_f=\\mathbb R.
    \\

    Siden kvadratet alltid er større enn eller lik null, er \\(-(x-2)^2\\) alltid mindre enn eller lik null. Funksjonen har derfor en største verdi på 7, når \\(x=2\\).

    \\
    V_f=(-\\infty,7].
    \\

    **Svar:** Definisjonsmengden er \\(\\mathbb R\\), og verdimengden er \\( (-\\infty,7]\\).

!!! question "Oppgave 3.11.2 – Finn funksjonsuttrykket fra grafopplysninger"

    Grafen til en andregradsfunksjon har bunnpunkt \\((1,-4)\\) og går gjennom \\((3,4)\\).

    a) Skriv funksjonen på ekstremalform.

    b) Bestem funksjonsuttrykket.

    c) Skriv svaret på standardform.

??? note "Fasit – oppgave 3.11.2"

    Når bunnpunktet er \\((1,-4)\\), er funksjonen på ekstremalform

    \\
    f(x)=a(x-1)^2-4.
    \\

    Grafen går gjennom \\((3,4)\\). Dermed er \\(f(3)=4\\):

    \\
    4=a(3-1)^2-4
    \\
    8=4a
    \\
    a=2.
    \\

    Funksjonen er derfor

    \\
    f(x)=2(x-1)^2-4.
    \\

    Utvidelse gir standardformen

    \\
    f(x)=2x^2-4x-2.
    \\

    **Svar:** \\(f(x)=2(x-1)^2-4=2x^2-4x-2\\).

!!! question "Oppgave 3.11.3 – Parameter og nøyaktig én løsning"

    a) Finn verdiene av \\(b\\) som gjør at likningen

    \\
    2x^2+bx+8=0
    \\

    har nøyaktig én reell løsning.

    b) Undersøk også \\(-2x^2+bx+5=0\\). Finnes det en reell verdi av \\(b\\) som gir nøyaktig én reell løsning? Begrunn med diskriminanten.

??? note "Fasit – oppgave 3.11.3"

    En andregradslikning har nøyaktig én reell løsning når diskriminanten er lik null.

    **a)**

    \\
    D=b^2-4\\cdot2\\cdot8=b^2-64.
    \\

    Vi setter diskriminanten lik null:

    \\
    b^2-64=0
    \\
    b^2=64
    \\
    b=\\pm8.
    \\

    **b)**

    \\
    D=b^2-4\\cdot(-2)\\cdot5=b^2+40.
    \\

    Siden \\(b^2\\geq0\\) for alle reelle verdier av \\(b\\), er diskriminanten alltid større enn null. Den kan derfor ikke bli null.

    **Svar:** I a) er \\(b=-8\\) eller \\(b=8\\). I b) finnes det ingen reell verdi av \\(b\\) som gir nøyaktig én reell løsning.

!!! question "Oppgave 3.11.4 – Bevis y-verdien til ekstremalpunktet"

    Gitt

    \\
    f(x)=ax^2+bx+c,\\qquad a\\ne0.
    \\

    Vis ved å sette ekstremalpunktets x-koordinat inn i funksjonen at y-verdien er

    \\
    y_E=c-\\frac{b^2}{4a}.
    \\

??? note "Fasit – oppgave 3.11.4"

    Ekstremalpunktets x-koordinat er

    \\
    x_E=-\\frac{b}{2a}.
    \\

    Vi setter dette inn i funksjonsuttrykket:

    \\
    y_E=a\\left(-\\frac{b}{2a}\\right)^2
    +b\\left(-\\frac{b}{2a}\\right)+c.
    \\

    Forenkling gir

    \\
    y_E=\\frac{b^2}{4a}-\\frac{b^2}{2a}+c
    =c-\\frac{b^2}{4a}.
    \\

    **Svar:** \\(y_E=c-\\frac{b^2}{4a}\\).

!!! question "Oppgave 3.11.5 – Bestem parametere i en tredjegradsfunksjon"

    En funksjon er gitt ved

    \\
    f(x)=2x^3-bx+d.
    \\

    Grafen går gjennom punktene \\((1,3)\\) og \\((2,10)\\).

    Bestem \\(b\\) og \\(d\\). Vis hvordan du lager og løser et likningssystem.

??? note "Fasit – oppgave 3.11.5"

    Siden grafen går gjennom \\((1,3)\\), er \\(f(1)=3\\):

    \\
    2-b+d=3
    \\
    d-b=1.
    \\

    Siden grafen også går gjennom \\((2,10)\\), er \\(f(2)=10\\):

    \\
    16-2b+d=10
    \\
    d-2b=-6.
    \\

    Vi får likningssystemet

    \\
    \\begin{cases}
    d-b=1\\
    d-2b=-6
    \\end{cases}
    \\

    Trekker vi den andre likningen fra den første, får vi \\(b=7\\). Da blir \\(d-7=1\\), altså \\(d=8\\).

    **Kontroll:** \\(f(1)=2-7+8=3\\) og \\(f(2)=16-14+8=10\\).

    **Svar:** \\(b=7\\) og \\(d=8\\).

!!! question "Oppgave 3.11.6 – Parameter og stigningstall mellom to punkter"

    Gitt funksjonen

    \\
    f(x)=x^2+bx-7,
    \\

    der \\(b\\) er en ukjent konstant.

    En rett linje skjærer grafen til \\(f\\) når \\(x=-4\\) og \\(x=2\\). Stigningstallet til linjen er 4.

    Bestem verdien av \\(b\\). Vis framgangsmåten.

??? note "Fasit – oppgave 3.11.6"

    Linjen går gjennom punktene \\((-4,f(-4))\\) og \\((2,f(2))\\). Vi bruker stigningstallet mellom disse punktene:

    \\
    4=\\frac{f(2)-f(-4)}{2-(-4)}.
    \\

    Først finner vi funksjonsverdiene:

    \\
    f(2)=2^2+2b-7=2b-3,
    \\
    f(-4)=(-4)^2-4b-7=9-4b.
    \\

    Setter vi dette inn, får vi

    \\
    4=\\frac{(2b-3)-(9-4b)}{6}
    =\\frac{6b-12}{6}=b-2.
    \\

    Dermed er \\(b=6\\).

    **Kontroll:** Når \\(b=6\\), er \\(f(2)=9\\) og \\(f(-4)=-15\\). Stigningstallet blir

    \\
    \\frac{9-(-15)}{2-(-4)}=\\frac{24}{6}=4.
    \\

    **Svar:** \\(b=6\\).

    Linjen gjennom to punkter på grafen kalles en sekant. Her bruker vi gjennomsnittlig vekstfart mellom punktene, ikke den deriverte.

!!! question "Oppgave 3.11.7 – Bestem parameteren i en tredjegradsfunksjon"

    En funksjon er gitt ved

    \\
    f(x)=x^3+ax^2-a^2,
    \\

    der \\(a\\) er en ukjent konstant.

    Grafen går gjennom punktet \\((2,4)\\).

    Bestem alle mulige verdier av \\(a\\). Vis framgangsmåten.

??? note "Fasit – oppgave 3.11.7"

    Siden grafen går gjennom \\((2,4)\\), må \\(f(2)=4\\).

    Setter vi \\(x=2\\) inn i funksjonsuttrykket, får vi

    \\
    2^3+a\\cdot2^2-a^2=4.
    \\

    Forenkling gir

    \\
    8+4a-a^2=4
    \\
    a^2-4a-4=0.
    \\

    Vi bruker abc-formelen:

    \\
    a=\\frac{4\\pm\\sqrt{(-4)^2-4\\cdot1\\cdot(-4)}}{2}
    =\\frac{4\\pm\\sqrt{32}}{2}
    =2\\pm2\\sqrt{2}.
    \\

    **Svar:** \\(a=2+2\\sqrt{2}\\) eller \\(a=2-2\\sqrt{2}\\).
