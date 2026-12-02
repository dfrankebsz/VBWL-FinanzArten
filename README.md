# FinanzMission – Lernkurs Finanzierungsarten

**Version 1.2 · 02.12.2026 · Klasse 13, Leistungskurs Wirtschaft**

Ein responsiver Lernkurs für Netlify mit 112 Aufgaben, darunter 104 reguläre Aufgaben (inkl. 12 Testaufgaben) und 8 Bonusaufgaben. Ohne externe Datenbank, ohne Supabase und ohne allgemeine AUTH-Variable. Die Aufgaben sind ohne Anmeldung vollständig nutzbar.

## 1. Veröffentlichung auf GitHub und Netlify

1. ZIP entpacken. Erstellen Sie in GitHub ein neues Repository (vorzugsweise privat).
2. Laden Sie **den Inhalt des entpackten Ordners** hoch: `public/`, `netlify/`, `tests/`, `netlify.toml`, `package.json`, `.gitignore` und diese README. Die `netlify.toml` muss auf der obersten Repository-Ebene liegen. Laden Sie nicht bloß die ZIP-Datei als einzelne Datei hoch.
3. In Netlify ein neues Projekt aus einem bestehenden Git-Repository importieren (GitHub verbinden, Repository auswählen). Die Einstellungen aus `netlify.toml` werden übernommen:
   - Build command: `npm run build`
   - Publish directory: `public`
   - Functions directory: `netlify/functions`
   - Node.js: 22
4. In den Projekteinstellungen von Netlify unter **Environment variables** eine Variable anlegen:

   | Name | Wert |
   |---|---|
   | `TEACHER_CODE` | Ein selbstgewählter, langer, zufälliger, geheimer Code mit mindestens 12 Zeichen (besser 20 oder mehr). |

   Die Variable muss im **Functions-Scope** verfügbar sein (alternativ alle Scopes, falls im Tarif nicht gesondert einstellbar). Sie gehört **nicht** in GitHub, nicht in `netlify.toml` und nicht in die Browserdateien. Es wird keine weitere Auth-Variable benötigt.
5. Deploy auslösen. Netlify installiert die Abhängigkeit `@netlify/blobs` automatisch aus `package.json`. Nach einer Änderung des Lehrercodes erneut deployen.
6. Die veröffentlichte HTTPS-URL öffnen. Der Blob-Speicher `finanzmission-v1` wird bei den ersten Zugriffen automatisch verwendet/angelegt. Keine Tabellen oder SQL-Befehle erforderlich.

Netlify-Referenzen:
- https://docs.netlify.com/build/data-and-storage/netlify-blobs/
- https://docs.netlify.com/build/functions/configuration/
- https://docs.netlify.com/build/functions/environment-variables/

**Wichtig:** Verwenden Sie für reale Schülerkonten erst die Produktiv-URL, nachdem Sie die unten aufgeführte Abnahme durchgeführt und die Datenschutzinformationen der Schule ergänzt haben. Netlify-Kontingente und Kosten richten sich nach dem gewählten Tarif; Functions und Blob-Speicher können bei intensiver Nutzung Kontingente beanspruchen.

## Aktualisierung eines bestehenden Projekts (Version 1.2)

Ersetzen Sie die Projektdateien im bestehenden GitHub-Repository durch diese Version und lösen Sie ein neues Netlify-Deployment aus. Die Variable `TEACHER_CODE` und der Blob-Speicher `finanzmission-v1` bleiben unverändert. Kein SQL und kein Datenbank-Reset nötig. Alle 96 bisherigen Aufgaben behalten ihre IDs, Inhalte und XP-Werte. Die neue Version ergänzt 16 Aufgaben und fasst neun Kapitel zu fünf Kapiteln zusammen. Die bisherigen Antworten, XP, Gegenstände und Selbsteinschätzungen bleiben erhalten; die Fortschrittsquote kann wegen der zusätzlichen Aufgaben sinken. Alte Kapitel-Links werden den neuen Kapiteln zugeordnet. Beim direkten Update von Version 1.0 greift weiterhin die fachliche Migration aus Version 1.1: Fünf geänderte Aufgaben (c1-2, c5-8, c7-7, c9-1, c9-12) werden erneut geöffnet, bisherige XP bleiben erhalten. Nach dem Deploy alle geöffneten Browser neu laden. Die lokale API verwendet für Tests einen simulierten Blob-Speicher.

## 2. Unterricht und Zugang

