# Vorschläge ohne GitHub-Konto

Damit das [Formular](https://jokeks2023.github.io/iDentifier/einreichen/) auch ohne GitHub-Konto funktioniert, braucht es einen kleinen Dienst: `worker/index.js`. Er nimmt den Vorschlag an und legt ihn auf GitHub an. Den Schlüssel dafür kennt nur der Dienst, er steht weder im Code noch auf der Webseite. Danach läuft alles wie bei jedem anderen Vorschlag: automatische Prüfung, Freigabe mit dem Label `aufnehmen`.

Solange der Dienst nicht eingerichtet ist, führt das Formular wie bisher zu GitHub.

## Einrichten

Das geht einmalig im Browser und kostet nichts. Das kostenlose Paket von Cloudflare erlaubt [100.000 Anfragen am Tag](https://developers.cloudflare.com/workers/platform/limits/).

### 1. Schlüssel bei GitHub anlegen

1. [Diese vorausgefüllte Seite](https://github.com/settings/personal-access-tokens/new?name=iDentifier+Formular&description=Legt+Vorschlaege+aus+dem+Formular+an&target_name=JoKeks2023&expires_in=366&issues=write) öffnen.
2. Unter „Repository access“ **Only select repositories** wählen und nur `iDentifier` ankreuzen.
3. Unter „Permissions“ darf nur **Issues: Read and write** stehen (dazu automatisch Metadata).
4. Schlüssel erzeugen und kopieren. GitHub zeigt ihn nur einmal.

Der Schlüssel gehört nur in Schritt 2, nie in den Code, in einen Chat oder in eine Nachricht. Wer ihn hat, kann Vorschläge in deinem Namen anlegen und freigeben.

### 2. Dienst bei Cloudflare anlegen

1. Bei [Cloudflare](https://dash.cloudflare.com/) ein kostenloses Konto anlegen.
2. „Workers & Pages“ öffnen, einen Worker anlegen, zum Beispiel mit dem Namen `identifier-formular`, und mit **Deploy** bestätigen.
3. **Edit code** wählen, alles löschen, den Inhalt von [`worker/index.js`](../worker/index.js) einfügen und wieder **Deploy** wählen.
4. Unter **Settings**, „Variables and Secrets“, **Add** wählen: Typ **Secret**, Name `GITHUB_TOKEN`, als Wert den Schlüssel. Mit **Deploy** speichern.

### 3. Adresse eintragen

Die Adresse des Dienstes endet auf `workers.dev`. Sie ist nicht geheim und kommt in `src/data/submission.ts` bei `SEND_URL` zwischen die leeren Anführungszeichen.

## Schutz vor Missbrauch

- Der Dienst antwortet nur, wenn die Anfrage von der Webseite kommt. Das lässt sich fälschen, hält aber einfache Bots ab.
- Mehr als 10 Vorschläge pro Stunde oder 40 offene Vorschläge ohne Konto nimmt er nicht an. Dann bleibt der Weg über GitHub.
- Er vergibt nur die Labels `neues-geraet` und `ohne-konto`. Freigeben kann er nichts.
- Er speichert nichts. Cloudflare verarbeitet beim Abschicken wie jeder Anbieter die IP-Adresse.

Kommt trotzdem Spam: in Cloudflare den Worker löschen oder den Schlüssel bei GitHub widerrufen. Das Formular bietet dann von selbst den Weg über GitHub an.

## Gut zu wissen

- Der Schlüssel gilt höchstens ein Jahr, wenn man die Voreinstellung lässt. Danach einen neuen anlegen und in Cloudflare ersetzen.
- Vorschläge ohne Konto erscheinen auf GitHub unter dem Namen des Kontos, dem der Schlüssel gehört. Erkennbar sind sie am Label `ohne-konto`.
- Änderungen an `worker/index.js` gelten erst, wenn der Code bei Cloudflare neu eingefügt wurde.
