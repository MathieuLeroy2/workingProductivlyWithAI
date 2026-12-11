# Verwachte uitvoer van de Git-oefening

Dit bestand toont hoe de uitvoer van de oefening er in grote lijnen uitziet. Hashes, datums, paden en versienummers verschillen altijd. Vergelijk de **structuur** en de **betekenis**, niet de tekens letterlijk.

De voorbeelden zijn gemaakt in de oefenvault zoals ze er na Ch2 uitziet: de vijf Ch1-bestanden (met `prompt.md`), de map `berichten` en de mappen `voorbereiding` en `archief` met elk twee notities. De branch heet hier `main`; bij jou kan dat `master` zijn.

## Stap 2 · Na `git init` en `git status`

```text
Initialized empty Git repository in /pad/naar/miniVaultOefening/.git/
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	.obsidian/
	To-do.md
	agenda.md
	archief/
	berichten/
	lesnotities.md
	prompt.md
	samenvatting.md
	voorbereiding/

nothing added to commit but untracked files present (use "git add" to track)
```

`.obsidian/` zie je alleen als je de map ook in Obsidian opende.

## Stap 3 · Na `.gitignore` en `oefen.tmp`: `git status --short`

```text
?? .gitignore
?? To-do.md
?? agenda.md
?? archief/
?? berichten/
?? lesnotities.md
?? prompt.md
?? samenvatting.md
?? voorbereiding/
```

`.gitignore` staat er zelf bij: je commit de afspraak mee. `.obsidian/` en `oefen.tmp` staan er niet meer bij. Met `git status --ignored --short` komen ze onderaan bij:

```text
!! .obsidian/
!! oefen.tmp
```

## Stap 4 · Na `git add .` en `git status`

```text
On branch main

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
	new file:   .gitignore
	new file:   To-do.md
	new file:   agenda.md
	new file:   archief/labo2Week3.md
	new file:   archief/overlegVoorbereidingWeek2.md
	new file:   berichten/2026-12-07-docent.md
	new file:   berichten/2026-12-08-secretariaat.md
	new file:   berichten/2026-12-09-groep.md
	new file:   berichten/2026-12-10-docent.md
	new file:   lesnotities.md
	new file:   prompt.md
	new file:   samenvatting.md
	new file:   voorbereiding/labo2.md
	new file:   voorbereiding/overlegVoorbereiding.md
```

## Stap 4 · Na de eerste commit

```text
[main (root-commit) 9aaef40] Eerste checkpoint van de oefenvault
 14 files changed, 123 insertions(+)
 create mode 100644 .gitignore
 create mode 100644 To-do.md
 ...
 create mode 100644 voorbereiding/overlegVoorbereiding.md
```

Het aantal bestanden en regels hangt af van je eigen inhoud.

```text
9aaef40 (HEAD -> main) Eerste checkpoint van de oefenvault
```

## Stap 5 · Na de twee wijzigingen: `git status --short`

```text
 M agenda.md
 M samenvatting.md
```

De spatie vóór de `M` betekent: gewijzigd in de werkmap, nog niet in de staging.

## Stap 6 · `git diff`

```diff
diff --git a/agenda.md b/agenda.md
index 38a2396..9527607 100644
--- a/agenda.md
+++ b/agenda.md
@@ -3,6 +3,7 @@
 | Datum | Tijd | Afspraak | Plaats |
 | --- | --- | --- | --- |
 | Woensdag 9 december 2026 | 14.00–14.30 uur | Feedbackoverleg | B204 |
+| Vrijdag 11 december 2026 | 16.00–17.00 uur | Definitieve presentatie | B204 |

 Datum, tijd en plaats van de definitieve presentatie zijn niet vermeld in de lesnotities.

diff --git a/samenvatting.md b/samenvatting.md
index 3c2139b..618a2e8 100644
--- a/samenvatting.md
+++ b/samenvatting.md
@@ -6,4 +6,6 @@ Verdeel bij de start van het groepswerk wie welke taak opneemt. Lees de feedback
 - **Feedbackronde.** Lees eerst de opmerkingen en kies tijdens het overleg welke jullie verwerken.
 - **Versieafspraak.** Werk in één gedeeld groepsdocument.

+- **Planning.** De derde taak heeft geen opgegeven deadline.
+
 [Lesnotities](lesnotities.md)
```

De `index`-regel bevat de verkorte hashes van de oude en de nieuwe blob. Die zijn bij jou anders. De `@@`-regel toont het regelbereik van het blok.

## Stap 7 · Na `git restore agenda.md`

```text
 M samenvatting.md
```

```text
 samenvatting.md | 2 ++
 1 file changed, 2 insertions(+)
```

`git diff -- agenda.md` geeft geen uitvoer. Dat is het bewijs dat alleen `agenda.md` terug op het checkpoint staat.

## Stap 8 · Na `git add samenvatting.md` en `git diff --staged`

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   samenvatting.md
```

```diff
diff --git a/samenvatting.md b/samenvatting.md
index 3c2139b..618a2e8 100644
--- a/samenvatting.md
+++ b/samenvatting.md
@@ -6,4 +6,6 @@ Verdeel bij de start van het groepswerk wie welke taak opneemt. Lees de feedback
 - **Feedbackronde.** Lees eerst de opmerkingen en kies tijdens het overleg welke jullie verwerken.
 - **Versieafspraak.** Werk in één gedeeld groepsdocument.

+- **Planning.** De derde taak heeft geen opgegeven deadline.
+
 [Lesnotities](lesnotities.md)
```

## Stap 8 · Na de tweede commit

```text
[main 69b89df] Deadline van de derde taak in de samenvatting
 1 file changed, 2 insertions(+)
```

```text
69b89df (HEAD -> main) Deadline van de derde taak in de samenvatting
9aaef40 Eerste checkpoint van de oefenvault
```

```text
On branch main
nothing to commit, working tree clean
```

## Wat je zelf controleert

| Controle | Verwachte uitkomst |
| --- | --- |
| `git log --oneline` | Twee commits, met je eigen boodschappen |
| `git status` | Schone werkmap |
| `git status --ignored --short` | `oefen.tmp` met `!!` |
| Inhoud `agenda.md` | Alleen het feedbackoverleg, geen presentatierij |
| Inhoud `samenvatting.md` | De planningsregel staat vóór de bronlink |

De oplossing van de uitdaging staat in [uitdaging/oplossing.md](uitdaging/oplossing.md).