- Gastbetrieb: Die Antworten, XP und Checkliste bleiben im lokalen Browserspeicher, sofern der Browser diesen zulässt. Andere Geräte können diesen Stand nicht automatisch abrufen. Gastfortschritt kann beim Anmelden in ein leeres Konto übernommen werden.
- Schüler: Klasse, selbstgewählter Nickname (kein Klarname) und Passwort (mindestens 8 Zeichen, empfohlen länger) angeben. Nicknames sind je Klasse eindeutig. Auf einem anderen Gerät dieselben Zugangsdaten nutzen. Klassenbezeichnungen werden ohne Beachtung von Groß-/Kleinschreibung zugeordnet; vorher gemeinsam eine eindeutige Schreibweise festlegen.
- Lehrer: „Lehrerbereich“ öffnen, Klasse und Lehrercode eingeben. Die Übersicht enthält nur die jeweils ausgewählte Klasse. Derselbe Lehrercode berechtigt zur Verwaltung jeder angegebenen Klasse dieses Projekts. Geben Sie ihn niemals an Schüler weiter; bei mehreren Lehrkräften mit unterschiedlich vertraulichen Klassen sind getrennte Netlify-Projekte oder eine weitergehende Lehrerrollenverwaltung empfehlenswert.
- Fortschritt: Automatisch geprüfte und selbst bewertete Aufgaben werden getrennt angezeigt. Die Detailansicht enthält Antworten. Bei Änderungen speichert der Kurs automatisch; bei Verbindungsfehlern zeigt er einen Hinweis. Gleichzeitige Bearbeitung desselben Kontos auf mehreren Geräten wird über Versionskonflikte abgesichert. Im Konfliktfall kann der lokale Stand als PDF gesichert und danach der Serverstand geladen werden. Kein automatisches Zusammenführen widersprüchlicher Antworten.
- Lehrer kann einzelne Lernstände, den gesamten Lernstand der ausgewählten Klasse, einzelne Konten sowie Passwörter zurücksetzen. Beim Passwort-Reset wird ein temporäres Passwort erzeugt, das beim nächsten Login geändert werden muss. Bestehende Sitzungen werden ungültig. Bei Klassenreset bleiben Konten erhalten; Antworten, XP, Gegenstände und Selbsteinschätzungen werden gelöscht.
- PDF: „Antworten / PDF“ → „PDF erstellen / drucken“ → im Systemdialog „Als PDF speichern“ wählen. Auf iOS/iPadOS ggf. Druckvorschau öffnen und über Teilen in Dateien sichern. Bearbeitete Aufgaben, Entwürfe, Eingaben, Status und Selbsteinschätzung werden in einem zusammenhängenden Dokument ausgegeben; optional bereits betrachtete Musterlösungen. Druck/PDF erfolgt lokal ohne externen PDF-Dienst.

## 3. Kursaufbau

| Kapitel | Schwerpunkt | Reguläre Aufgaben | Bonus |
|---|---|---:|---:|
| 1 | Grundlagen und Fallzuordnung | 8 | 1 |
| 2 | Außenfinanzierung: Kredit, Beteiligung, Sonderformen und AG-Recht | 32 | 3 |
| 3 | Innenfinanzierung und Kapitalfreisetzung | 28 | 3 |
| 4 | Finanzierungsentscheidungen beurteilen | 24 | 1 |
| 5 | Abschlusstest | 12 | – |
| **Gesamt** | | **104** | **8** |

Die Verteilung der regulären Aufgaben ist AFB I: 26 (25 %), AFB II: 52 (50 %), AFB III: 26 (25 %). Je Kapitel mindestens zwei reguläre Aufgaben pro AFB; Bonus nur AFB II/III. Die Verteilung steht ausschließlich hier, nicht in der Schüleransicht. Einzelne Aufgaben sind mit ihrem AFB gekennzeichnet.

Die Aufgaben stehen im Vordergrund. Aufklappbare Trainingsblöcke erleichtern die Orientierung innerhalb der fünf Kapitel; die Theorie ist je Block bei Bedarf abrufbar. Die sechs Schieberegler-Simulationen wurden entfernt. Das anklickbare Schaubild zur Systematik und die statischen Ablaufdiagramme bleiben erhalten. Die 16 neuen Aufgaben erweitern Fallzuordnungen, Auswahlentscheidungen und begründete Beurteilungen; die Startseite bietet einen Direktzugang zum Entscheidungstraining.

Roter Faden: fiktive UrbanVolt AG in Leipzig (E-Bike-Reparaturstationen und Ladeboxen). Aufgaben mit klaren Rahmenbedingungen haben automatisch überprüfbare Lösungen; Beurteilungen mit mehreren vertretbaren Alternativen werden als Freitext selbst bewertet. Die Musterlösungen bleiben bis zur Bestätigung verborgen. Die Lösungsschlüssel liegen im Browser, weil der Kurs auch im Gastbetrieb funktionieren soll. Daher ist der Abschlusstest ein Lern- und Selbstkontrolltest, keine manipulationssichere Klausur.

