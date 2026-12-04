# Arbeidsregler for T-matte

Disse reglene gjelder for dette bok-repoet og skal brukes automatisk på tvers av samtaler.

## Arbeidsflyt
- Arbeid på den branchen brukeren har angitt. For T-matte skal du bruke branchen brukeren har angitt; bruk main bare når ingen annen branch er valgt.
- Les denne filen og den felles standarden før endringer. Ikke be brukeren gjenta etablerte valg.
- Bevar eksisterende struktur, nummerering, navigasjon og innhold som ikke er del av oppgaven.
- Kontroller at endringer er lagret på riktig branch, og oppgi hvilke tester og bygg som faktisk ble kjørt.
- Ikke si at en side er ferdig bare fordi teksten er skrevet.

## Design og matematisk formatering

- Intervallnotasjon i T-matte: Åpent intervall skrives `\langle a,b\rangle`, aldri `]a,b[` eller annen vendt klammeparentesnotasjon. Halvåpne intervaller skrives `[a,b\rangle` når venstre endepunkt er med og høyre er åpent, og `\langle a,b]` når venstre er åpent og høyre er med. Lukket intervall skrives `[a,b]`. Uendelighetsendepunkter er alltid åpne.
- Gjenbruk stilen som allerede finnes i T-matte og sammenlign med nærmeste ferdige side før du redigerer.
- Bruk tydelig visuell forskjell mellom eksempel og oppgave: turkise eksempelbokser, blå regel-/formelbokser og lilla oppgavebokser der dette er prosjektets etablerte mønster.
- Gjennomarbeidede eksempler skal stå i eksempelbokser, ikke som løs tekst under en vanlig Eksempel-overskrift.
- Bruk korrekt MathJax, vis mellomregning trinnvis og ikke hopp over viktige steg for elever.
- Endelige svar skal dobbeltunderstrekes med MathJax når dette er standarden på siden.
- Behold oppgavenivåer, nummerering og kapittelstruktur. Ikke lag nye kategorier uten at brukeren ber om det.
- Kontroller fasit, fortegn, parenteser, definisjonsmengder og samsvar mellom oppgaver og svar.
- Følg Zensical-konfigurasjonen og eksisterende navigasjon. Ikke finn opp en ny stil for hver side.

## Obligatorisk standard for oppgaver og figurer

- Deloppgaver a), b), c) osv. skal alltid stå på hver sin linje i elevtekst, fasit og løsningsforslag. Ikke legg inn ekstra punktmarkør foran bokstavene.
- Oppgavetekst, deloppgaver og tilhørende svar skal ha tydelig vertikal struktur. Formel eller figur skal stå visuelt sammen med deloppgaven den hører til.
- Alle koordinatsystemer skal ha tydelige pilspisser på aksene og etikettene x og y. Tallinjer skal vise retning med pilspisser og ha relevant variabelnavn.
- Figurer skal ha korrekt skala, lesbare akseverdier, tydelige markeringer og matematisk riktig kurve/geometri. Ikke lever en skisse som mangler nødvendige akseetiketter eller retning.
- Boka skal ha én integrert kapittelstruktur. Ikke lag separate elev- og lærerhefter.
- Oppgaver og fasit skal stå i samme kapittelflyt: oppgaven i en tydelig oppgaveboks og fasiten i en tilhørende, skjult fasitboks rett etter oppgaven eller i en konsekvent fasitdel.
- Kapittelstrukturen skal følge R1-boka: en oversiktlig kapittelinngang med læringsmål og tydelig inndeling i delkapitler/temaer. Hvert delkapittel skal ha teori, regler, gjennomarbeidede eksempler, oppgaver og fasit der det er naturlig.
- Trykk/PDF skal være lesbar og ha samme faglige innhold som nettversjonen. Kontroller sideskift, figurer og fasitvisning i utskrift.
- Disse kravene skal kontrolleres automatisk der det er mulig, og deretter visuelt i nettvisning og utskrift. En grønn CI-kontroll erstatter ikke visuell kontroll.

## Felles kvalitetskontroll på tvers av bøker
- Den delte standarden og sjekkeren dokumenteres i https://github.com/smigalni/matte/blob/main/BOOK_QUALITY.md.
- Bokspesifikke innstillinger ligger i .book-quality.toml. Ikke kopier selve kontrollprogrammet hit.
- GitHub Actions kjører automatisk kontroll av endrede Markdown-filer ved push og pull request.
- Den automatiske kontrollen er et ekstra sikkerhetslag. Den erstatter ikke faglig kontroll, Zensical-bygg eller visuell kontroll av siden.
- Hvis en regel ikke passer T-matte, juster .book-quality.toml eksplisitt og begrunn unntaket; ikke ignorer regelen i den enkelte chat.

