---
name: Event Catering Münster
description: Redaktioneller Webauftritt für mobiles Catering im Münsterland.
colors:
  cream: "#e7e3c2"
  lagoon: "#67908c"
  sage: "#b5ccbf"
  pine: "#40584a"
  earth: "#45422a"
  deep-pine: "#17231d"
  light-paper: "#faf8ef"
  light-hero: "#f5f2e3"
  light-linen: "#eeedde"
  light-sage: "#ecf1e7"
  light-lagoon: "#e1ece4"
  light-muted: "#46564a"
  light-input: "#fffdf7"
  light-border: "#586e60"
  light-focus: "#274c3b"
  light-error: "#922f26"
  dark-paper: "#293833"
  dark-hero: "#2c3b35"
  dark-raised: "#34443b"
  dark-lagoon: "#3a4e44"
  dark-ink: "#f5f1df"
  dark-muted: "#d3ded2"
  dark-link: "#d6e6cc"
  dark-input: "#263630"
  dark-border: "#93aa9c"
  dark-focus: "#e5dfac"
  dark-error: "#ffbaaa"
typography:
  display:
    fontFamily: '"Inter var", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, sans-serif'
    fontSize: "clamp(2.85rem, 5.65vw, 5.25rem)"
    fontWeight: 680
    lineHeight: 0.98
    letterSpacing: "-.036em"
  body:
    fontFamily: '"Inter var", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, sans-serif'
    fontSize: "clamp(1rem, 1.2vw, 1.08rem)"
    lineHeight: 1.65
rounded:
  button: ".2rem"
  input: ".16rem"
  theme-switch: "2rem"
  service-card: "1rem"
spacing:
  page-gutter: "clamp(1.25rem, 5vw, 5.5rem)"
  section: "clamp(3.35rem, 6.4vw, 6.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.light-paper}"
    rounded: "{rounded.button}"
    height: "3.2rem"
    padding: ".8rem 1.15rem"
  button-primary-hover:
    backgroundColor: "{colors.earth}"
  inquiry-panel:
    backgroundColor: "{colors.light-paper}"
    textColor: "{colors.earth}"
    padding: "clamp(1.2rem, 3.15vw, 2.6rem)"
---

# Design System: Event Catering Münster

## Overview

Der freigestellte Imbisswagen eröffnet den Auftritt. Die Fotomontage wechselt mit dem Farbschema zwischen Tages- und Abendstimmung. Zwei gleichwertige Angebote führen zur Anfrage. Die Speisen und die dokumentierten Veranstaltungen erhalten eigene Bildstrecken.

- Großformatiger Einstieg mit dem Imbisswagen von Event Catering Münster
- Creme und Salbei im hellen Farbschema, Tannengrün im dunklen Farbschema
- Sachliche Bildunterschriften und geradlinige Bildkanten

## Colors

Hell nutzt warmes Creme als Grundfläche, Leinen für Speisen und Fußzeile, Salbei für Angebote und Ablauf sowie einen hellen Lagunenton für Einführung und Anfrage. Dunkel übernimmt diese Abstufungen mit warmen Tannengrüns und heller Schrift. Fotogalerie, Referenzen und FAQ teilen sich die ruhige Grundfläche. Die stärksten Farbakzente gehören den primären Aktionen und dem Tastaturfokus. Fehler verwenden in beiden Themen eine eigene Textfarbe und eine Meldung am betroffenen Feld.

## Typography

Die lokal eingebundene Inter Variable setzt die gesamte Website. Der Hero-Titel nutzt ein höheres Gewicht als die Abschnittstitel und die Wortmarke.

## Layout

Die Textspuren folgen einer maximalen Satzbreite von 80 rem. Die beiden Angebote stehen ab 640 px nebeneinander. Die Veranstaltungsfotos gehen unmittelbar in die Referenzen über. Im Hero stehen Titel, Text und Aktionen ab 850 px links neben dem Fahrzeug. Auf schmalen Bildschirmen folgt das Fahrzeug auf die Aktionen. Die Navigation klappt unter 900 px ein.

