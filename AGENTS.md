# Arbeidsregler for T-matte

Disse reglene gjelder for dette bok-repoet og skal brukes automatisk på tvers av samtaler.

## Arbeidsflyt
- Arbeid på den branchen brukeren har angitt. For T-matte skal du bruke branchen brukeren har angitt; bruk main bare når ingen annen branch er valgt.
- Les denne filen og den felles standarden i [MathPlatform: bokstruktur og fasit](https://github.com/smigalni/math-platform/blob/feature/visualization-system-standards/docs/standards/book-structure.md) før bokarbeid. Les også relevante felles standarder for pedagogikk, design og kvalitet. Ikke be brukeren gjenta etablerte valg.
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
- Kontroller matematisk korrekthet, fortegn, parenteser, definisjonsmengder og samsvar mellom oppgaver og svar. Fasitplassering og fasitstruktur styres utelukkende av den felles standarden i MathPlatform.
- Følg Zensical-konfigurasjonen og eksisterende navigasjon. Ikke finn opp en ny stil for hver side.

## Obligatorisk standard for oppgaver og figurer

- Deloppgaver a), b), c) osv. skal alltid stå på hver sin linje i elevtekst, fasit og løsningsforslag. Ikke legg inn ekstra punktmarkør foran bokstavene.
- Oppgavetekst, deloppgaver og tilhørende svar skal ha tydelig vertikal struktur. Formel eller figur skal stå visuelt sammen med deloppgaven den hører til.
- Alle koordinatsystemer skal ha tydelige pilspisser på aksene og etikettene x og y. Tallinjer skal vise retning med pilspisser og ha relevant variabelnavn.
- Figurer skal ha korrekt skala, lesbare akseverdier, tydelige markeringer og matematisk riktig kurve/geometri. Ikke lever en skisse som mangler nødvendige akseetiketter eller retning.
- Boka skal ha én integrert kapittelstruktur. Ikke lag separate elev- og lærerhefter.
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

## Obligatorisk kapittel- og navigasjonsstruktur – samme prinsipp som R-matte

- Navigasjonen i T-matte skal følge samme hierarki og brukerlogikk som R-matte: **Hjem → fag → kapitteloversikt → delkapittel/tema**.
- Hvert kapittel skal ha sin egen mappe under `docs/t/`, for eksempel `docs/t/kapittel-1/`.
- Hver kapittelmappe skal inneholde en `index.md` med kapitteltittel, læringsmål, kort introduksjon og lenker til delkapitlene.
- Hvert delkapittel skal være en egen Markdown-fil med kapittelnummer i overskriften, for eksempel `delkapittel-1-1.md` med overskriften `1.1`.
- Fasit, kapitteloppsummering, prøveforberedelse og andre egne ressurser skal følge felles bokstrukturstandard i MathPlatform.
- Zensical-navigasjonen skal vise kapitteloversikten og alle delkapitlene som faktiske undersider i riktig rekkefølge. Ikke bruk ankerlenker eller flere menypunkter som peker til samme fil.
- Ikke gå tilbake til én stor Markdown-fil per kapittel. Ikke opprett en monolittisk kapittelside som inneholder alle delkapitlene.
- Ved flytting eller oppdeling skal eksisterende teori, eksempler, oppgaver, fasiter, figurer, oppgavenumre og ID-er bevares. Flytt innhold målrettet; ikke regenerer eller skriv om faginnhold som del av strukturarbeidet.
- Oppdater kapitteloversikter, forsiden, interne lenker og Zensical-navigasjonen samtidig. Kontroller at alle nav-stier peker til eksisterende filer.
- Ved review skal navigasjonen sammenlignes direkte med R-matte: hierarki, rekkefølge, synlige navn, aktiv side og enkel vei tilbake til kapitteloversikten.
- Avvik fra denne standarden må begrunnes og dokumenteres. T-matte skal ikke ha en tilfeldig eller separat navigasjonsstil.

## Pedagogiske regler – introdusering av symboler, begreper og notasjon

- Introduser aldri et nytt matematisk symbol, begrep, forkortelse eller notasjon uten å forklare hva det betyr første gang det brukes.
- Skriv alltid symbolnavn og betydning i ord, og vis minst ett konkret eksempel på hva symbolet representerer.
- Når symboler uttrykker en sammenheng mellom mengder eller objekter, skal sammenhengen visualiseres når det gir bedre forståelse (for eksempel mengder som sirkler inni hverandre), og forklares med ord. En figur skal ha forklarende bildetekst og alternativ tekst.
- Skill tydelig mellom definisjon, symbol og eksempel. Ikke anta at eleven kjenner standardnotasjon fra tidligere skoleår.
- Definer konvensjoner eksplisitt når flere varianter finnes. For naturlige tall bruker denne boka \\(\\mathbb N=\\{1,2,3,\\ldots\\}\\) (uten null). Ikke bruk \\(\\mathbb N_0\\) i denne boka; skriv null separat når det trengs.
- Når en ny notasjon brukes i oppgaver, skal den være forklart i teorien før eleven møter den i oppgavene.
- Ved faglig review skal vi lete aktivt etter uforklarte symboler, implisitte forkunnskaper og notasjon som brukes før den er introdusert.


## Bindende avslutning på alle kapitler og programmering

- Alle kapitler avsluttes med fire egne sider i denne faste rekkefølgen: **Blandede oppgaver → Kapittelprøve → Forberedelse til muntlig → Formeloversikt**.
- Blandede oppgaver skal hente stoff fra hele kapittelet og kreve at eleven velger metode selv.
- Kapittelprøven skal dekke kapittelets læringsmål og gi skriftlig prøvetrening.
- Muntlig forberedelse er obligatorisk. Den skal inneholde konkrete muntlige oppgaver, begreper eleven må kunne forklare, og kjennetegn på gode svar.
- Formeloversikten skal samle kapittelets regler, formler, definisjoner og nødvendige vilkår. Den skal være siste side i kapittelet.
- Ikke sett en egen oppsummeringsside eller andre ressurser mellom disse fire sidene. En kort oppsummering kan inngå i formeloversikten.
- Et programmeringsdelkapittel skal hete nøyaktig **Programmering**. Oppgavene skal bruke kode til å løse, undersøke eller kontrollere matematiske problemer fra hele det aktuelle kapittelet, ikke bare trene på programmeringssyntaks.
- Følg den felles standarden i MathPlatform dersom denne lokale instruksjonen og fellesstandarden skulle avvike.
