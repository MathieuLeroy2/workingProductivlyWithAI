# Import- en testnotitie — Ch1 Doelgericht werken met AI

SCORM 1.2-pakket voor hoofdstuk 1 van de cursus *Productief werken met AI* (eerstejaars Elektronica-ICT). Eén SCO met alle cursusinhoud, oefendownloads en feedback. Geen externe scripts, geen AI-API en geen chataccount nodig.

## Bestanden

| Bestand | Inhoud |
| --- | --- |
| `ch1DoelgerichtWerkenMetAiScorm.zip` | Importeerbaar pakket. `imsmanifest.xml` staat rechtstreeks in de hoofdmap van de zip. |
| `package/` | Bewerkbare bronbestanden van het pakket. |
| `package/imsmanifest.xml` | SCORM 1.2-manifest, één organisatie, één SCO. |
| `package/index.html` | Startpagina van de SCO. |
| `package/assets/style.css` | Opmaak, inclusief zichtbare focus en kleur-onafhankelijke feedback. |
| `package/assets/scormApi.js` | SCORM 1.2-wrapper met lokale preview-modus zonder LMS. |
| `package/assets/engine.js` | Gedeelde motor: navigatie, controlepunten, opslag, XP en badges. |
| `package/assets/content.js` | Inhoud van hoofdstuk 1. |
| `package/downloads/miniVault.zip` | Alleen de oorspronkelijke `lesnotities.md`. |
| `package/downloads/referentieVault.zip` | De vijf eindbestanden (met `prompt.md`) en de map `labo/` met de uitwerking van de uitdaging. |
| `package/downloads/labo.zip` | De labonotitie voor de uitdaging in de eindcontrole. |
| `package/downloads/lesnotities.md` | Losse oefenbron. |
| `package/downloads/oefenuitvoer.md` | Antwoord A, antwoord B en de fictieve beleidskaart. |
| `package/downloads/docentdraaiboek.md` | Draaiboek per slide, vaste antwoorden, tijdsindeling en veelgemaakte fouten voor een docent die het OPO voor het eerst geeft. |

De bestaande cursusbestanden in `Ch1/` zijn niet gewijzigd. Dit pakket staat in `Ch1/scorm/`.

## Importeren in Toledo Ultra

1. Open de proefcursus en kies de import van een SCORM-pakket.
2. Selecteer `ch1DoelgerichtWerkenMetAiScorm.zip` en kies **SCORM 1.2**.
3. Laat het pakket als één leerobject (één SCO) importeren.
4. Zet de voltooiing op basis van de SCORM-status. Het pakket gebruikt geen score.

Het pakket meldt:

- `cmi.core.lesson_location`: de laatst bezochte stap.
- `cmi.suspend_data`: de gekozen route, de behaalde controlepunten en de hervatpositie.
- `cmi.core.lesson_status`: `incomplete` bij de start en `completed` pas na alle zeven stappen en de uitdaging in de eindcontrole.

Vrije antwoorden blijven op het toestel van de student. Ze worden niet in `suspend_data` opgenomen. Alleen een vlag dat een veld is ingevuld, gaat mee voor de voortgang.

## Lokaal previewen zonder LMS

Open `package/index.html` rechtstreeks in een browser. Zonder LMS-API verschijnt de melding **Preview zonder LMS** en wordt de voortgang lokaal in de browser bewaard. Zo kan de docent het leerpad vooraf doorlopen.

- Voortgang wissen: verwijder in de browser de localStorage-sleutels `ch1scorm.preview.v1` en `scorm.localAnswers.ch1`.
- De preview gebruikt dezelfde inhoud en controlepunten als het geïmporteerde pakket.

## Lokaal uitgevoerde controles