In der Galerie steht das Sommerfest ab 650 px links über zwei Zeilen. LVM Skyrun und DKM-Messe stehen rechts übereinander. Auf schmalen Bildschirmen folgen die drei Motive aufeinander. Bei Mausbedienung vergrößern sich die Bilder beim Darüberfahren leicht. Bei reduzierter Bewegung entfällt der Zoom.

## Elevation & Depth

Der Hero reicht über die gesamte Breite und mindestens über eine Bildschirmhöhe. Die Hofkulisse bleibt in der Bildspur. Titel, Hinweise und Aktionen stehen auf dem einfarbigen Hero-Grund. Auf großen Bildschirmen trennt eine Linie die Fotomontage von ihren Bedienelementen.

Im Hero folgt ein warmer Lichtreflex dem Mauszeiger innerhalb der Ausgabeöffnung, während sich das Fahrzeug leicht in die Zeigerrichtung dreht. Beim Scrollen fährt der Wagen seitlich über den Hof. Die Detailansicht rückt die Ausgabe heran. Bei reduzierter Bewegung entfallen Zeiger- und Scrollbewegungen. Die Detailansicht und die Auswahl der Lichtstimmung bleiben bedienbar.

## Shapes

Bilder und Flächen haben überwiegend gerade Kanten. Die beiden Angebotskarten fassen Foto, Text und Anfrage-Link in einer leicht gerundeten Fläche zusammen. Schaltflächen und Eingabefelder sind leicht gerundet. Das Servierglocken-Signet ist ein Entwurfselement für die Wortmarke.

## Components

- Primäre Schaltflächen verwenden Tannengrün mit hellem Creme im hellen Farbschema und Salbei mit dunkler Schrift im dunklen Farbschema.
- Das Farbschema lässt sich über Hell und Dunkel in der Navigation ändern. Ohne manuelle Auswahl gilt die Systemeinstellung.
- Unterstrichene Textlinks ergänzen Abschnitte und stehen neben der Hauptaktion.
- FAQ-Zeilen verwenden aufklappbare Texte mit sichtbarem Plus- und Minuszustand.
- Die Referenzen laufen ohne Trennlinien in einer Endlosschleife. Die Bewegung pausiert beim Scrollen, bei Zeigerkontakt, während der Tastaturbedienung und außerhalb des sichtbaren Bereichs. Eine Pausentaste und zwei Pfeile ermöglichen die manuelle Bedienung. Bei reduzierter Bewegung bleibt die automatische Wiedergabe aus. Die Logos liegen lokal in ihren Markenfarben auf einer hellen Fläche. Die Angaben stammen aus den [Referenzen von Event Catering Münster](https://event-catering-muenster.de/referenzen/). Die Logos stammen von [LVM](https://static.lvm.de/assets/LVM-Logo.svg), [USC Münster](https://www.usc-muenster.de/wp-content/uploads/cropped-USC_Logo_2023-192x192.png), [Generali](https://www.generali.de/resource/blob/37740/6ec9edc14a9df21c244d5c16ebec46a3/generali-logo-red-data.svg) und [Die Johanniter](https://www.johanniter.de/_assets/b5334323ffb20dcf5ba843e6f3a935de/Svg/johanniter-logo.svg).
- Die Anfrage bündelt beschriftete Felder auf einer gerundeten Fläche. Ein Hinweis passt sich der Catering-Auswahl an. Das optionale Freitextfeld hat eine Zeichenbegrenzung und einen sichtbaren Zähler. Fehlermeldungen bleiben am jeweiligen Feld sichtbar, bis die Eingabe gültig ist. Die Zusammenfassung übernimmt nach erfolgreicher Prüfung den Fokus und lässt sich bearbeiten.

## Do's and Don'ts

- Bildausschnitte auf Speisen, Fahrzeuge und erkennbare Personen im Motiv abstimmen.
- Originalaufnahmen und generierte Motive über Bildunterschriften kenntlich machen.
- Handlungslinks mit ihrem konkreten Ziel beschriften.

Die Angebotskarten führen zur lokalen Anfrage-Demo und zur jeweiligen Detailseite. Die Detailseiten öffnen dieselbe Demo mit vorausgewähltem Catering.
