# Tillegg til tentamenstrening – Elev 5

**T-matte 1T · 90 minutter**

Dette er et tillegg til `tentamen-kap1-3-elev.md`. Oppgavene 3.3.1 og 3.3.2 er nye. De øvrige oppgavene hentes fra hovedheftet og skal ikke kopieres hit.

!!! question "Oppgave 3.3.1 – Skjæringspunkt mellom en parabel og en rett linje"

    Vi har funksjonene

    \[
    f(x)=x^2-4 \qquad\text{og}\qquad g(x)=2x-4.
    \]

    a) Tegn begge grafene i samme koordinatsystem. Bruk samme målestokk på x- og y-aksen.

    b) Les av omtrent hvor grafene skjærer hverandre.

    c) Finn skjæringspunktene nøyaktig ved å løse likningen

    \[
    f(x)=g(x).
    \]

    d) Faktoriser uttrykket du får. Forklar hvorfor løsningene av likningen gir x-koordinatene til skjæringspunktene.

    e) Finn koordinatene til begge skjæringspunktene.

!!! question "Oppgave 3.3.2 – Finn et nullpunkt med Python"

    Vi vil finne et intervall som inneholder et nullpunkt til funksjonen

    \[
    f(x)=x^3-4x^2+2.
    \]

    Programmet nedenfor undersøker funksjonsverdiene i små steg:

    ~~~python
    def f(x):
        return x**3 - 4*x**2 + 2

    a = -1
    while f(a) * f(a+0.01) > 0:
        a = a + 0.01

    print(a, a+0.01)
    ~~~

    a) Hva undersøker programmet i hver runde av løkka?

    b) Hvorfor fortsetter løkka så lenge produktet er positivt?

    c) Kjør programmet. Hvilket intervall får du?

    d) Endre startverdien til `a = 0`. Kjør programmet på nytt. Hvilket nullpunkt finner du nå?

    e) Endre startverdien til `a = 3`. Kjør programmet på nytt. Hvilket nullpunkt finner du nå?

    f) Forklar hvorfor programmet finner et intervall rundt et nullpunkt, men ikke nødvendigvis det eksakte nullpunktet.

    **Husk:** Steglengden er 0,01. Programmet finner den første fortegnendringen etter startverdien. Det finner ikke automatisk alle nullpunktene.
