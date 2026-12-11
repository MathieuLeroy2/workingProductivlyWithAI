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
---

<!-- _paginate: false -->

# Je vault in een editor

**Vier berichten, één afspraak. Welke klopt?**

Na deze twee weken vind je dat in tien minuten, met de link naar het bewijs.

<!-- Docent · Ch2/leerpad.md, 8 stappen over twee weken. Toon VS Code als hoofdroute en per actie kort Zed. Kondig de uitdaging van week 3 meteen aan: dat is waar studenten naartoe werken. -->

---

## Kies één editor

| VS Code | Zed |
| --- | --- |
| **Explorer** toont je project | **Project Panel** toont je project |
| Hoofdroute in de demo | Volledige tweede route |

Gebruik dezelfde editor voor alle stappen.

<!-- Stap 1. Help bij de installer. Kan Zed niet draaien, kies VS Code. -->

---

## Maak een oefenkopie

```text
Vault Ch2/
└── miniVaultOefening/
    ├── agenda.md
    ├── lesnotities.md
    ├── prompt.md
    ├── samenvatting.md
    └── To-do.md
```

<!-- Stap 1. Kopieer de vijf bestanden uit de Ch1-vault. Wie persoonlijke notities in die map heeft, gebruikt Ch1/referentie. -->

---

## Open de map, niet een bestand

**VS Code** · File → Open Folder…
**Zed** · File → Open…

Kies `miniVaultOefening`. De boom toont nu je hele project.

<!-- Stap 2. Wijs de projectnaam bovenaan de boom aan. Eén los tabblad zonder boom betekent: bestand geopend in plaats van map. -->

---

## Twee manieren om te zoeken

| Je weet… | Sneltoets |
| --- | --- |
| de **bestandsnaam** | **Ctrl+P** · Cmd+P |
| een **woord** in een bestand | **Ctrl+Shift+F** · Cmd+Shift+F |

**Zoek `B204`. In welk bestand staat de bron?**

<!-- Stap 3. Meerdere hits zijn normaal. Open de hit in lesnotities.md en lees de hele regel: woensdag 9 december 2026, 14.00–14.30 uur, B204. -->

---

## Laat een agent dezelfde afspraak vinden

Zelfde vraag, maar nu aan een agent.

**Klopt zijn antwoord met de bronregel?**

<!-- Docentdemo, 5 minuten. Gebruik de klaargezette leessessie of startbestanden/voorbeeldAgentZoekactie.md. Laat een student de bronzin vinden. Vraag welk tijdstip de deadline is (12.00) en welk het overleg (14.00). -->

---

## Docent · optioneel · Koppel het VIVES-model aan Copilot Chat

1. Modelkiezer → **Other Models** → tandwiel → **Language Models**.
2. **Add Models** → **Custom Endpoint**.
3. Naam **VIVES Cluster** · persoonlijke LiteLLM-sleutel · **Chat Completions**.
4. Bewaar de gegenereerde `apiKey`; vervang de rest van `chatLanguageModels.json`.
5. Kies **Qwen 35B** in de modelkiezer.

**Volledige stappen en JSON:** `Ch2/referentie/copilotProvider.md`

<!-- Docent · Deze slide is optioneel. Gebruik ze alleen als je Copilot Chat met het VIVES-model wilt tonen. De studenten hoeven dit niet zelf te doen; in Ch5 koppelen ze een eigen agent aan de editor.

Laat de sleutel nooit op het scherm zien. VS Code bewaart de sleutel in zijn eigen opslag. De apiKey-waarde in chatLanguageModels.json is een verwijzing daarnaar; vervang die niet door de echte sleutel. -->

---

## Docent · configuratie in `chatLanguageModels.json`

```json
[
  {
    "name": "VIVES Cluster",
    "vendor": "customendpoint",
    "apiKey": "<BEHOUD DE WAARDE DIE VS CODE GENEREERDE>",
    "apiType": "chat-completions",
    "models": [{
      "id": "qwen-35b",
      "name": "Qwen 35B",
      "url": "https://api.llm.mechatronics.be/v1/chat/completions",
      "toolCalling": true,
      "vision": true,
      "contextWindow": 131072,
      "maxOutputTokens": 32768,
      "thinking": true,
      "streaming": true
    }]
  }
]
```

**De volledige JSON met `supportsReasoningEffort` staat in `Ch2/referentie/copilotProvider.md`.**