Fachliche Systematik (Version 1.1): Abschreibungsfinanzierung und Vermögensumschichtung zum Buchwert sind Innenfinanzierung durch Kapitalfreisetzung, nicht Eigenfinanzierung. Beim Verkauf über Buchwert kann der einbehaltene Veräußerungsgewinn zusätzlich zur offenen Selbstfinanzierung beitragen. Leasing und unechtes Factoring werden als Sonderformen der Außen- und Fremdfinanzierung behandelt. Rückstellungsfinanzierung setzt tatsächlich vereinnahmte Mittel und spätere Auszahlungen voraus. Keine pauschale Ausschüttungspflicht oder vollständige Unabhängigkeit von bestehenden Kapitalgebern.

Fachbasis: `FinanzArten_2025_Skript.pptx`, die abgestimmten Skriptkorrekturen sowie `Finanzierungsarten_Uebungen_korrigiert.docx`. Die Originaldateien sind aus Datenschutz- und Nutzungsrechtsgründen nicht Bestandteil des öffentlichen Kursprojekts. Das Kursprojekt verwendet eigene SVG-/HTML-Schaubilder und System-Icons; die als nur privat/schulisch nutzbar gekennzeichneten Originalgrafiken werden nicht auf einer öffentlich erreichbaren Seite vervielfältigt.

Reale Praxisfälle (im Kurs ausdrücklich als solche gekennzeichnet):
- KION GROUP AG, März 2026, Unternehmensanleihe über 500 Mio. Euro: https://www.kiongroup.com/de/Presse/Pressemitteilungen/Pressemitteilungen-Detail.html?id=276176416&title=KION+GROUP+AG+platziert+erfolgreich+Anleihe+in+H%C3%B6he+von+500+Millionen+Euro&type=corporate
- DEUTZ AG, 15.09.2026, neue Aktien gegen Bareinlagen (Ausnutzung genehmigten Kapitals; nicht mit dem ordentlichen Verfahren gleichsetzen): https://www.eqs-news.com/de/news/ad-hoc/x/92e4ec9b-0634-496e-9051-c7f4ca48d464
- Gesetzliche Grundlagen: §§ 58, 76, 119, 150, 182, 189 AktG, https://www.gesetze-im-internet.de/aktg/

Alle anderen Unternehmensfälle und Zahlen sind didaktisch konstruierte Beispiele, keine Behauptungen über reale Firmen. Es werden keine Inhalte außerhalb der vereinbarten Finanzierungsarten vertieft. Die neu eingefügten kurzen Rechnungen veranschaulichen die enthaltenen Zusammenhänge.

## 4. Technische Struktur

```text
public/
  index.html         Einstieg, Navigation, KI-Nachweis
  style.css          Responsive Ansicht, Drucklayout
  course.mjs         Kapitel, Aufgaben, Lösungsschlüssel, XP-Regeln
  app.mjs            Darstellung, Interaktion, Speicherung, Lehreransicht
netlify/
  functions/api.mjs  Netlify-Function, produktiver Blob-Speicher
  lib/server.mjs     Authentifizierung, Datenvalidierung, Klassenverwaltung
netlify.toml         Build, Functions und Sicherheitsheader
package.json        Projektabhängigkeit und Testbefehle
tests/              Inhalts- und Schnittstellentests, lokale Vorschau
```

Das Backend verwendet einzelne Blob-Einträge je Benutzer, starke Lese-Konsistenz, bedingte atomare Schreibvorgänge (ETag) und Lernstandsversionen. Passwörter werden mit zufälligem Salt und scrypt gehasht, Sitzungen nutzen zufällige Tokens mit serverseitig gespeicherten Hashes sowie Secure-/HttpOnly-/SameSite-Cookies. Der Lehrercode bleibt serverseitig. Anmeldeversuche sind pro IP und Identität beschränkt. Eingaben werden serverseitig validiert; die Klassenabgrenzung wird serverseitig geprüft. XP und automatische Lösungsergebnisse werden aus den Antworten abgeleitet; Freitexte werden nie automatisch fachlich bewertet. Belohnungen sind nur für Motivation, nicht zur Benotung gedacht.

## 5. Lokale Vorschau und Tests

Voraussetzung für die lokalen Befehle: Node.js 22. Die Inhalte und die simulierte Schnittstelle benötigen für diese Tests keine Paketinstallation.

```bash
npm test
npm run build
node tests/local-preview.mjs
```

