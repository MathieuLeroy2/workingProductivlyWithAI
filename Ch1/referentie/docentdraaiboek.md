# Ch1 — Docentdraaiboek

Dit draaiboek is voor een docent die **Doelgericht werken met AI** voor het eerst geeft. De slides zijn een hulpmiddel, niet de volledige les. Gebruik samen met dit draaiboek het [leerpad](../leerpad.md): de slides volgen de stappen 1–8.

## De rode draad

Studenten bouwen één prompt die een rommelige lesnotitie omzet in een samenvatting, een takenlijst en een agenda. Ze vangen een geloofwaardige fout van de AI en bewaren de prompt in `prompt.md`. Op het einde testen ze die prompt op een nieuwe notitie (het labo) en verwerken ze die in een kwartier. Die uitdaging is de beloning en de eindcontrole tegelijk: er is geen apart reflectiebestand en geen quiz over wat ze net deden.

## Hoe gebruik je de slides

De slides staan in `Ch1/cursus/slides.md`. Open ze in een Marp-viewer of in de presentatiemodus van je editor. De tekst tussen `<!-- ... -->` is een sprekersnotitie. De docentslide en de bijlage hoef je niet te tonen.

Er zijn vier controlepunten: na stap 1, 4, 5 en 6, plus de uitdaging in stap 8. Wacht alleen daar tot de groep mee is. De andere stappen mogen vlot doorlopen.

## Wat je vooraf klaarzet

| Nodig | Waar het staat | Waarom |
| --- | --- | --- |
| Fictieve lesnotitie | [`startbestanden/miniVault/lesnotities.md`](../startbestanden/miniVault/lesnotities.md) | Bron voor stap 1–7. |
| Labonotitie | [`startbestanden/labo/lesnotities.md`](../startbestanden/labo/lesnotities.md) | Bron voor de uitdaging in stap 8. |
| Oefenantwoorden A, B en C | [`startbestanden/oefenuitvoer.md`](../startbestanden/oefenuitvoer.md) | Offline route, en de foute agenda in B en C. |
| Referentievault | [`referentie/`](.) en [`referentie/labo/`](labo/) | Om achterblijvers te laten hervatten. |
| Slides | [`../cursus/slides.md`](../cursus/slides.md) | Presentatie met docentnotities. |
| Timer | — | Vier uur met één pauze, en 15 minuten voor de uitdaging. |
| Chatdienst of offline route | — | Kies vooraf wat in jouw groep is toegelaten. |

Test de chatdienst vooraf met een fictieve vraag. Werkt die niet, zeg dan tijdig dat de groep de offline route volgt.

## De vaste feiten

| Feit | Waarde | Waar het staat |
| --- | --- | --- |
| Feedbackoverleg | Woensdag 9 december 2026, 14.00–14.30 uur, B204 | `lesnotities.md`, onder **Afspraak** |
| Taak 1 | Voorstel voor één dia plaatsen, uiterlijk dinsdag 8 december 2026 om 18.00 uur | `lesnotities.md`, onder **Wat je moet doen** |
| Taak 2 | Feedback op je eigen voorstel lezen, uiterlijk woensdag 9 december 2026 om 12.00 uur | idem |
| Taak 3 | Na het overleg de gekozen feedback verwerken, **geen deadline** | idem |
| Definitieve presentatie | Datum, tijd en lokaal staan **niet** in de bron | alleen als open punt |

De foute rij in antwoord B (presentatie op vrijdag 11 december 2026 om 16.00 uur in B204) is **bewust fout**. B204 hoort bij het feedbackoverleg.

**Labo (uitdaging).** Componenten bestellen uiterlijk maandag 14 december 2026 om 12.00 uur. Schakelschema op Toledo vóór het begin van labo 2. Twee vragen voor de gastspreker, **geen deadline**. Labo 2: dinsdag 15 december 2026, 8.30–11.30 uur, E1.07. Gastcollege: donderdag 17 december 2026 om 13.30 uur, **lokaal nog mee te delen**.

Antwoord C bevat twee bewuste fouten: het gastcollege in E1.07, en een deadline (woensdag 16 december) voor de vragen aan de gastspreker.

## Slide per slide

