# Website BSV Middelveen

De website van Buurt- en Speeltuinvereniging Middelveen in Zuidwolde.

Elke wijziging op de branch `main` staat binnen een paar minuten live. Gaat er iets mis, dan kun je een wijziging altijd terugdraaien via de geschiedenis van het bestand.

## Veelvoorkomende wijzigingen

Je kunt alles in de browser doen: open het bestand op GitHub, klik op het potloodje (Edit), pas aan en klik op **Commit changes**.

### Een activiteit toevoegen of aanpassen

Bestand: [`src/_data/agenda.yml`](src/_data/agenda.yml)

Kopieer een bestaand blok en pas het aan. Activiteiten die geweest zijn verdwijnen vanzelf van de site. Let op dat de spaties vooraan gelijk blijven.

```yaml
- datum: 2027-03-29
  titel: Paaseieren zoeken
  voor: leden          # iedereen of leden
  tijd: "10:00 - 12:00" # optioneel
  icoon: egg
```

### Een nieuwsbericht plaatsen

Map: [`src/nieuws/`](src/nieuws/)

Klik op **Add file → Create new file** en noem het bestand `jaar-maand-dag-korte-titel.md`, bijvoorbeeld `2027-03-30-paaseieren-gezocht.md`. Begin het bestand zo:

```markdown
---
title: Paaseieren gezocht!
samenvatting: Eén of twee zinnen die op de homepagina verschijnen.
date: 2027-03-30
---

Hier komt de tekst van het bericht.
```

### Bestuur, contactgegevens, doneerlink

- Bestuur: [`src/_data/bestuur.yml`](src/_data/bestuur.yml)
- Mailadres, Facebook-link, adres, doneerlink: [`src/_data/site.yml`](src/_data/site.yml)
- Met dank aan: [`src/_data/dank.yml`](src/_data/dank.yml)

## Technisch

- Gebouwd met [Eleventy](https://www.11ty.dev/); de workflow in `.github/workflows/pages.yml` bouwt en publiceert de site op GitHub Pages.
- Geen cookies of trackers. Lettertypes (Jost, Caveat Brush) staan lokaal in `src/assets/fonts`. Iconen komen van [Lucide](https://lucide.dev) (ISC-licentie).
- Lokaal bekijken: `npm install` en daarna `npm start`.

### Live zetten op bsvmiddelveen.nl

1. In de repo: Settings → Pages → Custom domain: `bsvmiddelveen.nl`
2. In de workflow `PATH_PREFIX` veranderen in `/`
3. DNS bij Plus Automatisering (Cloudflare): het A-record voor `bsvmiddelveen.nl` vervangen door de vier GitHub-adressen (185.199.108.153 t/m 185.199.111.153) en `www` als CNAME naar `bsv-middelveen.github.io`, allemaal "DNS only". Records voor mail niet aanraken.
4. Na een uur: Enforce HTTPS aanzetten.
