<a id="delkapittel-1-7"></a>

## 1.7 Programmering med løkker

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
