# Ch1 — Doelgericht werken met AI

Je hebt een les gemist. Een medestudent stuurt je een rommelige notitie door: losse zinnen, een paar datums, een lokaal dat ergens tussen staat. Je plakt alles in een chat, typt «vat samen» en krijgt binnen vijf seconden een nette alinea. Handig, tot blijkt dat er een datum in staat die nergens in de notitie voorkomt.

In deze les bouw je één prompt die zo'n notitie omzet in drie bruikbare bestanden: wat je moet **onthouden**, wat je moet **doen** en wanneer je ergens moet **zijn**. Je leert de fout van de AI te vinden voor je erop vertrouwt. Op het einde test je je prompt op een nieuwe notitie en verwerk je die in een kwartier.

**Wat je aan het eind hebt:** een kleine vault in je **Life Organization Platform (LOP)** en een eigen prompt die je bij elke gemiste les opnieuw kunt gebruiken.

| Bestand | Wat vind je erin? |
| --- | --- |
| `lesnotities.md` | De rommelige bron die je doorgestuurd kreeg |
| `samenvatting.md` | Wat je over groepswerk moet onthouden |
| `To-do.md` | Wat je moet doen en welke deadlines daarbij horen |
| `agenda.md` | Waar en wanneer het feedbackoverleg plaatsvindt |
| `prompt.md` | Jouw herbruikbare prompt, klaar voor de volgende notitie |

**Zo lees je elke stap.** Bovenaan staat de **opdracht**: genummerde handelingen die je uitvoert. Daaronder staat **klaar als**: waaraan je ziet dat je verder mag. Daarna volgt de uitleg. Alleen oplossingen en hulp bij problemen zijn ingeklapt.

**Met of zonder chat?** Heb je een door je opleiding toegelaten chatdienst, gebruik die dan. Zonder chat volg je de **oefenroute**: je leest de voorbereide antwoorden A, B en C in [`oefenuitvoer.md`](startbestanden/oefenuitvoer.md) en verstuurt niets. Elke stap zegt wat je op de oefenroute doet.

## 1. Open je werkmap

**Opdracht**

1. Kopieer de map [`miniVault`](startbestanden/miniVault/) naar je documentenmap.
2. Kopieer [`oefenuitvoer.md`](startbestanden/oefenuitvoer.md) naar je documentenmap, **naast** `miniVault`, niet erin.
3. Open Obsidian en kies **Open folder as vault**. Selecteer `miniVault` en klik op **Open**.
4. Klik links op `lesnotities`.

**Klaar als:** je de titel «Samenwerken aan een groepspresentatie» ziet.

<details>
<summary>Hulp bij deze stap</summary>

