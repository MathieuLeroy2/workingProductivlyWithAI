# Het VIVES-model koppelen aan GitHub Copilot Chat in VS Code

Dit is de docentroute voor **VS Code Copilot Chat**. Je voegt het VIVES LLM-cluster één keer toe als aangepast model. Daarna kies je **Qwen 35B** in de gewone modelkiezer wanneer je een chat start.

Gebruik dit als aanvulling op de korte agentdemo in [stap 3 van het leerpad](../leerpad.md#voor-de-docent). De studenten hoeven dit niet zelf te doen; in Ch5 koppelen ze een eigen agent aan de editor.

## Voor je begint

| Nodig | Controle |
| --- | --- |
| VS Code met de GitHub Copilot Chat-extensie | Je ziet het Copilot-pictogram in de activiteitenbalk. |
| Een GitHub-account met Copilot-toegang | Je kunt Copilot Chat openen en een gewoon antwoord krijgen. |
| Je persoonlijke LiteLLM-sleutel | Je hebt de sleutel van de opleiding gekregen. Deel hem niet en zet hem niet in een repo. |
| Netwerktoegang tot `api.llm.mechatronics.be` | Je kunt de VIVES-API bereiken, ook buiten de campus of via de afgesproken VPN. |

Sommige organisaties schakelen aangepaste modellen in Copilot Chat uit. Krijg je de optie **Custom Endpoint** niet te zien, controleer dan eerst het beleid van de opleiding of van je organisatie. Dat is geen fout in je configuratie.

## Stap 1 · Open de modelkiezer

Open Copilot Chat. Klik op de **modelkiezer** naast het invoerveld. Onder **Other Models** klik je op het **tandwiel** om de instellingen **Language Models** te openen.

> Schermafbeelding: de modelkiezer met **Other Models** en het tandwiel linksonder.

## Stap 2 · Voeg een aangepast endpoint toe

Kies **Add Models** en daarna **Custom Endpoint**.

> Schermafbeelding: **Add Models** met de keuze **Custom Endpoint**.

## Stap 3 · Geef de provider een naam en sleutel

1. Vul als naam **VIVES Cluster** in.
2. Vul je **persoonlijke LiteLLM-sleutel** in wanneer VS Code daarom vraagt.
3. Kies als **API Type** de optie **Chat Completions**.

> Schermafbeelding: het formulier met **VIVES Cluster**, het sleutelveld en **Chat Completions**.

## Stap 4 · Bewerk `chatLanguageModels.json`

VS Code opent het bestand `chatLanguageModels.json`. **Behoud de `apiKey`-waarde die VS Code zelf heeft gegenereerd.** Die waarde verwijst naar de sleutelopslag van VS Code; het is niet de ruwe sleutel zelf. Vervang de rest van de entry door deze configuratie:

```json
[
  {
    "name": "VIVES Cluster",
    "vendor": "customendpoint",
    "apiKey": "<BEHOUD DE WAARDE DIE VS CODE GENEREERDE — WIJZIG DIE NIET>",
    "apiType": "chat-completions",
    "models": [
      {
        "id": "qwen-35b",
        "name": "Qwen 35B",
        "url": "https://api.llm.mechatronics.be/v1/chat/completions",
        "apiType": "chat-completions",
        "toolCalling": true,
        "vision": true,
        "contextWindow": 131072,
        "maxOutputTokens": 32768,
        "thinking": true,
        "supportsReasoningEffort": ["low", "medium", "xhigh"],
        "reasoningEffortFormat": "chat-completions",
        "streaming": true
      }
    ]
  }
]
```

Sla het bestand op. Controleer dat de JSON geldig is: geen komma na het laatste veld, rechte aanhalingstekens en de volledige URL met `/v1/chat/completions`.

## Stap 5 · Kies het model

Open opnieuw de modelkiezer en kies **Qwen 35B**. Het model accepteert tekst, schermafbeeldingen en andere afbeeldingen en ondersteunt tools. Kies **medium** of **xhigh** in de kiezer wanneer een taak meer redeneerwerk vraagt.

## Controleren of de koppeling werkt

Doe deze controle met een fictief bestand, niet met echte gegevens.

1. Open een kleine oefenmap in VS Code, bijvoorbeeld `miniVaultOefening`.
2. Open Copilot Chat in **Agent**-modus.
3. Vraag: «Lees `lesnotities.md` en noem alleen de titel. Wijzig niets.»
4. Het antwoord moet de titel «Samenwerken aan een groepspresentatie» geven en de toolaanroep moet naar `lesnotities.md` verwijzen.
5. Vraag daarna: «Citeer de zin met het feedbackoverleg.» Het antwoord moet woensdag 9 december 2026, 14.00–14.30 uur en B204 bevatten.

Werkt de tekststap maar niet de toolstap, controleer dan of `toolCalling` op `true` staat en of je in Agent- en niet in Ask-modus zit.

## Veiligheid en sleutelbeheer

- De LiteLLM-sleutel is **persoonlijk**. Deel hem niet met studenten, zet hem niet in een Markdown-bestand en commit hem niet.
- De `apiKey` in `chatLanguageModels.json` is een verwijzing naar de sleutelopslag. Vervang die waarde niet door je echte sleutel.
- Maak geen schermafbeelding van het sleutelveld of van een bestand met de sleutel.
- Is je sleutel toch gelekt, vraag dan een nieuwe sleutel aan en trek de oude in.
- Een geopende workspace is **geen sandbox**. Zie de [grenstest](workspaceGrensTest.md) voor een demonstratie.
- Gebruik voor de les alleen fictieve bestanden. Zet geen echte wachtwoorden, tokens of persoonlijke gegevens in de oefenmap of de bovenliggende map.

## Problemen oplossen

| Symptoom | Controle |
| --- | --- |
| **Custom Endpoint** staat er niet | Controleer de versie van VS Code en Copilot Chat en het organisatiebeleid. |
| **Qwen 35B** staat niet in de kiezer | Sla `chatLanguageModels.json` op, herlaad het VS Code-venster en controleer de JSON. |
| HTTP 401 of 403 | De sleutel is ongeldig, verlopen of niet ingevuld. Vul de sleutel opnieuw in via de providerinstellingen. |
| HTTP 404 | Controleer de URL: die moet eindigen op `/v1/chat/completions`. |
| Geen streamend antwoord | Zet `streaming` op `true` en controleer je netwerk of VPN. |
| Tools werken niet | Zet `toolCalling` op `true`, gebruik Agent-modus en controleer of het model tools ondersteunt. |
| Afbeeldingen worden geweigerd | Controleer `vision` en gebruik een ondersteund afbeeldingsformaat. |
| Het bestand wordt bij een update overschreven | Open de provider opnieuw via **Language Models** en controleer je entry. Bewaar een kopie van de JSON buiten de repo. |

## Waarom deze configuratie

| Veld | Betekenis |
| --- | --- |
| `vendor: customendpoint` | VS Code gebruikt een eigen OpenAI-compatibel endpoint. |
| `apiType: chat-completions` | De VIVES-API volgt het Chat Completions-prototype. |
| `id: qwen-35b` | De modelnaam die de LiteLLM-gateway verwacht. |
| `contextWindow: 131072` | De contextlimiet van deze alias. |
| `maxOutputTokens: 32768` | De maximale uitvoer per antwoord. |
| `thinking` en `supportsReasoningEffort` | Het model kan met een gekozen redeneerintensiteit werken. |
| `toolCalling` en `vision` | Het model kan tools gebruiken en afbeeldingen lezen. |

Deze waarden gelden voor de alias `qwen-35b` op de VIVES-gateway. Wijzigt de gateway de modelnaam of limieten, pas dan de entry aan.