## Ekstra regler for integrert kapittelbok

- Sett alltid inn en tom linje rett etter overskriften på hver admonition-boks før innholdet begynner.
- Sett inn en tom linje før hver deloppgave a), b), c) osv. Deloppgaver skal være egne avsnitt, aldri flere på samme linje.
- MathJax skal bruke én vanlig omvendt skråstrek per avgrenser og kommando. Ikke lim inn dobbelt-escapede sekvenser.
- Når en oppgave legges til, skal oppgavebanken kontrolleres for identiske eller nesten identiske oppgaver.
- Figurenes bildetekster skal bruke riktig kapittel-/delkapittelnummer. Alle figurer skal ha alternativ tekst/ARIA-beskrivelse. Bildeteksten skal ikke røpe metoden eller svaret.
- Før levering skal oppgave-ID-er, fasit-ID-er, figurreferanser og grafnøkler kontrolleres mot kapittelets faktiske innhold.
## Obligatorisk kontroll før levering
1. Sammenlign design med en eksisterende ferdig side.
2. Kontroller matematikk, fasit, nummerering, lenker og bokser.
3. Kjør relevante tester og Zensical-bygg hvis miljøet er tilgjengelig.
4. Kontroller branch og endrede filer.
5. Si tydelig fra hvis bygg eller visuell kontroll ikke ble utført.

## Felles navigasjonsstandard – samme prinsipp som R-matte

- Navigasjonen i T-matte skal følge samme hierarki og brukerlogikk som R-matte: **Hjem → fag → kapittel → delkapittel/tema**.
- Kapitler og delkapitler skal vises i en tydelig, logisk rekkefølge. Bruk samme nummererings- og navngivningsprinsipp på tvers av bøkene.
- Et navigasjonspunkt i Zensical skal alltid peke til en faktisk Markdown-fil. Ikke bruk `#anker` som mål i venstremenyen.
- Når et kapittel er samlet i én Markdown-fil, skal delkapitlene foreløpig navigeres via sidens innholdsfortegnelse og interne lenker. Ikke lag falske undermenypunkter som alle peker til samme side.
- Hvis vi vil ha egne delkapittelpunkt i venstremenyen, skal kapittelet først deles i separate Markdown-filer per delkapittel. Flytt innhold målrettet og bevar oppgaver, eksempler, fasiter, figurer og eksisterende ID-er.
- Ikke splitt eller flytt kapittelinnhold bare for å endre navigasjonen uten at dette er en eksplisitt del av oppgaven. Før og etter en slik endring skal Git-diff kontrolleres for å sikre at faginnholdet er bevart.
- Ved review skal navigasjonen sammenlignes direkte med R-matte: hierarki, rekkefølge, synlige navn, aktiv side og enkel vei tilbake til kapitteloversikten.
- Unntak fra denne standarden må begrunnes og dokumenteres; T-matte skal ikke få en tilfeldig, separat navigasjonsstil.

## Pedagogiske regler – introdusering av symboler, begreper og notasjon

- Introduser aldri et nytt matematisk symbol, begrep, forkortelse eller notasjon uten å forklare hva det betyr første gang det brukes.
- Skriv alltid symbolnavn og betydning i ord, og vis minst ett konkret eksempel på hva symbolet representerer.
- Når symboler uttrykker en sammenheng mellom mengder eller objekter, skal sammenhengen visualiseres når det gir bedre forståelse (for eksempel mengder som sirkler inni hverandre), og forklares med ord. En figur skal ha forklarende bildetekst og alternativ tekst.
- Skill tydelig mellom definisjon, symbol og eksempel. Ikke anta at eleven kjenner standardnotasjon fra tidligere skoleår.
- Definer konvensjoner eksplisitt når flere varianter finnes. For naturlige tall bruker denne boka \\(\\mathbb N=\\{1,2,3,\\ldots\\}\\) (uten null) og \\(\\mathbb N_0=\\{0,1,2,3,\\ldots\\}\\) (med null). Forklar forskjellen første gang begge er relevante.
- Når en ny notasjon brukes i oppgaver, skal den være forklart i teorien før eleven møter den i oppgavene.
- Ved faglig review skal vi lete aktivt etter uforklarte symboler, implisitte forkunnskaper og notasjon som brukes før den er introdusert.