| Slide | Leerpad | Wat je doet | Wat je verwacht |
| --- | --- | --- | --- |
| **Doelgericht werken met AI** | Intro | Vraag wie al eens een AI-antwoord doorstuurde zonder na te lezen. | Herkenbare verhalen. Zet de toon: snel én betrouwbaar. |
| **Je hebt een les gemist** | Intro | Toon de drie bestanden en `prompt.md`. Kondig de uitdaging aan. | Studenten weten dat ze op het einde iets nieuws moeten verwerken. |
| **Open eerst de mini-vault** | Stap 1 | Laat `miniVault` openen. **Controlepunt.** | Iedereen ziet «Samenwerken aan een groepspresentatie». |
| **Een vault is een map** | Stap 1 | Toon dezelfde notitie in Obsidian en de bestandsbeheerder. | `lesnotities` is hetzelfde bestand als `lesnotities.md`. |
| **Welke taak geef je aan AI?** | Stap 2 | Laat per rij kort stemmen. | Indeling: AI met controle. B204: zelf zoeken. Presentatie: ontbreekt. |
| **Kijk vóór je iets verstuurt** | Stap 3 | Toon dat alleen de fictieve tekst meegaat. | Geen koppelingen, geen uploads. |
| **Probeer een vage opdracht** | Stap 3 | «Vat deze les samen.» | Eén alinea, geen takenlijst of agenda. |
| **Waarover moest de chat gokken?** | Stap 3 | Laat één keuze aanwijzen die de chat zelf maakte. | Publiek, vorm, omgang met ontbrekende gegevens. |
| **Bouw een precieze opdracht** | Stap 4 | Overloop de onderdelen. Laat een voorspelling noteren. | Drie taken, één afspraak. |
| **Probeer de precieze opdracht** | Stap 4 | Nieuw gesprek. **Controlepunt.** | Drie aparte blokken. Anders verder met B. |
| **Vind de fout** | Stap 5 | Geef duo's twee minuten. **Controlepunt.** | De presentatierij. B204 hoort bij het overleg. |
| **Wat de bron echt zegt** | Stap 5 | Laat de eigen blokken verbeteren. | Taak 3 zonder deadline, presentatie als open punt. |
| **Bewaar je bestanden en je prompt** | Stap 6 | Toon één bestand en de bronlink. **Controlepunt.** | Vijf bestanden, werkende links, `prompt.md` met de bijsturing. |
| **Waar gaat je tekst naartoe?** | Stap 7 | Zoek samen de documentatie van de dienst. | Eén regel onderaan `prompt.md`. «Niet voor training» ≠ niet bewaard. |
| **Welk formaat voor welke bestemming?** | Stap 7 | Kort. | Markdown voor de vault. |
| **Uitdaging · 15 minuten** | Stap 8 | Zet een zichtbare timer. | Labo verwerkt met de eigen prompt, twee fouten gevonden. |
| **Wat ving je prompt niet op?** | Stap 8 | Laat twee of drie studenten een promptaanpassing tonen. | Een verbeterde `prompt.md`. |

## Tijdsindeling

| Verstreken tijd | Wat |
| --- | --- |
| 0–40 min | Stap 1–2: werkmap openen en kiezen waar AI helpt |
| 40–110 min | Stap 3–4: vage en precieze opdracht |
| 110–125 min | Pauze |
| 125–185 min | Stap 5–6: fout vinden en bestanden bewaren |
| 185–210 min | Stap 7: gegevens en formaat |
| 210–240 min | Stap 8: uitdaging en nabespreking |

Loopt de groep achter, kort dan stap 7 in. De uitdaging valt niet weg: daar zien studenten wat ze eraan hebben.

## Veelgemaakte fouten en wat je zegt

| Situatie | Wat je doet |
| --- | --- |
| Een student heeft Obsidian niet | Laat de volledige les in een teksteditor doen. |
| De chatdienst werkt niet | Offline route met `oefenuitvoer.md`. Er wordt dan niets verzonden. |
| Een student kopieert de foutieve presentatierij | Vraag naar de bronzin bij die gebeurtenis. |
| Een student plakt de buitenste codehekken mee | Toon het verschil tussen het codeblok en de inhoud. |
| Een bestand heet `lesnotities.md.txt` | Toon de extensie en hernoem naar `lesnotities.md`. |
| De bronlink opent niet | Controleer of `lesnotities.md` in dezelfde map staat. |
| In de uitdaging werkt de bronlink niet | De labonotitie moet als `lesnotities.md` in `labo/` staan, naast de drie nieuwe bestanden. |
| Een student vindt in C maar één fout | Vraag bij elke datum, elk uur en elk lokaal: bij welke afspraak staat dit in de bron? |
| Een student wil een echte notitie gebruiken | Mag, als ze geen persoonlijke gegevens bevat en de dienst toegelaten is. |

## Als je maar één lesuur hebt

Behoud stap 1, 4, 5 en 8. Laat stap 2, 3, 6 en 7 als zelfstudie. De fout vinden en de uitdaging mogen niet wegvallen.

## Wat studenten na deze les kunnen

- Een vage en een precieze prompt vergelijken en het verschil verklaren.
- Een bevestigde afspraak onderscheiden van een verzonnen of ontbrekende.
- Drie Markdown-bestanden met een werkende bronlink opslaan.
- Een eigen prompt hergebruiken op een nieuwe notitie en de fouten eruit halen.
- Uitleggen wat de gebruikte dienst met geplakte tekst kan doen.
