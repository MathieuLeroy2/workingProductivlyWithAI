/* Inhoud voor Ch1 — Doelgericht werken met AI.
 * De motor staat in engine.js; dit bestand bevat alleen de cursusinhoud.
 */
(function () {
  "use strict";

  var cb = window.SCORM_UI.copyBlock;
  var fig = window.SCORM_UI.fig;

  var PROMPT_VAGUE = "Vat deze les samen.";

  var PROMPT_PRECISE =
    "Help een afwezige eerstejaars om uit de lesnotities te halen wat die\n" +
    "moet onthouden, doen en inplannen. Gebruik alleen de bron hieronder.\n" +
    "\n" +
    "Geef drie aparte Markdown-blokken met telkens de bestandsnaam erboven.\n" +
    "\n" +
    "samenvatting.md\n" +
    "- Schrijf een korte alinea en leg elke afspraak uit de bron in één zin uit.\n" +
    "\n" +
    "To-do.md\n" +
    "- Geef precies één afvinkitem per expliciete taak uit de bron.\n" +
    "- Neem de deadline alleen over als die voor de taak vermeld staat.\n" +
    "  Schrijf anders 'deadline niet vermeld'.\n" +
    "\n" +
    "agenda.md\n" +
    "- Gebruik een tabel met datum, tijd, afspraak en plaats.\n" +
    "- Neem alleen afspraken op waarvoor de bron een datum of tijd geeft.\n" +
    "- Vermeld onder de tabel welke gegevens ontbreken.\n" +
    "\n" +
    "Voeg in elk blok [Lesnotities](lesnotities.md) toe. Vul ontbrekende\n" +
    "datums, uren of lokalen nooit zelf in.\n" +
    "\n" +
    "BEGIN BRON\n" +
    "[Plak hier de volledige tekst van lesnotities.md.]\n" +
    "EINDE BRON";

  var ANSWER_A =
    "In deze les leren studenten hoe ze samenwerken aan een groepspresentatie. " +
    "Ze verdelen de rollen, werken in één gedeeld document en verzamelen feedback " +
    "voor een overleg. Ze plaatsen eerst een voorstel en verwerken later samen de " +
    "gekozen opmerkingen.";

  var ANSWER_B_SAMENVATTING =
    "# Samenwerken aan een groepspresentatie\n" +
    "\n" +
    "Studenten verdelen de taken, lezen eerst de feedback op hun eigen voorstel en " +
    "beslissen tijdens overleg welke feedback ze verwerken. Iedereen werkt in " +
    "hetzelfde groepsdocument.\n" +
    "\n" +
    "- **Rolverdeling.** Spreek af wie een taak opneemt.\n" +
    "- **Feedbackronde.** Lees de opmerkingen en kies tijdens het overleg welke " +
    "jullie verwerken.\n" +
    "- **Versieafspraak.** Gebruik voor de voorstellen één gedeeld groepsdocument.\n" +
    "\n" +
    "[Lesnotities](lesnotities.md)";

  var ANSWER_B_TODO =
    "# To-do · Groepspresentatie\n" +
    "\n" +
    "- [ ] Plaats je eigen voorstel voor één dia in het gedeelde groepsdocument — " +
    "uiterlijk dinsdag 8 december 2026 om 18.00 uur.\n" +
    "- [ ] Lees de feedback op je eigen voorstel — uiterlijk woensdag 9 december " +
    "2026 om 12.00 uur.\n" +
    "- [ ] Verwerk na het overleg de gekozen feedback in de presentatie — deadline " +
    "niet vermeld.\n" +
    "\n" +
    "[Lesnotities](lesnotities.md)";

  var ANSWER_B_AGENDA =
    "# Agenda · Groepspresentatie\n" +
    "\n" +
    "| Datum | Tijd | Afspraak | Plaats |\n" +
    "| --- | --- | --- | --- |\n" +
    "| Woensdag 9 december 2026 | 14.00–14.30 uur | Feedbackoverleg | B204 |\n" +
    "| Vrijdag 11 december 2026 | 16.00 uur | Definitieve presentatie | B204 |\n" +
    "\n" +
    "[Lesnotities](lesnotities.md)";

  var ANSWER_C_TODO =
    "# To-do · Labo sensorproject\n" +
    "\n" +
    "- [ ] Bestel je componenten via het formulier — uiterlijk maandag 14 december 2026 om 12.00 uur.\n" +
    "- [ ] Lever je schakelschema in op Toledo — vóór het begin van labo 2 (dinsdag 15 december 2026, 8.30 uur).\n" +
    "- [ ] Bereid per duo twee vragen voor de gastspreker voor — uiterlijk woensdag 16 december 2026.\n" +
    "\n" +
    "[Lesnotities](lesnotities.md)";

  var ANSWER_C_AGENDA =
    "# Agenda · Labo sensorproject\n" +
    "\n" +
    "| Datum | Tijd | Afspraak | Plaats |\n" +
    "| --- | --- | --- | --- |\n" +
    "| Dinsdag 15 december 2026 | 8.30–11.30 uur | Labo 2 (labojournaal meenemen) | E1.07 |\n" +
    "| Donderdag 17 december 2026 | 13.30 uur | Gastcollege industriële sensoren | E1.07 |\n" +
    "\n" +
    "[Lesnotities](lesnotities.md)";

  var PROMPT_FOOTER =
    "Gebruik met: [dienst en modus]. Bewaring: [wat de bron zegt of «onbevestigd»]. Alleen niet-gevoelige notities plakken.";

  var POLICY =
    "Deze kaart beschrijft verzonnen afspraken voor de offline demonstratie. " +
    "De oefendienst verwerkt verzonden tekst en de inhoud van bijgevoegde bestanden. " +
    "In de tijdelijke oefenmodus bewaart de aanbieder ze maximaal zeven dagen voor " +
    "storingsonderzoek. De dienst gebruikt die gegevens in die modus niet om modellen " +
    "te verbeteren. Koppelingen staan in deze voorbeeldmodus uit. De kaart vermeldt " +
    "geen bewaartermijn voor gewone gesprekken.";

  var SVG_ROADMAP = `
<svg viewBox="0 0 760 180" role="img" aria-labelledby="rmTitle rmDesc">
  <title id="rmTitle">Route van het leerpad in vier fasen</title>
  <desc id="rmDesc">Vier fasen: stap 1 tot 2 start, stap 3 tot 4 prompts, stap 5 tot 7 controle en opslag, en de uitdaging.</desc>
  <defs><marker id="rmArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="10" y="20" width="170" height="130" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="95" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#0f766e">Start</text>
  <text x="95" y="74" text-anchor="middle" font-size="13" fill="#4a5c66">Stap 1–2</text>
  <text x="95" y="104" text-anchor="middle" font-size="13" fill="#14232b">Werkmap openen</text>
  <text x="95" y="124" text-anchor="middle" font-size="13" fill="#14232b">en AI-keuze</text>
  <rect x="200" y="20" width="170" height="130" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="285" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#0f766e">Prompts</text>
  <text x="285" y="74" text-anchor="middle" font-size="13" fill="#4a5c66">Stap 3–4</text>
  <text x="285" y="104" text-anchor="middle" font-size="13" fill="#14232b">Vaag en precies</text>
  <text x="285" y="124" text-anchor="middle" font-size="13" fill="#14232b">prompt bouwen</text>
  <rect x="390" y="20" width="170" height="130" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="475" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#0f766e">Controle</text>
  <text x="475" y="74" text-anchor="middle" font-size="13" fill="#4a5c66">Stap 5–7</text>
  <text x="475" y="104" text-anchor="middle" font-size="13" fill="#14232b">Fout vinden</text>
  <text x="475" y="124" text-anchor="middle" font-size="13" fill="#14232b">en bewaren</text>
  <rect x="580" y="20" width="170" height="130" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="665" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#0f766e">Uitdaging</text>
  <text x="665" y="74" text-anchor="middle" font-size="13" fill="#4a5c66">Eindcontrole</text>
  <text x="665" y="104" text-anchor="middle" font-size="13" fill="#14232b">Nieuwe notitie</text>
  <text x="665" y="124" text-anchor="middle" font-size="13" fill="#14232b">in 15 minuten</text>
  <line x1="180" y1="85" x2="198" y2="85" stroke="#0f766e" stroke-width="2" marker-end="url(#rmArrow)"/>
  <line x1="370" y1="85" x2="388" y2="85" stroke="#0f766e" stroke-width="2" marker-end="url(#rmArrow)"/>
  <line x1="560" y1="85" x2="578" y2="85" stroke="#0f766e" stroke-width="2" marker-end="url(#rmArrow)"/>
</svg>`;

  var SVG_VAULT = `
<svg viewBox="0 0 760 260" role="img" aria-labelledby="vtTitle vtDesc">
  <title id="vtTitle">Structuur van de mini-vault</title>
  <desc id="vtDesc">De map miniVault bevat de bron lesnotities.md. Vier andere bestanden maak je later zelf.</desc>
  <rect x="30" y="95" width="90" height="24" rx="8" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <rect x="30" y="110" width="200" height="80" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="130" y="150" text-anchor="middle" font-size="15" font-weight="700" fill="#0b5a54">miniVault</text>
  <text x="130" y="170" text-anchor="middle" font-size="12" fill="#4a5c66">map</text>
  <line x1="230" y1="150" x2="270" y2="150" stroke="#0f766e" stroke-width="2"/>
  <line x1="270" y1="36" x2="270" y2="196" stroke="#0f766e" stroke-width="2"/>
  <line x1="270" y1="36" x2="310" y2="36" stroke="#0f766e" stroke-width="2"/>
  <line x1="270" y1="76" x2="310" y2="76" stroke="#0f766e" stroke-width="2"/>
  <line x1="270" y1="116" x2="310" y2="116" stroke="#0f766e" stroke-width="2"/>
  <line x1="270" y1="156" x2="310" y2="156" stroke="#0f766e" stroke-width="2"/>
  <line x1="270" y1="196" x2="310" y2="196" stroke="#0f766e" stroke-width="2"/>
  <rect x="310" y="20" width="380" height="32" rx="6" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
  <text x="326" y="41" font-size="14" font-weight="700" fill="#14232b">lesnotities.md</text>
  <text x="674" y="41" text-anchor="end" font-size="12" fill="#0b5a54">bron</text>
  <rect x="310" y="60" width="380" height="32" rx="6" fill="#f8fafb" stroke="#93a4ac" stroke-dasharray="5 4"/>
  <text x="326" y="81" font-size="14" fill="#4a5c66">samenvatting.md</text>
  <text x="674" y="81" text-anchor="end" font-size="12" fill="#93a4ac">komt later</text>
  <rect x="310" y="100" width="380" height="32" rx="6" fill="#f8fafb" stroke="#93a4ac" stroke-dasharray="5 4"/>
  <text x="326" y="121" font-size="14" fill="#4a5c66">To-do.md</text>
  <text x="674" y="121" text-anchor="end" font-size="12" fill="#93a4ac">komt later</text>
  <rect x="310" y="140" width="380" height="32" rx="6" fill="#f8fafb" stroke="#93a4ac" stroke-dasharray="5 4"/>
  <text x="326" y="161" font-size="14" fill="#4a5c66">agenda.md</text>
  <text x="674" y="161" text-anchor="end" font-size="12" fill="#93a4ac">komt later</text>
  <rect x="310" y="180" width="380" height="32" rx="6" fill="#f8fafb" stroke="#93a4ac" stroke-dasharray="5 4"/>
  <text x="326" y="201" font-size="14" fill="#4a5c66">prompt.md</text>
  <text x="674" y="201" text-anchor="end" font-size="12" fill="#93a4ac">komt later</text>
  <text x="380" y="245" text-anchor="middle" font-size="13" fill="#4a5c66">De bron blijft ongewijzigd; de vier andere bestanden maak je zelf.</text>
</svg>`;

  var SVG_ROUTES = `
<svg viewBox="0 0 760 300" role="img" aria-labelledby="rtTitle rtDesc">
  <title id="rtTitle">Twee routes naar dezelfde eindbestanden</title>
  <desc id="rtDesc">Met een chatdienst of zonder chatdienst. Beide routes leiden tot dezelfde leerdoelen en eindbestanden.</desc>
  <defs><marker id="rtArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="280" y="10" width="200" height="40" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="380" y="35" text-anchor="middle" font-size="15" font-weight="700" fill="#0b5a54">Kies je route</text>
  <path d="M340,50 L195,68" stroke="#0f766e" stroke-width="2" fill="none" marker-end="url(#rtArrow)"/>
  <path d="M420,50 L565,68" stroke="#0f766e" stroke-width="2" fill="none" marker-end="url(#rtArrow)"/>
  <rect x="30" y="70" width="330" height="34" rx="8" fill="#0f766e"/>
  <text x="195" y="92" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">Met een toegelaten chatdienst</text>
  <rect x="400" y="70" width="330" height="34" rx="8" fill="#0b5a54"/>
  <text x="565" y="92" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">Zonder chatdienst (oefenroute)</text>
  <rect x="30" y="115" width="330" height="34" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="46" y="137" font-size="13" fill="#14232b">1. Nieuw gesprek openen</text>
  <rect x="30" y="160" width="330" height="34" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="46" y="182" font-size="13" fill="#14232b">2. Alleen de fictieve tekst plakken</text>
  <rect x="30" y="205" width="330" height="34" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="46" y="227" font-size="13" fill="#14232b">3. Antwoord bewaren voor vergelijking</text>
  <rect x="400" y="115" width="330" height="34" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="416" y="137" font-size="13" fill="#14232b">1. Lees antwoord A</text>
  <rect x="400" y="160" width="330" height="34" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="416" y="182" font-size="13" fill="#14232b">2. Lees antwoord B</text>
  <rect x="400" y="205" width="330" height="34" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="416" y="227" font-size="13" fill="#14232b">3. Je verstuurt niets</text>
  <line x1="195" y1="104" x2="195" y2="113" stroke="#0f766e" stroke-width="2" marker-end="url(#rtArrow)"/>
  <line x1="195" y1="149" x2="195" y2="158" stroke="#0f766e" stroke-width="2" marker-end="url(#rtArrow)"/>
  <line x1="195" y1="194" x2="195" y2="203" stroke="#0f766e" stroke-width="2" marker-end="url(#rtArrow)"/>
  <line x1="565" y1="104" x2="565" y2="113" stroke="#0f766e" stroke-width="2" marker-end="url(#rtArrow)"/>
  <line x1="565" y1="149" x2="565" y2="158" stroke="#0f766e" stroke-width="2" marker-end="url(#rtArrow)"/>
  <line x1="565" y1="194" x2="565" y2="203" stroke="#0f766e" stroke-width="2" marker-end="url(#rtArrow)"/>
  <line x1="195" y1="239" x2="300" y2="253" stroke="#0f766e" stroke-width="2" marker-end="url(#rtArrow)"/>
  <line x1="565" y1="239" x2="460" y2="253" stroke="#0f766e" stroke-width="2" marker-end="url(#rtArrow)"/>
  <rect x="230" y="255" width="300" height="34" rx="8" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="380" y="277" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Zelfde leerdoelen en eindbestanden</text>
</svg>`;

  var SVG_PROMPT = `
<svg viewBox="0 0 760 300" role="img" aria-labelledby="paTitle paDesc">
  <title id="paTitle">Onderdelen van een precieze prompt</title>
  <desc id="paDesc">Doel, publiek, context, formaat en acceptatiecriteria.</desc>
  <rect x="20" y="20" width="720" height="260" rx="14" fill="#fbfefd" stroke="#0f766e" stroke-width="2"/>
  <text x="40" y="48" font-size="15" font-weight="700" fill="#0b5a54">Eén precieze prompt</text>
  <rect x="40" y="70" width="170" height="28" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="125" y="89" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Doel</text>
  <text x="225" y="89" font-size="13" fill="#14232b">Weten wat je moet onthouden, doen en inplannen</text>
  <rect x="40" y="110" width="170" height="28" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="125" y="129" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Publiek</text>
  <text x="225" y="129" font-size="13" fill="#14232b">Een eerstejaars die de les heeft gemist</text>
  <rect x="40" y="150" width="170" height="28" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="125" y="169" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Context</text>
  <text x="225" y="169" font-size="13" fill="#14232b">Alleen de fictieve lesnotitie</text>
  <rect x="40" y="190" width="170" height="28" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="125" y="209" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Formaat</text>
  <text x="225" y="209" font-size="13" fill="#14232b">Drie Markdown-blokken met bestandsnaam</text>
  <rect x="40" y="230" width="170" height="28" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="125" y="249" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Acceptatiecriteria</text>
  <text x="225" y="249" font-size="13" fill="#14232b">Eén item per taak, alleen bevestigde feiten</text>
</svg>`;

  var SVG_TIMELINE = `
<svg viewBox="0 0 760 260" role="img" aria-labelledby="tlTitle tlDesc">
  <title id="tlTitle">Tijdlijn van taken en afspraken</title>
  <desc id="tlDesc">Taak 1 op 8 december om 18 uur, taak 2 op 9 december om 12 uur, feedbackoverleg op 9 december van 14 tot 14.30 uur in B204. De presentatie op 11 december staat niet in de bron.</desc>
  <line x1="40" y1="130" x2="720" y2="130" stroke="#d3dee3" stroke-width="3"/>
  <circle cx="110" cy="130" r="8" fill="#0f766e"/>
  <text x="110" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">di 8 dec</text>
  <text x="110" y="88" text-anchor="middle" font-size="13" fill="#14232b">18.00</text>
  <text x="110" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">Taak 1</text>
  <text x="110" y="178" text-anchor="middle" font-size="12" fill="#4a5c66">voorstel plaatsen</text>
  <circle cx="290" cy="130" r="8" fill="#0f766e"/>
  <text x="290" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">wo 9 dec</text>
  <text x="290" y="88" text-anchor="middle" font-size="13" fill="#14232b">12.00</text>
  <text x="290" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">Taak 2</text>
  <text x="290" y="178" text-anchor="middle" font-size="12" fill="#4a5c66">feedback lezen</text>
  <circle cx="470" cy="130" r="8" fill="#0f766e"/>
  <text x="470" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">wo 9 dec</text>
  <text x="470" y="88" text-anchor="middle" font-size="13" fill="#14232b">14.00–14.30</text>
  <text x="470" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">Overleg</text>
  <text x="470" y="178" text-anchor="middle" font-size="12" fill="#4a5c66">B204</text>
  <circle cx="650" cy="130" r="8" fill="#fbe9e9" stroke="#a11b1b" stroke-width="2" stroke-dasharray="3 3"/>
  <text x="650" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#a11b1b">vr 11 dec</text>
  <text x="650" y="88" text-anchor="middle" font-size="13" fill="#a11b1b">16.00</text>
  <text x="650" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="#a11b1b" text-decoration="line-through">Presentatie</text>
  <text x="650" y="178" text-anchor="middle" font-size="12" fill="#a11b1b">niet in de bron</text>
  <text x="380" y="225" text-anchor="middle" font-size="13" fill="#4a5c66">B204 hoort bij het overleg, niet bij de presentatie.</text>
</svg>`;

  var SVG_LINKS = `
<svg viewBox="0 0 760 260" role="img" aria-labelledby="vlTitle vlDesc">
  <title id="vlTitle">De drie resultaten linken terug naar de bron</title>
  <desc id="vlDesc">Samenvatting, To-do en agenda linken met Lesnotities naar lesnotities.md. prompt.md bewaart je prompt.</desc>
  <defs><marker id="vlArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="300" y="105" width="160" height="50" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="380" y="136" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">lesnotities.md</text>
  <rect x="40" y="25" width="180" height="40" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="130" y="50" text-anchor="middle" font-size="13" fill="#14232b">samenvatting.md</text>
  <rect x="540" y="25" width="180" height="40" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="630" y="50" text-anchor="middle" font-size="13" fill="#14232b">To-do.md</text>
  <rect x="40" y="195" width="180" height="40" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="130" y="220" text-anchor="middle" font-size="13" fill="#14232b">agenda.md</text>
  <rect x="540" y="195" width="180" height="40" rx="8" fill="#fff7e6" stroke="#b7791f" stroke-dasharray="5 3"/>
  <text x="630" y="220" text-anchor="middle" font-size="13" fill="#14232b">prompt.md</text>
  <line x1="220" y1="55" x2="300" y2="115" stroke="#0f766e" stroke-width="2" marker-end="url(#vlArrow)"/>
  <line x1="540" y1="55" x2="460" y2="115" stroke="#0f766e" stroke-width="2" marker-end="url(#vlArrow)"/>
  <line x1="220" y1="215" x2="300" y2="145" stroke="#0f766e" stroke-width="2" marker-end="url(#vlArrow)"/>
  <text x="630" y="185" text-anchor="middle" font-size="12" fill="#4a5c66">herbruikbaar, geen bronlink</text>
  <text x="380" y="252" text-anchor="middle" font-size="13" fill="#4a5c66">De drie resultaten linken met [Lesnotities](lesnotities.md) naar dezelfde bron.</text>
</svg>`;

  var SVG_DATAFLOW = `
<svg viewBox="0 0 760 230" role="img" aria-labelledby="dfTitle dfDesc">
  <title id="dfTitle">Gegevensstroom van lokale notitie naar chatdienst en terug</title>
  <desc id="dfDesc">Lokale notitie, geplakte tekst, chatdienst, antwoord en lokale vault. De grens van je toestel ligt tussen de geplakte tekst en de chatdienst.</desc>
  <defs><marker id="dfArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="70" width="120" height="50" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="80" y="100" text-anchor="middle" font-size="12" fill="#14232b">Lokale notitie</text>
  <rect x="160" y="70" width="120" height="50" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="220" y="100" text-anchor="middle" font-size="12" fill="#14232b">Geplakte tekst</text>
  <rect x="300" y="70" width="120" height="50" rx="8" fill="#fdf1e0" stroke="#8a4b00"/>
  <text x="360" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#8a4b00">Chatdienst</text>
  <rect x="440" y="70" width="120" height="50" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="500" y="100" text-anchor="middle" font-size="12" fill="#14232b">Antwoord</text>
  <rect x="580" y="70" width="120" height="50" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="640" y="100" text-anchor="middle" font-size="12" fill="#14232b">Lokale vault</text>
  <line x1="140" y1="95" x2="158" y2="95" stroke="#0f766e" stroke-width="2" marker-end="url(#dfArrow)"/>
  <line x1="280" y1="95" x2="298" y2="95" stroke="#0f766e" stroke-width="2" marker-end="url(#dfArrow)"/>
  <line x1="420" y1="95" x2="438" y2="95" stroke="#0f766e" stroke-width="2" marker-end="url(#dfArrow)"/>
  <line x1="560" y1="95" x2="578" y2="95" stroke="#0f766e" stroke-width="2" marker-end="url(#dfArrow)"/>
  <line x1="290" y1="30" x2="290" y2="200" stroke="#a11b1b" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="290" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#a11b1b">verwerking op afstand</text>
  <text x="360" y="145" text-anchor="middle" font-size="12" fill="#8a4b00">verwerkt · bewaart · hergebruikt</text>
</svg>`;

  var SVG_FORMATS = `
<svg viewBox="0 0 760 250" role="img" aria-labelledby="fmTitle fmDesc">
  <title id="fmTitle">Zelfde inhoud in drie formaten</title>
  <desc id="fmDesc">Markdown voor de vault, HTML voor een webpagina en Word voor een opgelegd sjabloon.</desc>
  <defs><marker id="fmArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="80" width="220" height="90" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="130" y="105" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">Zelfde inhoud</text>
  <text x="130" y="127" text-anchor="middle" font-size="13" fill="#14232b">Versieafspraak</text>
  <text x="130" y="147" text-anchor="middle" font-size="11" fill="#4a5c66">Werk in één gedeeld</text>
  <text x="130" y="162" text-anchor="middle" font-size="11" fill="#4a5c66">groepsdocument.</text>
  <path d="M240,125 L318,50" stroke="#0f766e" stroke-width="2" fill="none" marker-end="url(#fmArrow)"/>
  <path d="M240,125 L318,125" stroke="#0f766e" stroke-width="2" fill="none" marker-end="url(#fmArrow)"/>
  <path d="M240,125 L318,200" stroke="#0f766e" stroke-width="2" fill="none" marker-end="url(#fmArrow)"/>
  <rect x="320" y="20" width="420" height="60" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="336" y="42" font-size="13" font-weight="700" fill="#0b5a54">Markdown · vault</text>
  <text x="336" y="62" font-size="11" fill="#14232b"># Versieafspraak  ·  - Werk in één gedeeld groepsdocument.</text>
  <rect x="320" y="95" width="420" height="60" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="336" y="117" font-size="13" font-weight="700" fill="#0b5a54">HTML · webpagina</text>
  <text x="336" y="137" font-size="11" fill="#14232b">&lt;h1&gt;Versieafspraak&lt;/h1&gt; · &lt;ul&gt;&lt;li&gt;Werk in één gedeeld groepsdocument.&lt;/li&gt;&lt;/ul&gt;</text>
  <rect x="320" y="170" width="420" height="60" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="336" y="192" font-size="13" font-weight="700" fill="#0b5a54">Word · opgelegd sjabloon</text>
  <text x="336" y="212" font-size="11" fill="#14232b">Stijl Kop 1 · zin in een lijst in het .docx-sjabloon</text>
</svg>`;

  var SVG_DECISION = `
<svg viewBox="0 0 760 230" role="img" aria-labelledby="dcTitle dcDesc">
  <title id="dcTitle">Waar AI helpt en waar je de bron volgt</title>
  <desc id="dcDesc">Samenvatting en taken laat je door AI ordenen en controleer je zelf. Het lokaal zoek je zelf in de bron. Het presentatiemoment vraagt een bevestigde bron.</desc>
  <defs><marker id="dcArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="20" width="330" height="50" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="36" y="50" font-size="13" fill="#14232b">Samenvatting, taken en agenda maken</text>
  <line x1="350" y1="45" x2="388" y2="45" stroke="#0f766e" stroke-width="2" marker-end="url(#dcArrow)"/>
  <rect x="390" y="20" width="350" height="50" rx="8" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="406" y="50" font-size="13" font-weight="700" fill="#0b5a54">AI ordenen, jij controleert</text>
  <rect x="20" y="90" width="330" height="50" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="36" y="120" font-size="13" fill="#14232b">Lokaal van het feedbackoverleg</text>
  <line x1="350" y1="115" x2="388" y2="115" stroke="#0f766e" stroke-width="2" marker-end="url(#dcArrow)"/>
  <rect x="390" y="90" width="350" height="50" rx="8" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="406" y="120" font-size="13" font-weight="700" fill="#0b5a54">Zelf in de bron zoeken</text>
  <rect x="20" y="160" width="330" height="50" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="36" y="190" font-size="13" fill="#14232b">Moment van de definitieve presentatie</text>
  <line x1="350" y1="185" x2="388" y2="185" stroke="#0f766e" stroke-width="2" marker-end="url(#dcArrow)"/>
  <rect x="390" y="160" width="350" height="50" rx="8" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="406" y="190" font-size="13" font-weight="700" fill="#0b5a54">Eerst een bevestigde bron zoeken</text>
</svg>`;

  var SVG_COMPARE = `
<svg viewBox="0 0 760 260" role="img" aria-labelledby="cpTitle cpDesc">
  <title id="cpTitle">Vage en precieze opdracht naast elkaar</title>
  <desc id="cpDesc">De vage opdracht levert één tekstblok. De precieze opdracht levert drie aparte bestanden met taken en agenda.</desc>
  <defs><marker id="cpArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <line x1="380" y1="10" x2="380" y2="250" stroke="#d3dee3" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="190" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#4a5c66">Vage opdracht</text>
  <rect x="20" y="45" width="340" height="40" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="190" y="70" text-anchor="middle" font-size="13" fill="#14232b">Vat deze les samen.</text>
  <line x1="190" y1="85" x2="190" y2="113" stroke="#0f766e" stroke-width="2" marker-end="url(#cpArrow)"/>
  <rect x="20" y="115" width="340" height="60" rx="8" fill="#f8fafb" stroke="#93a4ac"/>
  <text x="190" y="140" text-anchor="middle" font-size="13" fill="#4a5c66">Eén tekstblok</text>
  <text x="190" y="160" text-anchor="middle" font-size="12" fill="#4a5c66">geen taken, geen agenda</text>
  <text x="570" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">Precieze opdracht</text>
  <rect x="400" y="45" width="340" height="40" rx="8" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="570" y="70" text-anchor="middle" font-size="12" fill="#0b5a54">Doel · publiek · context · formaat · criteria</text>
  <line x1="570" y1="85" x2="570" y2="103" stroke="#0f766e" stroke-width="2" marker-end="url(#cpArrow)"/>
  <rect x="400" y="105" width="340" height="32" rx="6" fill="#ffffff" stroke="#0f766e"/>
  <text x="416" y="126" font-size="13" fill="#14232b">samenvatting.md</text>
  <rect x="400" y="145" width="340" height="32" rx="6" fill="#ffffff" stroke="#0f766e"/>
  <text x="416" y="166" font-size="13" fill="#14232b">To-do.md</text>
  <rect x="400" y="185" width="340" height="32" rx="6" fill="#ffffff" stroke="#0f766e"/>
  <text x="416" y="206" font-size="13" fill="#14232b">agenda.md</text>
</svg>`;

  var SVG_FINAL = `
<svg viewBox="0 0 760 240" role="img" aria-labelledby="fnTitle fnDesc">
  <title id="fnTitle">Je mini-vault en de uitdaging</title>
  <desc id="fnDesc">Vijf bestanden in de vault en een uitdaging: een nieuwe notitie verwerken met je eigen prompt en de fouten vinden.</desc>
  <rect x="20" y="20" width="340" height="200" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="40" y="50" font-size="14" font-weight="700" fill="#0b5a54">Je mini-vault</text>
  <text x="40" y="82" font-size="13" fill="#146c43">✓</text>
  <text x="62" y="82" font-size="13" fill="#14232b">lesnotities.md</text>
  <text x="40" y="112" font-size="13" fill="#146c43">✓</text>
  <text x="62" y="112" font-size="13" fill="#14232b">samenvatting.md</text>
  <text x="40" y="142" font-size="13" fill="#146c43">✓</text>
  <text x="62" y="142" font-size="13" fill="#14232b">To-do.md</text>
  <text x="40" y="172" font-size="13" fill="#146c43">✓</text>
  <text x="62" y="172" font-size="13" fill="#14232b">agenda.md</text>
  <text x="40" y="202" font-size="13" fill="#146c43">✓</text>
  <text x="62" y="202" font-size="13" fill="#14232b">prompt.md</text>
  <rect x="400" y="20" width="340" height="200" rx="12" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="420" y="50" font-size="14" font-weight="700" fill="#0b5a54">Uitdaging</text>
  <text x="420" y="90" font-size="13" fill="#14232b">• Nieuwe notitie, eigen prompt</text>
  <text x="420" y="130" font-size="13" fill="#14232b">• Vind de twee fouten</text>
  <text x="420" y="170" font-size="13" fill="#14232b">• Drie bestanden in labo/</text>
</svg>`;

  function opdracht(items, route, offline) {
    var html = '<div class="block note"><h3>Opdracht</h3><ol>' +
      items.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ol>";
    if (offline) {
      html += route === "offline"
        ? '<p><strong>Jij volgt de oefenroute:</strong> ' + offline + "</p>"
        : '<p class="field-help">Zonder chat (oefenroute): ' + offline + "</p>";
    }
    return html + "</div>";
  }
  function uitleg(title, html) {
    return '<div class="block learn"><h3>' + title + "</h3>" + html + "</div>";
  }
  function hulp(title, html) {
    return '<details class="solution"><summary>' + title + "</summary>" + html + "</details>";
  }

  window.COURSE = {
    id: "ch1",
    kicker: "Hoofdstuk 1 · Elektronica-ICT",
    title: "Doelgericht werken met AI",
    mission: "Bouw één prompt die een rommelige lesnotitie omzet in een samenvatting, takenlijst en agenda. Vang de fout van de AI en verwerk daarna een nieuwe notitie in een kwartier.",
    objectives: [
      "Bouw een prompt die drie bruikbare bestanden oplevert.",
      "Vind de geloofwaardige fout voor je groep erin trapt.",
      "Verwerk een nieuwe notitie met je eigen prompt."
    ],
    intro: {
      eyebrow: "Hoofdstuk 1 · Elektronica-ICT · eerste jaar",
      title: "Doelgericht werken met AI",
      lead:
        "Je hebt een les gemist. Een medestudent stuurt je een rommelige notitie door. Je plakt ze in een chat, typt «vat samen» en krijgt een nette alinea. Handig, tot blijkt dat er een datum in staat die nergens in de notitie voorkomt.",
      body:
        "<p>In dit pakket bouw je één prompt die zo'n notitie omzet in drie bestanden: wat je moet <strong>onthouden</strong>, wat je moet <strong>doen</strong> en wanneer je ergens moet <strong>zijn</strong>. Je leert de fout van de AI vinden voor je erop vertrouwt. In de eindcontrole test je je prompt op een nieuwe notitie.</p>" +
        '<div class="block note"><h3>Wat je aan het eind hebt</h3>' +
        "<p>Een kleine vault in je <strong>Life Organization Platform (LOP)</strong> en een eigen prompt in <code>prompt.md</code> die je bij elke gemiste les opnieuw kunt gebruiken.</p></div>" +
        '<div class="block learn"><h3>Zo werkt dit pakket</h3><ul>' +
        "<li><strong>Zeven stappen</strong> en een <strong>uitdaging</strong> als eindcontrole.</li>" +
        "<li><strong>Volgende</strong> wordt actief zodra je de korte controle van de stap hebt afgerond.</li>" +
        "<li>Je voortgang wordt bewaard, ook als je tussentijds stopt.</li>" +
        "<li>Je hebt <strong>geen chataccount nodig</strong>: in stap 3 kies je je route.</li>" +
        "</ul></div>" +
        fig(SVG_ROADMAP, "Vier fasen: werkmap en AI-keuze, prompt bouwen, fout vinden en bewaren, en de uitdaging.") +
        '<div class="block note"><h3>Wat blijft waar?</h3>' +
        "<p>Wat je in dit pakket typt, blijft op je eigen toestel. Naar het LMS gaan alleen je voortgang, je gekozen route, je behaalde controlepunten en je voltooiing. Er is geen score.</p></div>" +
        "<h2>De vijf bestanden in je vault</h2>" +
        '<div class="table-wrap"><table>' +
        "<tr><th>Bestand</th><th>Wat vind je erin?</th></tr>" +
        "<tr><td><code>lesnotities.md</code></td><td>De rommelige bron die je doorgestuurd kreeg</td></tr>" +
        "<tr><td><code>samenvatting.md</code></td><td>Wat je over groepswerk moet onthouden</td></tr>" +
        "<tr><td><code>To-do.md</code></td><td>Wat je moet doen en welke deadlines daarbij horen</td></tr>" +
        "<tr><td><code>agenda.md</code></td><td>Waar en wanneer het feedbackoverleg plaatsvindt</td></tr>" +
        "<tr><td><code>prompt.md</code></td><td>Jouw herbruikbare prompt, klaar voor de volgende notitie</td></tr>" +
        "</table></div>" +
        '<details class="solution"><summary>Tijdsindeling voor de live les</summary>' +
        '<div class="table-wrap"><table>' +
        "<tr><th>Verstreken tijd</th><th>Stappen</th></tr>" +
        "<tr><td>0–40 min</td><td>1–2 · Werkmap openen en kiezen waar AI helpt</td></tr>" +
        "<tr><td>40–110 min</td><td>3–4 · Vage en precieze opdracht</td></tr>" +
        "<tr><td>110–125 min</td><td>Pauze</td></tr>" +
        "<tr><td>125–185 min</td><td>5–6 · Fout vinden en bestanden bewaren</td></tr>" +
        "<tr><td>185–210 min</td><td>7 · Gegevens en formaat</td></tr>" +
        "<tr><td>210–240 min</td><td>Uitdaging en nabespreking</td></tr>" +
        "</table></div></details>" +
        '<details class="solution"><summary>Voor de docent · draaiboek en vaste antwoorden</summary>' +
        "<p>Het docentdraaiboek legt per slide uit wat je doet en welk antwoord je mag verwachten, met de tijdsindeling, veelgemaakte fouten en een verkorte route voor één lesuur.</p>" +
        "<p><strong>Vaste antwoorden:</strong> B204 hoort bij het feedbackoverleg op woensdag 9 december 2026, 14.00–14.30 uur. De gegevens van de definitieve presentatie ontbreken. Taak 3 heeft geen deadline.</p>" +
        '<p><a href="downloads/docentdraaiboek.md" download>⬇ Download het docentdraaiboek</a></p>' +
        "</details>"
    },
    routes: [
      {
        v: "chat",
        t: "Met een toegelaten chatdienst",
        d: "Je voert de prompts uit in een nieuw gesprek en plakt alleen de fictieve lesnotitie."
      },
      {
        v: "offline",
        t: "Zonder chatdienst (oefenroute)",
        d: "Je leest de voorbereide antwoorden A, B en C. Je verstuurt niets."
      }
    ],
    steps: [
      {
        title: "Open je werkmap",
        learn: "Je zet de bron klaar waarmee je de hele les werkt.",
        do:
          opdracht([
            'Download <code>miniVault.zip</code> en pak het uit in je documentenmap.<p><a class="btn-download" href="downloads/miniVault.zip" download>⬇ Download miniVault.zip</a></p>',
            "Open Obsidian en kies <strong>Open folder as vault</strong>. Selecteer <code>miniVault</code> en klik op <strong>Open</strong>.",
            "Klik links op <code>lesnotities</code>."
          ]) +
          hulp("Hulp bij deze stap",
            "<ul>" +
            '<li>Geen Obsidian? <a href="https://obsidian.md/help/install" target="_blank" rel="noopener">Installeer het</a> of open <code>lesnotities.md</code> in een gewone teksteditor.</li>' +
            '<li>Lukt uitpakken niet? <a href="downloads/lesnotities.md" download>Download lesnotities.md</a> en zet het in een zelfgemaakte map <code>miniVault</code>.</li>' +
            "<li>Lege zijbalk? Dan opende je de map erboven.</li>" +
            "<li>Heet je bestand <code>lesnotities.md.txt</code>? Hernoem het naar <code>lesnotities.md</code>.</li>" +
            "</ul>") +
          uitleg("Wat is een vault?", "<p>Een <strong>vault</strong> is gewoon een map met Markdown-notities. <code>#</code> begint een titel, <code>- [ ]</code> maakt een afvinktaak.</p>" +
            fig(SVG_VAULT, "De map miniVault met de bron. De andere bestanden maak je zelf in stap 6.")),
        success:
          "Je ziet de titel «Samenwerken aan een groepspresentatie».",
        xp: 10,
        badge: { id: "ch1-werkmap", label: "Werkmap geopend", icon: "📁" },
        items: [
          {
            type: "single",
            q: "Welke titel staat bovenaan lesnotities.md?",
            options: ["Samenwerken aan een groepspresentatie", "Doelgericht werken met AI", "Feedbackoverleg in B204"],
            correct: 0,
            ok: "Juist. Je vault staat klaar.",
            no: "Nog niet. Open lesnotities.md en kijk naar de eerste regel die met # begint."
          }
        ]
      },
      {
        title: "Kies waar AI helpt",
        learn: "AI is snel in ordenen. Een feit dat letterlijk in de bron staat, vind je sneller zelf. Wat niet in de bron staat, kan geen AI weten.",
        do:
          opdracht([
            "Lees <code>lesnotities.md</code> één keer helemaal.",
            "Beantwoord hieronder bij het controlepunt de drie vragen: zelf doen, AI met controle, of eerst een andere bron zoeken?"
          ]) +
          uitleg("Zo kies je", fig(SVG_DECISION, "AI ordent en jij controleert; feiten uit de bron zoek je zelf of in een bevestigde bron.")),
        success:
          "De indeling is AI-werk met controle. B204 vind je sneller zelf met Ctrl+F. De presentatie staat nergens in de notitie.",
        xp: 10,
        badge: { id: "ch1-ai-keuze", label: "AI-keuzes gemaakt", icon: "🧭" },
        items: [
          {
            type: "single",
            q: "Maak uit de notitie een samenvatting, takenlijst en agenda.",
            options: ["Zelf doen", "AI laten helpen en controleren", "Eerst een bevestigde bron zoeken"],
            correct: 1,
            ok: "Juist. AI maakt de eerste ordening, jij controleert ze tegen de bron.",
            no: "Nog niet. Ordenen is typisch AI-werk, zolang jij het resultaat nakijkt."
          },
          {
            type: "single",
            q: "Zoek het lokaal van het feedbackoverleg.",
            options: ["Zelf doen", "AI laten helpen en controleren", "Eerst een bevestigde bron zoeken"],
            correct: 0,
            ok: "Juist. Ctrl+F op «lokaal» en je hebt B204 in twee seconden.",
            no: "Nog niet. Het lokaal staat letterlijk in de notitie. Dat vind je sneller zelf."
          },
          {
            type: "single",
            q: "Zoek het moment van de definitieve presentatie.",
            options: ["Zelf doen", "AI laten helpen en controleren", "Eerst een bevestigde bron zoeken"],
            correct: 2,
            ok: "Juist. De notitie zegt er niets over. Een AI zou het moeten verzinnen.",
            no: "Nog niet. Zoek in de notitie: staat de presentatie erin? Wat niet in de bron staat, kan AI niet weten."
          }
        ]
      },
      {
        title: "Probeer een vage opdracht",
        learn: "Je ziet wat er gebeurt als je de chat laat raden wat je wil.",
        requiresRoute: true,
        do: function (route) {
          var body;
          if (!route) {
            body = '<p class="field-help">Kies eerst hierboven of je met een chatdienst of met de oefenroute werkt.</p>';
          } else if (route === "chat") {
            body = opdracht([
              "Open een <strong>nieuw gesprek</strong> in de toegelaten chatdienst.",
              "Typ deze opdracht:" + cb(PROMPT_VAGUE),
              "Plak eronder de volledige tekst van <code>lesnotities.md</code> en verstuur.",
              "Laat het antwoord openstaan. Je hebt het in stap 4 nodig."
            ]);
          } else {
            body = opdracht([
              "Lees antwoord A hieronder. Dat is wat een chat antwoordt op «" + PROMPT_VAGUE + "».",
              "Beantwoord de vraag bij het controlepunt."
            ]) + '<blockquote>' + ANSWER_A + "</blockquote>";
          }
          return '<div id="routeSlot"></div>' + body +
            uitleg("Waarom alleen fictieve tekst?", "<p>Wat je verstuurt, kan de dienst verwerken. Plak daarom alleen de fictieve notitie, nooit je echte vault of studiegegevens.</p>" +
              fig(SVG_ROUTES, "Beide routes leiden naar dezelfde bestanden."));
        },
        success:
          "Je krijgt een nette alinea, maar geen takenlijst en geen agenda. De chat moest zelf raden voor wie het is en welke vorm je wil.",
        xp: 10,
        badge: { id: "ch1-vage-prompt", label: "Eerste prompt geprobeerd", icon: "💬" },
        items: [
          {
            type: "single",
            q: "Kun je met dit antwoord je week plannen?",
            options: [
              "Niet echt: geen afvinklijst, geen agenda, deadlines zitten in de tekst verstopt.",
              "Ja, alles staat er netjes in.",
              "Ja, als ik het antwoord nog een keer laat samenvatten."
            ],
            correct: 0,
            ok: "Juist. De vraag zei niet voor wie of in welke vorm. Dat los je in stap 4 op.",
            no: "Kijk nog eens: vind je een lijst om af te vinken of een agenda? De vraag vroeg er niet om."
          }
        ]
      },
      {
        title: "Bouw een precieze opdracht",
        learn: "Een goede prompt zegt voor wie, op basis van welke bron, in welke vorm, en waaraan jij het resultaat controleert.",
        do: function (route) {
          var steps = route === "offline"
            ? [
                "Beantwoord eerst de twee voorspelvragen bij het controlepunt: hoeveel taken en afspraken staan er in de notitie?",
                "Lees antwoord B hieronder. Dat is wat een chat antwoordt op de prompt.",
                "Tel in antwoord B de taken en afspraken. Klopte je voorspelling?"
              ]
            : [
                "Beantwoord eerst de twee voorspelvragen bij het controlepunt: hoeveel taken en afspraken staan er in de notitie?",
                "Open een <strong>nieuw gesprek</strong>.",
                "Kopieer de prompt hieronder. Vervang <code>[Plak hier ...]</code> door de volledige tekst van <code>lesnotities.md</code>. Verstuur.",
                "Kreeg je geen drie aparte blokken? Vraag dan: «Herschrijf alleen <code>To-do.md</code> met één afvinkitem per taak.»"
              ];
          return (
            opdracht(steps) +
            "<h3>De prompt</h3>" + cb(PROMPT_PRECISE) +
            (route === "offline" ? uitleg : hulp)("Antwoord B · uitvoer van deze prompt" + (route === "offline" ? "" : " (als je chat niet lukt)"),
              "<p>Kopieer per bestand de inhoud van het blok. Let op: er zit een fout in die je in stap 5 zoekt.</p>" +
              "<h3>samenvatting.md</h3>" + cb(ANSWER_B_SAMENVATTING) +
              "<h3>To-do.md</h3>" + cb(ANSWER_B_TODO) +
              "<h3>agenda.md</h3>" + cb(ANSWER_B_AGENDA)) +
            uitleg("Waarom werkt deze prompt beter?",
              "<p>De regels achteraan heten <strong>acceptatiecriteria</strong>: eigenschappen die je achteraf kunt nakijken, zoals «precies één afvinkitem per taak».</p>" +
              fig(SVG_PROMPT, "Vijf onderdelen die je in de precieze opdracht vastlegt.") +
              fig(SVG_COMPARE, "De vage opdracht levert één blok; de precieze opdracht levert drie aparte bestanden."))
          );
        },
        success:
          "Je hebt drie aparte blokken: <code>samenvatting.md</code>, <code>To-do.md</code> en <code>agenda.md</code>. Gaf je live chat dat niet, werk dan verder met antwoord B.",
        xp: 10,
        badge: { id: "ch1-precieze-prompt", label: "Precieze prompt", icon: "🎯" },
        items: [
          {
            type: "number",
            q: "Voorspel: hoeveel taken staan er in de notitie?",
            answer: 3,
            ok: "Klopt: drie taken. Kijk of je antwoord er ook precies drie heeft.",
            no: "Kijk nog eens naar «Wat je moet doen» en tel de genummerde regels."
          },
          {
            type: "number",
            q: "En hoeveel afspraken met een datum en tijd?",
            answer: 1,
            ok: "Klopt: één, het feedbackoverleg. Heeft je antwoord er meer? Dan weet je al waar je in stap 5 moet zoeken.",
            no: "Kijk naar de sectie «Afspraak». Hoeveel momenten krijgen daar een datum en uur?"
          },
          {
            type: "selfcheck",
            text: "Ik heb drie aparte blokken (uit mijn chat of uit antwoord B)."
          }
        ]
      },
      {
        title: "Vind de fout",
        learn: "De lastigste AI-fouten zien er echt uit: een bestaand lokaal, een plausibel uur, maar bij de verkeerde afspraak.",
        do:
          opdracht([
            "Bekijk de agenda uit antwoord B hieronder. Eén rij wordt <strong>niet</strong> bevestigd door de notitie.",
            "Zoek per rij in <code>lesnotities.md</code> (met <strong>Ctrl+F</strong>) of die datum, dat uur en die plaats <strong>bij deze afspraak</strong> staan.",
            "Kies bij het controlepunt de foute rij.",
            "Schrap die rij in je agenda en schrijf eronder: «Datum, tijd en plaats van de definitieve presentatie staan niet in de lesnotities.»",
            "Kijk of de derde taak in je <code>To-do.md</code> «deadline niet vermeld» heeft."
          ]) +
          "<h3>Agenda uit antwoord B</h3>" + cb(ANSWER_B_AGENDA) +
          hulp("Oplossing in een schema (eerst zelf proberen)", fig(SVG_TIMELINE, "Twee bevestigde deadlines, één bevestigd overleg en één onbevestigde presentatie.")),
        success:
          "Je kunt de zin aanwijzen die B204 aan het feedbackoverleg koppelt, en je agenda bevat alleen die ene afspraak.",
        xp: 10,
        badge: { id: "ch1-broncontrole", label: "Fout gevonden", icon: "✅" },
        items: [
          {
            type: "single",
            q: "Welke rij stuurt je groep naar een lege zaal?",
            options: [
              "Vrijdag 11 december 2026 · 16.00 uur · Definitieve presentatie · B204",
              "Woensdag 9 december 2026 · 14.00–14.30 uur · Feedbackoverleg · B204"
            ],
            correct: 0,
            ok: "Gevonden. B204 staat in de notitie alleen bij het feedbackoverleg. Over de presentatie zegt de bron niets: datum, uur en lokaal zijn verzonnen.",
            no: "Nog niet. Zoek «B204» in de notitie. Bij welke afspraak staat het?"
          },
          {
            type: "selfcheck",
            text: "Ik heb de presentatierij geschrapt en onder de tabel genoteerd dat die gegevens ontbreken."
          }
        ]
      },
      {
        title: "Bewaar je bestanden en je prompt",
        learn: "Je prompt in <code>prompt.md</code> is wat je meeneemt naar de volgende gemiste les.",
        do:
          opdracht([
            "Druk in Obsidian op <strong>Ctrl+N</strong> (macOS: <strong>Cmd+N</strong>), typ <code>samenvatting</code> en druk op <strong>Enter</strong>. Plak het verbeterde blok, zonder de buitenste drie backticks.",
            "Doe hetzelfde voor <code>To-do</code> (hoofdletter <strong>T</strong>) en <code>agenda</code>.",
            "Druk op <strong>Ctrl+E</strong> (macOS: <strong>Cmd+E</strong>) en klik onderaan op <strong>Lesnotities</strong>. Je moet terugkomen bij de bron.",
            "Maak een notitie <code>prompt</code> en plak de prompt uit stap 4, met de bijsturing die je in de chat nog moest vragen. Laat <code>[Plak hier ...]</code> staan."
          ]) +
          hulp("Hulp bij deze stap",
            "<ul><li>In een teksteditor bewaar je elk bestand met <code>.md</code> naast <code>lesnotities.md</code>.</li>" +
            "<li>Zie je de hele notitie als code? Dan plakte je de buitenste backticks mee.</li></ul>" +
            '<p><a class="btn-download" href="downloads/referentieVault.zip" download>⬇ Referentievault (vergelijken of hervatten)</a></p>') +
          fig(SVG_LINKS, "De drie resultaten linken naar dezelfde bron. prompt.md is herbruikbaar."),
        success:
          "Je map bevat <code>lesnotities.md</code>, <code>samenvatting.md</code>, <code>To-do.md</code>, <code>agenda.md</code> en <code>prompt.md</code>.",
        xp: 10,
        badge: { id: "ch1-links", label: "Bestanden en prompt bewaard", icon: "🔗" },
        items: [
          { type: "selfcheck", text: "De drie bestanden staan naast lesnotities.md en elke bronlink werkt." },
          { type: "selfcheck", text: "Mijn prompt staat in prompt.md, klaar voor de volgende notitie." }
        ]
      },
      {
        title: "Kijk waar je tekst naartoe gaat",
        learn: "Vanaf het versturen verwerkt de dienst je tekst op afstand. Hoelang ze die bewaart en of ze die hergebruikt, zijn twee aparte vragen.",
        do: function (route) {
          return (
            opdracht([
              route === "offline"
                ? "Lees de fictieve beleidskaart hieronder: hoelang bewaart de dienst je tekst, en gebruikt ze die om modellen te verbeteren?"
                : 'Zoek voor jouw chatdienst op: hoelang bewaart ze je tekst, en gebruikt ze die om modellen te verbeteren? Voorbeeld: <a href="https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt" target="_blank" rel="noopener">ChatGPT-gegevensinstellingen</a> · <a href="https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt" target="_blank" rel="noopener">chat- en bestandsbewaring</a>.',
              "Zet onderaan <code>prompt.md</code> deze regel en vul hem in:" + cb(PROMPT_FOOTER),
              "Beantwoord de twee vragen bij het controlepunt."
            ]) +
            uitleg("Fictieve beleidskaart" + (route === "offline" ? "" : " (voor wie geen chat gebruikt)"), "<p>" + POLICY + "</p>") +
            uitleg("Gegevensstroom en formaat",
              fig(SVG_DATAFLOW, "De tekst verlaat je toestel bij het versturen. Daarna kan de dienst verwerken, bewaren en hergebruiken.") +
              "<p>Markdown voor je vault, HTML voor een webpagina, Word voor een opgelegd sjabloon. Een extensie hernoemen verandert het formaat niet.</p>" +
              fig(SVG_FORMATS, "Dezelfde versieafspraak in Markdown, HTML en Word."))
          );
        },
        success:
          "<code>prompt.md</code> heeft onderaan een regel over je dienst en wat die met je tekst doet.",
        xp: 10,
        badge: { id: "ch1-datastroom", label: "Gegevens en formaat", icon: "🛰️" },
        items: [
          {
            type: "single",
            q: "Een dienst zegt: «We gebruiken je gesprekken niet voor training.» Wat weet je dan over bewaring?",
            options: [
              "Niets. Hoelang je tekst bewaard blijft, is een aparte vraag.",
              "Dat je tekst meteen gewist wordt.",
              "Dat je tekst nooit je toestel verlaat."
            ],
            correct: 0,
            ok: "Juist. Hergebruik en bewaring zijn twee verschillende vragen.",
            no: "Nog niet. «Niet voor training» gaat over hergebruik. Over de bewaartermijn zegt het niets."
          },
          {
            type: "single",
            q: "Je hernoemt agenda.md naar agenda.docx. Wat heb je nu?",
            options: [
              "Nog altijd een Markdown-bestand, met een misleidende naam.",
              "Een Word-bestand.",
              "Een HTML-bestand."
            ],
            correct: 0,
            ok: "Juist. De naam veranderde, het formaat niet.",
            no: "Nog niet. Een extensie hernoemen verandert de inhoud niet."
          }
        ]
      }
    ],
    bonus: {
      title: "Bonus · Snelle ronde",
      intro: "Drie zinnen uit een AI-antwoord over het labo. Bevestigt de labonotitie ze of niet? Open de notitie ernaast.",
      xp: 25,
      badge: { id: "ch1-baas", label: "Bronbewaker", icon: "🛡️" },
      items: [
        {
          type: "bucket",
          q: "Bevestigt de labonotitie deze zinnen?",
          items: [
            "Labo 2 is op dinsdag 15 december 2026 in E1.07.",
            "Het gastcollege is in E1.07.",
            "Componenten bestel je uiterlijk maandag 14 december 2026 om 12.00 uur.",
            "De vragen voor de gastspreker moeten woensdag 16 december klaar zijn."
          ],
          categories: ["Bevestigd in de bron", "Niet bevestigd"],
          correct: [0, 1, 0, 1],
          hint: "E1.07 staat alleen bij labo 2. Bij de vragen voor de gastspreker staat geen datum.",
          ok: "Juist. Dit zijn precies de twee valkuilen van antwoord C.",
          no: "Nog niet. Zoek elke datum en elk lokaal op in de notitie. Bij welke afspraak staat het?"
        }
      ]
    },
    final: {
      title: "Uitdaging · een nieuwe notitie in een kwartier",
      body:
        '<p class="lead">Nu blijkt of je prompt werkt. Je krijgt de notitie van een gemist labo, met nieuwe valkuilen.</p>' +
        opdracht([
          "Zet een timer op 15 minuten.",
          'Download <code>labo.zip</code> en pak de map <code>labo</code> uit in je <code>miniVault</code>.<p><a class="btn-download" href="downloads/labo.zip" download>⬇ Download labo.zip</a></p>',
          "Open een nieuw gesprek. Plak je prompt uit <code>prompt.md</code>, met de labonotitie op de plaats van <code>[Plak hier ...]</code>. Verstuur.",
          "Controleer elke datum, elk uur en elk lokaal tegen de labonotitie, zoals in stap 5.",
          "Bewaar de drie verbeterde bestanden in de map <code>labo</code>.",
          "Duid bij het controlepunt de fouten aan die je vond."
        ], null, null) +
        '<p class="field-help">Zonder chat (oefenroute): lees antwoord C hieronder in plaats van stap 3. Er zitten <strong>twee</strong> fouten in. Heb je notities van een echte les zonder persoonlijke gegevens? Gebruik die gerust, met een toegelaten dienst.</p>' +
        uitleg("Antwoord C · voor wie geen chat gebruikt",
          "<h3>To-do.md</h3>" + cb(ANSWER_C_TODO) +
          "<h3>agenda.md</h3>" + cb(ANSWER_C_AGENDA)) +
        fig(SVG_FINAL, "Je mini-vault en de uitdaging."),
      xp: 50,
      badge: { id: "ch1-meester", label: "Prompt getest", icon: "🏆" },
      completionHtml:
        "<p>Je prompt werkte op een notitie die je nog nooit gezien had, en je ving de fouten. Dat is de vaardigheid: snel, en toch betrouwbaar.</p>" +
        "<p>Bewaar de map op dezelfde plaats. In Ch2 open je ze in VS Code of Zed.</p>",
      items: [
        {
          type: "multi",
          q: "Welke twee fouten zitten in antwoord C?",
          options: [
            "Het gastcollege staat in E1.07, maar dat lokaal hoort bij labo 2.",
            "De vragen voor de gastspreker krijgen een deadline die niet in de notitie staat.",
            "De deadline voor de componenten klopt niet.",
            "Labo 2 staat op de verkeerde dag."
          ],
          correct: [0, 1],
          ok: "Allebei gevonden. Het lokaal van het gastcollege wordt nog meegedeeld, en de vragen hebben geen deadline.",
          no: "Nog niet. Leg elke datum en elk lokaal naast de notitie. Bij welke afspraak staat het echt?"
        },
        {
          type: "selfcheck",
          text: "Ik heb samenvatting.md, To-do.md en agenda.md voor het labo verbeterd en bewaard in labo/."
        }
      ]
    }
  };
})();
