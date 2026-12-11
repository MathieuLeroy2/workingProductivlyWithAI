# Import- en testnotitie — Ch2 Werken in VS Code en Zed

SCORM 1.2-pakket voor hoofdstuk 2 van de cursus *Productief werken met AI* (eerstejaars Elektronica-ICT). Eén SCO met alle cursusinhoud, oefendownloads en feedback. Geen externe scripts, geen AI-API en geen chataccount nodig.

## Bestanden

| Bestand | Inhoud |
| --- | --- |
| `ch2WerkenInVsCodeEnZedScorm.zip` | Importeerbaar pakket. `imsmanifest.xml` staat rechtstreeks in de hoofdmap van de zip. |
| `package/` | Bewerkbare bronbestanden van het pakket. |
| `package/imsmanifest.xml` | SCORM 1.2-manifest, één organisatie, één SCO. |
| `package/index.html` | Startpagina van de SCO. |
| `package/assets/style.css` | Opmaak, inclusief zichtbare focus en kleur-onafhankelijke feedback. |
| `package/assets/scormApi.js` | SCORM 1.2-wrapper met lokale preview-modus zonder LMS. |
| `package/assets/engine.js` | Gedeelde motor: navigatie, controlepunten, opslag, XP en badges. |
| `package/assets/content.js` | Inhoud van hoofdstuk 2. |
| `package/downloads/miniVaultOefening.zip` | De vijf fictieve Markdown-bestanden in een map `miniVaultOefening/`. |
| `package/downloads/lesnotities.md` | Losse oefenbron. |
| `package/downloads/To-do.md` | Losse takenlijst. |
| `package/downloads/agenda.md` | Losse agenda. |
| `package/downloads/samenvatting.md` | Losse samenvatting. |
| `package/downloads/prompt.md` | De herbruikbare prompt uit Ch1. |
| `package/downloads/berichten.zip` | Vier fictieve berichten voor de uitdaging in de eindcontrole. |
| `package/downloads/voorbeeldAgentZoekactie.md` | Voorbereide agentopdracht en voorbereid antwoord voor de docentdemo. |
| `package/downloads/copilotProvider.md` | Docentroute om het VIVES-model aan GitHub Copilot Chat in VS Code te koppelen, met JSON, controles en probleemoplossing. |
| `package/downloads/workspaceGrensTest.md` | Protocol voor de grenstest: kan een agent buiten de geopende workspace lezen? |

De bestaande cursusbestanden in `Ch2/` zijn niet gewijzigd. Dit pakket staat in `Ch2/scorm/`. De gedeelde template en `engine.js` zijn niet gewijzigd.

## Importeren in Toledo Ultra

1. Open de proefcursus en kies de import van een SCORM-pakket.
2. Selecteer `ch2WerkenInVsCodeEnZedScorm.zip` en kies **SCORM 1.2**.
3. Laat het pakket als één leerobject (één SCO) importeren.
4. Zet de voltooiing op basis van de SCORM-status. Het pakket gebruikt geen score.

Het pakket meldt:

- `cmi.core.lesson_location`: de laatst bezochte stap.
- `cmi.suspend_data`: de behaalde controlepunten, antwoordvlaggen, XP, badges en de hervatpositie.
- `cmi.core.lesson_status`: `incomplete` bij de start en `completed` pas na alle zeven stappen en de uitdaging in de eindcontrole.

Vrije antwoorden blijven op het toestel van de student. Ze worden niet in `suspend_data` opgenomen. Alleen een vlag dat een veld is ingevuld, gaat mee voor de voortgang.

## Lokaal previewen zonder LMS

Open `package/index.html` rechtstreeks in een browser. Zonder LMS-API verschijnt de melding **Preview zonder LMS** en wordt de voortgang lokaal in de browser bewaard. Zo kan de docent het leerpad vooraf doorlopen.

- Voortgang wissen: verwijder in de browser de localStorage-sleutels `scorm.localAnswers.ch2` en de previewsleutel van de SCORM-wrapper.
- De preview gebruikt dezelfde inhoud en controlepunten als het geïmporteerde pakket.

## Lokaal uitgevoerde controles

