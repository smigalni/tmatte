<a id="fasit"></a>

## Fasit

Prøv oppgavene først. Bruk fasiten til å kontrollere svarene etterpå. På oppgaver der du skal forklare eller begrunne, kan andre formuleringer også være riktige dersom matematikken er korrekt.

??? note "Fasit – oppgave 1.1.1"

    a) \(\mathbb N\)

    b) \(\mathbb Z\)

    c) \(\mathbb Q\)

    d) \(\mathbb R\)

    e) \(\mathbb N_0\)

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
