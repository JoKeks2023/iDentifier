# iDentifier

Findet mit ein paar einfachen Fragen heraus, welches Apple-Gerät man vor sich hat: „Hat es eine Dynamic Island?“, „Wie sind die Kameras angeordnet?“, „Welche Farbe hat es?“. Wer eine Nummer kennt, kann sie direkt eingeben: Modellnummer (A2882), bei Macs auch Modell-Identifizierung (Mac16,12) oder Teilenummer (MC654D/A).

Derzeit: alle iPhones von 2007 bis 2026, alle iPads von 2010 bis 2026 und die MacBooks, MacBook Air, MacBook Pro und MacBook Neo ab 2008.

Viele MacBook- und einige iPad-Jahrgänge sind von außen baugleich. Dann nennt die App alle, die in Frage kommen, und verweist auf die Modellnummer.

## Starten

```sh
npm install
npm run dev      # Entwicklung
npm test         # Tests der Daten und der Fragelogik
npm run build    # fertige Seite in dist/
```

Die App läuft komplett im Browser und braucht keinen Server. `dist/` lässt sich auf jedem statischen Webspace ablegen.

## Veröffentlichen

Jeder Push auf `main` wird getestet, gebaut und auf GitHub Pages veröffentlicht (`.github/workflows/pages.yml`). Einmalig nötig: in den Repo-Einstellungen unter *Pages* als *Source* „GitHub Actions“ wählen.

## Aufbau

- `src/data/` – Geräte, Farben und Fragen
- `src/engine/` – wählt die nächste Frage und berechnet das Ergebnis
- `src/ui/` – Oberfläche

Es gibt keinen festen Fragebaum. Die App berechnet nach jeder Antwort neu, welches Gerät in welcher Farbe wie wahrscheinlich ist, und stellt die Frage, die am meisten Klarheit bringt. Eine falsche Antwort macht ein Gerät unwahrscheinlicher, schließt es aber nicht aus.

### Neues Gerät ergänzen

Eintrag in `src/data/iphone.ts`, `src/data/ipad.ts` oder `src/data/macbook.ts` hinzufügen (Kennungen und Teilenummern der Macs stehen in `macbook-codes.ts`). Ist ein Merkmal nicht gesichert, einfach weglassen: Es zählt dann weder dafür noch dagegen. Die Tests prüfen, ob das Gerät in jeder Farbe gefunden wird.

### Neue Produktreihe ergänzen

Einen weiteren `Catalog` (siehe `src/data/types.ts`) mit eigenen Fragen und Geräten anlegen und in `src/data/catalogs.ts` eintragen. Die Fragelogik funktioniert unverändert, nur die Zeichnung in `src/ui/` ist gerätespezifisch.

## Datenstand (26.12.2026)

- **iPhone:** Modellnummern, Jahre und Farbnamen sind mit Apples Seite [iPhone-Modell bestimmen](https://support.apple.com/de-de/108044) abgeglichen.
- **iPad:** Modelle, Jahre und alle 145 Modellnummern sind mit Apples Seite [iPad-Modell bestimmen](https://support.apple.com/de-de/108043) abgeglichen. Äußere Merkmale und Farbnamen stammen überwiegend aus anderen Quellen.
- **MacBook:** Modelle, Farben, Modell-Identifizierungen und Teilenummern stammen von Apples Seiten für [MacBook Pro](https://support.apple.com/en-us/108052), [MacBook Air](https://support.apple.com/en-us/102869) und [MacBook](https://support.apple.com/en-us/103257). Die englischen Seiten sind aktueller als die deutschen. A-Nummern nennt Apple dort nicht, sie kommen aus anderen Quellen. Für die PROLED-Modelle fehlen sie noch.
- Die Farbfelder sind Näherungen.

Unabhängiges Projekt, nicht mit Apple Inc. verbunden.