- **Build:** `sh scorm/build.sh Ch2/scorm ch2WerkenInVsCodeEnZed "Werken in VS Code en Zed" ch2WerkenInVsCodeEnZedScorm.zip` is uitgevoerd. De zip bevat `imsmanifest.xml` in de hoofdmap.
- **Manifest:** XML is welgevormd; één organisatie, één SCO en alle bestanden uit `downloads/` zijn als `file` opgenomen. Er is geen XSD-validator beschikbaar in de werkomgeving, dus de XSD-validatie zelf is niet uitgevoerd.
- **Startpagina en scripts:** `index.html` laadt zonder JavaScript-fouten in een DOM-test (jsdom).
- **Volledige doorloop:** `node scorm/test/run.js Ch2/scorm/package` doorloopt alle zeven stappen en de eindcontrole en eindigt met **PASS**.
- **Controlepunten:** elke stap heeft minstens één interactief controlepunt (selfcheck, single, multi of number). Een fout antwoord geeft bruikbare feedback en laat een herkansing toe; een juist antwoord na herkansing wordt aanvaard.
- **Voltooiing:** `lesson_status` wordt pas `completed` na de eindcontrole. Tussentijds afsluiten en hervatten op de opgeslagen stap werkt, met behoud van afgeronde controlepunten.
- **Gamification:** elke stap geeft 10 XP en een badge; de eindcontrole geeft 50 XP en een badge. De topbalk toont ook de reeks juiste antwoorden; de zijbalk toont badges en prestaties. XP, reeks en badges staan in `suspend_data`, maar er wordt geen LMS-score gerapporteerd.
- **Spellaag:** de startpagina heeft een missiekaart met doelen en statistieken. De motor geeft bonus-XP voor een reeks van vijf, een eerste poging en een perfecte stap, toont confetti en een level-upmelding. De optionele baasuitdaging op de eindcontrole heeft een eigen badge en gebruikt een `bucket`-opdracht over sneltoetsen.
- **Schema's:** vier inline SVG-diagrammen (route in twee weken, eindstructuur van de oefenmap, zoeken op naam en inhoud, relatief pad). Elk diagram heeft `role="img"`, een `title` en een `desc` en werkt zonder externe afbeeldingen.
- **Kopieerbare blokken:** de agentopdracht, het sjabloon voor `overlegVoorbereiding.md` en de eindstructuur staan in `SCORM_UI.copyBlock`.
- **Inhoud:** alle stappen, volgorde, prompts, waarschuwingen en controlepunten uit `Ch2/leerpad.md` zijn opgenomen. De secties “Wat heb je hieraan?”, “Tijdens de live lessen” en “Als je verder wilt zoeken” zijn als aanvulling opgenomen.
- **Nieuwe docentuitbreiding:** stap 3 bevat de docentdemo met de agent en links naar de optionele procedures voor Copilot Chat en de grenstest (downloads).
- **Downloads:** `miniVaultOefening.zip` bevat `agenda.md`, `lesnotities.md`, `prompt.md`, `samenvatting.md` en `To-do.md` in de map `miniVaultOefening/`. De losse bestanden zijn ook beschikbaar, net als `copilotProvider.md` en `workspaceGrensTest.md`.
- **Privacy:** vrije tekst komt niet in `suspend_data` terecht.
- **Toegankelijkheid:** toetsenbordbediening, zichtbare focus en feedback met tekstlabels (Goed / Nog niet) naast kleur.

## Nog te controleren in Toledo

Deze controles vereisen toegang tot een Toledo-proefcursus en zijn hier niet uitgevoerd:

1. Import van de zip als SCORM 1.2 zonder waarschuwingen.
2. Starten van de SCO en detectie van de SCORM 1.2-API in de Toledo-speler.
3. Hervatten na sluiten en heropenen, met de juiste stap en afgeronde controlepunten.
4. Melding van voltooiing (`completed`) na de eindcontrole en geen score.
5. Openen van de zip-download en de losse Markdown-bestanden vanuit de Toledo-speler.
6. Weergave op een studentenlaptop, inclusief toetsenbordnavigatie.

## Opnieuw bouwen

De zip is opgebouwd uit de inhoud van `package/`, met `imsmanifest.xml` in de hoofdmap:

```sh
sh scorm/build.sh Ch2/scorm ch2WerkenInVsCodeEnZed "Werken in VS Code en Zed" ch2WerkenInVsCodeEnZedScorm.zip
```

Of rechtstreeks vanuit de packagemap:

```sh
cd Ch2/scorm/package
zip -r -X ../ch2WerkenInVsCodeEnZedScorm.zip imsmanifest.xml index.html assets downloads
```

## Herwerking december 2026

Volgens de ontwerpregels uit Ch1: zeven stappen met een genummerde opdracht en één tot drie korte controles in plaats van tien stappen met veel quizvragen. De eindcontrole is nu een uitdaging (de speurtocht: in vier berichten de nieuwste afspraak vinden en met een bronlink vastleggen) in plaats van een quiz over de eigen bestanden. De lokale jsdom-test slaagt op 11 december 2026. Een import in Toledo is nog niet getest.