- **Manifest:** XML is welgevormd; één organisatie, één SCO en elf bestandsverwijzingen. Er is geen XSD-validator beschikbaar in de werkomgeving, dus de XSD-validatie zelf is niet uitgevoerd.
- **Startpagina en scripts:** `index.html` laadt zonder JavaScript-fouten in een DOM-test (jsdom).
- **Schema's:** elf inline SVG-diagrammen (route, vault, keuze, twee routes, promptonderdelen, vergelijking, tijdlijn, bronlinks, gegevensstroom, formaten en eindcontrole). Elk diagram heeft een `title` en `desc` voor schermlezers en werkt zonder externe afbeeldingen.
- **Volledig scherm:** knop in de topbalk om volledig scherm te openen en te sluiten. Het label en `aria-pressed` wisselen mee. In een LMS-venster kan de browser fullscreen blokkeren; de knop meldt dan kort “Geblokkeerd”.
- **Gamification:** elke stap geeft XP en een badge; de topbalk toont XP, niveau en de reeks juiste antwoorden. De zijbalk toont badges en prestaties. XP, reeks en badges staan in `suspend_data`, maar er wordt geen LMS-score gerapporteerd.
- **Spellaag:** de startpagina heeft een missiekaart met doelen en statistieken. De motor geeft bonus-XP voor een reeks van vijf, een eerste poging en een perfecte stap, toont confetti en een level-upmelding. De optionele baasuitdaging op de eindcontrole heeft een eigen badge en werkt met een `bucket`-opdracht op de labonotitie.
- **Nieuwe sectie:** de sectie “Wat heb je hieraan?” uit `Ch1/leerpad.md` staat in de intro.
- **Docentuitbreiding:** in de intro staat een uitklapbaar blok “Voor de docent · draaiboek en vaste antwoorden” met een download van `docentdraaiboek.md`. Het blok is optioneel voor studenten en verandert de controlepunten niet.
- **Beide leerroutes:** de chatroute en de offline oefenroute zijn volledig doorlopen tot en met de eindcontrole en de voltooiing.
- **Controlepunten:** een fout antwoord geeft bruikbare feedback en laat een herkansing toe; een juist antwoord na herkansing wordt aanvaard.
- **Voltooiing:** `lesson_status` wordt pas `completed` na de eindcontrole. Tussentijds afsluiten en hervatten op de opgeslagen stap werkt, met behoud van afgeronde controlepunten.
- **Route en voortgang:** de gekozen route en de controlepunten worden in `suspend_data` bewaard.
- **Privacy:** vrije tekst en redenen komen niet in `suspend_data` terecht.
- **Downloads:** `miniVault.zip` bevat alleen `lesnotities.md`; `referentieVault.zip` bevat de vijf eindbestanden en `labo/`; `labo.zip` bevat de labonotitie. `docentdraaiboek.md` staat als losse download in het pakket.
- **Toegankelijkheid:** toetsenbordbediening, zichtbare focus en feedback met tekstlabels (Goed / Nog niet) naast kleur.

## Nog te controleren in Toledo

Deze controles vereisen toegang tot een Toledo-proefcursus en zijn hier niet uitgevoerd:

1. Import van de zip als SCORM 1.2 zonder waarschuwingen.
2. Starten van de SCO en detectie van de SCORM 1.2-API in de Toledo-speler.
3. Hervatten na sluiten en heropenen, met de juiste stap en afgeronde controlepunten.
4. Melding van voltooiing (`completed`) na de eindcontrole en geen score.
5. Openen van beide zip-downloads vanuit de Toledo-speler.
6. Weergave op een studentenlaptop, inclusief toetsenbordnavigatie.

## Opnieuw bouwen

De zip wordt opgebouwd met het gedeelde buildscript. Dat kopieert de vaste motor en opmaak en genereert het manifest met alle downloads:

```sh
sh scorm/build.sh Ch1/scorm ch1DoelgerichtWerkenMetAi "Doelgericht werken met AI" ch1DoelgerichtWerkenMetAiScorm.zip
```

De inhoud staat in `Ch1/scorm/package/assets/content.js`. De gedeelde motor staat in `scorm/template/package/assets/engine.js`. Zie `scorm/README.md` voor de volledige werkwijze.

## Herwerking december 2026

Op vraag van de docent is het hoofdstuk minder repetitief gemaakt: zeven stappen met één tot drie korte controles in plaats van tien stappen met veel quizvragen. `procesbewijs.md` en de eindquiz die vroeg welke bestanden je had, zijn vervangen door `prompt.md` (de herbruikbare prompt) en een uitdaging: een nieuwe labonotitie verwerken met de eigen prompt en de twee fouten in antwoord C vinden. De lokale jsdom-test (`scorm/test/run.js`) slaagt op 11 december 2026. Een import in Toledo is nog niet getest.
