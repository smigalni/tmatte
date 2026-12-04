# T-matte – steg for steg

Digital pensumbok for matematikk 1T, bygget med Zensical.

## Felles bokstandard

Bokstruktur, fasit, kapittelavslutning, høyre innholdsfortegnelse og programmeringsregler følger den autoritative [felles standarden i MathPlatform](https://github.com/smigalni/math-platform/blob/feature/visualization-system-standards/docs/standards/book-structure.md). Lokale arbeidsregler ligger i [AGENTS.md](AGENTS.md).

Alle kapitler avsluttes i rekkefølgen: blandede oppgaver, kapittelprøve, forberedelse til muntlig og formeloversikt. Formeloversikten er siste del. Programmeringsdelkapitlet heter bare «Programmering» og bruker kode på matematiske problemer fra hele kapittelet.

## Lokal forhåndsvisning (Windows / PowerShell)

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install zensical
zensical serve
```

Åpne deretter http://localhost:8000 i nettleseren.

## Innhold

- `docs/index.md`: startsiden
- `docs/t/kapittel-1/`: tall
- `docs/t/kapittel-2/`: algebra
- `docs/t/kapittel-3/`: funksjoner
- `zensical.toml`: navigasjon og oppsett

## Kontroll før levering

GitHub Actions kjører automatisk bokkvalitetskontroll og Zensical-bygg ved push. Kontroller i tillegg den ferdigbygde siden visuelt, særlig navigasjon, høyre innholdsfortegnelse, matematikk og utskrift. En grønn CI-kontroll erstatter ikke visuell kontroll.