Die Vorschau öffnet sich unter `http://localhost:8765`. Der **ausschließlich lokale** Testcode lautet `LocalPreview-Teacher-42`. Daten dieser Vorschau sind flüchtig (nur RAM), werden beim Beenden gelöscht und gehören nicht in den Schulbetrieb. Für eine rein statische Vorschau im Gastmodus kann alternativ `npm run preview` verwendet werden, wenn Python 3 installiert ist.

Die Inhaltsprüfung validiert 112 eindeutige Aufgaben, den AFB-Schlüssel, mindestens zwei Aufgaben je AFB und Kapitel, Musterlösungen und die automatischen Lösungsschlüssel. Die API-Tests verwenden einen nachgebildeten Blob-Speicher und prüfen u. a. Registrierung, Login, zweiten Gerätezugang, Fortschritt, Versionskonflikt, Klassentrennung, Lehrerberechtigungen, Reset, Passwortwechsel und Löschung. Die automatisierten Tests und der Build wurden für Version 1.2 erfolgreich ausgeführt. Eine erneute interaktive Browserprüfung konnte wegen einer Zugriffsblockade der lokalen Browserumgebung nicht durchgeführt werden. Native Safari-/iOS-Darstellung, realer Netlify-Blob-Dienst, Produktions-Deploy und System-PDF-Dialog konnten nicht Ende-zu-Ende getestet werden. Die NPM-Registry war aus der Erstellungsumgebung nicht erreichbar; die Netlify-Bibliothek ist auf die verifizierte Version 11.1.12 festgelegt, eine Paketinstallation und Lockdatei waren nicht möglich. Netlify installiert die Abhängigkeit beim Deploy.

## 6. Abnahme vor dem Unterricht

- [ ] Kurs unter Produktiv-HTTPS öffnen und als Gast eine Aufgabe lösen.
- [ ] Zwei Testkonten in unterschiedlichen Klassen registrieren; Fortschritt speichern und auf einem zweiten Gerät wieder abrufen.
- [ ] Lehrerlogin mit dem echten Code testen; falscher Code muss abgelehnt werden; Klassenübersicht muss korrekt getrennt sein.
- [ ] Einzelreset, Klassenreset, Passwortreset mit anschließendem Passwortwechsel und Kontolöschung mit Testkonten prüfen.
- [ ] Reale Netlify-Function-Logs auf Fehler und Blob-Store auf korrekte Einträge prüfen.
- [ ] PDF-Ausgabe mit Antworten auf den tatsächlich genutzten Android-, Windows- und Apple-Geräten testen.
- [ ] Browser-Zoom, mobile Navigation und Zuordnungsaufgaben mit Touch prüfen (Auswahlmenüs sind Alternative zu Drag-and-drop).
- [ ] Fachliche Endprüfung durch die Lehrkraft und Freigabe durch die Schule; erst dann veröffentlichen.

## 7. Datenschutz / organisatorische Hinweise

Die Anmeldung ist freiwillig und es werden weder E-Mail-Adressen noch Klarnamen benötigt. Dennoch sind Klasse, Nickname und Lernantworten potenziell personenbezogen. Vor Nutzung mit realen Schülern muss die Schule die datenschutzrechtliche Zulässigkeit, Auftragsverarbeitung, Speicherort/Datentransfers, Rechtsgrundlage, Betroffenenrechte und Löschfristen prüfen. Ergänzen Sie in `public/index.html` den Verantwortlichen, Kontakt und die tatsächlich geltenden Datenschutzinformationen. Es werden keine externen Analyse-/Tracking-Skripte, Fonts oder Werbedienste geladen. Externe Quellen werden nur über anklickbare Links geöffnet. Die App hat keine automatischen Aufbewahrungsfristen für Konten; löschen Sie diese nach der vereinbarten Frist über den Lehrerbereich. Abgelaufene Sitzungs- und Rate-Limit-Einträge können organisatorisch über die Blob-Verwaltung entfernt werden. Bei einem öffentlichen Repository niemals den Lehrercode, produktive Daten oder Schülerantworten hochladen.

Die technische Umsetzung ist für einen Lernkurs konzipiert, nicht als auditierte Prüfungs- oder Identitätsplattform. Eine unabhängige Sicherheits- und Datenschutzprüfung wurde nicht durchgeführt. Bei mehreren nicht gegenseitig berechtigten Lehrkräften sollten getrennte Projekte oder rollenbasierte Lehrerkonten genutzt werden. Die im Footer gewünschte KI-Kennzeichnung wird mit dem Zusatz versehen, dass die abschließende fachliche und redaktionelle Prüfung durch die Lehrkraft vor Freigabe noch erfolgen muss.
