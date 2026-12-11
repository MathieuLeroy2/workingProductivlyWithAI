# Ch3 — Basis Git

Je past een notitie aan en een uur later weet je niet meer wat je precies veranderde. Of iemand anders, een medestudent of een AI-agent, «ruimt je map op» en zegt dat alles beter is. Klopt dat? Zonder geschiedenis kun je het niet nagaan en niets terugzetten. In dit hoofdstuk zet je je vault onder **Git**: je maakt een checkpoint, ziet precies wat er sindsdien veranderde en zet alleen terug wat fout is.

**Wat je aan het eind kunt:** in vijftien minuten de opruimactie van een agent nakijken, de drie foute wijzigingen terugzetten en de goede bewaren. Dat heb je vanaf Ch5 nodig, wanneer een agent echt in je bestanden werkt.

Je werkt in de map `miniVaultOefening` uit Ch2, in de terminal van VS Code of Zed. Alles gebeurt lokaal: je hebt geen GitHub-account nodig. Elke stap heeft dezelfde opbouw: eerst de **opdracht**, dan **klaar als**, daarna de uitleg.

- [Week 4 · Een checkpoint maken](#week-4--een-checkpoint-maken)
- [Week 5 · Bekijken, herstellen en de uitdaging](#week-5--bekijken-herstellen-en-de-uitdaging)
- [Voor de docent](#voor-de-docent)

## Week 4 — Een checkpoint maken

### 1. Open de terminal en controleer Git

**Opdracht**

1. Open `miniVaultOefening` in je editor via **File → Open Recent**.
2. Open een terminal:
   - **VS Code:** **Terminal → New Terminal**.
   - **Zed:** **Ctrl+Shift+P** (macOS: **Cmd+Shift+P**) en kies `workspace: new terminal`.
3. Typ `pwd` (macOS, Linux) of `Get-Location` (Windows PowerShell) en druk op **Enter**.
4. Typ `git --version` en druk op **Enter**.

**Klaar als:** het pad eindigt op `miniVaultOefening` en je een versienummer ziet, zoals `git version 2.43.0`.

Je typt in dit hoofdstuk alleen de regels uit de codeblokken, één per keer, telkens gevolgd door **Enter**. De opdrachten zijn gelijk in PowerShell, Zsh en Bash. [Git · Downloads](https://git-scm.com/downloads)

<details>
<summary>Hulp bij deze stap</summary>

- **`git` wordt niet herkend:** installeer Git via de link hierboven of gebruik de installatie van de opleiding. Sluit daarna de editor en open hem opnieuw.
- **Je versie is ouder dan 2.23:** `git restore` bestaat dan nog niet. Gebruik in stap 7 `git checkout HEAD -- agenda.md`, of werk Git bij.
- **Je hebt `miniVaultOefening` niet meer:** download de [oefenvault van Ch3](scorm/package/downloads/miniVaultOefening.zip). Ze bevat de map zoals ze er na Ch2 uitziet.

</details>

### 2. Maak van je vault een repository

**Opdracht**

1. Typ deze vier regels, één per keer:

   ```bash
   git init
   git config --local user.name 'Noor Voorbeeld'
   git config --local user.email 'noor@example.invalid'
   git status
   ```

2. Zoek in de uitvoer de kop **Untracked files**.

**Klaar als:** `git status` meldt **No commits yet** en onder **Untracked files** je bestanden en de mappen `archief/`, `berichten/` en `voorbereiding/` toont.

Een **repository** is een map waarvan Git de geschiedenis bijhoudt. `git init` maakt daarvoor een verborgen map `.git`. Daar staan straks al je checkpoints in, dus wijzig of verwijder die map niet. De naam en het e-mailadres zijn fictief en gelden met `--local` alleen voor deze map. **Untracked** betekent: Git ziet het bestand, maar houdt het nog niet bij.

De branch heet bij jou `main` of `master`. Beide zijn normaal.

### 3. Houd ruis buiten Git

**Opdracht**

1. Maak in de hoofdmap van `miniVaultOefening` een bestand `.gitignore` (met de punt vooraan) met deze inhoud, en sla op:

   ```text
   # Obsidian-instellingen en tijdelijke bestanden
   .obsidian/
   *.tmp
   ```

2. Maak in de hoofdmap een leeg bestand `oefen.tmp`.
3. Typ:

   ```bash
   git status --short
   ```

**Klaar als:** `.gitignore` in de lijst staat met `??` ervoor, en `oefen.tmp` er níét in staat.

Niet alles hoort in je geschiedenis. Obsidian bewaart in `.obsidian/` zijn eigen instellingen, en `.tmp`-bestanden zijn wegwerpbestanden. In `.gitignore` zet je een patroon per regel: een `/` op het einde betekent een map, `*` staat voor «eender welke tekst», en `#` begint een opmerking. `??` betekent untracked. Wil je zien wat Git bewust negeert, typ dan `git status --ignored --short`: daar staat `oefen.tmp` met `!!`.

<details>
<summary>Hulp bij deze stap</summary>

- **`oefen.tmp` staat er toch:** controleer of `.gitignore` echt zo heet en in de hoofdmap staat, niet in een submap. Op Windows mag het niet `.gitignore.txt` heten.
- **Je ziet `.gitignore` niet in de bestandsboom:** sommige bestandsbeheerders verbergen bestanden met een punt vooraan. Maak het daarom in de editor.

</details>

### 4. Leg je eerste checkpoint vast

**Opdracht**

1. Zet alles klaar en kijk wat er klaarstaat:

   ```bash
   git add .
   git status
   ```

2. Controleer dat onder **Changes to be committed** geen `.tmp`-bestand en geen `.obsidian/` staat.
3. Leg het checkpoint vast en bekijk de geschiedenis:

   ```bash
   git commit -m 'Eerste checkpoint van de oefenvault'
   git log --oneline
   ```

**Klaar als:** `git log --oneline` één regel toont met jouw boodschap, en `git status` meldt **nothing to commit, working tree clean**.

Git werkt met drie lagen:

| Laag | Wat het is | Waarmee? |
| --- | --- | --- |
| Werkmap | De bestanden zoals je ze in de editor ziet | Je editor |
| Staging | Wat mee gaat in de volgende commit | `git add` |
| Commit | Een vastgelegde toestand in de geschiedenis | `git commit` |

De punt in `git add .` staat voor «alles in deze map». Je kunt ook één bestand klaarzetten, zoals `git add samenvatting.md`. Een **commit** legt alleen vast wat in de staging staat. De code vooraan in `git log --oneline` is de **hash**: de unieke naam van je commit. Die is bij iedereen anders. Vergelijk je uitvoer gerust met de [verwachte uitvoer](referentie/verwachteUitvoer.md).

Je mag de terminal nu sluiten. Volgende week begin je met stap 5.

## Week 5 — Bekijken, herstellen en de uitdaging

### 5. Breng twee wijzigingen aan

**Opdracht**

1. Open `miniVaultOefening` en een terminal zoals in stap 1, en typ `git status`. Je werkmap hoort schoon te zijn.
2. Open `samenvatting.md` en zet deze regel vóór de regel `[Lesnotities](lesnotities.md)`, met een lege regel ertussen. Sla op.

   ```markdown
   - **Planning.** De derde taak heeft geen opgegeven deadline.
   ```

3. Open `agenda.md` en zet deze rij onder de rij van het feedbackoverleg. Sla op.

   ```markdown
   | Vrijdag 11 december 2026 | 16.00–17.00 uur | Definitieve presentatie | B204 |
   ```

4. Typ:

   ```bash
   git status --short
   ```

**Klaar als:** je twee regels ziet: ` M agenda.md` en ` M samenvatting.md`.

De eerste wijziging klopt: de lesnotities geven voor de derde taak geen deadline. De tweede is fout. De lesnotities noemen geen datum, uur of lokaal voor de presentatie. Het is dezelfde valkuil als in Ch1: B204 hoort bij het overleg, niet bij de presentatie. Je gaat die fout zo dadelijk terugzetten zonder de goede wijziging te verliezen. ` M` betekent: gewijzigd, maar nog niet klaargezet.

### 6. Lees de diff

**Opdracht**

1. Typ:

   ```bash
   git diff
   ```

2. Zoek in de uitvoer de regel met `+` bij `agenda.md` en de regel met `+` bij `samenvatting.md`.
3. Beslis per bestand: houden of terugzetten.

**Klaar als:** je de foute agendarij en de goede planningsregel elk in de diff kunt aanwijzen.

Een **diff** toont wat er veranderde sinds je laatste commit. Lees hem zo:

| Wat je ziet | Betekenis |
| --- | --- |
| `--- a/agenda.md` en `+++ b/agenda.md` | De oude en de nieuwe versie van het bestand |
| `@@ -3,6 +3,7 @@` | Waar het blok staat: vanaf regel 3, nu één regel langer |
| Regel met `+` | Komt erbij |
| Regel met `-` | Verdwijnt of is veranderd |
| Regel zonder teken | Context, onveranderd |

Een gewijzigde regel zie je als een `-`-regel (oud) direct gevolgd door een `+`-regel (nieuw). Is de diff langer dan je scherm, blader dan met de pijltjes en druk op **q** om te stoppen. Alleen de omvang zien? Gebruik `git diff --stat`.

### 7. Zet alleen agenda.md terug

**Opdracht**

1. Typ:

   ```bash
   git restore agenda.md
   git status --short
   ```

2. Open `agenda.md` en controleer dat de presentatierij weg is.
3. Open `samenvatting.md` en controleer dat je planningsregel er nog staat.

**Klaar als:** `git status --short` alleen nog ` M samenvatting.md` toont.

`git restore` zet één bestand terug naar je laatste checkpoint. De andere bestanden blijven zoals ze zijn. Dat is het verschil met «alles ongedaan maken»: je kiest per bestand. Let op: een teruggezette wijziging die nooit gecommit werd, is echt weg.

<details>
<summary>Hulp bij deze stap</summary>

- **`git restore` bestaat niet:** typ `git checkout HEAD -- agenda.md`. Dat doet hetzelfde in oudere Git-versies.
- **Je had `agenda.md` al met `git add` klaargezet:** typ eerst `git restore --staged agenda.md` en daarna `git restore agenda.md`.
- **Je zette per ongeluk ook `samenvatting.md` terug:** voeg de planningsregel opnieuw toe. Je checkpoint is niet geraakt.

</details>

### 8. Leg de verbetering vast

**Opdracht**

1. Zet het goede bestand klaar en bekijk wat er in de commit komt:

   ```bash
   git add samenvatting.md
   git diff --staged
   ```

2. Controleer dat je alleen de planningsregel ziet.
3. Leg vast:

   ```bash
   git commit -m 'Deadline van de derde taak in de samenvatting'
   git log --oneline
   ```

**Klaar als:** `git log --oneline` twee commits toont, met je nieuwe bovenaan, en `git status` een schone werkmap meldt.

`git diff --staged` toont precies wat er in je volgende commit gaat. Kijk daar altijd even naar vóór je commit: iets terughalen uit een commit is meer werk dan het niet klaarzetten. Schrijf in de boodschap wát er in de commit zit, kort en concreet.

### 9. Uitdaging: de opruimactie van de agent

Een AI-agent kreeg de opdracht je vault «op te ruimen». Hij meldt trots:

> Opruiming klaar. Ik heb vier verbeteringen gedaan:
> 1. `voorbereiding/labo2.md`: kapotte bronlink hersteld.
> 2. `voorbereiding/labo2.md`: herinnering voor het labojournaal toegevoegd.
> 3. `agenda.md`: labo 2 ingepland.
> 4. `lesnotities.md`: het einduur van het overleg verduidelijkt.

Git toont wat er écht gebeurde. Er zitten **drie ongewenste wijzigingen** in, en één daarvan staat niet in het verslag. Je hebt **15 minuten**.

**Opdracht**

1. Zet een timer op 15 minuten.
2. Download [`agentOpruiming.zip`](startbestanden/agentOpruiming.zip) en pak hem uit naast `miniVaultOefening`, niet erin.
3. Open de map `opruimVault` in je editor en open een terminal.
4. Typ `git status` en `git diff`. Vergelijk elke wijziging met de berichten in `berichten/` en met wat je in Ch2 vond.
5. Zet de drie ongewenste wijzigingen terug met `git restore`.
6. Zet het goede bestand klaar, controleer met `git diff --staged` en commit met een passende boodschap.

**Klaar als:** `git status` een schone werkmap meldt, `git log --oneline` twee commits toont, en je nieuwe commit alleen goede wijzigingen bevat.

**Tip:** een bron pas je nooit aan om ze te laten kloppen met je notitie. En wat staat er in `git status` dat niet in het verslag staat?

<details>
<summary>Oplossing</summary>

| Wijziging | Goed of fout? | Waarom |
| --- | --- | --- |
| `voorbereiding/labo2.md`: bronlink `docnet` → `docent` | Goed | De link werkt nu. |
| `voorbereiding/labo2.md`: labojournaal | Goed | Het bericht van 7 december vraagt het, met bronlink. |
| `agenda.md`: labo 2 in E1.07 | **Fout** | E1.07 is achterhaald. Labo 2 is in E2.12 (bericht van 10 december). |
| `lesnotities.md`: 14.30 → 15.00 uur | **Fout** | Dat is de bron zelf. Die verander je niet. |
| `berichten/2026-12-09-groep.md` verwijderd | **Fout** | Niet gemeld in het verslag, en een bron gooi je niet weg. |

```bash
git restore agenda.md lesnotities.md berichten/2026-12-09-groep.md
git add voorbereiding/labo2.md
git diff --staged
git commit -m 'Bronlink en labojournaal in labo2'
```

`git restore` brengt ook een verwijderd bestand terug. Het logbestand `opruimverslag.tmp` zie je niet in `git status`: je `.gitignore` houdt het buiten. Meer uitleg staat in de [referentie](referentie/uitdaging/oplossing.md).

</details>

**Bonus met eigen materiaal.** Heb je een map met eigen, niet-gevoelige notities, zoals labojournaals of samenvattingen? Zet ze onder Git met stap 2 tot 4. Voortaan zie je bij elke wijziging, ook die van een agent, wat er veranderde.

Bewaar `miniVaultOefening` met de map `.git`. In [Ch4](../Ch4/leerpad.md) bekijk je wat een AI-systeem doet tussen opdracht en antwoord.

<details>
<summary>Hulp bij problemen</summary>

| Situatie | Wat doe je? |
| --- | --- |
| Git vraagt om een naam of e-mailadres | Voer de twee `git config --local`-regels uit stap 2 uit. |
| Je branch heet `master` in plaats van `main` | Prima. Gebruik de naam die `git status` toont. |
| `git init` meldt «Reinitialized existing Git repository» | De map was al een repository. Controleer met `git log --oneline`. Maak geen tweede repository in een submap. |
| De diff toont elke regel als gewijzigd zonder zichtbaar verschil | Waarschijnlijk regeleinden (Windows tegenover macOS/Linux). Wijzig niets blind en vraag het aan de docent. |
| `git status` in `opruimVault` meldt «not a git repository» | De map `.git` ging verloren bij het uitpakken. Pak de zip opnieuw uit met de ingebouwde uitpakker van je systeem. |
| `.gitignore` lijkt niet te werken | Het werkt alleen voor bestanden die nog niet gecommit zijn. Een gevolgd bestand haal je eruit met `git rm --cached <bestand>`. |
| De diff blijft hangen met `:` onderaan | Je zit in de bladerweergave. Druk op **q**. |

Meer over de commando's vind je in de [Git-naslag](referentie/naslagGit.md) en de officiële [Git-documentatie](https://git-scm.com/doc).

</details>

## Voor de docent

### Demo · remote, branch en pull request (20 minuten, week 5, na de uitdaging)

Studenten doen dit pas zelf in [Ch6](../Ch6/githubLeerpad.md). Hier tonen ze alleen waar een checkpoint naartoe kan.

1. Gebruik een aparte oefenkopie en een vooraf klaargezette GitHub-repository met uitsluitend fictieve gegevens.
2. Koppel en push:

   ```bash
   git remote add origin 'https://github.com/<oefenaccount>/miniVaultOefening.git'
   git remote -v
   git push -u origin main
   ```

3. Maak op GitHub de branch `verduidelijkVersieafspraak`, wijzig er één zin in `samenvatting.md`, en open een pull request met **base** `main` en **compare** `verduidelijkVersieafspraak`.
4. Laat de klas in **Files changed** de gewijzigde regel aanwijzen. Merk op: het is dezelfde diff als in de terminal. Merge pas daarna.
5. Haal de wijziging lokaal op met `git pull --ff-only` en toon `git log --oneline`.

Begrippen (`remote`, `origin`, `push`, `pull`, `clone`, branch, pull request) staan in de [naslag](referentie/naslagGit.md#remotes). Gebruik nooit echte gegevens in een publieke repository: ook de geschiedenis is leesbaar.

### De uitdaging opnieuw maken

`agentOpruiming.zip` wordt gemaakt met [`maakAgentOpruiming.sh`](referentie/uitdaging/maakAgentOpruiming.sh) uit de referentiebestanden van Ch1 en Ch2. Pas je die aan, draai het script dan opnieuw vanuit de hoofdmap van de repo.

### Tijdsindeling

Gebruik de [Marp-slides](cursus/slides.md). Studenten doen elke stap meteen mee in hun eigen terminal.

| Verstreken tijd | Week 4 | Week 5 |
| --- | --- | --- |
| 0–40 min | Stap 1 · Terminal en Git controleren | Stap 5 · Twee wijzigingen aanbrengen |
| 40–90 min | Stap 2 · Repository maken | Stap 6 · Diff lezen |
| 90–120 min | Stap 3 · `.gitignore` en `oefen.tmp` | Stap 7 · Alleen agenda.md terugzetten |
| 120–135 min | Pauze | Pauze |
| 135–190 min | Stap 4 · Staging en eerste commit | Stap 8 · Verbetering vastleggen |
| 190–240 min | Stap 4 · Drie lagen, `git log`, hulp bij achterblijvers | Stap 9 · Uitdaging, nabespreking en docentdemo |