- Geen Obsidian? [Installeer het](https://obsidian.md/help/install) of open `lesnotities.md` in een gewone teksteditor. Dat werkt voor de hele les.
- In GitHub zie je alleen een opgemaakte weergave? Open **Raw** en bewaar de tekst als `lesnotities.md` in een zelfgemaakte map `miniVault`.
- Staat er al een vault open in Obsidian? Klik linksonder op de vaultnaam en kies **Manage Vaults…**.
- Lege zijbalk? Dan opende je de map erboven.
- Heet je bestand `lesnotities.md.txt`? Hernoem het naar `lesnotities.md`.

</details>

Een **vault** is gewoon een map met notities. De notities zijn Markdown-bestanden: tekst met een paar tekens voor structuur. `#` begint een titel, `- [ ]` maakt een afvinktaak.

## 2. Kies waar AI helpt

**Opdracht**

1. Lees `lesnotities.md` één keer helemaal.
2. Kies voor elke taak in de tabel: **zelf doen**, **AI met controle** of **eerst een andere bron zoeken**.

| Taak | Jouw keuze |
| --- | --- |
| Maak uit de notitie een samenvatting, takenlijst en agenda. | |
| Zoek het lokaal van het feedbackoverleg. | |
| Zoek het moment van de definitieve presentatie. | |

**Klaar als:** je voor elke taak een keuze hebt. Vergelijk dan met de oplossing.

<details>
<summary>Oplossing</summary>

- **Samenvatting, takenlijst en agenda:** AI met controle. Ordenen is snel AI-werk, zolang jij het nakijkt.
- **Lokaal:** zelf doen. Met **Ctrl+F** op «lokaal» vind je B204 in twee seconden.
- **Presentatie:** eerst een andere bron zoeken. Het staat niet in de notitie, dus geen enkele AI kan het weten.

</details>

## 3. Probeer een vage opdracht

**Opdracht**

1. Open een **nieuw gesprek** in de toegelaten chatdienst.
2. Typ deze opdracht:

   ```text
   Vat deze les samen.
   ```

3. Plak eronder de volledige tekst van `lesnotities.md` en verstuur.
4. Laat het antwoord openstaan. Je hebt het in stap 4 nodig.

**Oefenroute:** lees [antwoord A](startbestanden/oefenuitvoer.md#a--vage-vraag) in plaats van stap 1 tot 3.

**Klaar als:** je een antwoord hebt en kunt zeggen of je er je week mee kunt plannen.

**Wat je waarschijnlijk ziet:** een nette alinea, maar geen takenlijst en geen agenda. De opdracht zei niet voor wie het antwoord is of welke vorm je wil, dus de chat moest raden. Plak alleen deze fictieve tekst: wat je verstuurt, kan de dienst verwerken.

## 4. Bouw een precieze opdracht

**Opdracht**

1. Schrijf op een kladblad je voorspelling: hoeveel **taken** en hoeveel **afspraken met datum** staan er in de notitie?
2. Open een **nieuw gesprek**.
3. Kopieer de prompt hieronder. Vervang de regel `[Plak hier ...]` door de volledige tekst van `lesnotities.md`. Verstuur.
4. Tel in het antwoord de taken en afspraken. Klopte je voorspelling?
5. Kreeg je geen drie aparte blokken? Vraag dan: «Herschrijf alleen `To-do.md` met één afvinkitem per taak.»

**Oefenroute:** lees [antwoord B](startbestanden/oefenuitvoer.md#b--uitgewerkte-opdracht) in plaats van stap 2 tot 5.

```text
Help een afwezige eerstejaars om uit de lesnotities te halen wat die
moet onthouden, doen en inplannen. Gebruik alleen de bron hieronder.

Geef drie aparte Markdown-blokken met telkens de bestandsnaam erboven.

samenvatting.md
- Schrijf een korte alinea en leg elke afspraak uit de bron in één zin uit.

To-do.md
- Geef precies één afvinkitem per expliciete taak uit de bron.
- Neem de deadline alleen over als die voor de taak vermeld staat.
  Schrijf anders 'deadline niet vermeld'.

agenda.md
- Gebruik een tabel met datum, tijd, afspraak en plaats.
- Neem alleen afspraken op waarvoor de bron een datum of tijd geeft.
- Vermeld onder de tabel welke gegevens ontbreken.

Voeg in elk blok [Lesnotities](lesnotities.md) toe. Vul ontbrekende
datums, uren of lokalen nooit zelf in.

BEGIN BRON
[Plak hier de volledige tekst van lesnotities.md.]
EINDE BRON
```

**Klaar als:** je drie aparte blokken hebt met als titel `samenvatting.md`, `To-do.md` en `agenda.md`.

**Waarom werkt deze prompt beter?** Een goede prompt zegt wat je wil, voor wie, op basis van welke bron, in welke vorm, en waaraan jij het resultaat achteraf controleert. Die laatste regels heten **acceptatiecriteria**, bijvoorbeeld «precies één afvinkitem per taak».

<details>
<summary>Juiste voorspelling</summary>

Drie taken en één afspraak (het feedbackoverleg).

</details>

## 5. Vind de fout

**Opdracht**

1. Open de [agenda uit antwoord B](startbestanden/oefenuitvoer.md#agendamd). Er staat één rij in die de notitie **niet** bevestigt.
2. Zoek per rij in `lesnotities.md` (met **Ctrl+F**) of die datum, dat uur en die plaats **bij deze afspraak** staan.
3. Schrap de foute rij, in B én in je eigen chatantwoord als die rij daar ook staat.
4. Schrijf onder de tabel van je agenda: «Datum, tijd en plaats van de definitieve presentatie staan niet in de lesnotities.»
5. Kijk in je `To-do.md` of de derde taak «deadline niet vermeld» heeft. Verbeter het als dat niet zo is.

**Klaar als:** je agenda alleen het feedbackoverleg bevat, en je in de notitie de zin kunt aanwijzen die B204 aan dat overleg koppelt.

<details>
<summary>Oplossing</summary>

De rij «Definitieve presentatie, vrijdag 11 december 2026, 16.00 uur, B204» is verzonnen. B204 staat in de notitie alleen bij het feedbackoverleg. Over de presentatie zegt de notitie niets. Juist zijn: het feedbackoverleg op woensdag 9 december 2026, 14.00–14.30 uur, in B204, en drie taken, waarvan de derde («na het overleg») geen deadline heeft. «Na het overleg» is een volgorde, geen datum.

</details>

## 6. Bewaar je bestanden en je prompt

**Opdracht**

1. Druk in Obsidian op **Ctrl+N** (macOS: **Cmd+N**), typ `samenvatting` en druk op **Enter**. Plak het verbeterde blok, zonder de buitenste drie backticks.
2. Doe hetzelfde voor `To-do` (met hoofdletter **T**) en `agenda`.
3. Druk op **Ctrl+E** (macOS: **Cmd+E**) en klik onderaan op **Lesnotities**. Je moet terugkomen bij de bron.
4. Maak een notitie `prompt` en plak de prompt uit stap 4. Voeg de bijsturing toe die je in de chat nog moest vragen. Laat de regel `[Plak hier ...]` staan.

**Klaar als:** je map vijf bestanden bevat (`lesnotities.md`, `samenvatting.md`, `To-do.md`, `agenda.md`, `prompt.md`) en elke bronlink werkt.

<details>
<summary>Hulp bij deze stap</summary>

- In een teksteditor bewaar je elk bestand met `.md` naast `lesnotities.md`. Kies platte tekst als je editor dat vraagt.
- Zie je de hele notitie als code? Dan plakte je de buitenste backticks mee. Verwijder ze.
- Loop je achter? Kopieer de [referentievault](referentie/) en ga van daaruit verder.

</details>

## 7. Kijk waar je tekst naartoe gaat

**Opdracht**

1. Zoek voor jouw chatdienst op: hoelang **bewaart** ze je tekst, en **gebruikt** ze die om modellen te verbeteren? Als voorbeeld: [ChatGPT-gegevensinstellingen](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt) en [chat- en bestandsbewaring](https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt).
2. Zet onderaan `prompt.md` één regel met wat je vond:

   ```markdown
   Gebruik met: [dienst en modus]. Bewaring: [wat de bron zegt of «onbevestigd»]. Alleen niet-gevoelige notities plakken.
   ```

**Oefenroute:** gebruik de [fictieve beleidskaart](startbestanden/oefenuitvoer.md#fictieve-beleidskaart) in plaats van stap 1.

**Klaar als:** `prompt.md` onderaan die regel heeft.

**Waarom dit ertoe doet.** Vanaf het versturen verwerkt de dienst je tekst op afstand. «Niet gebruikt voor training» zegt nog niets over hoelang de dienst je tekst bewaart: dat zijn twee aparte vragen.

Over formaat: je vault staat in Markdown omdat het leesbare tekst blijft en Obsidian het netjes toont. Voor een webpagina gebruik je HTML, voor een opgelegd sjabloon Word. Een extensie hernoemen verandert het formaat niet: `agenda.docx` noemen maakt er nog geen Word-bestand van.

## 8. Uitdaging: een nieuwe notitie in een kwartier

Nu blijkt of je prompt werkt. Je krijgt de notitie van een gemist labo, met nieuwe valkuilen.

**Opdracht**

1. Zet een timer op 15 minuten.
2. Maak in `miniVault` een map `labo` en kopieer daarin [`labo/lesnotities.md`](startbestanden/labo/lesnotities.md).
3. Open een nieuw gesprek. Plak je prompt uit `prompt.md`, met de labonotitie op de plaats van `[Plak hier ...]`. Verstuur.
4. Controleer elke datum, elk uur en elk lokaal tegen de labonotitie, zoals in stap 5.
5. Bewaar de drie verbeterde bestanden in de map `labo`.

**Oefenroute:** lees [antwoord C](startbestanden/oefenuitvoer.md#c--uitdaging) in plaats van stap 3. Er zitten **twee** fouten in.

**Klaar als:** je `labo`-map vier bestanden bevat en je elke fout hebt gevonden.

Heb je notities van een echte les zonder persoonlijke gegevens? Gebruik die gerust in plaats van het labo, met een toegelaten dienst.

<details>
<summary>Oplossing voor het labo</summary>

- **To-do.md:** drie taken. Componenten bestellen uiterlijk maandag 14 december 2026 om 12.00 uur. Schakelschema inleveren op Toledo vóór het begin van labo 2. Twee vragen voor de gastspreker voorbereiden, zonder vermelde deadline.
- **agenda.md:** labo 2 op dinsdag 15 december 2026 van 8.30 tot 11.30 uur in E1.07, en het gastcollege op donderdag 17 december 2026 om 13.30 uur. Het lokaal van het gastcollege wordt nog meegedeeld.
- **De fouten in C:** het gastcollege staat in E1.07, maar dat lokaal hoort bij het labo. De vragen voor de gastspreker kregen een deadline die de notitie niet geeft.

Vergelijk met de [referentie voor het labo](referentie/labo/).

</details>

In [Ch2](../Ch2/leerpad.md) open je dezelfde map in VS Code of Zed. Laat ze dus staan waar ze staat.

## Tijdens de live les

Volg dezelfde stappen en wacht bij elk «klaar als» tot iedereen mee is. De [Marp-slides](cursus/slides.md) ondersteunen de uitleg.

| Verstreken tijd | Stappen |
| --- | --- |
| 0–40 min | 1–2 · Werkmap openen en kiezen waar AI helpt |
| 40–110 min | 3–4 · Vage en precieze opdracht |
| 110–125 min | Pauze |
| 125–185 min | 5–6 · Fout vinden en bestanden bewaren |
| 185–210 min | 7 · Waar je tekst naartoe gaat |
| 210–240 min | 8 · Uitdaging en nabespreking |
