/* Inhoud voor Ch2 — Werken in VS Code en Zed.
 * De motor staat in engine.js; dit bestand bevat alleen de cursusinhoud.
 */
(function () {
  "use strict";

  var cb = window.SCORM_UI.copyBlock;
  var fig = window.SCORM_UI.fig;

  var AGENT_PROMPT =
    "Zoek in lesnotities.md wanneer en waar het feedbackoverleg plaatsvindt.\n" +
    "Geef de datum, het begin- en einduur, het lokaal en de letterlijke bronzin.\n" +
    "Meld het als je de afspraak niet kunt bevestigen. Wijzig geen bestanden.";


  var VOORBEREIDING =
    "# Feedbackoverleg voorbereiden\n" +
    "\n" +
    "- Lees de feedback op je eigen voorstel uiterlijk woensdag 9 december 2026 om 12.00 uur.\n" +
    "\n" +
    "[Lesnotities](../lesnotities.md)";

  var LABO2_START =
    "# Labo 2 en gastcollege voorbereiden\n" +
    "\n" +
    "- Labo 2: … [Bron](../berichten/…)\n" +
    "- Gastcollege: … [Bron](../berichten/…)";

  var BERICHTEN = [
    ["2026-12-07-docent.md", "Labo 2 van het sensorproject is op dinsdag 15 december 2026 van 8.30 tot 11.30 uur in lokaal E1.07. Neem je labojournaal mee."],
    ["2026-12-08-secretariaat.md", "Het gastcollege over industriële sensoren op donderdag 17 december 2026 om 13.30 uur vindt plaats in auditorium A."],
    ["2026-12-09-groep.md", "Wie zet zijn schakelschema al in de gedeelde map? Graag vóór maandagavond, dan kan ik ernaar kijken. Ik denk dat labo 2 nog altijd in E1.07 is."],
    ["2026-12-10-docent.md", "Update: labo 2 verhuist wegens onderhoud naar lokaal E2.12. Dag en uur blijven hetzelfde."]
  ];

  function opdracht(items) {
    return '<div class="block note"><h3>Opdracht</h3><ol>' +
      items.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ol></div>";
  }
  function uitleg(title, html) {
    return '<div class="block learn"><h3>' + title + "</h3>" + html + "</div>";
  }
  function hulp(title, html) {
    return '<details class="solution"><summary>' + title + "</summary>" + html + "</details>";
  }
  function editors(vs, zed) {
    return "<ul><li><strong>VS Code:</strong> " + vs + "</li><li><strong>Zed:</strong> " + zed + "</li></ul>";
  }

  var SVG_ROADMAP = `
<svg viewBox="0 0 760 190" role="img" aria-labelledby="rmTitle rmDesc">
  <title id="rmTitle">Route van het leerpad in twee weken</title>
  <desc id="rmDesc">Week 2 omvat stap 1 tot 4: editor klaarzetten, projectmap openen, zoeken en preview. Week 3 omvat stap 5 tot 8: voorbereiding, archiefkopie, terminal en de speurtocht. resultaat onderbouwen.</desc>
  <defs><marker id="rmArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="30" width="330" height="130" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="185" y="60" text-anchor="middle" font-size="16" font-weight="700" fill="#0f766e">Week 2</text>
  <text x="185" y="86" text-anchor="middle" font-size="13" fill="#4a5c66">Stap 1–4</text>
  <text x="185" y="112" text-anchor="middle" font-size="13" fill="#14232b">Editor klaarzetten</text>
  <text x="185" y="132" text-anchor="middle" font-size="13" fill="#14232b">Openen, zoeken en lezen</text>
  <rect x="410" y="30" width="330" height="130" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="575" y="60" text-anchor="middle" font-size="16" font-weight="700" fill="#0f766e">Week 3</text>
  <text x="575" y="86" text-anchor="middle" font-size="13" fill="#4a5c66">Stap 5–8</text>
  <text x="575" y="112" text-anchor="middle" font-size="13" fill="#14232b">Bewerken en archiveren</text>
  <text x="575" y="132" text-anchor="middle" font-size="13" fill="#14232b">Uitdaging: de speurtocht</text>
  <line x1="350" y1="95" x2="408" y2="95" stroke="#0f766e" stroke-width="2" marker-end="url(#rmArrow)"/>
  <text x="380" y="180" text-anchor="middle" font-size="13" fill="#4a5c66">Eén editor voor alle stappen: VS Code of Zed.</text>
</svg>`;

  var SVG_TREE = `
<svg viewBox="0 0 760 300" role="img" aria-labelledby="treeTitle treeDesc">
  <title id="treeTitle">Eindstructuur van de oefenmap</title>
  <desc id="treeDesc">De hoofdmap miniVaultOefening bevat vijf Markdown-bestanden (met prompt.md), een map voorbereiding met overlegVoorbereiding.md en een map archief met overlegVoorbereidingWeek2.md.</desc>
  <rect x="20" y="20" width="720" height="260" rx="14" fill="#fbfefd" stroke="#0f766e" stroke-width="2"/>
  <rect x="40" y="40" width="220" height="34" rx="8" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="150" y="62" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">miniVaultOefening/</text>
  <line x1="150" y1="74" x2="150" y2="270" stroke="#0f766e" stroke-width="2"/>
  <line x1="150" y1="96" x2="180" y2="96" stroke="#0f766e" stroke-width="2"/>
  <line x1="150" y1="124" x2="180" y2="124" stroke="#0f766e" stroke-width="2"/>
  <line x1="150" y1="152" x2="180" y2="152" stroke="#0f766e" stroke-width="2"/>
  <line x1="150" y1="180" x2="180" y2="180" stroke="#0f766e" stroke-width="2"/>
  <line x1="150" y1="208" x2="180" y2="208" stroke="#0f766e" stroke-width="2"/>
  <line x1="150" y1="236" x2="180" y2="236" stroke="#0f766e" stroke-width="2"/>
  <line x1="150" y1="264" x2="180" y2="264" stroke="#0f766e" stroke-width="2"/>
  <rect x="180" y="84" width="520" height="24" rx="5" fill="#ffffff" stroke="#d3dee3"/>
  <text x="194" y="101" font-size="13" fill="#14232b">agenda.md</text>
  <rect x="180" y="112" width="520" height="24" rx="5" fill="#ffffff" stroke="#d3dee3"/>
  <text x="194" y="129" font-size="13" fill="#14232b">lesnotities.md</text>
  <rect x="180" y="140" width="520" height="24" rx="5" fill="#ffffff" stroke="#d3dee3"/>
  <text x="194" y="157" font-size="13" fill="#14232b">prompt.md</text>
  <rect x="180" y="168" width="520" height="24" rx="5" fill="#ffffff" stroke="#d3dee3"/>
  <text x="194" y="185" font-size="13" fill="#14232b">samenvatting.md</text>
  <rect x="180" y="196" width="520" height="24" rx="5" fill="#ffffff" stroke="#d3dee3"/>
  <text x="194" y="213" font-size="13" fill="#14232b">To-do.md</text>
  <rect x="180" y="224" width="520" height="24" rx="5" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="194" y="241" font-size="13" fill="#0b5a54">voorbereiding/overlegVoorbereiding.md</text>
  <rect x="180" y="252" width="520" height="24" rx="5" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="194" y="269" font-size="13" fill="#0b5a54">archief/overlegVoorbereidingWeek2.md</text>
</svg>`;

  var SVG_SEARCH = `
<svg viewBox="0 0 760 270" role="img" aria-labelledby="seTitle seDesc">
  <title id="seTitle">Zoeken op bestandsnaam en op inhoud</title>
  <desc id="seDesc">Ctrl+P of Cmd+P zoekt een bestand op naam en opent To-do.md. Ctrl+Shift+F of Cmd+Shift+F zoekt tekst in het hele project en toont de regel met B204 in lesnotities.md en agenda.md.</desc>
  <rect x="20" y="20" width="340" height="230" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="190" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#0f766e">Zoeken op bestandsnaam</text>
  <rect x="40" y="66" width="300" height="30" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="190" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Ctrl+P · Cmd+P</text>
  <text x="190" y="118" text-anchor="middle" font-size="13" fill="#14232b">Typ: To-do.md</text>
  <rect x="40" y="134" width="300" height="30" rx="6" fill="#ffffff" stroke="#0f766e"/>
  <text x="56" y="154" font-size="13" fill="#14232b">To-do.md</text>
  <text x="324" y="154" text-anchor="end" font-size="12" fill="#0b5a54">Enter</text>
  <text x="190" y="196" text-anchor="middle" font-size="12" fill="#4a5c66">Je springt naar één bestand.</text>
  <rect x="400" y="20" width="340" height="230" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="570" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#0f766e">Zoeken op inhoud</text>
  <rect x="420" y="66" width="300" height="30" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="570" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Ctrl+Shift+F · Cmd+Shift+F</text>
  <text x="570" y="118" text-anchor="middle" font-size="13" fill="#14232b">Zoek: B204</text>
  <rect x="420" y="134" width="300" height="26" rx="5" fill="#ffffff" stroke="#0f766e"/>
  <text x="434" y="152" font-size="12" fill="#14232b">lesnotities.md · regel met B204</text>
  <rect x="420" y="166" width="300" height="26" rx="5" fill="#f8fafb" stroke="#d3dee3"/>
  <text x="434" y="184" font-size="12" fill="#4a5c66">agenda.md · B204</text>
  <text x="570" y="240" text-anchor="middle" font-size="12" fill="#4a5c66">Je ziet de regels; controleer de bron.</text>
</svg>`;

  var SVG_RELPATH = `
<svg viewBox="0 0 760 250" role="img" aria-labelledby="rpTitle rpDesc">
  <title id="rpTitle">Het relatieve pad van de voorbereiding naar de bron</title>
  <desc id="rpDesc">Vanuit voorbereiding/overlegVoorbereiding.md betekent ../lesnotities.md: één map hoger naar miniVaultOefening en dan lesnotities.md openen.</desc>
  <defs><marker id="rpArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="40" y="30" width="680" height="46" rx="8" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="60" y="59" font-size="14" font-weight="700" fill="#0b5a54">miniVaultOefening/lesnotities.md</text>
  <text x="700" y="59" text-anchor="end" font-size="12" fill="#0b5a54">de bron</text>
  <rect x="40" y="160" width="680" height="46" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="60" y="189" font-size="14" fill="#14232b">miniVaultOefening/voorbereiding/overlegVoorbereiding.md</text>
  <text x="700" y="189" text-anchor="end" font-size="12" fill="#4a5c66">het vertrekpunt</text>
  <path d="M380,160 L380,80" stroke="#0f766e" stroke-width="2" fill="none" marker-end="url(#rpArrow)"/>
  <rect x="250" y="104" width="260" height="32" rx="6" fill="#ffffff" stroke="#0f766e"/>
  <text x="380" y="125" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">../lesnotities.md</text>
  <text x="380" y="232" text-anchor="middle" font-size="13" fill="#4a5c66">Eén map hoger, dan de bron openen.</text>
</svg>`;


  window.COURSE = {
    id: "ch2",
    kicker: "Hoofdstuk 2 · Elektronica-ICT",
    title: "Werken in VS Code en Zed",
    mission: "Open je vault als project, zoek in alle bestanden tegelijk, en haal in tien minuten uit vier berichten de afspraak die echt geldt.",
    objectives: [
      "Open de juiste map als project.",
      "Vind een bestand op naam en een regel op inhoud.",
      "Win de speurtocht: de nieuwste afspraak, met een bronlink."
    ],
    intro: {
      eyebrow: "Hoofdstuk 2 · Elektronica-ICT · eerste jaar",
      title: "Werken in VS Code en Zed",
      lead:
        "Je notities staan verspreid over losse bestanden en berichten. Die ene afspraak zoek je bestand per bestand, en net als je ze vindt, blijkt er een nieuwer bericht te zijn dat alles verandert.",
      body:
        "<p>In dit hoofdstuk open je je vault als één project in <strong>VS Code</strong> of <strong>Zed</strong>. Je doorzoekt alles tegelijk, maakt mappen en kopieën, en vindt je werk de volgende week terug.</p>" +
        '<div class="block note"><h3>Wat je aan het eind kunt</h3>' +
        "<p>In tien minuten uit vier berichten de juiste, nieuwste afspraak halen, met een link naar het bericht dat het bewijst. Dezelfde map gebruik je in Ch3 voor Git.</p></div>" +
        '<div class="block learn"><h3>Zo werkt dit pakket</h3><ul>' +
        "<li><strong>Zeven stappen</strong> over twee weken en een <strong>uitdaging</strong> als eindcontrole.</li>" +
        "<li>Elke stap begint met een <strong>opdracht</strong>. Kies één editor en gebruik die overal.</li>" +
        "<li>Je voortgang wordt bewaard, ook als je tussentijds stopt.</li>" +
        "</ul></div>" +
        fig(SVG_ROADMAP, "Week 2: klaarzetten, openen, zoeken en preview. Week 3: voorbereiding, archief, terminal en de speurtocht.") +
        '<div class="block note"><h3>Wat blijft waar?</h3>' +
        "<p>Wat je in dit pakket typt, blijft op je eigen toestel. Naar het LMS gaan alleen je voortgang, je behaalde controlepunten en je voltooiing. Er is geen score.</p></div>" +
        '<details class="solution"><summary>Tijdsindeling voor de live lessen</summary>' +
        '<div class="table-wrap"><table>' +
        "<tr><th>Verstreken tijd</th><th>Week 2</th><th>Week 3</th></tr>" +
        "<tr><td>0–40 min</td><td>Stap 1 · Editor en oefenmap</td><td>Stap 5 · Hervatten en mappen maken</td></tr>" +
        "<tr><td>40–80 min</td><td>Stap 2 · Map als project openen</td><td>Stap 5 · Voorbereiding en link</td></tr>" +
        "<tr><td>80–120 min</td><td>Stap 3 · Zoeken, daarna de agentdemo</td><td>Stap 6 · Archiefkopie</td></tr>" +
        "<tr><td>120–135 min</td><td>Pauze</td><td>Pauze</td></tr>" +
        "<tr><td>135–190 min</td><td>Stap 3 · Zelf zoeken in duo's</td><td>Stap 7 · Terminal</td></tr>" +
        "<tr><td>190–240 min</td><td>Stap 4 · Preview, sluiten en heropenen</td><td>Uitdaging en nabespreking</td></tr>" +
        "</table></div></details>"
    },
    steps: [
      {
        title: "Zet je editor en de oefenmap klaar",
        learn: "Je maakt een oefenkopie van je Ch1-vault, zodat je vrij kunt proberen.",
        do:
          opdracht([
            'Installeer VS Code of Zed als je die nog niet hebt: <a href="https://code.visualstudio.com/docs/getstarted/overview" target="_blank" rel="noopener">VS Code</a> · <a href="https://zed.dev/docs/installation" target="_blank" rel="noopener">Zed</a>.',
            "Maak in je bestandsbeheerder een map <code>Vault Ch2</code> met daarin een map <code>miniVaultOefening</code>.",
            'Zet de vijf Markdown-bestanden uit je Ch1-vault in <code>miniVaultOefening</code>, of download ze hier:<p><a class="btn-download" href="downloads/miniVaultOefening.zip" download>⬇ Download miniVaultOefening.zip</a></p>'
          ]) +
          cb("Vault Ch2/\n└── miniVaultOefening/\n    ├── agenda.md\n    ├── lesnotities.md\n    ├── prompt.md\n    ├── samenvatting.md\n    └── To-do.md") +
          hulp("Hulp bij deze stap",
            "<ul><li>Bevat je Ch1-map persoonlijke notities? Gebruik dan de zip hierboven.</li>" +
            "<li>Windows: gebruik de <strong>User Installer</strong>. macOS: sleep de app naar <strong>Apps</strong>. Linux: het pakket voor je distributie.</li>" +
            "<li>Draait Zed niet op je laptop? Kies VS Code.</li></ul>"),
        success: "Alle vijf de bestanden staan direct in <code>miniVaultOefening</code>.",
        xp: 10,
        badge: { id: "ch2-map", label: "Oefenmap klaar", icon: "📁" },
        items: [
          { type: "selfcheck", text: "De vijf bestanden staan direct in Vault Ch2/miniVaultOefening." }
        ]
      },
      {
        title: "Open de map als project",
        learn: "Als je de hele map opent, kan de editor straks in alle bestanden tegelijk zoeken.",
        do:
          opdracht([
            "Open de map, niet een los bestand:" +
              editors("<strong>File → Open Folder…</strong>, selecteer <code>miniVaultOefening</code>, klik op <strong>Select Folder</strong>. Open links <strong>Explorer</strong>.",
                      "<strong>File → Open…</strong>, selecteer <code>miniVaultOefening</code>, klik op <strong>Open</strong>. Klik op <strong>Project Panel</strong> als de boom niet zichtbaar is."),
            "Klik in de bestandsboom op <code>lesnotities.md</code>."
          ]) +
          uitleg("Projectmap en bestandsboom",
            "<p>De <strong>projectmap</strong> is de bovenste map van je werk. De <strong>bestandsboom</strong> toont wat erin staat. Vraagt VS Code of je de map vertrouwt? Controleer eerst dat het precies jouw oefenmap is.</p>" +
            fig(SVG_TREE, "De hoofdmap met de vijf bestanden. voorbereiding en archief maak je in week 3.")),
        success: "De bestandsboom toont bovenaan <code>miniVaultOefening</code>, met de vijf bestanden eronder.",
        xp: 10,
        badge: { id: "ch2-project", label: "Project geopend", icon: "🗂️" },
        items: [
          {
            type: "single",
            q: "Je ziet één tabblad met lesnotities.md, maar geen bestandsboom. Wat is er gebeurd?",
            options: [
              "Je opende een los bestand in plaats van de map.",
              "De editor is kapot.",
              "De andere bestanden zijn verdwenen."
            ],
            correct: 0,
            ok: "Juist. Open de map zelf via Open Folder of Open….",
            no: "Nog niet. Zonder boom heb je meestal een los bestand geopend, niet de map."
          }
        ]
      },
      {
        title: "Zoek op naam en op inhoud",
        learn: "Met Ctrl+P spring je naar een bestand. Met Ctrl+Shift+F zoek je een woord in álle bestanden.",
        do:
          opdracht([
            "Druk op <strong>Ctrl+P</strong> (macOS: <strong>Cmd+P</strong>), typ <code>To-do</code> en druk op <strong>Enter</strong>. Wijs de taak over de feedback aan.",
            "Druk op <strong>Ctrl+Shift+F</strong> (macOS: <strong>Cmd+Shift+F</strong>), typ <code>B204</code> en druk op <strong>Enter</strong>.",
            "Open het resultaat in <code>lesnotities.md</code> en lees de hele regel."
          ]) +
          uitleg("Waarom twee zoekacties?",
            "<p>Ken je de naam, gebruik <strong>Ctrl+P</strong>. Zoek je een woord, gebruik <strong>Ctrl+Shift+F</strong>. Krijg je hits in meerdere bestanden, open dan de bron: een lokaal kan in de verkeerde zin belanden, zoals in Ch1.</p>" +
            fig(SVG_SEARCH, "Links zoek je een bestand op naam; rechts zoek je tekst in het hele project en open je de bron.")) +
          uitleg("Docentdemo · dezelfde vraag aan een agent",
            "<p>De docent laat een agent dezelfde afspraak opzoeken. Vergelijk zijn antwoord met de bronregel. Werk je zelfstandig, lees dan het voorbeeld.</p>" +
            cb(AGENT_PROMPT) +
            '<p class="field-help"><a href="downloads/voorbeeldAgentZoekactie.md" download>voorbeeldAgentZoekactie.md</a> met het voorbereide antwoord. Optioneel voor de docent: <a href="downloads/copilotProvider.md" download>copilotProvider.md</a> · <a href="downloads/workspaceGrensTest.md" download>workspaceGrensTest.md</a>.</p>'),
        success: "Je weet dat het feedbackoverleg op woensdag 9 december 2026 is, van 14.00 tot 14.30 uur in B204, en je las dat in <code>lesnotities.md</code>.",
        xp: 10,
        badge: { id: "ch2-zoeken", label: "Gevonden", icon: "🔍" },
        items: [
          {
            type: "single",
            q: "Je wil weten in welke bestanden «deadline» voorkomt. Wat gebruik je?",
            options: ["Ctrl+Shift+F", "Ctrl+P", "Ctrl+Shift+P"],
            correct: 0,
            ok: "Juist. Zoeken op inhoud doorzoekt alle bestanden.",
            no: "Nog niet. Ctrl+P zoekt namen, Ctrl+Shift+P acties. Voor een woord in de tekst gebruik je Ctrl+Shift+F."
          },
          {
            type: "single",
            q: "Wanneer begint het feedbackoverleg volgens lesnotities.md?",
            options: ["14.00 uur", "12.00 uur", "18.00 uur"],
            correct: 0,
            ok: "Juist. 12.00 uur is de deadline om de feedback gelezen te hebben, niet het overleg.",
            no: "Nog niet. Open de hit in lesnotities.md en lees de hele regel met B204."
          }
        ]
      },
      {
        title: "Bekijk de preview en sluit af",
        learn: "Het opdrachtpalet zoekt acties in plaats van bestanden. De preview toont hoe je Markdown eruitziet.",
        do:
          opdracht([
            "Klik in het tabblad van <code>lesnotities.md</code>.",
            "Druk op <strong>Ctrl+Shift+P</strong> (macOS: <strong>Cmd+Shift+P</strong>) en typ:" +
              editors("<code>Markdown: Open Preview to the Side</code>", "<code>markdown: open preview to the side</code>"),
            "Vergelijk de titel links (met <code>#</code>) en rechts (opgemaakt).",
            "Noteer waar <code>Vault Ch2/miniVaultOefening</code> staat en sluit de editor. Volgende week open je hem via <strong>File → Open Recent</strong>."
          ]),
        success: "Je zag de titel in de bron en in de preview, en je weet waar je map staat.",
        xp: 10,
        badge: { id: "ch2-preview", label: "Preview bekeken", icon: "👁️" },
        items: [
          { type: "selfcheck", text: "Ik zag de titel met # in de bron en opgemaakt in de preview." },
          { type: "selfcheck", text: "Ik weet waar Vault Ch2/miniVaultOefening op mijn laptop staat." }
        ]
      },
      {
        title: "Hervat en schrijf je voorbereiding",
        learn: "Je maakt mappen en een notitie met een link naar een bestand één map hoger.",
        do:
          opdracht([
            "Open <code>miniVaultOefening</code> opnieuw via <strong>File → Open Recent</strong>.",
            "Maak in de hoofdmap twee mappen: <code>voorbereiding</code> en <code>archief</code>." +
              editors("selecteer de hoofdmap in <strong>Explorer</strong> en klik op <strong>New Folder</strong>.", "selecteer de hoofdmap en druk op <strong>Alt+Ctrl+N</strong> (macOS: <strong>Option+Cmd+N</strong>)."),
            "Maak in <code>voorbereiding</code> het bestand <code>overlegVoorbereiding.md</code>." +
              editors("rechtsklik op <code>voorbereiding</code> en kies <strong>New File</strong>.", "selecteer <code>voorbereiding</code> en druk op <strong>Ctrl+N</strong> (macOS: <strong>Cmd+N</strong>)."),
            "Typ deze tekst en sla op met <strong>Ctrl+S</strong>:" + cb(VOORBEREIDING),
            "Open de preview en klik op <strong>Lesnotities</strong>."
          ]) +
          uitleg("Wat betekent ../?",
            "<p>«Eén map hoger, vanaf deze notitie.» Zonder <code>../</code> zoekt de link in <code>voorbereiding</code> en vindt hij niets.</p>" +
            fig(SVG_RELPATH, "Vanuit voorbereiding betekent ../lesnotities.md: één map hoger en dan de bron openen.")),
        success: "De link brengt je naar <code>lesnotities.md</code> in de hoofdmap.",
        xp: 10,
        badge: { id: "ch2-voorbereiding", label: "Voorbereiding geschreven", icon: "✍️" },
        items: [
          {
            type: "single",
            q: "Je zet een notitie in voorbereiding/week4/. Welke link brengt je naar lesnotities.md in de hoofdmap?",
            options: ["../../lesnotities.md", "../lesnotities.md", "lesnotities.md"],
            correct: 0,
            ok: "Juist. Twee mappen diep, dus twee keer omhoog.",
            no: "Tel de mappen: vanuit week4 moet je eerst naar voorbereiding en dan naar de hoofdmap."
          },
          { type: "selfcheck", text: "De link in mijn voorbereiding opent lesnotities.md." }
        ]
      },
      {
        title: "Maak een archiefkopie",
        learn: "Een kopie in een andere map op hetzelfde niveau behoudt werkende links.",
        do:
          opdracht([
            "Kopieer <code>overlegVoorbereiding.md</code> naar <code>archief</code>." +
              editors("rechtsklik op het bestand, kies <strong>Copy</strong>, rechtsklik op <code>archief</code>, kies <strong>Paste</strong>.", "klik op het bestand, <strong>Ctrl+C</strong>, klik op <code>archief</code>, <strong>Ctrl+V</strong> (macOS: <strong>Cmd</strong>)."),
            "Hernoem de kopie naar <code>overlegVoorbereidingWeek2.md</code>. VS Code: rechtsklik <strong>Rename</strong>. Zed: <strong>F2</strong>.",
            "Open de kopie in preview en klik op <strong>Lesnotities</strong>."
          ]) +
          uitleg("Waarom werkt de link nog?", "<p><code>archief</code> staat net als <code>voorbereiding</code> direct onder de hoofdmap. Selecteer bij kopiëren altijd het bestand in de boom, niet de tekst in het tabblad.</p>"),
        success: "Beide bestanden bestaan en de link in de kopie leidt ook naar <code>lesnotities.md</code>.",
        xp: 10,
        badge: { id: "ch2-archief", label: "Gearchiveerd", icon: "🗄️" },
        items: [
          { type: "selfcheck", text: "archief/overlegVoorbereidingWeek2.md bestaat en de link erin werkt." }
        ]
      },
      {
        title: "Open de terminal in je project",
        learn: "De terminal in je editor start in je projectmap. Daar typ je in Ch3 je eerste Git-opdrachten.",
        do:
          opdracht([
            "Open een terminal:" + editors("<strong>Terminal → New Terminal</strong>.", "<strong>Ctrl+Shift+P</strong> en kies <code>workspace: new terminal</code>."),
            "Typ <code>pwd</code> (macOS, Linux) of <code>Get-Location</code> (Windows PowerShell) en druk op <strong>Enter</strong>."
          ]) +
          hulp("Hulp bij deze stap", "<ul><li>Opent Windows een <strong>Command Prompt</strong>? Typ eerst <code>powershell</code>.</li><li>Wijkt het pad af? Open een nieuwe terminal terwijl de juiste map openstaat.</li></ul>"),
        success: "Het pad eindigt op <code>Vault Ch2/miniVaultOefening</code>.",
        xp: 10,
        badge: { id: "ch2-terminal", label: "Terminal geopend", icon: "⌨️" },
        items: [
          { type: "selfcheck", text: "Het pad in mijn terminal eindigt op miniVaultOefening." }
        ]
      }
    ],
    bonus: {
      title: "Bonus · Welke zoekactie?",
      intro: "Kies voor elke situatie de snelste actie.",
      xp: 25,
      badge: { id: "ch2-baas", label: "Sneltoetsmeester", icon: "⚡" },
      items: [
        {
          type: "bucket",
          q: "Welke sneltoets gebruik je?",
          items: [
            "Je wil agenda.md openen.",
            "Je zoekt in welke berichten «E2.12» staat.",
            "Je wil een nieuwe terminal openen in Zed.",
            "Je zoekt alle bestanden waarin «gastcollege» voorkomt."
          ],
          categories: ["Ctrl+P (bestand)", "Ctrl+Shift+F (inhoud)", "Ctrl+Shift+P (actie)"],
          correct: [0, 1, 2, 1],
          hint: "Naam → Ctrl+P. Woord in de tekst → Ctrl+Shift+F. Iets dóén in de editor → Ctrl+Shift+P.",
          ok: "Juist. Drie sneltoetsen, drie soorten zoeken.",
          no: "Nog niet. Vraag je af: zoek ik een bestandsnaam, een woord in de tekst, of een editoractie?"
        }
      ]
    },
    final: {
      title: "Uitdaging · de speurtocht",
      body:
        '<p class="lead">Vier berichten over het labo en het gastcollege uit Ch1. Eén ervan is achterhaald, één is een gerucht. Zoek in tien minuten uit wat er echt geldt.</p>' +
        opdracht([
          "Zet een timer op 10 minuten.",
          'Download <code>berichten.zip</code> en pak de map <code>berichten</code> uit in <code>miniVaultOefening</code>.<p><a class="btn-download" href="downloads/berichten.zip" download>⬇ Download berichten.zip</a></p>',
          "Zoek met <strong>Ctrl+Shift+F</strong> in alle berichten: waar en wanneer is <strong>labo 2</strong>? Waar is het <strong>gastcollege</strong>?",
          "Maak <code>voorbereiding/labo2.md</code> met per afspraak één regel en een link naar het bericht dat het bewijst:" + cb(LABO2_START),
          "Kopieer het bestand naar <code>archief/labo2Week3.md</code>.",
          "Klik in de preview op elke bronlink, en beantwoord dan de vragen hieronder."
        ]) +
        '<p><strong>Tip:</strong> de datum staat in de bestandsnaam. Twee hits die elkaar tegenspreken? Kijk welk bericht het nieuwste is en wie het schreef.</p>' +
        uitleg("De vier berichten (als je de zip niet kunt openen)",
          BERICHTEN.map(function (b) { return "<p><code>berichten/" + b[0] + "</code><br>" + b[1] + "</p>"; }).join("")),
      xp: 50,
      badge: { id: "ch2-meester", label: "Speurtocht gewonnen", icon: "🏆" },
      completionHtml:
        "<p>Je vond de nieuwste afspraak tussen een achterhaald bericht en een gerucht, met een link naar het bewijs. Bewaar de map zoals ze is: in Ch3 maak je er je eerste Git-checkpoint in.</p>",
      items: [
        {
          type: "single",
          q: "Waar is labo 2?",
          options: ["E2.12", "E1.07", "Auditorium A"],
          correct: 0,
          ok: "Juist. Het bericht van 10 december verplaatst labo 2 naar E2.12.",
          no: "Nog niet. Zoek «labo 2» en kijk welk bericht van de docent het nieuwste is."
        },
        {
          type: "single",
          q: "Welke link zet je in voorbereiding/labo2.md als bron voor labo 2?",
          options: [
            "../berichten/2026-12-10-docent.md",
            "../berichten/2026-12-07-docent.md",
            "berichten/2026-12-10-docent.md"
          ],
          correct: 0,
          ok: "Juist: het nieuwste docentbericht, één map hoger.",
          no: "Nog niet. Neem het nieuwste bericht, en denk aan ../ omdat je in voorbereiding staat."
        },
        {
          type: "single",
          q: "Waar is het gastcollege?",
          options: ["Auditorium A", "E1.07", "Nog niet bekend"],
          correct: 0,
          ok: "Juist. In Ch1 stond het lokaal nog open; het secretariaat bevestigde het op 8 december.",
          no: "Nog niet. Zoek «gastcollege» in de berichten."
        },
        { type: "selfcheck", text: "labo2.md en archief/labo2Week3.md bestaan, en elke bronlink werkt." }
      ]
    }
  };
})();
