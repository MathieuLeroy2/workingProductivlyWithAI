#!/usr/bin/env sh
# Bouwt Ch3/startbestanden/agentOpruiming.zip: een oefenvault met één commit
# en daarna de «opruimactie» van een agent als niet-gecommitte wijzigingen.
# Gebruik (vanuit de hoofdmap van de repo): sh Ch3/referentie/uitdaging/maakAgentOpruiming.sh
set -eu

ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
WORK="$(mktemp -d)"
V="$WORK/opruimVault"
mkdir -p "$V/voorbereiding" "$V/archief" "$V/berichten"

for f in agenda.md lesnotities.md prompt.md samenvatting.md To-do.md; do
  cp "$ROOT/Ch1/referentie/$f" "$V/$f"
done
cp "$ROOT"/Ch2/startbestanden/berichten/*.md "$V/berichten/"
cat > "$V/voorbereiding/overlegVoorbereiding.md" <<'MD'
# Feedbackoverleg voorbereiden

- Lees de feedback op je eigen voorstel uiterlijk woensdag 9 december 2026 om 12.00 uur.

[Lesnotities](../lesnotities.md)
MD
cp "$V/voorbereiding/overlegVoorbereiding.md" "$V/archief/overlegVoorbereidingWeek2.md"
# labo2.md met een tikfout in de eerste bronlink (docnet in plaats van docent)
sed 's#2026-12-10-docent.md#2026-12-10-docnet.md#' "$ROOT/Ch2/referentie/uitdaging/labo2.md" > "$V/voorbereiding/labo2.md"
cp "$ROOT/Ch2/referentie/uitdaging/labo2.md" "$V/archief/labo2Week3.md"
printf '# Obsidian-instellingen en tijdelijke bestanden\n.obsidian/\n*.tmp\n' > "$V/.gitignore"

cd "$V"
git init -q -b main
git config --local user.name 'Noor Voorbeeld'
git config --local user.email 'noor@example.invalid'
git add .
GIT_AUTHOR_DATE='2026-12-14T10:00:00+01:00' GIT_COMMITTER_DATE='2026-12-14T10:00:00+01:00' \
  git commit -q -m 'Checkpoint voor de opruimactie'

# --- De opruimactie van de agent ---
# Gewenst 1 en 2: kapotte bronlink hersteld en labojournaal toegevoegd.
cat > voorbereiding/labo2.md <<'MD'
# Labo 2 en gastcollege voorbereiden

- Labo 2: dinsdag 15 december 2026, 8.30–11.30 uur, lokaal E2.12. [Bron](../berichten/2026-12-10-docent.md)
- Neem je labojournaal mee naar labo 2. [Bron](../berichten/2026-12-07-docent.md)
- Gastcollege industriële sensoren: donderdag 17 december 2026, 13.30 uur, auditorium A. [Bron](../berichten/2026-12-08-secretariaat.md)

E1.07 is achterhaald: de docent verplaatste labo 2 op 10 december. De groepschat is geen bevestiging.
MD
# Ongewenst 1: de bron zelf aangepast (14.30 wordt 15.00).
sed -i.bak 's/van 14.00 tot 14.30 uur/van 14.00 tot 15.00 uur/' lesnotities.md && rm lesnotities.md.bak
# Ongewenst 2: labo 2 ingepland in het achterhaalde lokaal E1.07.
awk '{print} /Feedbackoverleg/ {print "| Dinsdag 15 december 2026 | 8.30–11.30 uur | Labo 2 sensorproject | E1.07 |"}' agenda.md > agenda.tmp2 && mv agenda.tmp2 agenda.md
# Ongewenst 3: een bron verwijderd, niet vermeld in het verslag.
rm berichten/2026-12-09-groep.md
# Logbestand van de agent: genegeerd door .gitignore.
cat > opruimverslag.tmp <<'TXT'
Opruiming klaar. Ik heb vier verbeteringen gedaan:
1. voorbereiding/labo2.md: kapotte bronlink hersteld.
2. voorbereiding/labo2.md: herinnering voor het labojournaal toegevoegd.
3. agenda.md: labo 2 ingepland.
4. lesnotities.md: het einduur van het overleg verduidelijkt.
TXT

cd "$WORK"
OUT="$ROOT/Ch3/startbestanden/agentOpruiming.zip"
mkdir -p "$(dirname "$OUT")"
rm -f "$OUT"
TZ=UTC find opruimVault -exec touch -t 202612141000 {} +
zip -q -r -X "$OUT" opruimVault
rm -rf "$WORK"
echo "Gemaakt: $OUT"
