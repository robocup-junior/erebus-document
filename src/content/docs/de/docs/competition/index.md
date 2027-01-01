---
title: Vorbereitung auf einen Wettbewerb
description: Eine Checkliste, um dich auf einen Wettbewerb in RoboCupJunior Rescue Simulation vorzubereiten.
---

Diese Seite ist ein Leitfaden für den internationalen Wettbewerb nach den Regeln von 2027. Lokale und regionale Wettbewerbe können abweichen, also frag bei deinen Organisatoren nach. Die offiziellen [Regeln](/docs/rules/) gelten immer.

## Teamvoraussetzungen {#team-requirements}

Bei der internationalen Rescue-Meisterschaft besteht jedes Team aus **2 bis 4 Schülerinnen und Schülern**. Am 1. Juli 2027 müssen sie **14 bis 19 Jahre alt** sein. Alle müssen ihre eigene technische Aufgabe erklären können. Jedes Team muss mindestens einen Junior Mentor anmelden, der am Stichtag mindestens 19 Jahre alt ist, das Team begleitet und während des Wettbewerbs erreichbar bleibt. Können weniger als zwei Schülerinnen oder Schüler teilnehmen, informiere die Veranstalter frühzeitig.

## Zeitplan {#timeline}

| Wann | Was |
|---|---|
| Das ganze Jahr über | Verfolge die [Event-Seite](/docs/events/upcoming-events/) und das [Forum](https://junior.forum.robocup.org/), wo Klarstellungen veröffentlicht werden |
| Mindestens 4 Wochen vorher | Die Organisatoren geben Anweisungen für das Webformular zur Vorbereitung der Interviews |
| 3 Wochen vor dem ersten Tag | Abgabefrist für die Dokumente |
| Aufbautag | Sei früh vor Ort für Registrierung, Interviews und Teambesprechungen |
| Jede Runde | Die Welten werden kurz vor den Spielen bekannt gegeben. Nach der Frist jeder Runde können Programme nicht mehr geändert werden. |
| Nach den Wertungsläufen | Technical Challenge |

## Einzureichende Dokumente {#documents-to-submit}
Vorlagen und Bewertungsbögen findest du auf der [RCJ Rescue Community-Website](https://rescue.rcj.cloud/).

- [ ] **Technical Description Paper (TDP).** Befolge die Vorgaben im Webformular oder die PDF-Vorlage genau, sonst gibt es 0 Punkte.
- [ ] **Poster**, als Datei und als gedrucktes Poster vor Ort, höchstens A1.
- [ ] **Video**, das dein Projekt vorstellt.
- [ ] **Server-Client-Video:** ein kurzes Video, das zeigt, wie du deinen Controller auf einer Beispielkarte im Server-Client-Setup ausführst.
- [ ] **Quellcode** und das **Webformular** für die Interviews.
- [ ] Die allgemeinen Regeln (§1.4.3) verlangen eine Stückliste (BOM). Frage die Veranstalter, wie du sie für den simulierten Roboter einreichst.
- [ ] Nenne die Urheber fremder Arbeiten und beachte die Lizenzen. Gib für jedes generative KI-Tool, das du für Code oder Dokumentation verwendet hast, Namen und Zweck an. Reine Überarbeitung, Grammatikkorrektur und Übersetzung ins Englische sind ausgenommen (§1.4.6).

## Setup beim Wettbewerb {#competition-setup}
Die Spiele laufen in einem Server-Client-Setup: Die Organisatoren betreiben den Spielserver und stellen eine RJ-45-Buchse bereit, und dein Programm läuft auf deinem Computer. Siehe [Remote Controller](/docs/competition/remote-controller/).

Bring mit:

- [ ] Einen Computer mit deinem Programm und allen installierten Bibliotheken sowie Webots R2025a
- [ ] Ein Ethernet-Kabel und einen Adapter, falls dein Computer einen braucht
- [ ] Die `.json`-Datei deines Roboters, falls du einen eigenen Roboter hast
- [ ] Das gedruckte Poster

## OpenGL-Einstellungen {#opengl-settings}
Sofern die Organisatoren nichts anderes ankündigen, werden die folgenden Einstellungen verwendet. Sie beeinflussen, was die Kameras sehen, also teste mit ihnen. Du findest sie im Tab „OpenGL“ der Webots-„Preferences“.

[Leitfaden für Veranstalter](/docs/competition/organizers/)

| Einstellung | Wert |
|---|---|
| Ambient Occlusion | Low |
| Texture Quality | Low |
| Max Texture Filtering | 4 |
| Shadows | Disabled |
| Anti-aliasing | Disabled |

## Deinen Roboter testen {#testing-your-robot}
- [ ] Auf jeder enthaltenen Welt fahren, besonders auf den vier `2027_`-Welten, die Kontaktkacheln und Fälschungen enthalten.
- [ ] Erstelle mit dem [World Editor](/docs/tools/world-editor/) eigene Karten mit allen vier Bereichen.
- [ ] Das ganze Spiel prüfen: Läuft es bis zum Ende, tauscht der Roboter rechtzeitig seinen Akku aus, gibt er die Karte ab und kehrt er zum Start zurück?
- [ ] Teste, was nach einem fehlenden Fortschritt (Lack of Progress) passiert.
- [ ] Teste auf dem Computer, den du mitbringst, und mit den OpenGL-Einstellungen oben.

## Während des Wettbewerbs {#during-the-competition}
- Nur Kapitän und Co-Kapitän dürfen den Wettbewerbsbereich betreten, sofern ein Schiedsrichter nichts anderes sagt.
- Der Schiedsrichter bedient die Simulation. Nach Spielbeginn darfst du die Spielgeräte nicht berühren.
- Mentoren dürfen während des Wettbewerbs nicht helfen.
- Während des Wettbewerbs darf dich niemand außerhalb deines Teams aus der Ferne bei Fragen zum Roboter, zum Code oder zur Strategie unterstützen.
- Sei bereit, deine Arbeit zu erklären: Jedes Teammitglied sollte eine technische Rolle haben und wissen, wie sie funktioniert.

## Endpunktzahl {#final-score}
Teile die Spielfeldpunktzahl jeder Runde durch die höchste Punktzahl dieser Runde. Streiche die niedrigsten normierten Ergebnisse und bilde den Mittelwert der übrigen. Teile die Punktzahl jedes Bewertungsbogens und der Technical Challenge jeweils durch das beste Ergebnis der Kategorie.

| Teil | Gewichtung | Inhalt |
|---|---|---|
| Punktzahl auf dem Spielfeld | 0,6 | Mittelwert der normierten Spielfeld-Punktzahlen. Die schlechteste Runde bzw. die schlechtesten Runden werden gestrichen. |
| Bewertungsbögen | 0,2 | TDP (0,6), Video (0,2), Poster (0,2) |
| Technical Challenge | 0,2 | Kleine Aufgaben, die beim Wettbewerb bekannt gegeben werden und die du löst, indem du deinen Roboter in begrenzter Zeit umprogrammierst |

Bei Gleichstand entscheidet der Mittelwert der normierten Spielfeld-Punktzahlen. Die SuperTeam Challenge ist ein separates Event mit eigener Auszeichnung.
