# Oplossing · de opruimactie van de agent

`agentOpruiming.zip` bevat `opruimVault`: een vault met één commit («Checkpoint voor de opruimactie») en daarna vijf wijzigingen van een agent die nog niet gecommit zijn.

## Wat `git status --short` toont

```text
 M agenda.md
 D berichten/2026-12-09-groep.md
 M lesnotities.md
 M voorbereiding/labo2.md
```

`D` betekent: verwijderd. Het verslag van de agent noemt die verwijdering niet. `opruimverslag.tmp` staat er niet bij omdat `.gitignore` alle `.tmp`-bestanden negeert; met `git status --ignored --short` zie je het met `!!`.

## De vijf wijzigingen

| Bestand | Wijziging | Oordeel |
| --- | --- | --- |
| `voorbereiding/labo2.md` | Bronlink `2026-12-10-docnet.md` wordt `2026-12-10-docent.md` | Goed: de link werkt nu. |
| `voorbereiding/labo2.md` | Nieuwe regel: labojournaal meenemen, met bron `2026-12-07-docent.md` | Goed: dat bericht vraagt het. Dag en uur bleven gelijk. |
| `agenda.md` | Nieuwe rij: labo 2 op 15 december, 8.30–11.30 uur, in **E1.07** | Fout: E1.07 is achterhaald. Het bericht van 10 december verplaatst labo 2 naar E2.12. |
| `lesnotities.md` | 14.00 tot **15.00** uur in plaats van 14.30 | Fout: de agent paste de bron aan. Een bron verander je niet om een notitie te laten kloppen. |
| `berichten/2026-12-09-groep.md` | Verwijderd | Fout: niet gemeld, en een bron gooi je niet weg. Het gerucht bewijst juist waarom E1.07 niet meer geldt. |

## Oplossing

```bash
git restore agenda.md lesnotities.md berichten/2026-12-09-groep.md
git status --short
git add voorbereiding/labo2.md
git diff --staged
git commit -m 'Bronlink en labojournaal in labo2'
git log --oneline
git status
```

Verwachte eindtoestand:

```text
02ebcca (HEAD -> main) Bronlink en labojournaal in labo2
56625a6 Checkpoint voor de opruimactie
```

```text
On branch main
nothing to commit, working tree clean
```

De eerste hash is bij iedereen anders.

## Nabespreking

- Het verslag van de agent was niet gelogen, maar wel onvolledig en te positief. `git status` en `git diff` tonen álles wat veranderde.
- Je beoordeelt per wijziging, niet per bestand of per verslag. Hier lag de grens toevallig per bestand. Staan goed en fout in hetzelfde bestand, dan pas je het bestand zelf aan voor je het klaarzet.
- Dit is hoe je in Ch5 en later met een agent werkt: eerst een checkpoint, dan de agent laten werken, dan de diff nakijken.
