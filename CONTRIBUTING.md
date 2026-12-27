# Mitmachen

## Aufbau

- `src/data/`: Geräte, Farben und Fragen
- `src/engine/`: wählt die nächste Frage und berechnet das Ergebnis
- `src/ui/`: Oberfläche und Zeichnungen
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
5. `npm test` ausführen. Die Tests prüfen, ob das Gerät in jeder Farbe gefunden wird und ob es vermeidbare Verwechslungen gibt.

Kennungen und Teilenummern der Macs stehen in `macbook-codes.ts` und `desktop-codes.ts`. Hängt ein Merkmal von der Farbe ab, etwa ein weißer Displayrand, gehört es zur Farbe (`traits` in `DeviceColor`). Teure, seltene Ausführungen bekommen `rare: true`.

## Eine Produktreihe ergänzen

1. Einen `Catalog` mit Fragen und Geräten anlegen, siehe `src/data/types.ts`.
2. In `src/data/catalogs.ts` bei der passenden Marke eintragen. Eine neue Marke bekommt dort einen eigenen Eintrag. Fragelogik und Tests laufen damit ohne Änderung.
3. Eine Zeichnung in `src/ui/` ergänzen und in `art.tsx` einbinden.

## Lizenz

Beiträge erscheinen wie der Rest des Projekts unter der [MIT-Lizenz](LICENSE).

## Veröffentlichen

Jeder Push auf `main` wird getestet, gebaut und auf GitHub Pages veröffentlicht (`.github/workflows/pages.yml`). Schlägt ein Test fehl, bleibt die bisherige Version online.
