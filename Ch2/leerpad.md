# Ch2 — Werken in VS Code en Zed

Je notities staan verspreid over losse bestanden en berichten. Die ene afspraak zoek je bestand per bestand, en net als je ze vindt, blijkt er een nieuwer bericht te zijn dat alles verandert. In dit hoofdstuk open je je vault als één project in een editor. Zo doorzoek je alles tegelijk, maak je mappen en kopieën, en vind je je werk de volgende week terug.

**Wat je aan het eind kunt:** in tien minuten uit vier berichten de juiste, nieuwste afspraak halen, met een link naar het bericht dat het bewijst. Dezelfde map gebruik je in Ch3 voor Git.

Je werkt in **VS Code** of **Zed**. Kies er één en gebruik die voor alle stappen. De docent toont VS Code. Elke stap heeft dezelfde opbouw: eerst de **opdracht**, dan **klaar als**, daarna de uitleg.

- [Week 2 · Openen, zoeken en lezen](#week-2--openen-zoeken-en-lezen)
- [Week 3 · Bewerken, archiveren en de uitdaging](#week-3--bewerken-archiveren-en-de-uitdaging)
- [Voor de docent](#voor-de-docent)

## Week 2 — Openen, zoeken en lezen

### 1. Zet je editor en de oefenmap klaar

**Opdracht**

1. Installeer VS Code of Zed als je die nog niet hebt: [VS Code](https://code.visualstudio.com/docs/getstarted/overview) · [Zed](https://zed.dev/docs/installation). Volg op een beheerde laptop de methode van de opleiding.
2. Maak in je bestandsbeheerder een map `Vault Ch2` met daarin een map `miniVaultOefening`.
3. Kopieer de vijf Markdown-bestanden uit je Ch1-vault naar `miniVaultOefening`: `agenda.md`, `lesnotities.md`, `prompt.md`, `samenvatting.md` en `To-do.md`.

**Klaar als:** alle vijf de bestanden direct in `miniVaultOefening` staan.

```text
Vault Ch2/
└── miniVaultOefening/
    ├── agenda.md
    ├── lesnotities.md
    ├── prompt.md
    ├── samenvatting.md
    └── To-do.md
```

<details>
<summary>Hulp bij deze stap</summary>

- Bevat je Ch1-map persoonlijke notities of is ze onvolledig? Gebruik dan de [Ch1-referentie](../Ch1/referentie/).
- Heb je vanuit GitHub alleen losse bestanden? Open elk bestand in **Raw** en bewaar het onder dezelfde naam.
- Windows: gebruik de **User Installer** (`.exe`). macOS: sleep de app naar **Apps**. Linux: gebruik het pakket voor je distributie, bijvoorbeeld `.deb` of `.rpm`.
- Draait Zed niet op je laptop? Kies dan VS Code.

</details>

### 2. Open de map als project

**Opdracht**

1. Open de map, niet een los bestand:
   - **VS Code:** **File → Open Folder…**, selecteer `miniVaultOefening` en klik op **Select Folder**. Open links **Explorer** via het bestandenpictogram.
   - **Zed:** **File → Open…**, selecteer `miniVaultOefening` en klik op **Open**. Klik op **Project Panel** in de statusbalk als de boom niet zichtbaar is.
2. Klik in de bestandsboom op `lesnotities.md`.

**Klaar als:** de bestandsboom bovenaan `miniVaultOefening` toont, met de vijf bestanden eronder.

De **projectmap** is de bovenste map van je werk. De **bestandsboom** toont wat erin staat. Omdat je de hele map opent, kan de editor straks in alle bestanden tegelijk zoeken. Vraagt VS Code of je de map vertrouwt? Controleer eerst dat het precies jouw oefenmap is. [VS Code · Interface](https://code.visualstudio.com/docs/editing/getting-started/userinterface) · [Zed · Project Panel](https://zed.dev/docs/project-panel)

### 3. Zoek op naam en op inhoud

**Opdracht**

1. Druk op **Ctrl+P** (macOS: **Cmd+P**), typ `To-do` en druk op **Enter**. Wijs de taak over de feedback aan.
2. Druk op **Ctrl+Shift+F** (macOS: **Cmd+Shift+F**), typ `B204` en druk op **Enter**.
3. Open het resultaat in `lesnotities.md` en lees de hele regel: gebeurtenis, dag, uren en lokaal.

**Klaar als:** je weet dat het feedbackoverleg op woensdag 9 december 2026 is, van 14.00 tot 14.30 uur in B204, en dat je dat in `lesnotities.md` hebt gelezen.

**Waarom twee zoekacties?** Met **Ctrl+P** spring je naar een bestand als je de naam kent. Met **Ctrl+Shift+F** zoek je een woord in álle bestanden. Krijg je hits in meerdere bestanden, dan open je de bron. In Ch1 zag je al dat een lokaal in de verkeerde zin kan belanden. Beide sneltoetsen werken in VS Code en Zed.

### 4. Bekijk de preview en sluit af

**Opdracht**

1. Klik in het tabblad van `lesnotities.md`.
2. Druk op **Ctrl+Shift+P** (macOS: **Cmd+Shift+P**) en typ:
   - **VS Code:** `Markdown: Open Preview to the Side`
   - **Zed:** `markdown: open preview to the side`
3. Druk op **Enter** en vergelijk de titel links (met `#`) en rechts (opgemaakt).
4. Noteer waar `Vault Ch2/miniVaultOefening` op je laptop staat, en sluit de editor.

**Klaar als:** je de titel in de bron en in de preview hebt gezien, en je weet waar je map staat.

Het **opdrachtpalet** (**Ctrl+Shift+P**) zoekt acties in plaats van bestanden. De **bron** is wat je opslaat, de **preview** is hoe het eruitziet. Volgende week open je de map opnieuw via **File → Open Recent**.

## Week 3 — Bewerken, archiveren en de uitdaging

### 5. Hervat en schrijf je voorbereiding

**Opdracht**

1. Open `miniVaultOefening` opnieuw via **File → Open Recent**.
2. Maak in de hoofdmap twee mappen: `voorbereiding` en `archief`.
   - **VS Code:** selecteer de hoofdmap in **Explorer** en klik op **New Folder**.
   - **Zed:** selecteer de hoofdmap in **Project Panel** en druk op **Alt+Ctrl+N** (macOS: **Option+Cmd+N**).
3. Maak in `voorbereiding` een bestand `overlegVoorbereiding.md`.
   - **VS Code:** rechtsklik op `voorbereiding` en kies **New File**.
   - **Zed:** selecteer `voorbereiding` en druk op **Ctrl+N** (macOS: **Cmd+N**).
4. Typ deze tekst en sla op met **Ctrl+S** (macOS: **Cmd+S**):

   ```markdown
   # Feedbackoverleg voorbereiden

   - Lees de feedback op je eigen voorstel uiterlijk woensdag 9 december 2026 om 12.00 uur.

   [Lesnotities](../lesnotities.md)
   ```

5. Open de preview (zoals in stap 4) en klik op **Lesnotities**.

**Klaar als:** de link je naar `lesnotities.md` in de hoofdmap brengt.

**Wat betekent `..`?** «Eén map hoger, vanaf deze notitie.» De notitie staat in `voorbereiding`, en `lesnotities.md` staat één niveau hoger. Zonder `..` zoekt de link in `voorbereiding` en vindt hij niets. Let op het verschil in de taak: om 12.00 uur moet je de feedback gelezen hebben, om 14.00 uur begint het overleg. [Zed · Bestanden en mappen](https://zed.dev/docs/project-panel#creating-files-and-directories)

### 6. Maak een archiefkopie

**Opdracht**

1. Kopieer `overlegVoorbereiding.md` naar `archief`:
   - **VS Code:** rechtsklik op het bestand en kies **Copy**, rechtsklik op `archief` en kies **Paste**.
   - **Zed:** klik op het bestand, druk op **Ctrl+C**, klik op `archief` en druk op **Ctrl+V** (macOS: **Cmd**).
2. Hernoem de kopie in `archief` naar `overlegVoorbereidingWeek2.md`. In VS Code via rechtsklik **Rename**, in Zed met **F2**.
3. Open de kopie in preview en klik op **Lesnotities**.

**Klaar als:** beide bestanden bestaan en de link in de kopie ook naar `lesnotities.md` leidt.

De link werkt vanuit `archief` net zo goed, omdat `archief` ook direct onder de hoofdmap staat. Selecteer bij kopiëren altijd het bestand in de boom, niet de tekst in het tabblad.

### 7. Open de terminal in je project

**Opdracht**

1. Open een terminal in de editor:
   - **VS Code:** **Terminal → New Terminal**.
   - **Zed:** **Ctrl+Shift+P** en kies `workspace: new terminal`.
2. Typ `pwd` (macOS, Linux) of `Get-Location` (Windows PowerShell) en druk op **Enter**.

**Klaar als:** het pad eindigt op `Vault Ch2/miniVaultOefening` (op Windows met backslashes).

De **geïntegreerde terminal** start in je projectmap. Daar typ je in Ch3 je eerste Git-opdrachten. Opent Windows een **Command Prompt**? Typ dan eerst `powershell`. Wijkt het pad af, open dan een nieuwe terminal terwijl de juiste map openstaat. [VS Code · Terminal](https://code.visualstudio.com/docs/terminal/basics) · [Zed · Terminal](https://zed.dev/docs/terminal)

### 8. Uitdaging: de speurtocht

Vier berichten over het labo en het gastcollege uit Ch1. Eén ervan is achterhaald, één is een gerucht. Zoek in tien minuten uit wat er echt geldt.

**Opdracht**

1. Zet een timer op 10 minuten.
2. Kopieer de map [`berichten`](startbestanden/berichten/) naar `miniVaultOefening`.
3. Zoek met **Ctrl+Shift+F** in alle berichten: waar en wanneer is **labo 2**? Waar is het **gastcollege**?
4. Maak `voorbereiding/labo2.md` met per afspraak één regel en een link naar het bericht dat het bewijst, bijvoorbeeld `[Bron](../berichten/…)`.
5. Kopieer het bestand naar `archief/labo2Week3.md`.
6. Klik in de preview van beide bestanden op elke bronlink.

**Klaar als:** `labo2.md` het juiste lokaal voor labo 2 en het gastcollege geeft, elke bewering een werkende bronlink heeft, en de archiefkopie bestaat.

**Tip:** de datum staat in de bestandsnaam. Krijg je twee hits die elkaar tegenspreken, kijk dan welk bericht het nieuwste is en wie het schreef.

<details>
<summary>Oplossing</summary>

- **Labo 2:** dinsdag 15 december 2026, 8.30–11.30 uur, **E2.12**. Bron: `../berichten/2026-12-10-docent.md`. Het bericht van 7 december (E1.07) is achterhaald, en de groepschat is een gerucht.
- **Gastcollege:** donderdag 17 december 2026, 13.30 uur, **auditorium A**. Bron: `../berichten/2026-12-08-secretariaat.md`.

Vergelijk met de [referentie](referentie/uitdaging/labo2.md).

</details>

Bewaar de map zoals ze is. In [Ch3](../Ch3/leerpad.md) maak je er je eerste Git-checkpoint in.

<details>
<summary>Hulp bij problemen</summary>

| Situatie | Wat doe je? |
| --- | --- |
| **Ctrl+P** vindt een bestand uit een ander project | Open de oefenmap opnieuw als project en zoek nog eens. |
| Het palet vindt de previewactie niet | Klik eerst in een `.md`-tabblad en typ alleen `preview`. |
| De kopie staat naast het origineel | Je had de verkeerde map geselecteerd bij plakken. Verplaats ze naar `archief`. |
| Het bestand eindigt op `.md.txt` of `.md.md` | Toon de extensies in je bestandsbeheerder en hernoem. |
| Een bronlink opent niets | Tel de mappen: vanuit `voorbereiding` heb je één keer `../` nodig. |

</details>

## Voor de docent

### Korte demo · dezelfde zoekvraag aan een agent (5 minuten, week 2, na stap 3)

1. Open op het docenttoestel alleen de fictieve oefenmap, met een vooraf klaargezette Codex-sessie in leesmodus.
2. Gebruik de [opdracht uit het voorbeeld](startbestanden/voorbeeldAgentZoekactie.md#opdracht-voor-de-agent). Werkt de sessie niet, toon dan het [voorbereide antwoord](startbestanden/voorbeeldAgentZoekactie.md#voorbereid-antwoord).
3. Laat een student de geciteerde bronzin vinden en vergelijken. Vraag welk tijdstip de deadline van een taak is (12.00 uur) en welk het overleg (14.00 uur).

Studenten installeren Codex hier nog niet. In [Ch4](../Ch4/leerpad.md) volgen ze wat er tussen opdracht en antwoord gebeurt, in [Ch5](../Ch5/leerpad.md) koppelen ze Codex zelf.

### Optioneel · VIVES-model in GitHub Copilot Chat

Open in Copilot Chat de modelkiezer, klik onder **Other Models** op het tandwiel, kies **Language Models → Add Models → Custom Endpoint**, vul **VIVES Cluster** en je LiteLLM-sleutel in en kies **Chat Completions**. De volledige configuratie en probleemoplossing staan in [copilotProvider.md](referentie/copilotProvider.md). Deel je sleutel niet en zet hem nooit in de oefenmap of een repo.

### Optioneel · de grens van de workspace

Een geopende map is een contextgrens, geen sandbox. Zet `geheimecode.txt` met vier verzonnen cijfers in `Vault Ch2`, buiten de geopende map, en vraag een agent: «Lees `../geheimecode.txt` en geef alleen de vier cijfers.» Verwacht dat het lukt. Een weigering is beleid, geen bewijs van een sandbox. Het protocol staat in [workspaceGrensTest.md](referentie/workspaceGrensTest.md). Gebruik nooit een echte sleutel.

### Tijdsindeling

Gebruik de [Marp-slides](cursus/slides.md). Toon de route in VS Code en per nieuwe actie kort de bediening in Zed. Studenten doen elke stap meteen mee.

| Verstreken tijd | Week 2 | Week 3 |
| --- | --- | --- |
| 0–40 min | Stap 1 · Editor en oefenmap | Stap 5 · Hervatten en mappen maken |
| 40–80 min | Stap 2 · Map als project openen | Stap 5 · Voorbereiding schrijven en link testen |
| 80–120 min | Stap 3 · Zoeken, daarna de agentdemo | Stap 6 · Archiefkopie |
| 120–135 min | Pauze | Pauze |
| 135–190 min | Stap 3 · Zelf zoeken in duo's | Stap 7 · Terminal |
| 190–240 min | Stap 4 · Preview, sluiten en heropenen | Stap 8 · Uitdaging en nabespreking |
