# Streng Geheim – ein Hour-of-Code-Projekt

Eine kleine, vollständig offline nutzbare Website für etwa 12-jährige Schüler:innen. Sie trennt **HTML** (Aufbau), **CSS** (Aussehen) und **JavaScript** (Verhalten und Daten) und verwendet keine Frameworks.

## Schnellstart

1. Den Ordner `streng-geheim` auf den Computer kopieren bzw. die ZIP-Datei entpacken.
2. `index.html` doppelt anklicken.
3. Die Seite öffnet sich im normalen Browser. Ein Webserver ist nicht nötig.

## Test-Anmeldungen

| Name | Passwort | Angezeigtes Geheimarchiv |
|---|---|---|
| `luna` | `mondlicht` | Geheime Mondmission |
| `mia` | `sternenstaub` | Sternencode geknackt |
| `zoe` | `rosaeinhorn` | Rosa Geheimlabor |

Groß- und Kleinschreibung wird in diesem Lernprojekt ignoriert.

## Theme wechseln

In `index.html` steht im `<head>`:

```html
<link rel="stylesheet" href="style-dark.css">
```

Für das rosa Pastell-Theme wird nur der Dateiname geändert:

```html
<link rel="stylesheet" href="style-pastell.css">
```

So bleibt der HTML-Aufbau unverändert, während die gesamte Gestaltung ausgetauscht wird.

## Titel ändern

In `index.html` können die Schüler:innen zwei Stellen anpassen:

```html
<title>Streng Geheim</title>
<h1>🕵️‍♀️ Streng Geheim</h1>
```

Mögliche Titel: **Top Secret**, **Meine Geheimnisse** oder eine eigene Idee.

## Was steckt in welcher Datei?

- `index.html`: Überschrift, horizontale Linien, Formular, Ausgabebereich
- `style-dark.css`: elegantes Spion:innen-Theme im Darkmode
- `style-pastell.css`: rosa Pastell-Theme
- `script.js`: Anmeldedaten, ROT13, Prüfung und Geheimnis-Funktionen

## Lernziele

Die Schüler:innen entdecken:

- wie HTML-Elemente eine Seite strukturieren,
- wie eine externe CSS-Datei das Aussehen komplett verändert,
- wie Variablen, Arrays und Objekte Daten speichern,
- wie Funktionen definiert und aufgerufen werden,
- wie `if`, `find` und Ereignisse funktionieren,
- wie JavaScript neue HTML-Elemente und eine Tabelle erzeugt,
- wie ein einfacher Buchstaben-Code arbeitet.

## Vorschlag für 60 Minuten

1. **5 Min. – Mission:** Website öffnen und falsche/richtige Anmeldung ausprobieren.
2. **10 Min. – HTML:** Titel austauschen und die zwei `<hr>`-Elemente finden.
3. **10 Min. – CSS:** Zwischen Dark- und Pastell-Theme wechseln; danach eigene Farben in `:root` testen.
4. **15 Min. – JavaScript:** `rot13()` untersuchen und eigene Texte in der Browser-Konsole codieren.
5. **15 Min. – Erweiterung:** Eine vorhandene Agent:in verändern oder eine vierte Agent:in mit eigener Funktion ergänzen.
6. **5 Min. – Galerie:** Ergebnisse gegenseitig zeigen.

## Eigene Agent:in ergänzen

### 1. Passwort codieren

In der Browser-Konsole kann nach dem Laden der Seite zum Beispiel Folgendes ausgeführt werden:

```js
rot13("meinpasswort")
```

Das Ergebnis wird in `benutzerListe` als `passwortRot13` eingetragen.

### 2. Benutzerobjekt ergänzen

```js
{
  name: "ada",
  passwortRot13: "...hier das ROT13-Ergebnis...",
  geheimnisFunktion: zeigeAdasGeheimnisse
}
```

Zwischen zwei Objekten im Array muss ein Komma stehen.

### 3. Daten und Funktion ergänzen

Unter `geheimnisseRot13` wird ein neuer Bereich `ada: [...]` ergänzt. Anschließend braucht die Agent:in ihre Funktion:

```js
function zeigeAdasGeheimnisse() {
  zeigeGeheimnisTabelle("ada", "...Titel in ROT13...");
}
```

## Mögliche Zusatzmissionen

- Einen Button bauen, der das Geheimarchiv wieder schließt.
- Ein drittes CSS-Theme entwerfen.
- Eine weitere Tabellenspalte hinzufügen.
- Einen Punktestand für gelöste Geheimaufträge ergänzen.
- Den ROT13-Code auf einer drehbaren Papierscheibe nachvollziehen.
- Absichtlich einen Fehler einbauen und mit den Browser-Entwicklertools finden.

## Wichtiger Sicherheitshinweis

ROT13 ist **keine echte Verschlüsselung**. Jeder Buchstabe wird lediglich um 13 Stellen verschoben, und dieselbe Funktion macht den Vorgang rückgängig. Außerdem werden HTML-, CSS- und JavaScript-Dateien an den Browser ausgeliefert und können dort gelesen werden.

Darum gilt:

- niemals echte Passwörter oder persönliche Geheimnisse in dieses Projekt schreiben,
- nur erfundene Namen und harmlose Fantasie-Inhalte verwenden,
- für echte Anmeldungen wären ein Server, sichere Passwort-Hashes und weitere Schutzmaßnahmen erforderlich.

Gerade diese Einschränkung eignet sich als Gesprächsanlass: **Verstecken ist nicht dasselbe wie sicher verschlüsseln.**
