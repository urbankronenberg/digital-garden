---
tags:
  - ux
  - kompendium
  - digital-garden
keywords: UX, Modell, Methode, Usability Review, Expert Review
related: "[[Methoden und Modelle]]"
publish: "false"
---
<!-- Table of Contents arrowType: - | title: Inhalt  | codeBlocks: y -->
# Inhalt
- [[Universal Model of a User Interface (Bob Baxley)#Universal Model of a User Interface|Universal Model of a User Interface]]
	- [[Universal Model of a User Interface (Bob Baxley)##Beurteilung interaktiver Produkte|Beurteilung interaktiver Produkte]]
	- [[Universal Model of a User Interface (Bob Baxley)##Der Aufbau des Baxley-Modells|Der Aufbau des Baxley-Modells]]
		- [[Universal Model of a User Interface (Bob Baxley)###Tiers und Layers|Tiers und Layers]]
	- [[Universal Model of a User Interface (Bob Baxley)##Mit dem Modell arbeiten|Mit dem Modell arbeiten]]
		- [[Universal Model of a User Interface (Bob Baxley)###Priorisierung der Findings|Priorisierung der Findings]]
	- [[Universal Model of a User Interface (Bob Baxley)##Anwendung des Modells auf andere Felder|Anwendung des Modells auf andere Felder]]
	- [[Universal Model of a User Interface (Bob Baxley)##Weitere Informationen|Weitere Informationen]]

<!-- End of TOC -->

# Universal Model of a User Interface



> [!tip] Zusammenfassung
> Mit «The Universal Model of a User Interface» beschreibt der UX-Experte [Bob Baxley](https://www.linkedin.com/in/bbaxley/) ein Schichtenmodell, mit dessen Hilfe ein interaktives Produkt analysiert werden kann.

## Beurteilung interaktiver Produkte

Wie können wir die Qualität interaktiver Produkte beurteilen? Auf welche Grundlage können wir unsere Einschätzung von Apps, Websites usw. stellen, wenn es um Usability, einfache Erlernbarkeit und intuitive Bedienung geht?

Mit diesen Fragen sah sich der amerikanische UX Designer Bob Baxley konfrontiert. Zu jener Zeit gab es in der HCI-Domäne bereits einige theoretische Modelle, aber keines davon schien ihm griffig genug, um den Reifegrad einer interaktiven Lösung zu evaluieren oder gefundene Fehler präzise und systematisch zu beschreiben. Also entwarf Baxley ein eigenes Modell: das «Universal Model of a User Interface», das er 2003 im gleichnamigen Aufsatz[^1] veröffentlichte.

## Der Aufbau des Baxley-Modells

Das Baxley-Modell ist ein Schichtenmodell, das aus drei Gruppen (Tiers) besteht: *Structure,* *Behavior* und *Presentation*. Jede dieser drei Gruppen ist wiederum in drei Schichten (Layers) unterteilt: *Text,* *Style,* *Layout,* *User Assistance* usw.

![[baxley-universal-model-of-a-user-interface-v3-interaktives-produkt.png|600]]
Das Baxley-Modell. Eigene Abbildung, nach Baxley (2003)

### Tiers und Layers

- Presentation
	- 9 – Text
	- 8 – Style
	- 7 – Layout
- Behavior
	- 6 – User Assistance
	- 5 – Editing and Manipulation
	- 4 – Viewing and Navigation
- Structure
	- 3 – Organisational Model
	- 2 – Task Flow
	- 1 – Conceptual Model

Erläuterungen zu den einzelnen Gruppen und Ebenen:
→ [[Universal Model of a User Interface – Erläuterungen]]

## Mit dem Modell arbeiten

Das Baxley-Modell eignet sich hervorragend zur Analyse interaktiver Produkte, z.B. für die Expert Review einer Applikation. Die gefunden Usability-Mängel werden dabei jeweils einer Ebene auf dem Modell zugeordnet (z.B. Editing and Manipulation).

Grundsätzlich gilt: je «höher» ein Usability-Fail im Modell eingeordnet wird (höherer Zahlenwert der Ebene im Modell), desto leichter ist er zu beheben. Ein Beispiel:

Die Korrektur eines irreführenden Labels auf einem Button (Ebene 9; Text) ist mit weniger Aufwand verbunden als die Änderung eines Task Flows, der den Arbeitsablauf des Nutzers nicht korrekt abbildet (Ebene 2; Task Flow).

Es gilt:

- Je weiter oben ein festgestellter Fehler liegt, desto einfacher und kostengünstiger ist ­seine Behebung.
- Konzeptionelle Fehler, die auf einer tiefen Ebene passieren, lassen sich schwer (bis gar nicht) mit Massnahmen auf den darüber­liegenden Ebenen beheben.
- Bei der konzeptionellen Arbeit am Produkt arbeitet sich das Team von unten nach oben.

### Priorisierung der Findings

Das Baxley-Modell hilft nicht nur bei der Einschätzung der gefundenen Usability-Mängel, sondern auch bei der Priorisierung ihrer Behebung:

Wir dokumentieren die Findings in einer Confluence-Tabelle und definieren dabei eine Spalte für die Nummer der jeweiligen Ebene im Baxley-Modell. Wenn wir nun die Tabelle nach den Layer-Nummern ordnen, haben wir auf einen Blick die *low hanging fruits* für die Usability-Oprimierung beisammen.

## Anwendung des Modells auf andere Felder

In seinem Aufsatz beschreibt Bob Baxley nicht nur, wie ein interaktives Produkt analysiert werden kann, sondern wendet sein Schichtenmodell auch auf andere Medien an, z.B. auf den Film:

Die Einordnung der Komponenten eines Films in verschiedene Ebenen ermöglicht ein besseres Verständnis darüber, wie die verschiedenen Aspekte dieses Mediums zusammen funktionieren, um ein stimmiges Gesamterlebnis zu schaffen. Unterstützen und verstärken sich die Elemente der einzelnen Ebenen, um dieses Ziel zu erreichen? Oder gibt es Elemente, die ­diesem Ziel zuwiderlaufen?

![[baxley-universal-model-of-a-user-interface-v3-film.png|600]]

Das Baxley-Modell, angewendet auf die Disziplin Film. Eigene Darstellung, nach Baxley (2003).

## Weitere Informationen

>[! info] Weitere Schichtenmodelle
Während sich andere Schichtenmodelle aus der HCI-Domäne eher als Grundlage für die Konzeption interaktiver Produkte wie Websites eignen (z.B. das 5S-Modell von J. J. Garrett), ist das Baxley-Modell prädestiniert für die Analyse und Beurteilung bestehender interaktiver Produkte.

>[!info] Usability Review
>Eine Usability Review einer Applikation ist eine effektive Massnahme, um Schwächen einer Applikation im Bereich der Bedienbarkeit festzustellen. Die Usability Review wird von Fachleuten (z.B. User Experience Designer:innen) systematisch auf der Basis eines Modells wie dem hier vorgestellten Baxley-Modell durchgeführt. Die Findings werden dokumentiert und dienen als Grundlage für Verbesserungsmassnahmen.

Der Aufsatz von Bob Baxley im Markdown-Format:
[[Universal Model of a User Interface (Bob Baxley, Aufsatz)]]

Abbildung des Baxley-Modells (ohne Zusatzinformation zu *User Awareness,* 
*Impact on Usability* und *Technical Flexibility*):

![[baxley-universal-model-of-a-user-interface-v3-interaktives-produkt-nur-diagramm.png|300]]

[^1]: https://dl.acm.org/doi/abs/10.1145/997078.997090