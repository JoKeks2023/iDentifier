# iDentifier

Findet mit ein paar einfachen Fragen heraus, welches Apple-Gerät man vor sich hat: „Hat es eine Dynamic Island?“, „Wie sind die Kameras angeordnet?“, „Welche Farbe hat es?“. Wer die Modellnummer kennt (z. B. A2882), kann sie direkt eingeben.

Derzeit: alle iPhones von 2007 bis 2026. Als Nächstes: MacBooks.

## Starten

```sh
npm install
npm run dev      # Entwicklung
npm test         # Tests der Daten und der Fragelogik
npm run build    # fertige Seite in dist/
```

Die App läuft komplett im Browser und braucht keinen Server. `dist/` lässt sich auf jedem statischen Webspace ablegen.

## Aufbau

- `src/data/` – Geräte, Farben und Fragen
- `src/engine/` – wählt die nächste Frage und berechnet das Ergebnis
- `src/ui/` – Oberfläche

Es gibt keinen festen Fragebaum. Die App berechnet nach jeder Antwort neu, welches Gerät in welcher Farbe wie wahrscheinlich ist, und stellt die Frage, die am meisten Klarheit bringt. Eine falsche Antwort macht ein Gerät unwahrscheinlicher, schließt es aber nicht aus.

### Neues Gerät ergänzen

Eintrag in `src/data/iphone.ts` hinzufügen. Ist ein Merkmal nicht gesichert, einfach weglassen: Es zählt dann weder dafür noch dagegen. Die Tests prüfen, ob das Gerät in jeder Farbe gefunden wird.

### Neue Produktreihe ergänzen

Einen weiteren `Catalog` (siehe `src/data/types.ts`) mit eigenen Fragen und Geräten anlegen. Die Fragelogik funktioniert unverändert.

## Datenstand

Modellnummern, Jahre und Farbnamen sind mit Apples Seite [iPhone-Modell bestimmen](https://support.apple.com/de-de/108044) abgeglichen (26.12.2026). Die Farbfelder sind Näherungen.

Unabhängiges Projekt, nicht mit Apple Inc. verbunden.
