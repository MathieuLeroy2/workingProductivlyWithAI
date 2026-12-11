# Ch3 · Basis Git — import- en testnotitie

## Lokaal gebouwd en getest

| Controle | Resultaat |
| --- | --- |
| Build | `sh scorm/build.sh Ch3/scorm ch3BasisGit "Basis Git" ch3BasisGitScorm.zip` — geslaagd |
| Zip | `Ch3/scorm/ch3BasisGitScorm.zip` met `imsmanifest.xml` in de hoofdmap |
| Test | `node scorm/test/run.js Ch3/scorm/package` — **PASS** |
| Stappen | 8 stappen plus de uitdaging als eindcontrole, alle controlepunten automatisch doorlopen |
| Opslag | `cmi.core.lesson_status` wordt `completed`; vrije tekst en redenen staan niet in `suspend_data` |
| Hervatten | Test hervat op stap 2 met een afgerond controlepunt |
| Uitdaging | `agentOpruiming.zip` handmatig nagespeeld met Git 2.43: vier gewijzigde paden, oplossing geeft twee commits en een schone werkmap |

## Inhoud

- `Ch3/scorm/package/assets/content.js` volgt `Ch3/leerpad.md`: elke stap opent met een **Opdracht**, daarna uitleg; alleen hulp bij problemen en de oplossing van de uitdaging zijn ingeklapt.
- Geen terugblikquiz en geen `procesbewijs.md` meer. De eindcontrole is de uitdaging «de opruimactie van de agent» (15 minuten, drie ongewenste wijzigingen).
- Per stap hoogstens twee korte controles. Elke stap heeft `xp: 10` en een badge; de uitdaging `xp: 50`.
- Vier inline SVG-schema's: route, de drie lagen, een diff lezen en gericht herstel.
- De docentdemo over remote, branch en pull request staat niet meer in het pakket, alleen in het leerpad onder **Voor de docent**.

## Downloads

| Bestand | Doel |
| --- | --- |
| `downloads/miniVaultOefening.zip` | De oefenvault zoals ze er na Ch2 uitziet: vijf Ch1-bestanden (met `prompt.md`), `berichten/`, `voorbereiding/` en `archief/` |
| `downloads/agentOpruiming.zip` | `opruimVault` met een map `.git`: één commit en daarna de niet-gecommitte wijzigingen van de agent. Gemaakt met `Ch3/referentie/uitdaging/maakAgentOpruiming.sh` |
| `downloads/verwachteUitvoer.md` | Voorbeeld van de verwachte Git-uitvoer |
| `downloads/naslagGit.md` | Naslag over Git en GitHub |

## Nog te doen in Toledo Ultra

1. Importeer `ch3BasisGitScorm.zip` als **SCORM 1.2** en kies één SCO/leerobject.
2. Zet voltooiing op basis van de SCORM-status; er is geen score.
3. Test in een proefcursus: start, hervatten op een eerdere stap, voltooien en de vier downloads.
4. Controleer dat `agentOpruiming.zip` na download en uitpakken op Windows en macOS de verborgen map `.git` behoudt (`git status` in `opruimVault` toont vier gewijzigde paden).

## Open punten

- `Ch4/leerpad.md` noemt nog `procesbewijs.md` in de bestandenlijst van de vault en kent `berichten/` nog niet. Buiten de scope van Ch3.
