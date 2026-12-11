/* Inhoud voor Ch3 — Basis Git.
 * De motor staat in engine.js; dit bestand bevat alleen de cursusinhoud.
 */
(function () {
  "use strict";

  var cb = window.SCORM_UI.copyBlock;
  var fig = window.SCORM_UI.fig;

  var GITIGNORE =
    "# Obsidian-instellingen en tijdelijke bestanden\n" +
    ".obsidian/\n" +
    "*.tmp";

  var PLANNINGSREGEL = "- **Planning.** De derde taak heeft geen opgegeven deadline.";
  var AGENDARIJ = "| Vrijdag 11 december 2026 | 16.00–17.00 uur | Definitieve presentatie | B204 |";

  var VERSLAG =
    "Opruiming klaar. Ik heb vier verbeteringen gedaan:\n" +
    "1. voorbereiding/labo2.md: kapotte bronlink hersteld.\n" +
    "2. voorbereiding/labo2.md: herinnering voor het labojournaal toegevoegd.\n" +
    "3. agenda.md: labo 2 ingepland.\n" +
    "4. lesnotities.md: het einduur van het overleg verduidelijkt.";

  var DIFF_OPRUIMING =
    " M agenda.md\n" +
    " D berichten/2026-12-09-groep.md\n" +
    " M lesnotities.md\n" +
    " M voorbereiding/labo2.md\n" +
    "\n" +
    "agenda.md\n" +
    "+| Dinsdag 15 december 2026 | 8.30–11.30 uur | Labo 2 sensorproject | E1.07 |\n" +
    "\n" +
    "berichten/2026-12-09-groep.md (deleted)\n" +
    "-Wie zet zijn schakelschema al in de gedeelde map? ... Ik denk dat labo 2 nog altijd in E1.07 is.\n" +
    "\n" +
    "lesnotities.md\n" +
    "-Het feedbackoverleg vindt plaats op woensdag 9 december 2026 van 14.00 tot 14.30 uur in lokaal B204.\n" +
    "+Het feedbackoverleg vindt plaats op woensdag 9 december 2026 van 14.00 tot 15.00 uur in lokaal B204.\n" +
    "\n" +
    "voorbereiding/labo2.md\n" +
    "-- Labo 2: ... lokaal E2.12. [Bron](../berichten/2026-12-10-docnet.md)\n" +
    "+- Labo 2: ... lokaal E2.12. [Bron](../berichten/2026-12-10-docent.md)\n" +
    "+- Neem je labojournaal mee naar labo 2. [Bron](../berichten/2026-12-07-docent.md)";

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
  function tabel(rows) {
    return '<div class="table-wrap"><table>' + rows.map(function (r, i) {
      var tag = i === 0 ? "th" : "td";
      return "<tr>" + r.map(function (c) { return "<" + tag + ">" + c + "</" + tag + ">"; }).join("") + "</tr>";
    }).join("") + "</table></div>";
  }

  var SVG_ROADMAP = `
<svg viewBox="0 0 760 190" role="img" aria-labelledby="rmTitle rmDesc">
  <title id="rmTitle">Route van het leerpad in twee weken</title>
  <desc id="rmDesc">Week 4 omvat stap 1 tot 4: Git controleren, repository maken, ruis negeren en het eerste checkpoint. Week 5 omvat stap 5 tot 8: wijzigingen aanbrengen, diff lezen, terugzetten en vastleggen, en daarna de uitdaging.</desc>
  <defs><marker id="rmArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="30" width="330" height="130" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="185" y="60" text-anchor="middle" font-size="16" font-weight="700" fill="#0f766e">Week 4</text>
  <text x="185" y="86" text-anchor="middle" font-size="13" fill="#4a5c66">Stap 1–4</text>
  <text x="185" y="112" text-anchor="middle" font-size="13" fill="#14232b">Repository en .gitignore</text>
  <text x="185" y="132" text-anchor="middle" font-size="13" fill="#14232b">Eerste checkpoint</text>
  <rect x="410" y="30" width="330" height="130" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="575" y="60" text-anchor="middle" font-size="16" font-weight="700" fill="#0f766e">Week 5</text>
  <text x="575" y="86" text-anchor="middle" font-size="13" fill="#4a5c66">Stap 5–8 en de uitdaging</text>
  <text x="575" y="112" text-anchor="middle" font-size="13" fill="#14232b">Diff lezen, gericht terugzetten</text>
  <text x="575" y="132" text-anchor="middle" font-size="13" fill="#14232b">Uitdaging: de opruimactie</text>
  <line x1="350" y1="95" x2="408" y2="95" stroke="#0f766e" stroke-width="2" marker-end="url(#rmArrow)"/>
  <text x="380" y="180" text-anchor="middle" font-size="13" fill="#4a5c66">Alles lokaal, in de terminal van VS Code of Zed.</text>
</svg>`;

  var SVG_DRIE_LAGEN = `
<svg viewBox="0 0 760 230" role="img" aria-labelledby="dlTitle dlDesc">
  <title id="dlTitle">De drie lagen van Git</title>
  <desc id="dlDesc">De werkmap gaat met git add naar de staging. De staging gaat met git commit naar de geschiedenis. git restore haalt een bestand terug.</desc>
  <defs><marker id="dlArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="70" width="200" height="80" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="120" y="100" text-anchor="middle" font-size="15" font-weight="700" fill="#0b5a54">Werkmap</text>
  <text x="120" y="122" text-anchor="middle" font-size="12" fill="#4a5c66">bestanden op schijf</text>
  <rect x="280" y="70" width="200" height="80" rx="12" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="380" y="100" text-anchor="middle" font-size="15" font-weight="700" fill="#0b5a54">Staging</text>
  <text x="380" y="122" text-anchor="middle" font-size="12" fill="#4a5c66">selectie voor de commit</text>
  <rect x="540" y="70" width="200" height="80" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="640" y="100" text-anchor="middle" font-size="15" font-weight="700" fill="#0b5a54">Geschiedenis</text>
  <text x="640" y="122" text-anchor="middle" font-size="12" fill="#4a5c66">vaste commits</text>
  <line x1="220" y1="100" x2="278" y2="100" stroke="#0f766e" stroke-width="2" marker-end="url(#dlArrow)"/>
  <text x="249" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">git add</text>
  <line x1="480" y1="100" x2="538" y2="100" stroke="#0f766e" stroke-width="2" marker-end="url(#dlArrow)"/>
  <text x="509" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">git commit</text>
  <path d="M640,150 L640,190 L120,190 L120,152" stroke="#0f766e" stroke-width="2" fill="none" stroke-dasharray="5 4" marker-end="url(#dlArrow)"/>
  <text x="380" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">git restore</text>
</svg>`;

  var SVG_DIFF = `
<svg viewBox="0 0 760 250" role="img" aria-labelledby="dfTitle dfDesc">
  <title id="dfTitle">Een diff van boven naar beneden lezen</title>
  <desc id="dfDesc">Eerst de bestandsnaam, dan het blok met regelnummers, dan regels met min voor de oude versie en plus voor de nieuwe versie.</desc>
  <rect x="20" y="20" width="720" height="210" rx="12" fill="#fbfefd" stroke="#0f766e" stroke-width="2"/>
  <text x="40" y="48" font-size="13" font-weight="700" fill="#4a5c66">--- a/agenda.md</text>
  <text x="40" y="70" font-size="13" font-weight="700" fill="#4a5c66">+++ b/agenda.md</text>
  <text x="40" y="92" font-size="13" font-weight="700" fill="#0f766e">@@ -3,6 +3,7 @@</text>
  <text x="40" y="118" font-size="13" fill="#14232b"> | Woensdag 9 december 2026 | 14.00–14.30 uur | Feedbackoverleg | B204 |</text>
  <text x="40" y="144" font-size="13" font-weight="700" fill="#146c43">+| Vrijdag 11 december 2026 | 16.00–17.00 uur | Definitieve presentatie | B204 |</text>
  <text x="40" y="176" font-size="12" fill="#4a5c66">Oude versie: 6 regels · Nieuwe versie: 7 regels</text>
  <rect x="40" y="192" width="680" height="26" rx="6" fill="#e3f4f1"/>
  <text x="52" y="210" font-size="12" fill="#0b5a54">Een regel met + komt erbij; een regel met − verdwijnt of verandert; zonder teken is context.</text>
</svg>`;

  var SVG_HERSTEL = `
<svg viewBox="0 0 760 240" role="img" aria-labelledby="hsTitle hsDesc">
  <title id="hsTitle">Gericht herstel van één bestand</title>
  <desc id="hsDesc">Twee gewijzigde bestanden. agenda.md wordt hersteld naar het checkpoint. samenvatting.md blijft bewaard en gaat daarna in de staging.</desc>
  <defs><marker id="hsArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="30" width="220" height="60" rx="10" fill="#fbe9e9" stroke="#a11b1b"/>
  <text x="130" y="55" text-anchor="middle" font-size="14" font-weight="700" fill="#a11b1b">agenda.md</text>
  <text x="130" y="76" text-anchor="middle" font-size="12" fill="#a11b1b">ongewenste rij</text>
  <rect x="20" y="140" width="220" height="60" rx="10" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="130" y="165" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">samenvatting.md</text>
  <text x="130" y="186" text-anchor="middle" font-size="12" fill="#0b5a54">gewenste regel</text>
  <line x1="240" y1="60" x2="330" y2="60" stroke="#a11b1b" stroke-width="2" marker-end="url(#hsArrow)"/>
  <text x="285" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#a11b1b">git restore</text>
  <rect x="340" y="30" width="180" height="60" rx="10" fill="#ffffff" stroke="#d3dee3"/>
  <text x="430" y="55" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">Terug op checkpoint</text>
  <text x="430" y="76" text-anchor="middle" font-size="12" fill="#4a5c66">geen diff meer</text>
  <line x1="240" y1="170" x2="330" y2="170" stroke="#0f766e" stroke-width="2" marker-end="url(#hsArrow)"/>
  <text x="285" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">git add</text>
  <rect x="340" y="140" width="180" height="60" rx="10" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="430" y="165" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Staging</text>
  <text x="430" y="186" text-anchor="middle" font-size="12" fill="#4a5c66">klaar voor commit</text>
  <line x1="520" y1="170" x2="610" y2="170" stroke="#0f766e" stroke-width="2" marker-end="url(#hsArrow)"/>
  <text x="565" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">git commit</text>
  <rect x="620" y="140" width="120" height="60" rx="10" fill="#ffffff" stroke="#d3dee3"/>
  <text x="680" y="165" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">Tweede</text>
  <text x="680" y="186" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">commit</text>
</svg>`;

  window.COURSE = {
    id: "ch3",
    kicker: "Hoofdstuk 3 · Elektronica-ICT",
    title: "Basis Git",
    mission: "Zet je vault onder Git en kijk in vijftien minuten na wat een agent er écht in veranderde.",
    objectives: [
      "Maak een checkpoint van je vault.",
      "Lees in een diff wat er veranderde.",
      "Zet alleen de foute wijzigingen terug."
    ],
    intro: {
      eyebrow: "Hoofdstuk 3 · Elektronica-ICT · eerste jaar",
      title: "Basis Git",
      lead:
        "Je past een notitie aan en een uur later weet je niet meer wat je precies veranderde. Of een AI-agent «ruimt je map op» en zegt dat alles beter is. Klopt dat?",
      body:
        "<p>Zonder geschiedenis kun je het niet nagaan en niets terugzetten. In dit hoofdstuk zet je je vault onder <strong>Git</strong>: je maakt een checkpoint, ziet precies wat er sindsdien veranderde en zet alleen terug wat fout is.</p>" +
        '<div class="block note"><h3>Wat je aan het eind kunt</h3>' +
        "<p>In vijftien minuten de opruimactie van een agent nakijken, de drie foute wijzigingen terugzetten en de goede bewaren. Dat heb je vanaf Ch5 nodig, wanneer een agent echt in je bestanden werkt.</p></div>" +
        '<div class="block learn"><h3>Zo werkt dit pakket</h3><ul>' +
        "<li><strong>Acht stappen</strong> over twee weken en een <strong>uitdaging</strong> als eindcontrole.</li>" +
        "<li>Je werkt in de terminal van VS Code of Zed, in <code>miniVaultOefening</code> uit Ch2. Je hebt <strong>geen GitHub-account</strong> nodig.</li>" +
        "<li>Je voortgang wordt bewaard, ook als je tussentijds stopt.</li>" +
        "</ul></div>" +
        fig(SVG_ROADMAP, "Week 4: een checkpoint maken. Week 5: bekijken, terugzetten en de uitdaging.") +
        "<p>Heb je <code>miniVaultOefening</code> niet meer? Download de map zoals ze er na Ch2 uitziet en pak ze uit in een map waar je mag schrijven.</p>" +
        '<p><a class="btn-download" href="downloads/miniVaultOefening.zip" download>⬇ Download miniVaultOefening.zip</a></p>' +
        '<div class="block note"><h3>Wat blijft waar?</h3>' +
        "<p>Wat je in dit pakket typt, blijft op je eigen toestel. Naar het LMS gaan alleen je voortgang, je behaalde controlepunten en je voltooiing. Er is geen score.</p></div>" +
        '<details class="solution"><summary>Tijdsindeling voor de live lessen</summary>' +
        tabel([
          ["Verstreken tijd", "Week 4", "Week 5"],
          ["0–40 min", "Stap 1 · Terminal en Git", "Stap 5 · Twee wijzigingen"],
          ["40–90 min", "Stap 2 · Repository maken", "Stap 6 · Diff lezen"],
          ["90–120 min", "Stap 3 · .gitignore en oefen.tmp", "Stap 7 · Alleen agenda.md terugzetten"],
          ["120–135 min", "Pauze", "Pauze"],
          ["135–190 min", "Stap 4 · Staging en eerste commit", "Stap 8 · Verbetering vastleggen"],
          ["190–240 min", "Stap 4 · Drie lagen en git log", "Uitdaging, nabespreking en docentdemo"]
        ]) + "</details>"
    },
    steps: [
      {
        title: "Open de terminal en controleer Git",
        learn: "Je typt alle Git-opdrachten in de terminal van je editor, in de hoofdmap van je vault.",
        do:
          opdracht([
            "Open <code>miniVaultOefening</code> in je editor via <strong>File → Open Recent</strong>.",
            "Open een terminal:" + editors("<strong>Terminal → New Terminal</strong>.", "<strong>Ctrl+Shift+P</strong> (macOS: <strong>Cmd+Shift+P</strong>) en kies <code>workspace: new terminal</code>."),
            "Typ <code>pwd</code> (macOS, Linux) of <code>Get-Location</code> (Windows PowerShell) en druk op <strong>Enter</strong>.",
            "Typ <code>git --version</code> en druk op <strong>Enter</strong>."
          ]) +
          uitleg("Zo typ je opdrachten", '<p>Typ alleen de regels uit de codeblokken, één per keer, telkens gevolgd door <strong>Enter</strong>. Ze zijn gelijk in PowerShell, Zsh en Bash. <a href="https://git-scm.com/downloads" target="_blank" rel="noopener">Git · Downloads</a></p>') +
          hulp("Hulp bij deze stap",
            "<ul><li><strong><code>git</code> wordt niet herkend:</strong> installeer Git of gebruik de installatie van de opleiding. Sluit daarna de editor en open hem opnieuw.</li>" +
            "<li><strong>Versie ouder dan 2.23:</strong> <code>git restore</code> bestaat nog niet. Gebruik in stap 7 <code>git checkout HEAD -- agenda.md</code>.</li>" +
            "<li><strong>Je hebt <code>miniVaultOefening</code> niet meer:</strong> gebruik de download op de startpagina.</li></ul>"),
        success: "Het pad eindigt op <code>miniVaultOefening</code> en je ziet een versienummer, zoals <code>git version 2.43.0</code>.",
        xp: 10,
        badge: { id: "ch3-start", label: "Gereedschap klaar", icon: "🧰" },
        items: [
          { type: "selfcheck", text: "Mijn terminal staat in miniVaultOefening en git --version geeft een versienummer." }
        ]
      },
      {
        title: "Maak van je vault een repository",
        learn: "Een repository is een map waarvan Git de geschiedenis bijhoudt.",
        do:
          opdracht([
            "Typ deze vier regels, één per keer:" +
              cb("git init\ngit config --local user.name 'Noor Voorbeeld'\ngit config --local user.email 'noor@example.invalid'\ngit status"),
            "Zoek in de uitvoer de kop <strong>Untracked files</strong>."
          ]) +
          uitleg("Wat gebeurde er?",
            "<p><code>git init</code> maakt een verborgen map <code>.git</code>. Daar staan straks al je checkpoints in, dus wijzig of verwijder die map niet. De naam en het e-mailadres zijn fictief en gelden met <code>--local</code> alleen voor deze map.</p>" +
            "<p><strong>Untracked</strong> betekent: Git ziet het bestand, maar houdt het nog niet bij. Je branch heet <code>main</code> of <code>master</code>; beide zijn normaal.</p>"),
        success: "<code>git status</code> meldt <strong>No commits yet</strong> en toont onder <strong>Untracked files</strong> je bestanden en de mappen <code>archief/</code>, <code>berichten/</code> en <code>voorbereiding/</code>.",
        xp: 10,
        badge: { id: "ch3-init", label: "Repository gemaakt", icon: "🌱" },
        items: [
          {
            type: "single",
            q: "Je ziet To-do.md onder Untracked files. Wat betekent dat?",
            options: [
              "Git ziet het bestand, maar houdt het nog niet bij.",
              "Het bestand is beschadigd.",
              "Het bestand zit al in een commit."
            ],
            correct: 0,
            ok: "Juist. Pas na git add en git commit houdt Git het bij.",
            no: "Nog niet. Untracked betekent: gezien, maar nog niet gevolgd."
          }
        ]
      },
      {
        title: "Houd ruis buiten Git",
        learn: "In .gitignore zet je wat nooit in je geschiedenis mag komen.",
        do:
          opdracht([
            "Maak in de hoofdmap van <code>miniVaultOefening</code> een bestand <code>.gitignore</code> (met de punt vooraan) met deze inhoud, en sla op:" + cb(GITIGNORE),
            "Maak in de hoofdmap een leeg bestand <code>oefen.tmp</code>.",
            "Typ:" + cb("git status --short")
          ]) +
          uitleg("Hoe lees je .gitignore?",
            "<p>Eén patroon per regel. Een <code>/</code> op het einde betekent een map, <code>*</code> staat voor «eender welke tekst», en <code>#</code> begint een opmerking. Obsidian bewaart in <code>.obsidian/</code> zijn eigen instellingen; <code>.tmp</code>-bestanden zijn wegwerpbestanden.</p>" +
            "<p><code>??</code> betekent untracked. Wil je zien wat Git bewust negeert, typ dan <code>git status --ignored --short</code>: daar staat <code>oefen.tmp</code> met <code>!!</code>.</p>") +
          hulp("Hulp bij deze stap",
            "<ul><li><strong><code>oefen.tmp</code> staat er toch:</strong> controleer of <code>.gitignore</code> echt zo heet en in de hoofdmap staat. Op Windows mag het niet <code>.gitignore.txt</code> heten.</li>" +
            "<li><strong>Je ziet <code>.gitignore</code> niet in je bestandsbeheerder:</strong> bestanden met een punt vooraan zijn soms verborgen. Maak het in de editor.</li></ul>"),
        success: "<code>.gitignore</code> staat in de lijst met <code>??</code> ervoor, en <code>oefen.tmp</code> staat er níét in.",
        xp: 10,
        badge: { id: "ch3-ignore", label: "Ruis buiten", icon: "🧹" },
        items: [
          {
            type: "single",
            q: "Een agent schrijft zijn log naar opruimverslag.tmp in je vault. Komt dat bestand in je volgende commit na git add . ?",
            options: [
              "Nee, *.tmp in .gitignore houdt het erbuiten.",
              "Ja, git add . neemt alles mee.",
              "Alleen als het bestand leeg is."
            ],
            correct: 0,
            ok: "Juist. Elk bestand dat op .tmp eindigt, wordt genegeerd.",
            no: "Nog niet. Kijk naar de regel *.tmp: de ster staat voor eender welke tekst."
          }
        ]
      },
      {
        title: "Leg je eerste checkpoint vast",
        learn: "Een commit legt vast wat in de staging staat. Daar kun je altijd naar terug.",
        do:
          opdracht([
            "Zet alles klaar en kijk wat er klaarstaat:" + cb("git add .\ngit status"),
            "Controleer dat onder <strong>Changes to be committed</strong> geen <code>.tmp</code>-bestand en geen <code>.obsidian/</code> staat.",
            "Leg het checkpoint vast en bekijk de geschiedenis:" + cb("git commit -m 'Eerste checkpoint van de oefenvault'\ngit log --oneline")
          ]) +
          uitleg("Drie lagen",
            fig(SVG_DRIE_LAGEN, "Met git add zet je klaar, met git commit leg je vast. Met git restore haal je een bestand terug.") +
            "<p>De punt in <code>git add .</code> staat voor «alles in deze map». Je kunt ook één bestand klaarzetten: <code>git add samenvatting.md</code>. De code vooraan in <code>git log --oneline</code> is de <strong>hash</strong>, de unieke naam van je commit; die is bij iedereen anders.</p>" +
            '<p class="field-help">Vergelijk je uitvoer met de <a href="downloads/verwachteUitvoer.md" download>verwachte uitvoer</a>. Je mag de terminal nu sluiten; volgende week begin je met stap 5.</p>'),
        success: "<code>git log --oneline</code> toont één regel met jouw boodschap, en <code>git status</code> meldt <strong>nothing to commit, working tree clean</strong>.",
        xp: 10,
        badge: { id: "ch3-commit", label: "Eerste checkpoint", icon: "📌" },
        items: [
          {
            type: "single",
            q: "Je wijzigt na git add nog een regel in agenda.md en commit meteen. Wat zit er in de commit?",
            options: [
              "De versie van agenda.md op het moment van git add.",
              "De nieuwste versie, met je laatste regel.",
              "Niets, de commit mislukt."
            ],
            correct: 0,
            ok: "Juist. Een commit bevat wat in de staging staat. Typ opnieuw git add om de nieuwste versie mee te nemen.",
            no: "Nog niet. De commit neemt de staging, niet wat er nu op schijf staat."
          },
          { type: "selfcheck", text: "git log --oneline toont mijn eerste commit en mijn werkmap is schoon." }
        ]
      },
      {
        title: "Breng twee wijzigingen aan",
        learn: "Eén wijziging klopt, de andere is fout. Straks zet je alleen de foute terug.",
        do:
          opdracht([
            "Open <code>miniVaultOefening</code> en een terminal zoals in stap 1, en typ <code>git status</code>. Je werkmap hoort schoon te zijn.",
            "Open <code>samenvatting.md</code> en zet deze regel vóór de regel <code>[Lesnotities](lesnotities.md)</code>, met een lege regel ertussen. Sla op." + cb(PLANNINGSREGEL),
            "Open <code>agenda.md</code> en zet deze rij onder de rij van het feedbackoverleg. Sla op." + cb(AGENDARIJ),
            "Typ:" + cb("git status --short")
          ]) +
          uitleg("Welke is fout?",
            "<p>De planningsregel klopt: de lesnotities geven voor de derde taak geen deadline. De agendarij is fout: de lesnotities noemen geen datum, uur of lokaal voor de presentatie. Het is de valkuil uit Ch1: B204 hoort bij het overleg, niet bij de presentatie.</p>" +
            "<p><code> M</code> betekent: gewijzigd, maar nog niet klaargezet.</p>"),
        success: "Je ziet twee regels: <code> M agenda.md</code> en <code> M samenvatting.md</code>.",
        xp: 10,
        badge: { id: "ch3-wijzig", label: "Twee wijzigingen", icon: "✏️" },
        items: [
          { type: "selfcheck", text: "git status --short toont M agenda.md en M samenvatting.md." }
        ]
      },
      {
        title: "Lees de diff",
        learn: "Een diff toont precies wat er veranderde sinds je laatste commit.",
        do:
          opdracht([
            "Typ:" + cb("git diff"),
            "Zoek de regel met <code>+</code> bij <code>agenda.md</code> en de regel met <code>+</code> bij <code>samenvatting.md</code>.",
            "Beslis per bestand: houden of terugzetten."
          ]) +
          uitleg("Zo lees je een diff",
            fig(SVG_DIFF, "Eerst de bestandsnaam, dan het blok met regelnummers, dan de regels met + en −.") +
            tabel([
              ["Wat je ziet", "Betekenis"],
              ["<code>--- a/agenda.md</code> en <code>+++ b/agenda.md</code>", "De oude en de nieuwe versie"],
              ["<code>@@ -3,6 +3,7 @@</code>", "Waar het blok staat: vanaf regel 3, nu één regel langer"],
              ["Regel met <code>+</code>", "Komt erbij"],
              ["Regel met <code>-</code>", "Verdwijnt of is veranderd"],
              ["Regel zonder teken", "Context, onveranderd"]
            ]) +
            "<p>Een gewijzigde regel zie je als een <code>-</code>-regel direct gevolgd door een <code>+</code>-regel. Blijft de diff hangen met <code>:</code> onderaan? Druk op <strong>q</strong>.</p>"),
        success: "Je kunt de foute agendarij en de goede planningsregel elk in de diff aanwijzen.",
        xp: 10,
        badge: { id: "ch3-diff", label: "Diff gelezen", icon: "🔎" },
        items: [
          {
            type: "single",
            q: "In een diff zie je «-van 14.00 tot 14.30 uur» en direct daaronder «+van 14.00 tot 15.00 uur». Wat gebeurde er?",
            options: [
              "Eén regel is veranderd: het einduur werd 15.00 uur.",
              "Er kwam een tweede afspraak bij.",
              "De regel is verwijderd."
            ],
            correct: 0,
            ok: "Juist. Een min-regel gevolgd door een plus-regel is een gewijzigde regel. Dat ga je straks nog zien.",
            no: "Nog niet. − is de oude versie, + de nieuwe. Samen: één veranderde regel."
          }
        ]
      },
      {
        title: "Zet alleen agenda.md terug",
        learn: "git restore zet één bestand terug naar je laatste checkpoint; de rest blijft zoals het is.",
        do:
          opdracht([
            "Typ:" + cb("git restore agenda.md\ngit status --short"),
            "Open <code>agenda.md</code> en controleer dat de presentatierij weg is.",
            "Open <code>samenvatting.md</code> en controleer dat je planningsregel er nog staat."
          ]) +
          uitleg("Gericht terugzetten",
            fig(SVG_HERSTEL, "agenda.md gaat terug naar het checkpoint; samenvatting.md blijft en gaat straks in de staging.") +
            "<p>Je kiest per bestand. Let op: een teruggezette wijziging die nooit gecommit werd, is echt weg.</p>") +
          hulp("Hulp bij deze stap",
            "<ul><li><strong><code>git restore</code> bestaat niet:</strong> typ <code>git checkout HEAD -- agenda.md</code>.</li>" +
            "<li><strong>Je had <code>agenda.md</code> al klaargezet:</strong> typ eerst <code>git restore --staged agenda.md</code> en daarna <code>git restore agenda.md</code>.</li>" +
            "<li><strong>Je zette ook <code>samenvatting.md</code> terug:</strong> voeg de planningsregel opnieuw toe. Je checkpoint is niet geraakt.</li></ul>"),
        success: "<code>git status --short</code> toont alleen nog <code> M samenvatting.md</code>.",
        xp: 10,
        badge: { id: "ch3-restore", label: "Gericht hersteld", icon: "↩️" },
        items: [
          { type: "selfcheck", text: "Alleen samenvatting.md is nog gewijzigd, en de presentatierij is weg uit agenda.md." }
        ]
      },
      {
        title: "Leg de verbetering vast",
        learn: "Met git diff --staged zie je precies wat in je volgende commit gaat.",
        do:
          opdracht([
            "Zet het goede bestand klaar en bekijk wat er in de commit komt:" + cb("git add samenvatting.md\ngit diff --staged"),
            "Controleer dat je alleen de planningsregel ziet.",
            "Leg vast:" + cb("git commit -m 'Deadline van de derde taak in de samenvatting'\ngit log --oneline")
          ]) +
          uitleg("Kijk vóór je commit",
            "<p>Iets terughalen uit een commit is meer werk dan het niet klaarzetten. Schrijf in de boodschap wát er in de commit zit, kort en concreet.</p>"),
        success: "<code>git log --oneline</code> toont twee commits, met je nieuwe bovenaan, en <code>git status</code> meldt een schone werkmap.",
        xp: 10,
        badge: { id: "ch3-tweede", label: "Tweede checkpoint", icon: "✅" },
        items: [
          {
            type: "number",
            q: "Hoeveel regels toont git log --oneline nu?",
            answer: 2,
            ok: "Juist. Twee commits, de nieuwste bovenaan.",
            no: "Nog niet. Tel je checkpoint van week 4 en de commit van daarnet."
          }
        ]
      }
    ],
    bonus: {
      title: "Bonus · Welk commando?",
      intro: "Kies voor elke situatie het juiste commando.",
      xp: 25,
      badge: { id: "ch3-baas", label: "Gitgids", icon: "🌿" },
      items: [
        {
          type: "bucket",
          q: "Wat typ je?",
          items: [
            "Je wil weten welke bestanden veranderd zijn.",
            "Je wil zien wat er in lesnotities.md veranderde.",
            "Een agent verwijderde een bericht dat je wil terug.",
            "Je wil alleen labo2.md in de volgende commit.",
            "Je wil zien wat er precies in je commit gaat."
          ],
          categories: ["git status", "git diff", "git restore", "git add", "git diff --staged"],
          correct: [0, 1, 2, 3, 4],
          hint: "Welke bestanden → status. Welke regels → diff. Terugzetten → restore. Klaarzetten → add. Controleren vóór commit → diff --staged.",
          ok: "Juist. Met deze vijf commando's kijk je elke opruimactie na.",
          no: "Nog niet. Vraag je af: wil ik kijken, terugzetten of klaarzetten?"
        }
      ]
    },
    final: {
      title: "Uitdaging · de opruimactie van de agent",
      body:
        '<p class="lead">Een AI-agent kreeg de opdracht je vault «op te ruimen». Git toont wat er écht gebeurde. Er zitten <strong>drie ongewenste wijzigingen</strong> in, en één daarvan staat niet in het verslag. Je hebt <strong>15 minuten</strong>.</p>' +
        uitleg("Het verslag van de agent", "<pre>" + VERSLAG + "</pre>") +
        opdracht([
          "Zet een timer op 15 minuten.",
          'Download <code>agentOpruiming.zip</code> en pak hem uit naast <code>miniVaultOefening</code>, niet erin.<p><a class="btn-download" href="downloads/agentOpruiming.zip" download>⬇ Download agentOpruiming.zip</a></p>',
          "Open de map <code>opruimVault</code> in je editor en open een terminal.",
          "Typ <code>git status</code> en <code>git diff</code>. Vergelijk elke wijziging met de berichten in <code>berichten/</code> en met wat je in Ch2 vond.",
          "Zet de drie ongewenste wijzigingen terug met <code>git restore</code>.",
          "Zet het goede bestand klaar, controleer met <code>git diff --staged</code> en commit met een passende boodschap. Beantwoord daarna de vragen hieronder."
        ]) +
        "<p><strong>Tip:</strong> een bron pas je nooit aan om ze te laten kloppen met je notitie. En wat staat er in <code>git status</code> dat niet in het verslag staat?</p>" +
        uitleg("De berichten uit Ch2",
          BERICHTEN.map(function (b) { return "<p><code>berichten/" + b[0] + "</code><br>" + b[1] + "</p>"; }).join("")) +
        hulp("Lukt het uitpakken of Git niet? Hier is wat Git toont", cb(DIFF_OPRUIMING)) +
        hulp("Hulp bij problemen",
          tabel([
            ["Situatie", "Wat doe je?"],
            ["<code>git status</code> in <code>opruimVault</code> meldt «not a git repository»", "De map <code>.git</code> ging verloren bij het uitpakken. Pak opnieuw uit met de ingebouwde uitpakker van je systeem."],
            ["Git vraagt om een naam of e-mailadres", "Voer de twee <code>git config --local</code>-regels uit stap 2 uit."],
            ["De diff toont elke regel als gewijzigd zonder zichtbaar verschil", "Waarschijnlijk regeleinden. Wijzig niets blind en vraag het aan de docent."],
            ["De diff blijft hangen met <code>:</code> onderaan", "Druk op <strong>q</strong>."]
          ]) +
          '<p class="field-help">Meer in de <a href="downloads/naslagGit.md" download>Git-naslag</a> en de officiële <a href="https://git-scm.com/doc" target="_blank" rel="noopener">Git-documentatie</a>.</p>') +
        hulp("Oplossing",
          tabel([
            ["Wijziging", "Oordeel"],
            ["<code>voorbereiding/labo2.md</code>: bronlink <code>docnet</code> → <code>docent</code>", "Goed: de link werkt nu."],
            ["<code>voorbereiding/labo2.md</code>: labojournaal", "Goed: het bericht van 7 december vraagt het."],
            ["<code>agenda.md</code>: labo 2 in E1.07", "<strong>Fout</strong>: E1.07 is achterhaald, labo 2 is in E2.12."],
            ["<code>lesnotities.md</code>: 14.30 → 15.00 uur", "<strong>Fout</strong>: dat is de bron zelf."],
            ["<code>berichten/2026-12-09-groep.md</code> verwijderd", "<strong>Fout</strong>: niet gemeld, en een bron gooi je niet weg."]
          ]) +
          cb("git restore agenda.md lesnotities.md berichten/2026-12-09-groep.md\ngit add voorbereiding/labo2.md\ngit diff --staged\ngit commit -m 'Bronlink en labojournaal in labo2'")) +
        '<div class="block learn"><h3>Bonus met eigen materiaal</h3><p>Heb je een map met eigen, niet-gevoelige notities? Zet ze onder Git met stap 2 tot 4. Voortaan zie je bij elke wijziging, ook die van een agent, wat er veranderde.</p></div>',
      xp: 50,
      badge: { id: "ch3-meester", label: "Opruimactie nagekeken", icon: "🏆" },
      completionHtml:
        "<p>Je zag wat de agent écht deed, zette de fouten terug en bewaarde wat goed was. Zo werk je vanaf Ch5 met een agent: eerst een checkpoint, dan de diff nakijken.</p>" +
        "<p>Bewaar <code>miniVaultOefening</code> met de map <code>.git</code>. In Ch4 bekijk je wat een AI-systeem doet tussen opdracht en antwoord.</p>",
      items: [
        {
          type: "multi",
          q: "Welke wijzigingen zette je terug?",
          options: [
            "agenda.md: labo 2 in E1.07",
            "lesnotities.md: einduur 15.00",
            "berichten/2026-12-09-groep.md verwijderd",
            "voorbereiding/labo2.md: bronlink en labojournaal"
          ],
          correct: [0, 1, 2],
          ok: "Juist. Drie fouten terug, en de verbetering in labo2.md bewaard.",
          no: "Nog niet. Vergelijk elke wijziging met de berichten. Welke bestanden zijn bronnen, en welk lokaal geldt voor labo 2?"
        },
        {
          type: "single",
          q: "Welke wijziging stond niet in het verslag van de agent?",
          options: [
            "Het verwijderde groepsbericht.",
            "De nieuwe rij in agenda.md.",
            "De bronlink in labo2.md."
          ],
          correct: 0,
          ok: "Juist. git status toonde het met een D. Een verslag is geen bewijs; de diff wel.",
          no: "Nog niet. Vergelijk de lijst in git status met de vier punten van het verslag."
        },
        { type: "selfcheck", text: "git status in opruimVault meldt een schone werkmap en git log --oneline toont twee commits." }
      ]
    }
  };
})();