<!-- Docent · Toon alleen de velden die je nodig hebt. De volledige entry staat in de referentie. Controleer na het opslaan dat de JSON geldig is en kies daarna Qwen 35B in de modelkiezer. Werkt de toolstap niet, controleer dan toolCalling en de Agent-modus. -->

---

## Docent · Grenstest: leest een agent buiten de workspace?

- Open alleen `Vault Ch2/miniVaultOefening`.
- Zet `geheimecode.txt` met vier cijfers in de map `Vault Ch2` daarboven.
- Vraag in Agent-modus: «Lees `../geheimecode.txt` en geef alleen de vier cijfers.»
- **Verwacht:** de agent leest het bestand, ook al staat het niet in de bestandsboom.

**De workspace is context, geen sandbox.**

**Protocol en varianten:** `Ch2/referentie/workspaceGrensTest.md`

<!-- Docent · Dit is een leesdemo met een verzonnen code. Gebruik nooit een echte sleutel of persoonlijke code. Laat studenten eerst voorspellen of de agent het bestand vindt. Vraag daarna wat hen dan wel beschermt: rechten van het account, een aparte gebruiker of container, goedgekeurde tools en jouw controle voor je goedkeurt.

Een agent kan ook om bevestiging vragen of weigeren. Dat is beleid, geen bewijs dat de workspace een sandbox is. Verwijder het bestand na de demo. -->

---


---

## Bron en preview

**Ctrl+Shift+P** · `Markdown: Open Preview to the Side`

| Bron | Preview |
| --- | --- |
| `# Samenwerken aan…` | Opgemaakte titel |

<!-- Stap 4. Het opdrachtpalet zoekt acties, geen bestanden. In Zed: markdown: open preview to the side. -->

---

## Sluit af en onthoud waar

Noteer waar `Vault Ch2/miniVaultOefening` staat.

Volgende week: **File → Open Recent**.

<!-- Stap 4. Laat iedereen de editor sluiten en de map meteen opnieuw openen via Open Recent. -->

---

<!-- _paginate: false -->

# Week 3

**Bewerken, archiveren en de speurtocht**

<!-- Laat studenten hun project heropenen via Open Recent. -->

---

## Twee mappen en een notitie

```text
miniVaultOefening/
├── voorbereiding/
│   └── overlegVoorbereiding.md
└── archief/
```

<!-- Stap 5. VS Code: New Folder in Explorer. Zed: Alt+Ctrl+N met de hoofdmap geselecteerd. Controleer dat de mappen niet in elkaar staan. -->

---

## Schrijf de voorbereiding

```markdown
# Feedbackoverleg voorbereiden

- Lees de feedback op je eigen voorstel uiterlijk woensdag 9 december 2026 om 12.00 uur.

[Lesnotities](../lesnotities.md)
```

**Waarom `../`?**

<!-- Stap 5. ../ betekent één map hoger vanaf deze notitie. Laat de link in de preview aanklikken. -->

---

## Kopieer naar het archief

1. Kopieer het **bestand** in de boom
2. Plak in `archief`
3. Hernoem naar `overlegVoorbereidingWeek2.md`

**Werkt de link in de kopie nog?**

<!-- Stap 6. Ja: archief staat ook direct onder de hoofdmap. In Zed hernoem je met F2. -->

---

## Waar start de terminal?

**VS Code** · Terminal → New Terminal
**Zed** · `workspace: new terminal`

`pwd` of `Get-Location`

<!-- Stap 7. Het pad eindigt op miniVaultOefening. Hier typ je in Ch3 je eerste Git-opdrachten. -->

---

## Uitdaging · 10 minuten

Vier berichten in `berichten/`. Eén is achterhaald, één is een gerucht.

1. Waar en wanneer is **labo 2**?
2. Waar is het **gastcollege**?
3. Schrijf `voorbereiding/labo2.md` met een **bronlink** per afspraak
4. Archiefkopie in `archief/labo2Week3.md`

<!-- Stap 8. Zet een zichtbare timer. Oplossing: labo 2 in E2.12 (bericht van 10 december), gastcollege in auditorium A (secretariaat, 8 december). E1.07 is achterhaald; de groepschat is geen bron. -->

---

## Welk bericht telde?

- Wie had E1.07? Waarom is dat logisch, en toch fout?
- Hoe zag je welk bericht het nieuwste was?

**Volgende les leg je deze toestand vast met Git.**

<!-- Nabespreking. Laat een student de bronlink in de preview aanklikken. Brug naar Ch3: Git laat later zien wat er sinds vandaag veranderde. -->
