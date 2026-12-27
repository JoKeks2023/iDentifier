# Mitmachen

## Aufbau

- `src/data/`: Geräte, Farben und Fragen
- `src/engine/`: wählt die nächste Frage und berechnet das Ergebnis
- `src/ui/`: Oberfläche und Zeichnungen
- `src/i18n/`: englische Übersetzung
- `worker/index.js`: nimmt Vorschläge ohne GitHub-Konto an, läuft getrennt von der Webseite
- `scripts/prerender.mjs`: schreibt beim Build für jedes Gerät eine eigene Seite

## Ein Gerät vorschlagen, ohne Code

Das geht über das [Formular](https://jokeks2023.github.io/iDentifier/einreichen/). Es legt einen vorausgefüllten Vorschlag auf GitHub an. Wie es auch ohne GitHub-Konto geht, steht in [docs/ohne-konto.md](docs/ohne-konto.md).

So geht es danach weiter (`.github/workflows/community.yml`):

1. Der Vorschlag wird automatisch geprüft, das Ergebnis steht als Kommentar darunter.
2. Der Besitzer des Repositorys vergleicht die Angaben mit der Quelle und setzt das Label `aufnehmen`. Es zählt der Text in genau diesem Moment.
3. Das Gerät kommt in `src/data/community.json`. Laufen alle Tests durch, geht es online und der Vorschlag wird geschlossen. Sonst bleibt alles, wie es war, und der Grund steht im Kommentar.

Bitte einen Vorschlag nach dem anderen freigeben. Zum Entfernen die Zeile in `src/data/community.json` löschen und `npm run data` ausführen.

## Ein Gerät im Code ergänzen

1. Eintrag in der Datei der Produktreihe in `src/data/` hinzufügen, zum Beispiel in `iphone.ts`.
2. Ist ein Merkmal nicht gesichert, lass es weg. Es zählt dann weder dafür noch dagegen.
3. Technische Daten kommen in `src/data/specs/`, mit dem Schlüssel `reihe/kennung` und der Quelle unter `source`. Erlaubte Felder stehen in `src/data/specs.ts`.
4. Datum in `src/data/export.ts` anpassen und `npm run data` ausführen. Das erneuert die offenen Daten in `public/data/`.
5. `npm test` ausführen. Die Tests prüfen, ob das Gerät in jeder Farbe gefunden wird, ob es vermeidbare Verwechslungen gibt und ob Texte auf Englisch fehlen (siehe [Übersetzungen](#übersetzungen)).

Kennungen und Teilenummern der Macs stehen in `macbook-codes.ts` und `desktop-codes.ts`. Hängt ein Merkmal von der Farbe ab, etwa ein weißer Displayrand, gehört es zur Farbe (`traits` in `DeviceColor`). Teure, seltene Ausführungen bekommen `rare: true`.

## Eine Produktreihe ergänzen

1. Einen `Catalog` mit Fragen und Geräten anlegen, siehe `src/data/types.ts`.
2. In `src/data/catalogs.ts` bei der passenden Marke eintragen. Eine neue Marke bekommt dort einen eigenen Eintrag. Fragelogik und Tests laufen damit ohne Änderung.
3. Eine Zeichnung in `src/ui/` ergänzen und in `art.tsx` einbinden.

Zwei Angaben helfen der Fragelogik bei einer Frage:

- `ordered: true`: Die Antworten haben eine Reihenfolge, etwa bei Größen. Wer sich vertut, landet dann eher bei der Nachbarantwort.
- `error`: So oft antworten Leute hier falsch. Ohne Angabe ergibt sich der Wert aus `ease`.

Wie gut eine Reihe erkannt wird, wenn sich Leute auch mal vertun, zeigt `node scripts/simulate.mjs iphone`. Mit `--details` kommen die häufigsten Verwechslungen und Fragen mit wenig Nutzen dazu.

## Übersetzungen

Die Seite gibt es auf Deutsch und unter `/en/` auf Englisch. Geschrieben wird immer auf Deutsch: Der deutsche Text im Code ist zugleich der Schlüssel im Wörterbuch.

1. Im Code steht `t('Farbe')`, bei Fragen `tq(frage.id, text)`. Beides erst beim Zeichnen aufrufen, nicht beim Laden der Datei: Vorher steht die Sprache nicht fest.
2. Die Übersetzung kommt nach `src/i18n/en/`: Oberfläche in `ui.json`, Reihen in `catalogs.json`, Geräte und Farben in `names.json`, Fragen und Tipps in `questions-….json`. Zahlen und Namen im Satz stehen als `{name}` da und bleiben so.
3. Braucht ein Wort je nach Stelle eine andere Übersetzung, kommt die Kennung davor: `"macbook|Rosa": "Blush"` gilt nur für Farben beim MacBook, `"ipod/nano-7|Graphit": "Slate"` nur für dieses eine Gerät, `"size|Klein"` nur für die Frage `size`.
4. Technische Daten bleiben deutsch. Zahlen, Daten und Preise überträgt `src/i18n/specs.ts` nach festen Regeln, die Wörter dazu stehen in `src/i18n/en/specs.json`.

Fehlt etwas, nennt `npm test` jeden Text, der noch keine Übersetzung hat. Geräte aus der Community sind davon ausgenommen und erscheinen so, wie sie vorgeschlagen wurden. Farbnamen heißen auf Englisch so, wie der Hersteller sie dort nennt.

## Lizenz

Beiträge erscheinen wie der Rest des Projekts unter der [MIT-Lizenz](LICENSE).

## Veröffentlichen

Jeder Push auf `main` wird getestet, gebaut und auf GitHub Pages veröffentlicht (`.github/workflows/pages.yml`). Schlägt ein Test fehl, bleibt die bisherige Version online.
