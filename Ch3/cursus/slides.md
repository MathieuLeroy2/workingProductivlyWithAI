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

<!-- _paginate: false -->

# Basis Git

**Een agent «ruimde je vault op». Wat veranderde er echt?**

Na deze twee weken zie je het in één commando, en zet je alleen de fouten terug.

<!-- Docent · Ch3/leerpad.md, 9 stappen over twee weken. Kondig de uitdaging van week 5 meteen aan: dat is waar studenten naartoe werken. Alles is lokaal, geen GitHub-account nodig. -->

---

## Twee weken

| Week | Wat je doet |
| --- | --- |
| 4 | Je vault onder Git zetten en een eerste checkpoint maken |
| 5 | Wijzigingen lezen, één terugzetten, en de uitdaging |

**Je werkt in `miniVaultOefening` uit Ch2.**

<!-- Wie de map niet meer heeft: downloads/miniVaultOefening.zip in het SCORM-pakket. -->

---

## Controleer je gereedschap

```text
pwd            (of Get-Location)
git --version
```

Het pad eindigt op `miniVaultOefening`.

<!-- Stap 1. Terminal openen zoals in Ch2 stap 7. git restore bestaat vanaf Git 2.23; anders git checkout HEAD -- bestand. -->

---

## Maak een repository

```text
git init
git config --local user.name 'Noor Voorbeeld'
git config --local user.email 'noor@example.invalid'
git status
```

**Untracked** = Git ziet het, maar houdt het nog niet bij.

<!-- Stap 2. In de hoofdmap, niet in een submap. Wijs de verborgen map .git aan. main of master: beide normaal. -->

---

## Houd ruis buiten Git

```text
# Obsidian-instellingen en tijdelijke bestanden
.obsidian/
*.tmp
```

Maak ook `oefen.tmp`. Staat het in `git status --short`?

<!-- Stap 3. Nee: .gitignore negeert het. .gitignore zelf staat er wel bij met ??. Op Windows: let op .gitignore.txt. -->

---

## Drie lagen

| Laag | Wat er staat | Commando |
| --- | --- | --- |
| Werkmap | De bestanden op schijf | Je editor |
| Staging | Wat mee gaat in de volgende commit | `git add` |
| Commit | Een vastgelegde toestand | `git commit` |

**Een commit bevat alleen wat in de staging staat.**

<!-- Stap 4. Laat studenten de drie lagen aanwijzen voor ze iets uitvoeren. -->

---

## Leg het checkpoint vast

```text
git add .
git status
git commit -m 'Eerste checkpoint van de oefenvault'
git log --oneline
```

**Staat er een `.tmp`-bestand onder Changes to be committed?**

<!-- Stap 4. Vergelijk met Ch3/referentie/verwachteUitvoer.md. De hash is bij iedereen anders. Einde week 4. -->

---

<!-- _paginate: false -->

# Week 5

**Bekijken, herstellen en de uitdaging**

<!-- Laat iedereen git status tonen: de werkmap hoort schoon te zijn. -->

---

## Eén goede, één foute wijziging

`samenvatting.md`

```markdown
- **Planning.** De derde taak heeft geen opgegeven deadline.
```

`agenda.md`

```markdown
| Vrijdag 11 december 2026 | 16.00–17.00 uur | Definitieve presentatie | B204 |
```

<!-- Stap 5. Waarom is de agendarij fout? De lesnotities noemen geen datum, uur of lokaal voor de presentatie. Dezelfde valkuil als in Ch1. -->

---

## Lees de diff

```diff
 | Woensdag 9 december 2026 | 14.00–14.30 uur | Feedbackoverleg | B204 |
+| Vrijdag 11 december 2026 | 16.00–17.00 uur | Definitieve presentatie | B204 |
```

`+` komt erbij · `-` verdwijnt · zonder teken: context

<!-- Stap 6. Laat een student per bestand zeggen: houden of terugzetten. Blijft de diff hangen met : onderaan, druk q. -->

---

## Zet alleen terug wat fout is

```text
git restore agenda.md
git status --short
```

` M samenvatting.md` blijft staan.

<!-- Stap 7. Een teruggezette, nooit gecommitte wijziging is echt weg. Al gestaged? Eerst git restore --staged agenda.md. -->

---

## Kijk vóór je commit

```text
git add samenvatting.md
git diff --staged
git commit -m 'Deadline van de derde taak in de samenvatting'
git log --oneline
```

<!-- Stap 8. git diff --staged toont precies wat in de commit gaat. Twee commits, schone werkmap. -->

---

## Uitdaging · 15 minuten

Een agent ruimde `opruimVault` op en meldt **vier verbeteringen**.

Er zitten **drie ongewenste wijzigingen** in. Eén staat niet in het verslag.

1. `git status` en `git diff`
2. Zet de drie fouten terug
3. Commit alleen wat goed is

<!-- Stap 9. Zet een zichtbare timer. Oplossing in Ch3/referentie/uitdaging/oplossing.md: goed is labo2.md (bronlink en labojournaal); fout zijn agenda.md (E1.07 achterhaald), lesnotities.md (bron aangepast) en het verwijderde groepsbericht (niet gemeld). -->

---

## Wat zag Git dat het verslag niet zei?

- Welke wijziging stond niet in het verslag?
- Waarom pas je een bron nooit aan?

**In Ch5 werkt een agent echt in je bestanden. Eerst een checkpoint, dan de diff.**

<!-- Nabespreking. Daarna de docentdemo remote, branch en pull request (Voor de docent in het leerpad). -->

---

## Docent · remote, branch en pull request

```text
git remote add origin 'https://github.com/<oefenaccount>/miniVaultOefening.git'
git push -u origin main
```

Branch `verduidelijkVersieafspraak` → pull request → **Files changed** → merge → `git pull --ff-only`

**In de PR zie je dezelfde diff als in je terminal.**

<!-- Demo, 20 minuten, alleen fictieve gegevens. Studenten hoeven geen account; in Ch6 doen ze dit zelf. -->
