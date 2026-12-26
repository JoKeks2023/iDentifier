# Offene Gerätedaten

*English: Open data on 572 devices (439 Apple, 59 Google, 33 Nintendo, 28 PlayStation, 13 Xbox) (model numbers, years, colours, visual traits, technical specs) as JSON and CSV, MIT licensed. Keys are English, names and texts are German.*

Alle Geräte, die iDentifier kennt, zum Weiterverwenden in eigenen Projekten.

| Datei | Inhalt |
|---|---|
| [`all.json`](all.json) | alle Geräte in einer Datei |
| [`devices.csv`](devices.csv) | alle Geräte als Tabelle, ohne äußere Merkmale und technische Daten |
| `iphone.json`, `ipad.json`, `macbook.json`, `desktop.json`, `watch.json`, `airpods.json`, `ipod.json`, `retro.json`, `appletv.json`, `homepod.json`, `display.json`, `extras.json`, `pixel.json`, `pixelwatch.json`, `pixelbuds.json`, `pixelbook.json`, `nintendo-home.json`, `nintendo-handheld.json`, `playstation-home.json`, `playstation-handheld.json`, `xbox.json` | eine Produktreihe mit ihren Fragen und Antworten |

Die Dateien lassen sich auch direkt laden, ohne Anmeldung oder Schlüssel:

```js
const { devices } = await (await fetch('https://jokeks2023.github.io/iDentifier/data/all.json')).json()
devices.filter((d) => d.modelNumbers.includes('A2882')) // iPhone 14
```

Diese Adresse zeigt immer den neuesten Stand. Wer einen festen braucht, kopiert die Datei.

## Felder eines Geräts

| Feld | Bedeutung |
|---|---|
| `brand`, `series` | Marke (`apple`, `google`, `nintendo`, `playstation`, `xbox`) und Produktreihe (nur in `all.json` und der CSV) |
| `id` | feste Kennung, eindeutig innerhalb der Reihe |
| `name`, `year` | Name und Erscheinungsjahr |
| `modelNumbers` | Nummern auf dem Gerät, z. B. `A2882` oder `GUR25`. Mehrere Geräte können sich eine teilen. Leer, wenn keine bekannt ist |
| `caseNumbers` | Nummern des Ladecase (AirPods) |
| `identifiers` | Modell-Identifizierung, z. B. `Mac16,12` (Macs) |
| `partNumbers` | Anfang der Teilenummer, z. B. `MC654` (Macs und Displays) |
| `colors` | Farbname, ungefährer Farbton (`hex`), Grundfarben (`families`), `rare` für seltene Ausführungen |
| `traits` | äußere Merkmale. Was die Werte bedeuten, steht unter `questions` in der Datei der Reihe |
| `tip` | woran man das Gerät von ähnlichen unterscheidet |
| `specs` | technische Daten als deutscher Text: `chip`, `gpu`, `ram`, `storage`, `media` (Spiele auf), `output`, `system`, `display`, `resolution`, `panel`, `refresh`, `brightness`, `camera`, `front`, `video`, `audio`, `battery`, `charging`, `ports`, `wireless`, `unlock`, `size` (Höhe × Breite × Tiefe), `weight`, `material`, `water`, `price` (zum Start), `released`, `ended`, `sold`. `source` ist die Seite, von der sie stammen. Leer, wenn noch nichts erfasst ist |

In der CSV trennt ` | ` mehrere Werte in einer Zelle. Fehlt ein Feld oder Merkmal, ist es nicht bekannt oder nicht gesichert. Merkmale an einer Farbe (`colors[].traits`) gelten nur für sie und gehen vor.

## Wie verlässlich ist das?

Nicht jede Angabe ist einzeln belegt, vor allem bei alten Macs und Zubehör. Farbtöne sind Näherungen. Quellen und bekannte Lücken stehen in [docs/daten.md](https://github.com/JoKeks2023/iDentifier/blob/main/docs/daten.md). Fehler gefunden? [Melde ihn gern](https://github.com/JoKeks2023/iDentifier/issues).

## Lizenz

[MIT](https://github.com/JoKeks2023/iDentifier/blob/main/LICENSE): frei nutzbar, auch kommerziell, solange der Lizenzhinweis dabeibleibt. Unabhängiges Projekt, nicht mit den Herstellern verbunden.

Die Dateien werden aus `src/data/` erzeugt (`npm run data`), bitte nicht von Hand ändern.
