<a id="programmering"></a>

## Programmering

Programmering brukes som et matematisk verktøy for å undersøke problemstillinger fra hele kapittel 1: tallmengder, regning med fortegn og potenser, kvadratrøtter, primtallsfaktorisering og tallmønstre. Målet er å bruke kode til å beregne, utforske og kontrollere matematiske resultater.

### while-løkke

En \\(while\\)-løkke gjentar instruksjonene så lenge en betingelse er sann. Variabelen må endres slik at løkken etter hvert kan stoppe.

!!! example "Eksempel 1.7.1 – Summer de første heltallene"

    ```python
    n = 1
    sum = 0

    while n <= 5:
        sum = sum + n
        n = n + 1

    print(sum)
    ```

    Programmet beregner \\(1+2+3+4+5=15\\). Variabelen `sum` lagrer summen så langt.

### for-løkke

En \\(for\\)-løkke brukes når vi vet hvilke verdier vi skal gå gjennom.

!!! example "Eksempel 1.7.2 – Undersøk kvadrattall"

    ```python
    for n in range(1, 6):
        print(n, n**2)
    ```

    Programmet skriver ut tallene 1 til 5 sammen med kvadratene deres. Dette kan brukes til å undersøke sammenhengen mellom et tall og kvadratet.

## Oppgaver

!!! question "Oppgave 1.7.1 – Summer en tallrekke"

    Skriv et program som beregner summen \\(1+2+3+\\cdots+100\\).



    a) Bruk en \\(for\\)-løkke.


   

    b) Skriv programmet på nytt med en \\(while\\)-løkke.


   

    c) Kontroller svaret ved å bruke formelen for summen av de første positive heltallene.

??? note "Fasit – oppgave 1.7.1"

    **Svar:** \\(\\underline{\\underline{\\text{Svarene står i punktene over}}}\\)

    Begge programmene skal gi 5050. Kontroll:
    \\[
    \\frac{100\\cdot101}{2}=5050.
    \\]

    __Svar:__ \\(\\underline{\\underline{\\text{5050}}}\\)

!!! question "Oppgave 1.7.2 – Undersøk potenser"

    Skriv et program som skriver ut \\(2^1,2^2,\\ldots,2^{10}\\).



    a) Skriv ut både eksponenten og potensverdien.


   

    b) Endre programmet slik at det stopper når potensverdien blir større enn 500.


   

    c) Forklar hvordan du kan kontrollere at programmet følger potensregelen \\(2^m\\cdot2^n=2^{m+n}\\).

??? note "Fasit – oppgave 1.7.2"

    **Svar:** \\(\\underline{\\underline{\\text{Svarene står i punktene over}}}\\)

    En mulig løsning:

    ```python
    for n in range(1, 11):
        print(n, 2**n)
    ```

    For del b kan en `while`-løkke starte med `n = 1` og øke eksponenten så lenge `2**n <= 500`. Verdiene for del a er 2, 4, 8, 16, 32, 64, 128, 256, 512 og 1024.

    __Svar:__ \\(\\underline{\\underline{\\text{2, 4, 8, 16, 32, 64, 128, 256, 512, 1024}}}\\)

!!! question "Oppgave 1.7.3 – Primtallsfaktorisering"

    Skriv et program som finner primtallsfaktorene til et positivt heltall.



    a) Test programmet på 360.


   

    b) Skriv faktorene som en liste.


   

    c) Forklar hvorfor du kan stoppe når prøvedivisoren er større enn kvadratroten av tallet som står igjen.

??? note "Fasit – oppgave 1.7.3"

    **Svar:** \\(\\underline{\\underline{\\text{Svarene står i punktene over}}}\\)

    En mulig løsning:

    ```python
    tall = 360
    faktor = 2
    faktorer = []

    while faktor * faktor <= tall:
        while tall % faktor == 0:
            faktorer.append(faktor)
            tall = tall // faktor
        faktor = faktor + 1

    if tall > 1:
        faktorer.append(tall)

    print(faktorer)
    ```

    Utskriften blir `[2, 2, 2, 3, 3, 5]`, altså \\(360=2^3\\cdot3^2\\cdot5\\). Hvis det gjenstår en faktor større enn 1 etter prøving opp til kvadratroten, må den være prim.

    __Svar:__ \\(\\underline{\\underline{360=2^3\\cdot3^2\\cdot5}}\\).

!!! question "Oppgave 1.7.4 – Tallfølge og figurtall"

    En tallfølge starter med 4 og øker med 3 for hvert ledd.



    a) Skriv et program som lager de 20 første leddene.


   

    b) La programmet summere leddene.


   

    c) Sammenlign programresultatet med formelen for en aritmetisk følge.


   

    d) Forklar hvordan samme framgangsmåte kan brukes til å undersøke antall elementer i et figurtall.

??? note "Fasit – oppgave 1.7.4"

    **Svar:** \\(\\underline{\\underline{\\text{Svarene står i punktene over}}}\\)

    Ledd nummer \\(n\\) er \\(a_n=4+3(n-1)=3n+1\\). De 20 leddene summerer til
    \\[
    S_{20}=\\frac{20}{2}(4+61)=650.
    \\]
    Programmet skal derfor skrive ut summen 650.

    __Svar:__ \\(\\underline{\\underline{\\text{650}}}\\).

!!! question "Oppgave 1.7.5 – Kvadratrøtter og kontroll"

    Skriv et program som finner alle heltall \\(n\\) fra 1 til 100 der \\(500<n^2<800\\).



    a) Skriv programmet.


   

    b) Bruk resultatet til å avgrense hvilke heltall som ligger mellom \\(\\sqrt{500}\\) og \\(\\sqrt{800}\\).


   

    c) Forklar hvorfor programmet kan kontrollere en påstand, men ikke er en erstatning for en matematisk begrunnelse.

??? note "Fasit – oppgave 1.7.5"

    **Svar:** \\(\\underline{\\underline{\\text{Svarene står i punktene over}}}\\)

    En mulig løsning:

    ```python
    for n in range(1, 101):
        if 500 < n**2 < 800:
            print(n)
    ```

    Programmet skriver ut 23, 24, 25, 26, 27 og 28. Dermed er de hele tallene mellom \\(\\sqrt{500}\\) og \\(\\sqrt{800}\\) 23, 24, 25, 26, 27 og 28.\n\n    __Svar:__ \\(\\underline{\\underline{\\text{23, 24, 25, 26, 27, 28}}}\\)
