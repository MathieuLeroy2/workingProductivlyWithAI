# Ontwerpregels uit de herwerking van Ch1

Deze regels komen uit Jamie's feedback op hoofdstuk 1 (december 2026). Pas ze op elk hoofdstuk toe. Kijk naar `Ch1/` en `Ch2/` als voorbeeld.

## Feedback van Jamie

1. **Saai en repetitief.** Eerst de taken doen en dan op het einde gevraagd worden welke taken je deed, voelt overbodig, weinig belonend en tijdverspilling.
2. **Onduidelijk wat je moet doen** bij de opdrachten.
3. **Sommige dingen horen niet in een uitklapvak** maar moeten direct zichtbaar zijn.
4. **Dark mode** en **na «Volgende» bovenaan beginnen.** Dit staat al in de gedeelde SCORM-template; alle pakketten zijn opnieuw gebouwd.

## Regels

### Geen terugblik-werk
- Schrap `procesbewijs.md`-opdrachten en eindquizzen die vragen wat de student net deed, welke bestanden ze heeft, enzovoort.
- Wat bewaard wordt, moet later bruikbaar zijn. In Ch1 werd `procesbewijs.md` vervangen door `prompt.md`, een herbruikbare prompt.
- Let op volgende hoofdstukken die naar `procesbewijs.md` verwijzen (bijvoorbeeld de verwachte git-uitvoer van Ch3 en `optioneel/terminal`). Werk die verwijzingen mee bij.

### Een beloning op het einde
- De eindcontrole is een **uitdaging**: pas wat je leerde toe op iets nieuws, met een tijdslimiet (bijvoorbeeld 15 minuten) en een concrete valkuil om te vinden.
- Zorg voor een offline route met een voorbereid antwoord dat bewuste fouten bevat. Zeg hoeveel fouten erin zitten.
- Laat de student waar het kan eigen, niet-gevoelig materiaal gebruiken.

### Minder controlepunten
- Gebruik er ongeveer vier per hoofdstuk, alleen waar ze echt bepalen of je verder kunt.
- Geef in de SCORM per stap één tot drie korte controles. Vermijd quizvragen die alleen herhalen wat er net stond.
- Voeg stappen die vooral uitleg zijn samen en hou ze kort.

### Elke stap heeft dezelfde opbouw
1. **Opdracht**: genummerde handelingen, elk beginnend met een werkwoord. Elke handeling is één concrete actie.
2. **Oefenroute** (als die er is): één regel die zegt welke handelingen je vervangt en hoe.
3. **Klaar als**: waaraan je ziet dat je verder mag.
4. Daarna de uitleg (waarom), schema's en voorbeelden.

In de SCORM gebeurt dit met de helpers `opdracht(items, route, offline)`, `uitleg(titel, html)` en `hulp(titel, html)` uit `Ch1/scorm/package/assets/content.js`. `learn` is één zin. Toon per route alleen de handelingen voor die route.

### Wat open staat en wat ingeklapt is
- **Direct zichtbaar:** de opdracht, uitleg, schema's, voorbeeldantwoorden die je nodig hebt om de opdracht te doen, en beleidskaarten of bronnen.
- **Ingeklapt:** alleen oplossingen (die verklappen een «vind de fout»-opdracht) en hulp bij problemen (lege zijbalk, verkeerde extensie, ...).
- Voor de chatroute mag een voorbeeldantwoord ingeklapt staan als reserve. Voor de oefenroute staat het open.

### De intro
- Begin met het herkenbare probleem en zeg in één zin wat je er aan het eind aan hebt.
- Gebruik geen lange «wat heb je hieraan»-paragrafen.

### Mee bij te werken
- Het leerpad, de Marp-slides (hou de sprekersnotities kort), het docentdraaiboek, de referentie- en startbestanden, en het SCORM-pakket (`content.js`, downloads, bouwen met `scorm/build.sh` en testen met `scorm/test/run.js`).
- Werk de `importEnTestnotitie.md` van het hoofdstuk bij.
