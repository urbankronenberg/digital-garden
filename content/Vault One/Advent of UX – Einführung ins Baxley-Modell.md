---
tags:
  - cop-front
  - modell
  - digital-garden
keywords: CoP Front, Blog Post, Advent of UX, Baxley-Modell
---
# Das Modell von Bob Baxley

## Ein Framework zur Beurteilung und Verbesserung interaktiver Produkte

Wie können wir die Qualität interaktiver Produkte beurteilen? Auf welche Grundlage können wir unsere Einschätzung von Apps, Websites usw. stellen, wenn es um Usability, einfache Erlernbarkeit und intuitive Bedienung geht?

Mit diesen Fragen sah sich der amerikanische UX Designer Bob Baxley konfrontiert. Zu jener Zeit gab es in der HCI-Domäne bereits einige theoretische Modelle, aber keines davon schien ihm griffig genug, um den Reifegrad einer interaktiven Lösung zu evaluieren oder gefundene Fehler und systematisch zu kategorisieren. Also entwarf Baxley ein eigenes Modell: das «Universal Model of a User Interface», das er 2003 im gleichnamigen [Aufsatz](https://dl.acm.org/doi/abs/10.1145/997078.997090) veröffentlichte.

### Das Modell und sein Aufbau

![[attachments/baxley-universal-model-of-a-user-interface-v2.png|481]]

«Universal Model of a User Interface» von Bob Baxley (2003).

### Grundlegender Aufbau

Das Baxley-Modell ist ein Schichtenmodell, das aus drei Gruppen besteht: «Structure», «Behavior» und «Presentation». Jede dieser drei Gruppen ist wiederum in drei Schichten unterteilt (Text, Style, Layout usw.).

### Mit dem Modell arbeiten

Das Baxley-Modell eignet sich hervorragend zur Analyse bestehender interaktiver Produkte, z.B. für die Expert Review einer Applikation. Die gefunden Usability-Mängel werden dabei jeweils *einer* Ebene auf dem Modell zugeordnet (z.B. Text, Layout, User Assistance). Grundsätzlich gilt: je «höher» ein Usability-Fail im Modell eingeordnet wird (höherer Zahlenwert der Ebene auf dem Modell), desto leichter ist er zu beheben. Ein Beispiel: Die Korrektur eines irreführenden Labels auf einem Button (Ebene 9; Text) ist mit weniger Aufwand verbunden als die grundlegende Änderung eines falschen Task Flows (Ebene 2; Task Flow).

### Priorisierung der Findings

Doch das Baxley-Modell hilft nicht nur bei der Einschätzung der gefundenen Usability-Mängel, sondern auch bei der Priorisierung ihrer Behebung: Wir können die Findings in einer Tabelle in Confluence dokumentieren. Dabei legen wir eine Spalte für die Nummer der jeweiligen Ebene im Baxley-Modell an. Wenn wir nun die fertig ausgefüllte Tabelle nach den Layer-Nummern ordnen, haben wir – Drum Roll! – auf einen Blick die *low hanging fruits* für die Usability-Oprimierung beisammen.

### Das Baxley-Modell im Advent of UX

Im Rahmen des *Advent of UX* arbeiten wir ebenfalls mit dem Modell von Bob Baxley, um Usability-Fails zu analysieren. Damit die Aufgaben griffig bleiben, beschränken wir uns dabei auf die Ebenen 4 (Viewing and Navigation) bis 9 (Text). Die Beurteilung der Ebenen 1 (Conceptual Model) bis 3 (Organizational Model) erfordert eine intensivere Auseinandersetzung mit dem jeweiligen Untersuchungsgegenstand (plus mehr Fachwissen).

P.S.:
Willst Du Dein Produkt ebenfalls einer Usability-Expert-Review unterziehen? Frag einfach beim UX-Team nach.

