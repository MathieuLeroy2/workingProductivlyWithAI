---
marp: true
lang: nl
size: 16:9
paginate: true
theme: default
style: |
  section {
    background: #101f2a;
    color: #e7f0f3;
    font-family: system-ui, sans-serif;
    font-size: 34px;
    justify-content: center;
    padding: 68px 90px;
  }
  h1, h2 { color: #92edcd; line-height: 1.12; }
  h1 { font-size: 68px; }
  h2 { font-size: 55px; margin-bottom: 0.6em; }
  strong, a { color: #92edcd; }
  blockquote { color: #e7f0f3; border-left: 5px solid #92edcd; padding-left: 24px; }
  code { background: #233948; color: #e7f0f3; }
  pre { background: #233948 !important; color: #e7f0f3; padding: 20px; }
  pre code { background: transparent; }
  table { width: 100%; font-size: 29px; }
  table th, table td { background: #182c39 !important; border: 1px solid #52717c; }
  section::after { color: #b6cbd2; }
  li { margin: 0.2em 0; }
---

<!-- _paginate: false -->

# Doelgericht werken met AI

**Bouw één prompt die elke gemiste les omzet in een takenlijst en een agenda, en vang de fout van de AI voor je erop vertrouwt.**

<!-- Docent · Deze slides horen bij Ch1/leerpad.md (8 stappen). De les duurt vier uur met één pauze. Open vooraf startbestanden/miniVault/lesnotities.md, startbestanden/labo/lesnotities.md en startbestanden/oefenuitvoer.md. Kies of je groep met een toegelaten chatdienst of met de offline oefenroute werkt. Het draaiboek staat in Ch1/referentie/docentdraaiboek.md.

Open met de vraag: wie heeft al eens een AI-antwoord doorgestuurd zonder het na te lezen? Wat liep er mis? -->

---

<!-- _paginate: false -->

## Docent · zo zet je de les klaar

| Vooraf | Waar |
| --- | --- |
| Bron voor stap 1–7 | `Ch1/startbestanden/miniVault/lesnotities.md` |
| Bron voor de uitdaging | `Ch1/startbestanden/labo/lesnotities.md` |
| Antwoorden A, B en C | `Ch1/startbestanden/oefenuitvoer.md` |
| Draaiboek per slide | `Ch1/referentie/docentdraaiboek.md` |

Kies vooraf: **toegelaten chatdienst** of **offline oefenroute**.

**Vaste antwoorden:** B204 hoort bij het feedbackoverleg (woensdag 9 december 2026, 14.00–14.30 uur). De presentatiegegevens ontbreken.

<!-- Deze slide is voor de docent. Test de chatdienst vooraf met een fictieve vraag. Werkt die niet, kondig dan tijdig de offline route aan. -->

---

## Je hebt een les gemist

Een medestudent stuurt je deze notitie door. Vandaag haal je eruit:

| Wat wil je terugvinden? | Bestand |
| --- | --- |
| Wat je moet onthouden | `samenvatting.md` |
| Wat je moet doen en tegen wanneer | `To-do.md` |
| Wanneer en waar je ergens moet zijn | `agenda.md` |

**En je houdt er een prompt aan over:** `prompt.md`. Op het einde test je die op een notitie die je nog nooit zag.

<!-- Zet de uitdaging van stap 8 meteen in het vooruitzicht. Dat is de beloning: wie de prompt goed bouwt, verwerkt de tweede notitie in een kwartier. -->

---

## Open eerst de mini-vault

**Bestandsbeheerder → werkmap `miniVault` → Obsidian**

Kies **Open folder as vault** en open **lesnotities**.

<!-- Docent · Stap 1 van het leerpad. Wacht tot elke student de bron ziet. Ga bij technische problemen verder in een gewone teksteditor.

Verwacht · Iedereen ziet «Samenwerken aan een groepspresentatie». Lege zijbalk: de bovenliggende map is geopend. Bestand heet lesnotities.md.txt: toon de extensie en hernoem. -->

---

## Een vault is een map

| In Obsidian | In de bestandsbeheerder |
| --- | --- |
| Notitie `lesnotities` | Bestand `lesnotities.md` |
| Opgemaakte titel | Dezelfde titel met `#` ervoor |
| Nieuwe notitie | Nieuw bestand in dezelfde map |

<!-- Open de lesnotitie ook via de bestandsbeheerder. Laat studenten één kop aanwijzen in beide weergaven. -->

---

## Welke taak geef je aan AI?

| Taak | Zelf, AI met controle, of eerst een bron zoeken? |
| --- | --- |
| De notitie indelen in drie bestanden | ? |
| Het lokaal van het overleg vinden | ? |
| Het tijdstip van de presentatie invullen | ? |

<!-- Stap 2. Laat kort stemmen per rij. De indeling is AI-werk met controle. B204 vind je sneller zelf met Ctrl+F. De presentatie staat nergens in de bron: geen AI kan dat oplossen. -->

---

## Kijk vóór je iets verstuurt

1. Gebruik de in de les aangewezen chatdienst.
2. Plak alleen de fictieve tekst uit `lesnotities.md`.
3. Geen koppelingen, geen uploads, geen echte gegevens.

<!-- Docent · Wie de dienst niet kan gebruiken, leest antwoord A en B in oefenuitvoer.md. Dan wordt niets verzonden. -->

---

## Probeer een vage opdracht

> Vat deze les samen.

**Kun je met het antwoord je week plannen?**

<!-- Stap 3. Nieuw gesprek, prompt typen, notitie eronder plakken. Verwacht: één nette alinea, geen takenlijst, geen agenda. Laat het antwoord openstaan. -->

---

## Waarover moest de chat gokken?

- Voor wie is het resultaat?
- In welke vorm wil je het?
- Wat doe je met ontbrekende gegevens?

<!-- Laat studenten één keuze aanwijzen die de chat zelf maakte omdat de prompt die openliet. -->

---

## Bouw een precieze opdracht

| Onderdeel | Voor deze notitie |
| --- | --- |
| Doel en publiek | Een afwezige eerstejaars weet wat te onthouden, doen en plannen |
| Bron | Alleen de lesnotitie |
| Formaat | Drie Markdown-blokken met bestandsnaam |
| Criteria | Eén afvinkitem per taak · niets zelf invullen |

**Voorspel: hoeveel taken en hoeveel afspraken staan er in de bron?**

<!-- Stap 4. De volledige prompt staat in het leerpad. Een criterium is goed als je het achteraf in de uitvoer kunt nakijken. Laat de voorspelling opschrijven: die maakt de vergelijking spannender. -->

---

## Probeer de precieze opdracht

**Zelfde bron. Zelfde dienst. Nieuw gesprek.**

Klopte je voorspelling? Zoek één verschil met het eerste antwoord en de regel die het verklaart.

<!-- Verwacht · Drie aparte blokken met bestandsnamen. Ontbreekt er een, gebruik dan antwoord B als gezamenlijk hervatpunt. Moest een student bijsturen in de chat, dan gaat die bijsturing straks mee in prompt.md. -->

---

## Vind de fout

| Datum | Tijd | Afspraak | Plaats |
| --- | --- | --- | --- |
| Woensdag 9 december 2026 | 14.00–14.30 uur | Feedbackoverleg | B204 |
| Vrijdag 11 december 2026 | 16.00 uur | Definitieve presentatie | B204 |

**Eén rij stuurt je groep naar een lege zaal. Welke, en hoe bewijs je het?**

<!-- Stap 5. Dit is de agenda uit antwoord B. Geef 2 minuten, laat duo's de bronzin zoeken. Pas daarna bevestigen: B204 staat in de notitie alleen bij het feedbackoverleg. Over de presentatie zegt de bron niets. Een echt lokaal bij de verkeerde afspraak is de lastigste soort fout, omdat alles er geloofwaardig uitziet. -->

---

## Wat de bron echt zegt

| Bestand | Na controle |
| --- | --- |
| `samenvatting.md` | Rolverdeling, feedbackronde en versieafspraak |
| `To-do.md` | 3 taken · taak 3: **deadline niet vermeld** |
| `agenda.md` | Alleen het feedbackoverleg · presentatie: **niet vermeld** |

«Na het overleg» is een volgorde, geen datum.

<!-- Laat studenten hun eigen blokken verbeteren. Wie de presentatie toch wil invullen: laat het open punt staan, de groep heeft later een bevestigde planning nodig. -->

---

## Bewaar je bestanden en je prompt

`samenvatting.md` · `To-do.md` · `agenda.md` · **`prompt.md`**

Klik in de leesweergave op **Lesnotities**. Kom je terug bij de bron?

<!-- Stap 6. Toon één bestand: Ctrl+N of Cmd+N, naam zonder .md. Buitenste backticks niet meekopiëren. Hoofdletter T in To-do.md.

prompt.md bevat de prompt uit stap 4 met de bijsturing die nodig bleek. De regel [Plak hier ...] blijft staan voor de volgende notitie. -->

---

## Waar gaat je tekst naartoe?

`lokale notitie → geplakte tekst → chatdienst → antwoord → vault`

- Wat **bewaart** de dienst, en hoelang?
- **Hergebruikt** ze je tekst om modellen te verbeteren?

«Niet voor training» zegt nog niets over hoelang je tekst bewaard blijft.

<!-- Stap 7. Zoek samen de officiële documentatie van de gekozen dienst. Studenten zetten één regel onderaan prompt.md: dienst, wat de bron over bewaring zegt (of «onbevestigd»), alleen niet-gevoelige notities. Offline: fictieve beleidskaart. -->

---

## Welk formaat voor welke bestemming?

| Bestemming | Formaat |
| --- | --- |
| Je vault | Markdown |
| Een webpagina | HTML |
| Een opgelegd sjabloon | Word |

Een extensie hernoemen verandert het formaat niet.

<!-- Kort houden. Markdown past bij de vault omdat het leesbare tekst blijft. -->

---

## Uitdaging · 15 minuten

Een nieuwe gemiste les: **labo sensorproject**.

1. Map `labo` in je vault, notitie erin
2. Je eigen `prompt.md` gebruiken
3. Fouten vinden (antwoord C heeft er **twee**)
4. Drie bestanden bewaren in `labo/`

<!-- Stap 8. Zet een zichtbare timer. Wie een echte, niet-gevoelige lesnotitie heeft, mag die gebruiken. Offline: antwoord C.

De twee fouten in C: het gastcollege staat in E1.07 (hoort bij labo 2; het lokaal van het gastcollege wordt nog meegedeeld) en de vragen voor de gastspreker kregen een deadline die de bron niet geeft. -->

---

## Wat ving je prompt niet op?

- Wie vond beide fouten?
- Moest je je prompt aanpassen? Welke regel voegde je toe?

**Je prompt is nu beter dan die van vanochtend. Bewaar hem.**

<!-- Nabespreking. Laat twee of drie studenten een aanpassing aan hun prompt tonen. Wie een regel toevoegde, zet die in prompt.md. Sluit af: in Ch2 open je dezelfde map in VS Code of Zed. -->

---

<!-- _paginate: false -->

## Bijlage · Docent

| Nodig | Waar |
| --- | --- |
| Draaiboek per slide | `Ch1/referentie/docentdraaiboek.md` |
| Bronnen | `Ch1/startbestanden/miniVault/` en `Ch1/startbestanden/labo/` |
| Antwoorden A, B en C | `Ch1/startbestanden/oefenuitvoer.md` |
| Referentievault | `Ch1/referentie/` en `Ch1/referentie/labo/` |

**Vaste antwoorden:** B204 hoort bij het feedbackoverleg. De presentatiegegevens ontbreken. Taak 3 heeft geen deadline. In het labo: het lokaal van het gastcollege en de deadline voor de vragen ontbreken.
