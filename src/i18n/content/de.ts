import type { Content } from "./en";

const de: Content = {
  games: {
    "gothic-ii-complete-classic": {
      "status": "Intro und Menüs",
      "headline": "Gothic II startet mit Vulkan und zeigt das Intro in Farbe",
      "summary": "PPSA26050 v01.000.000 · Der Loader löst alle 1.305 Importe auf. Vulkan verwendet den Shader des Spiels, damit Farbe und Helligkeit an jedem Bildpunkt übereinstimmen.",
      "strengths": [
        "Beide Logos und das Intro eines neuen Spiels laufen ohne das verkleinerte Doppelbild oben links."
      ],
      "limits": [
        "Im ersten Gespräch mit Xardas erscheint nur Text auf dunklem Hintergrund. Die 3D-Szene fehlt. Das Gameplay ist noch ungeprüft."
      ],
      "performance": "Windows · RTX 3070 Ti · 1080p · Vulkan",
      "imageAlt": "Eine Gruppe am Lagerfeuer unter einem großen Felsen im Intro"
    },
    "record-of-lodoss-war": {
      "status": "Playable · Completable",
      "headline": "Nach der Audiokorrektur startet das Spiel mit Vulkan bis ins Labyrinth",
      "summary": "PPSA05347 v01.000.001 · Zwischen zwei Audiopuffern kann der wartende Spielthread den Mutex übernehmen. Verschachtelte Sperren bleiben bis zur letzten Freigabe bestehen.",
      "strengths": [
        "Titelbildschirm, Spielstart und Bewegung von Deedlit im ersten Gebiet wurden geprüft."
      ],
      "limits": [
        "Laut Projektleiter lässt sich das Spiel abschließen. Der Test mit der Entwicklungsversion nach 0.3.7 umfasste das erste Gebiet."
      ],
      "performance": "Erstes Vulkan-Bild · 1,46–1,92 s · 8/8 · Windows · RTX 3070 Ti · 1080p · Vulkan",
      "imageAlt": "Deedlit im ersten Gebiet mit Lebensleiste und Minikarte"
    },
    "severed-steel": {
      "status": "Playable · Completable",
      "headline": "Fast doppelte Bildrate im Sprungtutorial mit Vulkan",
      "summary": "PPSA05106 v01.000.000 · Über Continue gelangt man zum Sprungtutorial. Die Entwicklungsversion bündelt Schreibbefehle und überspringt erneutes Löschen bei unverändertem Bildspeicher.",
      "strengths": [
        "Die Menüoberfläche bleibt über dem Hintergrundvideo sichtbar. Schwierigkeitswahl, Intro, erneutes Laden des ersten Levels und Bewegung per Tastatur wurden geprüft."
      ],
      "limits": [
        "Der Test umfasste eine Szene mit fester Kamera und -noraytracing. Die Änderungen kamen nach 0.3.7 in den main-Zweig."
      ],
      "performance": "Der Mittelwert stieg von 11,00 auf 21,55 FPS. Über eine Minute lagen die Fünfsekundenmittel zwischen 20,4 und 22,0 FPS. Windows · Ryzen 7 7700 · RTX 3070 Ti · 1080p · Vulkan · 3264×1836",
      "imageAlt": "Sprungtutorial in Severed Steel mit blauem Leuchtstreifen an der Kletterwand"
    },
    "astro-bot": {
      "status": "Im Spiel · Grafik verbessert · niedrige FPS",
      "headline": "Unschärfe an der Absturzstelle im selben Prozess behoben",
      "summary": "Alte DCC-Löschmetadaten entfernten das scharfe Compute-Ergebnis vor Bloom. Beim Ein-, Aus- und erneuten Einschalten der Erhaltung im selben Vulkan-Lauf wird die Welt scharf, unscharf und wieder scharf. Effekte und Blend-Konstanten bleiben aktiv. Alle 606 GPU/Vulkan-Tests und 18 native GPU-Fälle bestehen.",
      "strengths": [
        "RG16F-DCC-Löschwerte und der Schutz vorbereiteter Texturen korrigieren gemeinsame Renderpfade. Shader und Effekte bleiben aktiv.",
        "Native Konvertierungsprüfungen, CPU-Ersetzungen und 64 Konfigurationen für vollständige Bildüberschreibungen bestehen."
      ],
      "limits": [
        "Zwölf unaufgelöste Storage-Bindungen und etwa 234,6 MiB Rücklesedaten pro Bild bleiben. Die Profilzeilen zeigen keine abgelehnten Draws/Dispatches oder nicht unterstützten Compute-Operationen. Spätere Level, vollständige Grafiktreue und Durchspielbarkeit sind ungeprüft."
      ],
      "performance": "Neueste Bewegungstutorial-Szene: 5,33 FPS über 30 Sekunden, feste Kamera mit Leerlaufanimationen. Kein belegter Geschwindigkeitsgewinn oder neuer Bewegungseingabetest. DualSense-Aufweckhinweis: 4,77 / 4,80 / 4,67 FPS mit Korrektur an/aus/an, jeweils 30 Sekunden. Eine Bildkorrektur, kein Geschwindigkeitsgewinn und keine Messung freier Bewegung. RTX 3070 Ti, Speed, versionsgebundenes 1080p-Profil; HDR mit 2432×1368 und finale 4K-Ziele bleiben.",
      "imageAlt": "Erstes ASTRO-BOT-Bewegungstutorial mit scharfem Weltbild, ASTRO und Zielmarkierung"
    },
    "goat-simulator-3": {
      "status": "Im Spiel · Bild kopfüber · niedrige FPS",
      "headline": "Steuerbare Farmszene erreicht",
      "summary": "PPSA04158 v01.000.000: Mit den vollständigen Spieldaten durchläuft der vorhandene Entwicklungsbuild das lange Laden der Welt und die Wagenfahrt. Ziege, Kompass und Goat-Castle-Aufgabe erscheinen; Tastaturbewegung ist geprüft.",
      "strengths": [
        "Offline-Menüs, Welterstellung und Bewegung funktionieren. Nichtleere Spielstandsdateien werden geschrieben; Pause und Emote-Rad reagieren."
      ],
      "limits": [
        "Szene und HUD bleiben nach dem Schließen der Pause vertikal gespiegelt; Menüübergänge wiederholen Bildbereiche. Materialfehler, nicht unterstützte 3D-Storage-Images und ungelöste Ressourcenbindungen bleiben. Audioqualität, Laden von Spielständen, Mehrspieler und Durchspielen sind ungeprüft."
      ],
      "performance": "Median 1,8 FPS (1,7–1,8), 30 Fensterzähler-Messungen bei stillstehender Ziege über 30,011 Sekunden. RTX 3070 Ti, 1080p-Ausgabe, interne Ziele bis 3200×1800, Speed-Profil; Caches beibehalten.",
      "imageAlt": "Steuerbare Farmszene in Goat Simulator 3 mit kopfüber dargestellter Ziege, Kompass und Aufgabe"
    },
    "minecraft-legends": {
      "status": "Im Spiel · schwere Grafikfehler",
      "headline": "Erstes Tutorial erreicht; Bewegung geprüft",
      "summary": "PPSA05510 v01.013.000: Eine echte Dateiumbenennung entsperrt die Kampagnendatenbank. Ein neuer Lauf des Entwicklungsbuilds erreicht den berittenen Helden, die Lebensherzen und das Tutorial. Bewegung und Drehen per Tastatur funktionieren.",
      "strengths": [
        "Hauptmenü, Kampagnenerstellung und die erste steuerbare Tutorialszene wurden geprüft."
      ],
      "limits": [
        "Starke Farb- und Beleuchtungsfehler, große schwarze Bereiche und fehlender Text bleiben. Beim Start treten auch Bildlesefehler auf. Spielstandladen, hörbare Audioqualität und vollständiges Durchspielen sind ungeprüft."
      ],
      "performance": "Keine längere FPS-Messung in diesem Aufnahmelauf. RTX 3070 Ti, 1920×1080-Ausgabe, Speed-Profil; vorhandene Caches beibehalten.",
      "imageAlt": "Minecraft-Legends-Tutorial mit berittenem Helden, Lebensherzen, falschen Farben und schwarzen Bereichen"
    },
    "police-simulator-patrol-officers": {
      "status": "Intro/Menü · Grafikfehler",
      "headline": "Karriere und Bezirksauswahl erreicht",
      "summary": "PPSA05831 v01.000.000: Start, New Career und Bezirksbestätigung funktionieren. Hellgrüne Bildfehler überdecken den Menühintergrund; gespiegelte Oberfläche und rekursive Bildkopien behindern die Schichtauswahl. Straßenspiel wurde nicht verifiziert.",
      "strengths": [
        "Tastatursteuerung im Menü und das Anlegen einer Karriere wurden geprüft."
      ],
      "limits": [
        "Schwere Grafikfehler; Steuerung auf der Straße, Laden des Spielstands und hörbare Qualität bleiben ungeprüft."
      ],
      "performance": "Menüaufnahme: 16,3 FPS, Einzelwert. Fehlerhafte Bezirksauswahl: 8,2–9,9 FPS, Median 9,2, 30 Werte im Sekundenabstand. RTX 3070 Ti, Speed, Ausgabe 1920×1080; interne Ziele bis 2560×1440. Keine Gameplay-FPS.",
      "imageAlt": "Police-Simulator-Hauptmenü mit stark fehlerhaftem grünem Hintergrund"
    },
    "monster-boy-and-the-cursed-kingdom": {
      "status": "Im Spiel · Grafikfehler",
      "headline": "Erster steuerbarer Level erreicht",
      "summary": "PPSA02787 v01.000.004: Nach Korrekturen an NGS2-Portabfragen, kurzen Tastendrücken und Speicherdiensten speichert New Game und lädt den ersten Level. Bewegung wurde geprüft; große schwarze Polygone bleiben sichtbar.",
      "strengths": [
        "Menü, Anlegen des Spielstands und Bewegung im ersten Level funktionieren."
      ],
      "limits": [
        "Schwere Fehler an Hintergrund und Boden; Durchspielen, Laden des Spielstands und hörbare Ausgabe wurden nicht geprüft."
      ],
      "performance": "Erster Level: 3,8–5,7 FPS, Median 4,2; 30 Zählerwerte im Sekundenabstand. RTX 3070 Ti, 1920×1080, Speed. Gleichzeitige Kompilierung beeinflusste den Lauf; kein isolierter Benchmark.",
      "imageAlt": "Erster Monster-Boy-Level mit HUD, Figur, Hütte und schwarzen Polygonfehlern"
    },
    "oxide-room-104": {
      "status": "Intro · GET-UP-Hinweis · Steuerung ungeprüft",
      "headline": "Schwarzer Bildschirm nach Cross mit Rasterdarstellung überwunden",
      "summary": "PPSA07653 v01.000.000, Entwicklungsbuild vom 29. Oktober: Der Runner wählt Unreals -noraytracing-Pfad über eine virtuelle Befehlszeilendatei. Die installierten Spieldateien bleiben unverändert; der normale Start überwindet den reproduzierten Grafikstopp.",
      "strengths": [
        "Der Vergleich erreicht das animierte Intro, Untertitel und den GET-UP-Hinweis: über 2.600 Frames ohne Warteschlangenstopp oder Gastabsturz.",
        "Begrenzte Speicherschnappschüsse für FLAT-Zeiger beheben die ersten Compute-Fehler. Alle 326 GPU-Tests und die Befehlszeilentests für Verzeichnisse und Archive bestehen."
      ],
      "limits": [
        "Vollständiges Raytracing scheitert weiterhin an dynamischen Shader-Aufrufen und der BVH-Vorbereitung. Figurensteuerung, weiterer Fortschritt, korrekte Darstellung und hörbare Tonqualität sind ungeprüft."
      ],
      "performance": "Diagnosewerte der aufwendigen Szene: etwa 0,6–0,7 s pro Frame, kein kontrollierter Gameplay-Benchmark. RTX 3070 Ti, Vulkan, Ausgabe 1920×1080; interne Ziele bis 3840×2160. Aufnahmen und Kompilierung beeinflussten Teile des Laufs.",
      "imageAlt": "OXIDE-Room-104-Logo mit GET UP und Options; exportiertes finales Bild, kein Nachweis der Figurensteuerung"
    },
    "medieval-dynasty": {
      "status": "Hauptmenü · vertikal gespiegeltes Bild",
      "headline": "Das Hauptmenü erscheint, aber Bild und Text stehen auf dem Kopf.",
      "summary": "PPSA07933 v01.413.001: Der Runner erreicht das Hauptmenü. Hintergrund, Logo und Optionen sind vertikal gespiegelt. Automatisches Cross öffnet während dieser Prüfung kein Level; Gameplay bleibt ungeprüft.",
      "strengths": [
        "New Game, Load Game, Settings und Credits erscheinen; kein Guest Fault."
      ],
      "limits": [
        "38 von 50 GPU-Berichten enthalten 72 unaufgelöste Storage-Bindungen. Ihr Zusammenhang mit der Spiegelung ist unbekannt. Manuelle Navigation ungeprüft.",
        "Manuelle Steuerung, Audioqualität, Speichern, vollständiges Durchspielen und Langzeitstabilität wurden nicht geprüft."
      ],
      "performance": "Menü: Median 32,3 FPS (28,8–33,2), 30 Werte über 29,763 s. Größtes internes Ziel 1920×1080. Kein Gameplay-Benchmark. Entwicklungsbuild vom 11. Oktober; RTX 3070 Ti, Ausgabe 1920×1080, Speed-Profil. Vorhandene Caches beibehalten; automatische Cross-Eingabe aktiv. Die interne Auflösung bestimmt das Spiel.",
      "imageAlt": "Medieval Dynasty mit vertikal gespiegeltem Winterdorf, Logo und Menütext"
    },
    "charons-staircase": {
      "status": "Erste 3D-Szene · Steuerung ungeprüft",
      "headline": "Die illustrierte Einführung führt zur Waldstraße.",
      "summary": "PPSA06603 v01.000.000: Der Runner erreicht die erste 3D-Waldstraße. Ein Übergangsframe dauert 32,342 s, davon 26,810 s für Grafik-Pipeline-Cache-Misses. Die Szene erscheint; Steuerung und Spielbarkeit sind ungeprüft.",
      "strengths": [
        "Einführungstext, Bäume, Straßenbeleuchtung und Lens Flare sind sichtbar; kein Guest Fault."
      ],
      "limits": [
        "63 von 64 GPU-Berichten melden unaufgelöste Storage-Bindungen, meist 72. Ihre Bildauswirkungen und die Beleuchtungskorrektheit sind ungeklärt.",
        "Manuelle Steuerung, Audioqualität, Speichern, vollständiges Durchspielen und Langzeitstabilität wurden nicht geprüft."
      ],
      "performance": "Waldansicht: Median 9,1 FPS (8,0–9,3), 30 Zählerwerte über 29,852 s. Cross-Automatik aktiv; größtes internes Ziel 3456×1944. Kein spielweiter Benchmark. Entwicklungsbuild vom 11. Oktober; RTX 3070 Ti, Ausgabe 1920×1080, Speed-Profil. Vorhandene Caches beibehalten; automatische Cross-Eingabe aktiv. Die interne Auflösung bestimmt das Spiel.",
      "imageAlt": "Erste Waldstraße in Charon's Staircase mit dunklen Bäumen, hellem Licht und Lens Flare"
    },
    "pac-man-world-re-pac": {
      "status": "Intro · Titel- und Nutzungsbedingungen",
      "headline": "Introfilm und Titelbildschirm erreicht; Filmfarben fehlerhaft.",
      "summary": "PPSA06399 v01.000.002: Der vorhandene Runner initialisiert Unity und erreicht nach dem Introfilm den Titelbildschirm und die Nutzungsbedingungen. Die Filmfarben sind stark verfälscht. Automatische Cross-Eingaben wechseln zwischen Startbildschirmen; Gameplay ist ungeprüft.",
      "strengths": [
        "Alle 180 GPU-Lückenberichte enthalten nur Nullwerte; kein Guest Fault wurde protokolliert."
      ],
      "limits": [
        "Nullwerte belegen keine korrekte Grafik. Level und Figurensteuerung wurden nicht getestet.",
        "Manuelle Steuerung, Audioqualität, Speichern, vollständiges Durchspielen und Langzeitstabilität wurden nicht geprüft."
      ],
      "performance": "Startübergänge: Median 9,55 FPS, 5,9–14,1 bei 30 Messwerten über 29,927 s. Gleichzeitige Launcher-Aktivität; kein stationärer oder Gameplay-Benchmark. Entwicklungsbuild vom 11. Oktober; RTX 3070 Ti, Ausgabe 1920×1080, Speed-Profil. Vorhandene Caches beibehalten; automatische Cross-Eingabe aktiv. Die interne Auflösung bestimmt das Spiel.",
      "imageAlt": "PAC-MAN WORLD Re-PAC mit Titellogo und Cross-Aufforderung vor dunklem Inselhintergrund"
    },
    "keywe": {
      "status": "Playable · Completable",
      "headline": "Speicherplätze lassen sich erstellen; das erste Tutorial ist erreichbar.",
      "summary": "Entwicklungsbuild vom 30. Oktober, Vulkan: Die Bereitschaftsabfrage des Speichers wurde korrigiert und das mitgelieferte Dialogs.prx in das verzögerte Laden von Unity-Plug-ins aufgenommen. Das leere, nicht reagierende Speichermenü wird ohne Patches am Spiel behoben.",
      "strengths": [
        "Playable · Completable, vom Projektbetreuer am 30. Oktober 2026 bestätigt.",
        "Ein neuer Spielstand wird auf die Festplatte geschrieben und ist nach einem Neustart verfügbar. Der Test erreicht das Postamt-Tutorial mit beiden Kiwis und Bewegungs- und Sprunghinweisen."
      ],
      "limits": [
        "Dieser Entwicklungstest prüft das Anlegen und erneute Laden von Spielständen sowie das erste Tutorial. Er wiederholt keinen vollständigen Durchlauf und bewertet weder zwei Controller noch die Audioqualität."
      ],
      "performance": "RTX 3070 Ti, 1920×1080, Vulkan. Das diagnostische 30-FPS-Limit ist kein gemessener Wert oder dauerhafter Gameplay-Benchmark.",
      "imageAlt": "KeyWe-Tutorial im Postamt mit zwei Kiwis und Hinweisen zu Bewegung, Sprung und Sprint"
    },
    "super-woden-gp": {
      "status": "Hauptmenü · Darstellung verbessert · Gameplay ungeprüft",
      "headline": "Kartentext unter DirectX 12 wiederhergestellt",
      "summary": "Entwicklungsbuild vom 30. Oktober: Fehlende DMA_DATA-Transfers ließen die Schriftatlanten mit 0xCD gefüllt. Die implementierten Transfers stellen Kartenbeschriftungen, Guthaben und INFO-Text einschließlich französischer Akzente wieder her. Alle 48 D3D12-Tests und die nativen GPU-Prüfungen bestehen. Der 72,4-sekündige Wiederholungslauf erreicht die Karte ohne protokollierte Fehler oder Ablehnungen; Rennen bleiben ungeprüft.",
      "strengths": [
        "GPU-Kopien wenden die vertikale Spiegelung vor nachfolgenden UI-Zeichenbefehlen an. Vollbildzeichnungen mit Vertex-Puffern behalten die Projektions- und UV-Transformationen des Gast-Shaders bei.",
        "Alle 267 Vulkan-Tests und gezielte native Rendering-Prüfungen bestehen. Der letzte skriptgesteuerte Lauf zeigt keine GPU-Gap-Zähler oder Gastfehler."
      ],
      "limits": [
        "Vulkan: Der Speicherverbrauch wächst weiter: Ein früherer Lauf erreichte etwa 15 GB; die letzte Prüfung war auf 90 Sekunden und 8 GiB begrenzt. Die Ursache des Rechnerstillstands ist nicht belegt.",
        "Rennen, manuelle Steuerung, Tonqualität, Speichern und vollständiges Durchspielen sind ungeprüft. Die zuvor falschen Flaggenfarben sind nicht nachweislich behoben."
      ],
      "performance": "DirectX 12, RTX 3070 Ti, 1920×1080. Die diagnostische Begrenzung auf 30 FPS ist kein Messergebnis oder Rennbenchmark. Frühere Vulkan-Läufe stehen separat weiter unten.",
      "imageAlt": "Super-Woden-GP-Karte unter DirectX 12 mit lesbaren französischen Beschriftungen, Guthaben und INFO-Zeile"
    },
    "arcade-spirits-the-new-challengers": {
      "status": "Hauptmenü · Einführungsvideo · Gameplay ungeprüft",
      "headline": "Start behoben; Median im Hauptmenü: 252,9 FPS.",
      "summary": "Entwicklungsversion vom 11. Oktober, PPSA06409 v01.000.000: Fünf fehlende scePthreadSem-Importe nutzen jetzt echte Zählsemaphoren und Scheduler-Wartefunktionen. Python/Ren’Py wird initialisiert und der signierte Runner zeigt das Hauptmenü. Ein weiterer Start mit automatischen Cross-Eingaben wählt START und erreicht das Einführungsvideo mit Untertiteln.",
      "strengths": [
        "START, LOAD, PREFS, PRIZES und ABOUT erscheinen vor der Titelgrafik; der Wiederholungslauf erreicht die Einführung zur Fist of Discomfort 2 Pro Tour.",
        "Alle 517 GPU-Auslassungsberichte des Menülaufs und 278 des Wiederholungslaufs bleiben bei null; keine Gastabstürze oder abgelehnten Sampled Images."
      ],
      "limits": [
        "Manuelle Menünavigation und Gameplay bleiben ungeprüft: Die kurzen Tastendrücke des UI-Werkzeugs erschienen nicht in der Pad-Diagnose.",
        "Audioqualität, Wiederherstellung von Spielständen, vollständiges Durchspielen und Langzeitstabilität sind ungetestet. Null gemeldete Auslassungen belegen keine korrekte Darstellung späterer Szenen."
      ],
      "performance": "Menü: Median 252,9 FPS, Bereich 221,1–272,3 FPS aus 30 Fensterzählerwerten im Sekundentakt über 29,939 Sekunden, ohne automatische Eingaben. RTX 3070 Ti, angeforderte Ausgabe 1920×1080, internes Renderziel 3840×2160. Die Introaufnahme zeigt 200,3 FPS als Einzelbeobachtung. Keine Gameplay-Messung oder Vorher-nachher-Messung.",
      "imageAlt": "Arcade-Spirits-Hauptmenü mit START, LOAD, PREFS, PRIZES und ABOUT vor der Titelgrafik"
    },
    "arkanoid-eternal-battle": {
      "status": "Playable · Completable (Vulkan)",
      "headline": "Vollständiges Durchspielen mit guter Leistung unter Vulkan bestätigt.",
      "summary": "7. November 2026: Der Projektbetreiber bestätigt, dass Arkanoid: Eternal Battle unter Vulkan vollständig spielbar und abschließbar ist, mit guten FPS. PPSA06328 v01.002.000. Dies aktualisiert den früheren Menütest; ein neuer automatisierter vollständiger Durchlauf wurde nicht durchgeführt.",
      "strengths": [
        "Vollständiges Durchspielen mit guter Leistung unter Vulkan bestätigt."
      ],
      "limits": [
        "Diese Einstufung gilt für Vulkan. DirectX-12-Ergebnisse werden separat erfasst; Online-Mehrspieler wurde nicht erneut geprüft."
      ],
      "performance": "Gute Gameplay-FPS vom Projektbetreiber gemeldet; kein neuer Zahlenwert. Historische Vulkan-Menümessung vom 11. Oktober: Menü: Median 45,6 FPS, Bereich 43,5–46,6 FPS aus 30 im Sekundentakt erfassten Fensterzählerwerten über 29,962 Sekunden. Automatische Cross-Eingaben blieben aktiv. Beobachtungen am Titelbildschirm: 138–149 FPS, keine zeitlich abgegrenzte Messung. RTX 3070 Ti, angeforderte Ausgabe 1920×1080, internes Renderziel 3840×2160. Menüwerte, keine Gameplay-Leistung oder Vorher-nachher-Messung.",
      "imageAlt": "Vulkan · 2026-10-11: Arkanoid-Modusmenü mit Retro, Eternal Battle und Versus; Fensterzähler bei 45,2 FPS"
    },
    "raiden-iv-mikado-remix": {
      "status": "Playable · Completable",
      "headline": "Gameplay im ersten Level, hörbare Effekte und weniger Renderaufwand.",
      "summary": "Entwicklungsbuild vom 17. Oktober: Der NGS2-Pool bietet Platz für 1.024 Sampler-Stimmen und die Master-Stimme. ATRAC9-Decodierung und das Einlesen von Audiodaten im Speicher stellen Effekte wieder her. Kompatible Renderpässe und Texturdeskriptoren verringern den Treiberaufwand.",
      "strengths": [
        "Im ersten OverKill-Level sind Spielerschiff, Gegner, Geschosse, Gelände und HUD sichtbar; Tod und Fortsetzen wurden geprüft.",
        "Der Nutzer bestätigt Tastentöne. Die geprüften Frames melden keine Draw-/Dispatch-Fehler oder nicht unterstützte Compute-Operationen."
      ],
      "limits": [
        "Playable · Completable ist die Einstufung des Projektbetreibers. Ein vollständiger Durchlauf und Langzeitstabilität wurden hier nicht geprüft.",
        "Im Oktober gab es Probleme mit der Hintergrundmusik. Der neue Test misst nur die Bildrate."
      ],
      "performance": "Raiden IV erreichte in Level 1-1 ohne Limit über 1.800 Bilder im Mittel 127,56 FPS unter Windows bei 1080p auf einer RTX 3070 Ti. Die langsamsten 60 Bilder lagen mit 87,72 FPS unter 120 FPS.",
      "imageAlt": "Raiden-IV-Gameplay mit Spielerschiff, Gegnerformation, Geschossen und HUD; Punktestand 14000"
    },
    "dead-cells": {
      "status": "Hauptmenü · erstes Level sichtbar · Spielbarkeit unbestätigt",
      "headline": "Der erste Raum, die Spielfigur und das HUD sind sichtbar; die Menümusik erzeugt nun ein Signal.",
      "summary": "Entwicklungsbuild vom 11. Oktober, PPSA15552 v01.005.000: nach acht ergänzten NGS2-Importen stellen zwei allgemeine Korrekturen das Levelbild und die Verarbeitung der Menümusik wieder her. Vollbild-Kopierpfade berücksichtigen jetzt Blending und erhalten die beleuchtete Szene. Stimmen des benutzerdefinierten NGS2-Samplers übernehmen Format, Blöcke und Tonhöhe, statt Stille zu mischen.",
      "strengths": [
        "Der Raum im Gefangenenquartier, die Spielfigur, Waffe, Tutorial-Hinweis und HUD sind sichtbar.",
        "Alle 101 periodischen Berichte zeigen null Draw-/Dispatch-Fehler; im Wiederholungslauf gibt es keine image_sample-Ablehnung mit InvalidStorageBinding."
      ],
      "limits": [
        "Automatische Cross-Eingaben starteten das Spiel; Kampf, weiterer Fortschritt, Spielstände und längere Sitzungen sind ungetestet.",
        "Menüaudio ist nur durch Mischpegel bestätigt, nicht durch Anhören. Raumklangmatrizen und Kanal-Panning sind noch unvollständig."
      ],
      "performance": "Sieben Fensterzählerwerte im Startraum: 59,2–68,1 FPS, darunter 62,5 FPS bei der Aufnahme; kein Median über ein festes Zeitintervall. Frühere Hauptmenüwerte: 71–72 FPS. RTX 3070 Ti, Speed-Preset, angeforderte 1080p-Ausgabe.",
      "imageAlt": "Dead Cells im Gefangenenquartier mit beleuchtetem Raum, Spielfigur, Tutorial-Hinweis und HUD"
    },
    "little-nightmares-enhanced-edition": {
      "status": "Im Spiel · Darstellung unvollständig",
      "headline": "Speichern und Laden funktionieren; 3,73–4,46 FPS im ersten Raum.",
      "summary": "3. Oktober, PPSA10737 v01.004.000: Asynchrone Schreibvorgänge speichern den Fortschritt; ein neuer Prozess lädt den ersten Raum über Fortsetzen. HTILE, gebündelte sofortige GPU-Rücklesevorgänge und vier Kopier-Threads senken die Renderkosten. 5 FPS werden noch nicht erreicht.",
      "strengths": [
        "Neues Spiel, Bewegung, Kameraführung und Feuerzeug sind geprüft.",
        "Nichtleere Spielstände werden nach einem Neustart des Emulators geladen."
      ],
      "limits": [
        "Dunkle Beleuchtung, fehlerhafte reflektierende Materialien und fehlende FLAT-/Strahlenschnitt-Shader bleiben.",
        "Sporadische Speicherverwaltungsfehler können den Start abbrechen; Durchspielen und Langzeitstabilität sind ungeprüft."
      ],
      "performance": "Aktualisierter Standard-Build: 4,46 FPS am Koffer, 3,73 FPS nach Bewegung nach rechts, jeweils 30 Sekunden ohne Pause. RTX 3070 Ti, 1080p-Ausgabe, Speed-Preset, im Spiel Performance; interne Auflösung vom Spiel bestimmt. Der frühere Wert von 2,16 FPS stammt aus einer anderen Position. 5 FPS bleiben unerreicht.",
      "imageAlt": "Six am Koffer im ersten Raum; dunkle Beleuchtung und fehlerhafte reflektierende Materialien bleiben"
    },
    "gta-iii-definitive-edition": {
      "status": "Im Spiel · Bewegung bestätigt",
      "headline": "Launcher-Start ohne Cache geprüft; grüne Reflexionen korrigiert.",
      "summary": "Entwicklungsstand vom 10. Oktober, PPSA03527 v1.007: Der installierte, signierte Emulator erreicht nach beiden Startvideos automatisch das Menü, auch ohne Emulator-Caches. Give Me Liberty zeigt Spielfigur, Fahrzeug, Brücke, HUD und Minikarte. Die korrekte Reihenfolge von Puffer- und Bildschreibvorgängen beseitigt die beobachtete grüne Füllung der Reflexionen; gemeinsame Shaderanalyse reduziert wiederholte CPU-Arbeit.",
      "strengths": [
        "Der tatsächliche Launcher erreicht ohne Cache das Menü, ohne Videos zu überspringen; ein neues Spiel lädt die erste Mission.",
        "Tastaturbewegung und Richtungswechsel sind geprüft."
      ],
      "limits": [
        "Die Anfangsszene meldet keine Zeichen- oder Dispatch-Fehler und keine unaufgelösten Speicherressourcen-Bindungen; spätere Shader und weitere Darstellungsfehler sind nicht vollständig geprüft.",
        "Am 11. Oktober wurden Fahrzeug-/Objektschatten gemeldet, die der Spielfigur folgen, sowie mehrfach dargestellte Figurenschatten. Reproduktion und Korrektur stehen aus. Ein abgewiesener Aufruf nur mit Vertex-Shader bei der Initialisierung wird ebenfalls untersucht.",
        "Vollständiges Durchspielen, Langzeitstabilität, Wiederherstellung von Spielständen und korrekte Audiowiedergabe sind ungeprüft."
      ],
      "performance": "Messungen am 10.–11. Oktober an der Startposition: 7,37 FPS mit dem installierten Build nach einem Start ohne Cache und 8,27 FPS nach Indizierung der skalaren Uniform-Analyse. Jeweils 30 Sekunden ohne Pause. Eine spätere Messung mit 7,10 FPS bei Benutzereingaben ist vom Vergleich der festen Ansicht ausgeschlossen. Performance, Bloom/Motion Blur aus, Classic Lighting an; Ausgabe 1080p, interne Auflösung vom Spiel bestimmt. Verkehr und Tageszeit ändern sich. Für weitere Änderungen am Pufferindex und an kompakten Variantenschlüsseln steht eine ungestörte Messung noch aus; 10 FPS sind nicht bestätigt.",
      "imageAlt": "Spielfigur und Fahrzeug in GTA III auf der Callahan Bridge nach dem Launcher-Start ohne Cache und den Reflexionskorrekturen"
    },
    "subnautica-below-zero": {
      "status": "Spielbar · Abschließbar",
      "headline": "Ein neues Spiel erreicht das Startgebiet; Kamerabewegung und Laufen wurden geprüft.",
      "summary": "Wiederholung vom 3. Oktober, PPSA02457 v1.022.125: Der installierte Runner lädt den Survival-Spielstand und zeigt die verschneite Absturzstelle samt HUD. Gemessen wird der aktuelle Build nach den gemeinsamen GTA-III-Rendereränderungen; dieser Durchlauf enthält keine neuen Emulatorfixes.",
      "strengths": [
        "Neues Spiel, Einleitung, Weltanzeige, Kamera und Laufen geprüft."
      ],
      "limits": [
        "Dunkle Beleuchtung, Grafikfehler und lange Pausen bleiben bestehen.",
        "Vollständiges Durchspielen, korrekter Ton und Langzeitstabilität bleiben ungeprüft."
      ],
      "performance": "Neuer Prozess, gleiche Programmdatei und gleicher Survival-Spielstand: Menü 15,50 FPS; zwei unpausierte Messungen mit ruhender Kamera über je 30 Sekunden ergeben 12,70 und 8,50 FPS, zusammen 10,60 FPS. Ausgabe 1080p, Speed, warme Caches. Kein Zehn-Sekunden-Stillstand in diesen Intervallen, aber kürzere Verzögerungen bleiben. Der vorherige Lauf ergab 9,52 FPS im Mittel. Das zeigt Schwankungen zwischen Läufen, keine neue Optimierung; 30 FPS bleiben unerreicht.",
      "imageAlt": "Verschneite Absturzstelle und Survival-HUD in Subnautica: Below Zero bei der Messung am 3. Oktober"
    },

    "terminator-2d-no-fate": {
      status: "Spielbar · Durchspielbar",
      headline: "Bis zum Ende gespielt, ohne gemeldete Fehler.",
      summary:
        "Der Entwickler hat diesen Titel beendet. Hintergründe, Figuren, HUD, Texturen und Farben kommen wie vorgesehen heraus, und seit der Bestätigung am 8. September ist er der stabilste Referenztitel des Projekts.",
      strengths: [
        "Ein vollständiger Durchlauf ohne gemeldete Mängel.",
        "Korrekte Textur-Alpha, Kanalvertauschung und sRGB-Abtastung bewahren die beabsichtigte Farbbalance.",
        "HUD und Figurengrafik werden durchgehend saubergezeichnet.",
      ],
      limits: [
        "Die Bildzeiten schwanken weiter mit der Szene, statt auf einem Wert zu bleiben.",
      ],
      performance:
        "Nach dem Aufwärmen liegen Startbilder zwischen 22 und 65 ms auf dem Referenzrechner.",
      imageAlt:
        "Terminator 2D: No Fate — Spielgeschehen mit Spielfigur, HUD und Wüstenszene, gezeichnet von PS5PCEM",
    },

    "asterix-obelix-slap-them-all": {
      status: "Spielbar · Durchspielbar",
      headline: "Komplett beendet, Intro und Oberfläche beide korrekt.",
      summary:
        "Ein bestätigter Durchlauf. Spielgeschehen und Oberfläche werden richtig herum gezeichnet, und die Introwiedergabe funktioniert. Die abschließende Vollbildkomposition bleibt auf der GPU, und die Bildausgabe behält die Ausrichtung des Gast-Viewports, ohne ein Bild durch den Hostspeicher zu kopieren.",
      strengths: [
        "Vollständiger Durchlauf vom Entwickler bestätigt.",
        "Das Introvideo läuft, Spielgeschehen und Oberfläche sind korrekt ausgerichtet.",
        "Ein Entwicklungslauf über 3.000 Bildwechsel endete ohne eine einzige abgewiesene Einreichung.",
      ],
      limits: [
        "Die Bildkosten hängen von der Szenendichte ab und sind nicht festgeschrieben.",
      ],
      performance: "Entwicklungsbuild vom 9. Oktober: Median im stehenden Anfangsbild 46,45 → 162,20 FPS, jeweils 30 Sekunden Fensterzähler bei 1080p-Ausgabe auf RTX 3070 Ti. Spätere Level wurden nicht gemessen.",
      imageAlt:
        "Asterix & Obelix: Slap Them All! — Spielgeschehen in einem Wald mit HUD und GO-Schild, gezeichnet von PS5PCEM",
    },

    "cat-quest-iii": {
      status: "Spielbar · Durchspielbar",
      headline:
        "Beendet, mit korrekt gezeichneten Menüs, Dialogen und Inselgelände.",
      summary:
        "Ein bestätigter Durchlauf. Menüs, Abenteuerkarten, Dialoge, Inselgelände und Farben stimmen in den aufgenommenen Szenen. Dafür waren Korrekturen an der Weltausrichtung, an Stencil-only-Durchläufen, an der AGC-Interpolantenzuordnung und an der Kanalreihenfolge der Bildausgabe nötig.",
      strengths: [
        "Vollständiger Durchlauf vom Entwickler bestätigt.",
        "Die Sprachliste behält ihren Text und beschneidet ihn innerhalb ihres Felds, statt übermalt zu werden.",
        "Die Abenteuerauswahl zeigt Slot-Artwork, Beschriftungen, Hinzufügen-Schaltflächen und Scrollpfeile.",
      ],
      limits: [
        "Die verbleibende Grenze ist die Bildrate auf der Startinsel, nicht die Korrektheit.",
      ],
      performance:
        "Proben von der Startinsel haben einen Median von 124 ms, etwa 8 FPS, verbessert von rund 148 ms vor der Optimierungsarbeit.",
      imageAlt:
        "Cat Quest III — Inselspiel mit HUD, Bergen und blauem Meer, gezeichnet von PS5PCEM",
    },

    "dreaming-sarah": {
      status: "Spielbar · Durchspielbar (Vulkan)",
      headline: "Gameplay mit Vulkan; DirectX 12 erreicht jetzt das Hauptmenü.",
      summary:
        "Entwicklungsbuild vom 7. November: DirectX 12 rendert das Hauptmenü nach der Korrektur für Rechtecke vom Typ 17. Gameplay, Figurensteuerung und FPS sind mit DirectX noch nicht geprüft. Der Status spielbar/durchspielbar und frühere Leistungsmessungen beziehen sich auf Vulkan. Der Entwicklungsbuild vom 10. Oktober lädt nachweislich benötigte Vertex-Bereiche statt übergroßer Sprite-Puffer. Die Uploads sinken pro Anfangsbild von rund 78 auf 4,9 MiB. Bewegung, Springen und der nächste Plattformabschnitt wurden geprüft; der frühere Abschlussbericht bleibt bestehen.",
      strengths: [
        "Vollständiger Durchlauf vom Entwickler bestätigt.",
        "Anfang, 60 Sekunden: Median 198.25 FPS, Bereich 187.8–203.2. Nach dem Aufwachen: 197.25 FPS; nächste Plattformszene: 144.35 FPS (je 30 Sekunden).",
        "Animierter Titel, Weltszenen und NPCs werden alle korrekt gezeichnet.",
      ],
      limits: [
        "Dies sind Stichproben des Fensterzählers auf einer RTX 3070 Ti mit 1080p-Ausgabe und Ton, keine Mindestleistung für das gesamte Spiel.",
        "Zum Laden mussten eboot.bin und sce_module/libc.prx aus den Sicherungen wiederhergestellt werden, die der eigene eboot-Patcher der Kopie hinterlassen hatte, nachdem er beide abgeschnitten hatte.",
      ],
      performance:
        "Vulkan, 2026-10-10: Anfang, 60 Sekunden: Median 198.25 FPS, Bereich 187.8–203.2. Nach dem Aufwachen: 197.25 FPS; nächste Plattformszene: 144.35 FPS (je 30 Sekunden).",
      imageAlt:
        "Dreaming Sarah im ersten Waldabschnitt nach begrenzten Vertex-Uploads",
    },

    "jurassic-park-classic-games-collection": {
      status: "Spielbar · Durchspielbar",
      headline:
        "Start wiederhergestellt; erster Level erneut geprüft.",
      summary:
        "Mit Entwicklungscommit a3d371e startet das Spiel wieder. Beim erneuten Test am 8. Oktober 2026 gelangen zwei Starts, der erste Level wurde erreicht und die Kartenansicht reagierte auf Tastatureingaben. Der frühere Bericht des Entwicklers über einen vollständigen Durchlauf bleibt dokumentiert.",
      strengths: [
        "Die Entwicklungsversion vom 8. Oktober erstellt den Schriftatlas erfolgreich und erreicht den ersten Level.",
        "Vollständiger Durchlauf vom Entwickler bestätigt.",
        "Die Sammlungsauswahl zeigt Cover-Artwork, Navigationspfeile und eine animierte Vorschau.",
        "Startdarstellung, Titellogo und Bestätigungsabfrage sind korrekt.",
      ],
      limits: [
        "Wiederholtes Durchblättern der Vorschauvideos kann einen AvPlayer-Handle-Pool erschöpfen, danach bleiben spätere Vorschauen stehen.",
        "Die Bildkosten schwanken je nach Sammlungsspiel und Hardware.",
      ],
      performance:
        "Frühere Messungen am Titel- und Auswahlbildschirm lagen bei ungefähr 27 und 33 ms pro Bild. Der Test vom 8. Oktober prüfte den Start und den ersten Level; ein neuer FPS-Benchmark wurde nicht erhoben.",
      imageAlt:
        "Erster Level von Jurassic Park am Parktor nach der Behebung des Schriftatlas-Startfehlers, von PS5PCEM gerendert",
    },

    "jets-n-guns-2": {
      "status": "Spielbar · Durchspielbar",
      "headline": "Beendet, mit korrekten Levels, HUD, Punktestand und Parallaxe.",
      "summary": "Musik und Effekte verwenden jetzt getrennte Ausgabestreams. Die Entwicklungskorrektur vom 9. Oktober bewahrt auch die PCM-Reihenfolge nach einem Pufferleerlauf und entstand nach Version 0.3.4. Ein vollständiger Durchlauf wurde am 15. September vom Entwickler bestätigt.",
      "strengths": [
        "Vollständiger Durchlauf vom Entwickler bestätigt.",
        "Levels, HUD, Punktestand, Gegner und Parallaxe-Ebenen werden alle korrekt gezeichnet.",
        "Musik und Effekte konkurrieren nicht mehr um ein Ausgabegerät."
      ],
      "limits": [
        "Die abschließende 30-sekündige Menüaufnahme enthielt noch ein stilles Intervall von 30 ms; dessen Ursache ist nicht geklärt.",
        "Kurze Audioprüfungen in Menü und Kampf bestanden; Gesamtlatenz und Langzeitstabilität wurden nicht gemessen."
      ],
      "performance": "Die FPS-Anzeige im Kampf zeigte am 9. Oktober 35,7–45,8 FPS. Die früheren 11–14 FPS stammen aus einer anderen Version und Szene; dies ist kein vergleichbarer Beschleunigungstest. DirectX 12, 7. November: Menü mit 1.22 FPS über 32.801 s; Gameplay nicht erneut geprüft.",
      "imageAlt": "Kampf auf Pirate Base beim Audiotest vom 9. Oktober"
    },

    "the-precinct": {
      status: "Titelmenü, Introfilme und ein erstes Bild aus der Engine",
      headline:
        "Spielt beide Introfilme, zeichnet das Titelmenü und beginnt das kalte Laden der Welt.",
      summary:
        "Der vollständige Gastgraph aus sechs Bildern wird gebunden, Unity-Plug-ins starten, und beide beobachteten Introfilme laufen als synchrones 4K-Video mit 48-kHz-Stereoton. Das Titel-Artwork und eine lesbare NEW-GAME-Bestätigung werden gezeichnet, und Halten von Dreieck beginnt das Laden der Welt. Ein früherer abgesicherter Lauf lieferte das erste bestätigte Bild aus der Engine.",
      strengths: [
        "Beide Introfilme laufen als synchrones Video in 3840×2160 mit 48-kHz-Stereoton.",
        "Das volle Titel-Artwork in 1920×1080 und eine lesbare NEW-GAME-Bestätigung werden gezeichnet.",
        "Die Ausnahmezustellung an einen Zielthread vollendet Unitys Stop-the-World-Handschlag.",
      ],
      limits: [
        "Der erste Weltübergang dauert weiter Minuten: Shaderübersetzung bei Erstnutzung, Pipelinekompilierung im Treiber, synchrone Einreichung und Bereitstellung sind alle teuer.",
        "Eine titelspezifische Compiler-Umgehung wurde zugunsten des allgemeinen Shaderpfads entfernt, daher braucht der Übergang eine frische Prüfung von Anfang bis Ende, bevor irgendetwas über Spielgeschehen behauptet wird.",
      ],
      performance:
        "Das Weltlade-Bild messe nun 2,1 s statt 5,1 s, nachdem die Deskriptorwiederherstellung aufhörte, den Prolog jedes Kernels für jede von ihm genannte Ressource erneut abzuspielen.",
      imageAlt:
        "The Precinct — Titelmenü mit NEW-GAME-Bestätigung, gezeichnet von PS5PCEM",
    },

    "ghost-of-yotei": {
      status:
        "Introwiedergabe · Bonushinweise · Helligkeitskalibrierung · erreicht Spielszenen · nicht spielbar",
      headline:
        "Menüs und Baum werden dargestellt, mit sichtbaren Fehlern und sehr niedriger Bildrate.",
      summary:
        "Ladeanzeige, Bonushinweise, Helligkeitskalibrierung sowie Baum und Einstellungen erscheinen. Frühere Läufe erreichten eine unvollständig gerenderte Filmsequenz nach dem Baum. Der Test vom 13. Oktober misst dort 1,27 FPS; Grafikfehler und lange Kompilierungspausen bleiben. Steuerbares Gameplay wurde in dieser Untersuchung nicht erreicht.",
      strengths: [
        "Introfilme laufen etwa mit ihren nativen 30 FPS, der Ton beginnt im Takt der Tonspur.",
        "Ladeanzeige, Bonushinweise und der Helligkeitskalibrierungsschirm mit Wolfsbild, Schieber und Eingabeaufforderung werden alle gezeichnet.",
        "Spätere 3D-Szenen einschließlich der Baumszene erreichen den Schirm, Menümusik ist hörbar.",
      ],
      limits: [
        "Die Figurensteuerung bleibt ungeprüft.",
        "Helle Baumstreifen, unvollständige Beleuchtung und ungelöste Ressourcenbindungen bleiben.",
        "Erstkompilierung, große Transfers und hoher Speicherbedarf bremsen Übergänge.",
        "Der frühere BVH-Hänger ist ungelöst; zusätzliche Synchronisierung bei Aufnahmen verhindert eine Aussage zur Stabilität normaler Läufe.",
      ],
      performance:
        "13. Oktober: 38 präsentierte Bilder in 30,001 Sekunden (1,27 FPS), Baum/Einstellungen, RTX 3070 Ti, 1080p-Ausgabe. Ein Bild mit Erstkompilierung benötigt 461,2 Sekunden, davon 433,5 für Grafik- und Compute-Pipelines. Das sind verschiedene Intervalle, kein kontrollierter Vorher-nachher-Vergleich. Für die letzte Speicheränderung ist kein FPS-Gewinn belegt.",
      imageAlt:
        "Ghost of Yōtei — Digital-Deluxe-Bonus-Hinweis, gezeichnet von PS5PCEM",
    },

    "quake-ii-2023": {
      status: "Spielbar · Durchspielbar",
      headline: "Beendet, mit wiederhergestellter Beleuchtung, Modellen und Waffen.",
      summary:
        "Am 16. September 2026 als spielbar bestätigt und am 25. September als PPSA09477 v1.003 nachgeprüft. Levelbeleuchtung, Texturen, Waffen und NPCs sind sichtbar: die dunkle Welt und die fehlenden Modelle früherer Builds sind im beobachteten Spielgeschehen behoben. Menüs, HUD und Controllereingabe funktionieren alle.",
      strengths: [
        "Vollständiger Durchlauf vom Entwickler bestätigt, die Darstellung später nachgeprüft.",
        "Beleuchtung, Texturen, Waffen und NPC-Modelle erscheinen; die früheren Mängel mit dunkler Welt und fehlender Geometrie sind weg.",
        "Menüs, HUD und Controllereingabe verhalten sich korrekt.",
      ],
      limits: [
        "Dichte Kampfszenen laufen weiter deutlich unter den Spitzen, die hohen Werte sind also keine Untergrenze.",
        "Die Leistungsarbeit geht weiter.",
      ],
      performance:
        "Der Entwickler berichtet Spitzen von 60–70 FPS in leichteren Szenen, während dichte Kämpfe merklich langsamer bleiben. Pufferwiederverwendung und GPU-Clears senkten den Übertragungsaufwand.",
      imageAlt:
        "Quake II — Spielgeschehen mit beleuchtetem Level, sichtbaren Gegnern und der Waffe des Spielers, gezeichnet von PS5PCEM",
    },

    reanimal: {
      status: "Animiertes 4K-Titelmenü, mit unvollständigen Beschriftungen",
      headline:
        "Spielt die Logosequenz und hält den Renderpfad des animierten Titelmenüs.",
      summary:
        "Die beobachteten nativen und Firmware-Module werden aufgelöst, die Firmenlogo-Sequenz läuft, und das animierte Titelmenü in 3840×2160 zeichnet weiter. Der Bojen-Hintergrund, das Titellogo, die Wasserreflexe und die SELECT-Aufforderung sind sichtbar — die Beschriftungen der Menüpunkte selbst nicht.",
      strengths: [
        "Die Firmenlogo-Sequenz läuft und das animierte 4K-Titelmenü hält durch.",
        "Schmale Unity-UI-Zwischenbilder ersetzen nicht mehr die ganze Bildausgabe.",
        "Dynamische R8-Schriftatlanten verwerfen veraltete abgetastete Bilder korrekt.",
      ],
      limits: [
        "Die mittleren Menübeschriftungen sind auf kleine rote Markierungen reduziert, daher sind Navigation und der Übergang ins Spielgeschehen unbestätigt.",
        "Leistung und Stabilität über längere Läufe sind unvermessen, Spielgeschehen wird nicht behauptet.",
      ],
      imageAlt:
        "REANIMAL — animiertes Titelmenü mit unvollständigen Beschriftungen, gezeichnet von PS5PCEM",
    },

    "ritas-rewind": {
      status: "Spielbar · Durchspielbar",
      headline:
        "Beendet, von der Publisher-Sequenz bis zum Spielgeschehen im Command Center.",
      summary:
        "Am 24. September 2026 als spielbar bestätigt. Publisher-Sequenz, Titelmenü und Spielgeschehen werden gezeichnet und reagieren auf Controllereingaben; die Aufnahme zeigt den Red Ranger in der Trainingsstufe des Command Center mit HUD, Lebensanzeige, Zielen und Tastenhinweisen.",
      strengths: [
        "Vollständiger Durchlauf vom Entwickler bestätigt.",
        "Native kooperative Fibers halten angehaltene Gast-Stacks intakt.",
        "Exaktes Umsetzen von V_SAD_U32, V_MUL_HI_I32 und V_CVT_FLR_I32_F32 entfernte den diagnostischen Shader-Ersatz.",
      ],
      limits: [
        "Die exakte Gast-CRT-Komposition erzeugt auf dem Referenzrechner weiter Rauschen, daher skaliert ein eng zugeschnittener Ersatzpfad die Szene vor der Nachbearbeitung 4× in RGBA8.",
      ],
      performance:
        "Das Intro hält etwa 13–20 ms pro Bild. Dichte Bilder nach dem Menü mit rund 255 Zeichenaufrufen kosten etwa 470 ms, vor allem wegen wiederholter Gastpuffer-Bereitstellung.",
      imageAlt:
        "Mighty Morphin Power Rangers: Rita's Rewind — Spielgeschehen mit dem Red Ranger im Command Center, gezeichnet von PS5PCEM",
    },

    "big-helmet-heroes": {
      status: "Hauptmenü und Tutorial werden gezeichnet · Spielbarkeit unbestätigt",
      headline:
        "Erreicht ein korrektes Hauptmenü und eine Tutorial-Szene, bei einstelliger Bildrate.",
      summary:
        "Der Titel kommt vom Intro zu einem korrekt gezeichneten Hauptmenü mit Figurenmodellen, Texturen, Beleuchtung und Farben und weiter in eine Tutorial-Szene. Korrigiert wurden die Gen5-Texturadressierung mit einfacher Abtastung, geschichtete Renderziele und die Kanalreihenfolge der Bildausgabe. Das Spielgeschehen selbst ist unbestätigt.",
      strengths: [
        "Ein korrektes Hauptmenü mit Modellen, Texturen, Beleuchtung und Farben.",
        "Die Tutorial-Szene wird gezeichnet, nachdem Start- und Ladeblockaden behoben wurden.",
        "Die Ausgabe ist ein klares 1080p, auch wenn interne Ziele größer sein können.",
      ],
      limits: [
        "Spielgeschehen, Wiederherstellung von Spielständen und Stabilität über lange Sitzungen sind alle unbestätigt.",
        "Darstellungsfehler bleiben, und Kopien, Ressourcenvorbereitung und GPU-Wartezeiten bleiben teuer.",
        "Stabile 15 FPS im Menü werden nicht erreicht.",
      ],
      performance: "Menümedian: 9,4 FPS (9,0–9,5), zuvor 4,9 FPS; 45 sekündliche Fensterzählerwerte nach dem Aufwärmen. RTX 3070 Ti, 1080p-Ausgabe, interne Auflösung vom Spiel gesteuert. Alle Werte unter 15 FPS. Tutorial nicht erneut gemessen.",
      imageAlt: "Big Helmet Heroes: Hauptmenü mit Figuren, lesbaren Einträgen und dichtem orangefarbenem Gras",
    },

    "tetris-effect-connected": {
      status:
        "Entwicklerlogos · lesbarer Lizenzschirm · Auswahl des Journey-Modus · Spielgeschehen unbestätigt",
      headline:
        "Logos, Lizenzschirm und Journey-Auswahl werden gezeichnet, viel schneller als zuvor.",
      summary:
        "Am 24. September 2026 mit PPSA07923 v2.000.022 geprüft. Eine übersetzte Komposition ersetzte die früheren spekulativen 4K-Überschreibungen, und Lizenz- und Menüseiten werden nun ohne die doppelte Oberfläche und die senkrechte Naht früherer Builds gezeichnet. Beide Schirme wurden zudem deutlich günstiger.",
      strengths: [
        "Lizenzschirm und Menüs werden ohne doppelte Oberfläche und ohne senkrechte Szenengrenze gezeichnet.",
        "Das Veröffentlichen linearer Metadatenfüllungen mit DCC-Clears für R11G11B10 und RGB10A2 entfernte angesammelte UI-Kopien.",
        "Ein Profil mit 128 Zielen hält den Arbeitssatz von rund 100 Anhängen, statt einen kleineren Cache zu überlasten.",
      ],
      limits: [
        "Dunkle Oberflächenelemente und eine ungelöste Compute-Texturbindung sind weiter offen.",
        "Spätere Videowiedergabe bricht im Gast-H.264-Decoder ab.",
        "Stabilität über längere Läufe und Spielgeschehen sind nicht belegt.",
      ],
      performance:
        "Die mittleren Lizenzbilder fielen von 235 ms auf 159 ms, etwa von 4,3 auf 6,3 FPS. Abgetastete Journey-Bilder fielen von 1127–1276 ms auf 318–396 ms.",
      imageAlt:
        "Ein frühes Tetris-Effect-Partikelbild, gezeichnet von PS5PCEM",
    },

    "propagation-paradise-hotel": {
      status:
        "Bindet sein Paket ein, öffnet das Shaderarchiv, reicht den ersten Befehlspuffer ein",
      headline: "Vollendet den Unreal-Start bis zur ersten Einreichung.",
      summary:
        "Das 8,8 GiB große Unreal-Paket wird eingebunden, ICU- und Konfigurationsstart vollenden sich, das vorkompilierte globale Shaderarchiv öffnet, AGC-Shader werden erzeugt und der erste Befehlspuffer wird eingereicht. Über ein dargestelltes Bild wird nichts behauptet.",
      strengths: [
        "Das 8,8 GiB große Unreal-Paket wird eingebunden und der Engine-Start vollendet sich.",
        "Das vorkompilierte globale Shaderarchiv öffnet und AGC-Shader werden erzeugt.",
        "Der erste Befehlspuffer erreicht die Einreichung.",
      ],
      limits: [
        "Die Etappe liegt vor den heutigen Synchronisationspaket-Konstruktoren und braucht einen frischen Lauf.",
        "Die VR-Ausgabe hat keine Brücke zu einem Headset am Host, es gibt also nichts, worauf ausgegeben werden könnte.",
      ],
    },

    "pistol-whip": {
      status: "Bindet seine VR-Module ein, lädt dann Unity-Archive",
      headline: "Kommt bis zum Laden der Unity-Datenarchive.",
      summary:
        "Das native PS-VR2-Plug-in und das Burst-Modul werden beide eingebunden, und der Titel beginnt seine Unity-Datenarchive zu laden. Alles darüber hinaus hängt an VR-Unterstützung, die das Projekt bewusst zurückgestellt hat.",
      strengths: [
        "Das native PS-VR2-Plug-in und das Burst-Modul werden erfolgreich eingebunden.",
        "Das Laden der Unity-Datenarchive beginnt.",
      ],
      limits: [
        "Headset-, Tracking-, Controller- und Host-OpenXR-Unterstützung sind bewusst zurückgestellt.",
      ],
    },
  },

  history: {
    "jets-d3d12-performance-20261107": {
      "title": "DirectX 12: weniger Rückkopien, 1.22 FPS im Menü",
      "summary": "Der Entwicklungsbuild vom 7. November erhält die Zeichenreihenfolge über GPU-Acquire-Befehle hinweg, nutzt parallele Kopien und einen größeren Oberflächen-Cache. Das Menü erreicht 1.22 FPS (40 Bilder / 32.801 s), gegenüber zuvor beobachteten 0.7–0.8 FPS. Die Ausgabe bleibt bei 3840×2160. Alle 51 D3D12-Tests und nativen GPU-Prüfungen bestehen. Datentransfers und Cache-Verdrängungen bleiben teuer; DirectX-Gameplay ist unbestätigt. Spielbar und abschließbar gilt weiterhin für Vulkan.",
      "imageAlt": "DirectX 12: weniger Rückkopien, 1.22 FPS im Menü"
    },
    "dreaming-sarah-d3d12-startup-20261107": {
      "title": "DirectX 12: Start behoben, Hauptmenü geprüft",
      "summary": "Entwicklungsbuild vom 7. November: DirectX 12 rendert das Hauptmenü nach der Korrektur für Rechtecke vom Typ 17. Gameplay, Figurensteuerung und FPS sind mit DirectX noch nicht geprüft. Der Status spielbar/durchspielbar und frühere Leistungsmessungen beziehen sich auf Vulkan. Alle 51 D3D12-Tests und die vollständige native GPU-Prüfung bestehen; der vierte Gast-Vertex und seine Attribute bleiben erhalten.",
      "imageAlt": "Dreaming Sarah: mit DirectX 12 gerendertes Hauptmenü nach der Rechteckkorrektur"
    },
    "arkanoid-d3d12-startup-20261107": {
      "title": "DirectX 12: Start und Menü wiederhergestellt",
      "summary": "Entwicklungsbuild vom 7. November: explizites LOD, kompatible anisotrope Min-/Mag-Filter und native BC7-Texturen beseitigen die Startabbrüche. Titelbild und Modusauswahl werden unter DirectX 12 gerendert. Alle 51 D3D12-Tests und die vollständige GPU-Suite einschließlich 544 Filtervergleichen bestehen. Gameplay, Abschluss und Audioqualität unter DirectX sind unbestätigt; Playable · Completable gilt für Vulkan. Das Menü wird weiterhin sehr langsam gerendert; dies ist eine Startkorrektur, kein Leistungsergebnis.",
      "imageAlt": "DirectX-12-Aufnahme: Arkanoid-Modusauswahl mit wiederhergestellter Grafik"
    },
    "arkanoid-vulkan-playthrough-20261107": {
      "title": "Vulkan: spielbar und abschließbar",
      "summary": "7. November 2026: Der Projektbetreiber bestätigt, dass Arkanoid: Eternal Battle unter Vulkan vollständig spielbar und abschließbar ist, mit guten FPS. PPSA06328 v01.002.000. Dies aktualisiert den früheren Menütest; ein neuer automatisierter vollständiger Durchlauf wurde nicht durchgeführt."
    },
    "big-helmet-heroes-d3d12-startup-20261105": {
      title: "DirectX 12: zwei Starthindernisse behoben",
      summary: "Der Entwicklungsbuild vom 5. November führt Bildoperationen in Compute-Shadern aus und unterstützt gepackte 10-Bit-SDR-Ausgabe. Big Helmet Heroes zeigt den ersten schwarzen Frame und stoppt anschließend wegen nicht unterstützter CMASK-Fast-Clear-Metadaten. Menü und Gameplay werden noch nicht erreicht; ein FPS-Zuwachs ist nicht belegt. Alle 50 D3D12-Tests und die vollständige native GPU-Prüfung bestehen. Das frühere Vulkan-Ergebnis bleibt unverändert.",
    },
    "jets-d3d12-startup-20261105": {
      "title": "Start mit DirectX 12 behoben",
      "summary": "Der Entwicklungsbuild vom 5. November behebt MissingDepthTarget beim ersten Farbdurchlauf, indem deaktivierte Tiefen-/Stencil-Formate berücksichtigt werden. Natives DirectX 12 erreicht das animierte Hauptmenü; 50 Grenzfalltests und die vollständige GPU-Prüfung bestehen. Der 149,6-Sekunden-Lauf erreichte den protokollierten Frame 108; das Rendering bleibt langsam. Gameplay, Audioqualität und Durchspielbarkeit wurden mit DirectX nicht geprüft. Playable · Completable gilt weiterhin für Vulkan.",
      "imageAlt": "Hauptmenü von Jets 'n' Guns 2 mit DirectX 12 nach der Startkorrektur"
    },
    "astro-bot-dcc-movement-20261101": {
      "title": "Vulkan: scharfes Bewegungstutorial, 5,33 FPS",
      "summary": "Derselbe Lauf erkennt das Schütteln des DualSense und erreicht das Bewegungstutorial aus der Third-Person-Sicht mit Zielmarkierung. Der Maintainer meldet die korrigierte Unschärfe auch im Spielfenster. Bei fester Kamera ergeben 160 Bilder in 30,000633 Sekunden 5,33 FPS. Das Bild bleibt scharf. Drei Profilproben zeigen keine abgelehnten Draws/Dispatches oder nicht unterstützten Compute-Operationen; 12 unaufgelöste Storage-Bindungen und 234,6 MiB Rücklesedaten pro Bild bleiben. Kein gepaarter Geschwindigkeitsvergleich oder neuer Bewegungseingabetest.",
      "imageAlt": "Erstes ASTRO-BOT-Bewegungstutorial mit scharfem Weltbild, ASTRO und Zielmarkierung"
    },
    "astro-bot-compute-dcc-20261101": {
      "title": "Unschärfe an der Absturzstelle im selben Prozess behoben",
      "summary": "Alte DCC-Löschmetadaten entfernten das scharfe Compute-Ergebnis vor Bloom. Beim Ein-, Aus- und erneuten Einschalten der Erhaltung im selben Vulkan-Lauf wird die Welt scharf, unscharf und wieder scharf. Effekte und Blend-Konstanten bleiben aktiv. Alle 606 GPU/Vulkan-Tests und 18 native GPU-Fälle bestehen. DualSense-Aufweckhinweis: 4,77 / 4,80 / 4,67 FPS mit Korrektur an/aus/an, jeweils 30 Sekunden. Eine Bildkorrektur, kein Geschwindigkeitsgewinn und keine Messung freier Bewegung. RTX 3070 Ti, Speed, versionsgebundenes 1080p-Profil; HDR mit 2432×1368 und finale 4K-Ziele bleiben. Zwölf unaufgelöste Storage-Bindungen und etwa 255,9 MiB Rücklesedaten pro Bild bleiben. Die Profilzeilen zeigen keine abgelehnten Draws/Dispatches oder nicht unterstützten Compute-Operationen. Spätere Level, vollständige Grafiktreue und Durchspielbarkeit sind ungeprüft.",
      "imageAlt": "Scharfe ASTRO-BOT-Absturzstelle mit DualSense-Aufweckhinweis nach erneuter Aktivierung der DCC-Erhaltung"
    },
    "astro-bot-blend-constants-20261101": {
      "title": "Vulkan: Szene beim Bloom-Mischen erhalten",
      "summary": "Der Bloom-Pass verlangte eine Ziel-Mischkonstante von 0,9, Vulkan verwendete jedoch null und verwarf die scharfe Szene. Der Renderer überträgt jetzt alle vier Gastkonstanten und verwendet Pipelines bei Änderungen erneut. Die Effekte bleiben aktiv. Alle 605 GPU/Vulkan-Tests und die nativen GPU-Prüfungen bestehen. Der Bildvergleich an der Absturzstelle steht noch aus; ein FPS-Gewinn wird nicht behauptet. Nachtrag: Blend-Konstanten allein beseitigten die Unschärfe im Spiel nicht. Veraltete DCC-Löschungen wurden ebenfalls gefunden; der separate Compute/DCC-Eintrag beschreibt die Korrektur."
    },
    "astro-bot-uniform-samplers-20261101": {
      "title": "Vulkan: Sampler aus bedingten Zweigen wiederherstellen",
      "summary": "Ein fehlender Sampler verhinderte einen Draw an der Absturzstelle. Die Auflösung belegt nun uniforme Verzweigungen anhand aktueller Shader-Eingaben, ohne Sampler zu erraten oder Draws zu überspringen. Alle 603 GPU/Vulkan-Tests und der Build bestehen; die private Shader-Wiedergabe löst den Sampler auf. Der neue Runner erreicht den Titelbildschirm. Bild und Leistung an der Absturzstelle sind noch ungeprüft; die Unschärfe gilt nicht als behoben."
    },
    "astro-bot-crash-site-copies-20261101": {
      "title": "Vulkan: Steuerung an der Absturzstelle und verbleibende Transferkosten",
      "summary": "Die Steuerung wurde nach Schütteln des DualSense und Bewegung mit dem linken Stick bestätigt. Vier stationäre Spielintervalle ergaben 4,67–5,16 FPS; gebündelte Abschlussübertragungen zeigen keinen belegten Spielgewinn. Starke Unschärfe, ein fehlgeschlagener Draw pro Profilbild und 12 ungelöste Storage-Bindungen bleiben. Große dicht gepackte CPU-Kopien nutzen den vorhandenen Thread-Pool; Einzelthread- und Zeilen-Padding-Pfade bleiben erhalten. Alle 601 GPU/Vulkan-Tests bestehen. Schnellere Einzelkopien sind kein gemessener FPS-Gewinn. Der warme Titelvergleich ergab 12,67 gegenüber 12,69–12,71 FPS; ein bedeutsamer Gesamtgewinn ist nicht belegt. Ein späterer Vergleich im selben Prozess mit sichtbarer Bewegungsanleitung ergab 5,51 / 5,56 / 5,56 / 5,44 FPS (aus/an/an/aus), etwa +1,4 % in dieser Messreihe. Die GPU-Rücklesemenge blieb bei 234,6 MiB pro Bild.",
      "imageAlt": "Steuerbarer ASTRO an der Absturzstelle; das Weltbild bleibt unscharf"
    },
    "astro-bot-linear-readbacks-20261101": {
      "title": "Vulkan: gebündelte Bildrücklesevorgänge, +0,95 % im Titelbild",
      "summary": "Unabhängige Ergebnisse teilen sich vor der Abschlussmeldung einen GPU-Transfer. Native Tests mit drei Bildern reduzieren Einreichungen von 4 auf 2 bei identischen CPU-Daten; überlappende Bereiche behalten den bisherigen Pfad. Alle 271 Vulkan-Tests bestehen. Vier Titelbildmessungen von je 45 Sekunden ergeben wiederholt 11,71 FPS ohne und 11,82 mit Bündelung. Datenmenge und 12 ungelöste Storage-Bindungen bleiben. Ein Spielleistungsgewinn wurde noch nicht gemessen.",
      "imageAlt": "ASTRO BOT-Titelbild nach gebündelten Rücklesevorgängen linearer Bilder"
    },
    "astro-bot-1080p-title-20261101": {
      "title": "Geprüftes 1080p-Profil: Vergleich am Titelbildschirm",
      "summary": "Für die exakte PPSA21564-v01.018.000-Datei sichern SHA-256 und 13 Byte-Prüfungen den 1080p-Patch im Speicher; Spieldateien bleiben unverändert. RTX 3070 Ti, Vulkan: 90 Sekunden ergeben 11,10 → 11,63 FPS, weitere 60 Sekunden 11,05 → 11,43 FPS (+3,5–4,8%). Einige Ziele mit 2432×1368 und 4K bleiben bestehen. 18 Tests bestanden.",
      "imageAlt": "ASTRO BOT-Titelbildschirm mit geprüftem 1080p-Profil"
    },
    "astro-bot-1080p-wakeup-20261101": {
      "title": "Aufwachhinweis an der Absturzstelle: 4,63 FPS",
      "summary": "Der Lauf mit Patch erreicht den DualSense-Hinweis: 278 Bilder / 60,0004 s = 4,63 FPS. Introabschnitte erreichen 9,92 und 7,50 FPS. Für diese Szenen fehlt ein Vergleich ohne Patch; freie Figurensteuerung wurde in diesem Lauf nicht bestätigt. Hohe Datentransfers, Unschärfe und Sampler-Warnungen bleiben. Der Titelbildschirmgewinn belegt keinen Gameplay-Gewinn.",
      "imageAlt": "Unscharfe Aufwachszene von ASTRO BOT mit DualSense-Hinweis"
    },
    "keywe-save-slots-20261030": {
      "title": "Speicherplätze lassen sich erstellen; das erste Tutorial ist erreichbar.",
      "summary": "Entwicklungsbuild vom 30. Oktober, Vulkan: Die Bereitschaftsabfrage des Speichers wurde korrigiert und das mitgelieferte Dialogs.prx in das verzögerte Laden von Unity-Plug-ins aufgenommen. Das leere, nicht reagierende Speichermenü wird ohne Patches am Spiel behoben. Ein neuer Spielstand wird auf die Festplatte geschrieben und ist nach einem Neustart verfügbar. Der Test erreicht das Postamt-Tutorial mit beiden Kiwis und Bewegungs- und Sprunghinweisen. Playable · Completable, vom Projektbetreuer am 30. Oktober 2026 bestätigt.",
      "imageAlt": "KeyWe-Tutorial im Postamt mit zwei Kiwis und Hinweisen zu Bewegung, Sprung und Sprint"
    },
    "super-woden-gp-d3d12-fonts-20261030": {
      "title": "Kartentext unter DirectX 12 wiederhergestellt",
      "summary": "Entwicklungsbuild vom 30. Oktober: Fehlende DMA_DATA-Transfers ließen die Schriftatlanten mit 0xCD gefüllt. Die implementierten Transfers stellen Kartenbeschriftungen, Guthaben und INFO-Text einschließlich französischer Akzente wieder her. Alle 48 D3D12-Tests und die nativen GPU-Prüfungen bestehen. Der 72,4-sekündige Wiederholungslauf erreicht die Karte ohne protokollierte Fehler oder Ablehnungen; Rennen bleiben ungeprüft.",
      "imageAlt": "Super-Woden-GP-Karte unter DirectX 12 mit lesbaren französischen Beschriftungen, Guthaben und INFO-Zeile"
    },
    "super-woden-gp-d3d12-startup-20261030": {
      "title": "DirectX 12 erreicht nach den Logos die Karte",
      "summary": "Der Entwicklungsbuild vom 30. Oktober ergänzt RGBA16F-Ziele und -Texturen, Hardware-Standardwerte für Fragment-Eingaben, 3D-Texturen und R16_UNORM-Sampling. Auf der RTX 3070 Ti bei 1920×1080 erreicht ein 120,6 Sekunden langer Lauf mit geskripteter Eingabe die Karte ohne die bisherigen Abbrüche; der Watchdog beendet den Test. Der höchste gemessene private Prozessspeicher beträgt 4.227 MiB. Alle 46 D3D12-Tests und GPU-Prüfungen bestehen, darunter 1.360 Volumentexturvergleiche. Einige Beschriftungen erscheinen weiterhin als ausgefüllte Rechtecke. Das diagnostische Limit von 30 FPS ist kein Messergebnis; Rennen, Tonqualität und Langzeitstabilität bleiben ungeprüft.",
      "imageAlt": "Karte von Super Woden GP aus dem DirectX-12-Renderer: Symbole sichtbar, einige Beschriftungen als ausgefüllte Rechtecke"
    },
    "super-woden-gp-ui-orientation-20261029": {
      "title": "Zwei Vulkan-Korrekturen beheben die UI-Ausrichtung",
      "summary": "GPU-Kopien spiegeln sofort entlang Y; Vollbildzeichnungen mit Vertex-Puffern führen den Gast-Vertex-Shader aus. Die Kartenaufnahme zeigt die korrigierte Ausrichtung. 267 Vulkan-Tests und gezielte Rendering-Prüfungen bestehen; das Speicherwachstum bleibt ungelöst. Entwicklungsbuild.",
      "imageAlt": "Super-Woden-GP-Karte mit korrekt ausgerichteten Beschriftungen, Symbolen, Guthaben und unterer INFO-Zeile"
    },
    "super-woden-gp-dealer-check-20261029": {
      "title": "Händleraufnahme aus demselben skriptgesteuerten Lauf",
      "summary": "Derselbe begrenzte Lauf erreicht den Händler mit korrekt ausgerichtetem BUY/EXIT-Text und Fahrzeugwerten. Renderer-Aufnahme, kein Renntest. Das Diagnose-Limit von 30 FPS ist kein Benchmark; manuelle Steuerung, Ton und Speichern bleiben ungeprüft.",
      "imageAlt": "Super-Woden-GP-Händler mit blauem Auto und korrekt ausgerichteten BUY-, EXIT- und Fahrzeugangaben"
    },
    "oxide-room-104-raster-startup-20261029": {
      "title": "Schwarzer Bildschirm nach Cross mit Rasterdarstellung überwunden",
      "summary": "PPSA07653 v01.000.000, Entwicklungsbuild vom 29. Oktober: Der Runner wählt Unreals -noraytracing-Pfad über eine virtuelle Befehlszeilendatei. Die installierten Spieldateien bleiben unverändert; der normale Start überwindet den reproduzierten Grafikstopp. Der Vergleich erreicht das animierte Intro, Untertitel und den GET-UP-Hinweis: über 2.600 Frames ohne Warteschlangenstopp oder Gastabsturz. Vollständiges Raytracing scheitert weiterhin an dynamischen Shader-Aufrufen und der BVH-Vorbereitung. Figurensteuerung, weiterer Fortschritt, korrekte Darstellung und hörbare Tonqualität sind ungeprüft.",
      "imageAlt": "OXIDE-Room-104-Logo mit GET UP und Options; exportiertes finales Bild, kein Nachweis der Figurensteuerung"
    },
    "quake2-d3d12-cubemaps-20261029": {
      title: "DirectX 12: Texturarrays, Mip-Stufen und anisotrope Filterung",
      summary: "Der Entwicklungsbuild korrigiert die SCC-basierte Wiederherstellung von Vertex-Deskriptoren und ergänzt Cube-/2D-Arrays, Mip-Ketten, flache Attribute und anisotrope Filterung im Shader. Alle 324 GPU-Tests, 44 D3D12-Tests und die nativen GPU-Prüfungen bestehen, darunter 280 vollständige Bildvergleiche für Mip-Ketten und 128 für Anisotropie. Die Aufnahme zeigt die Startwarnung; die automatische Gameplay-Demo und die Gameplay-FPS unter D3D12 sind noch nicht bestätigt.",
      imageAlt: "Quake II: Lichtempfindlichkeitswarnung unter nativem DirectX 12; Startbild, kein Gameplay",
    },
    "quake2-d3d12-mrt-20261029": {
      title: "DirectX 12: Tiefendekompression und gemischte Renderziele",
      summary: "Der Entwicklungsbuild verarbeitet den beobachteten Tiefendekompressionspass mit leerem Pixelausgang und unterstützt bis zu acht gleichzeitige Farbziele mit RGBA8 UNORM/SNORM und RG16 float. Alle 41 D3D12-Tests und GPU-Prüfungen bestehen, einschließlich unabhängigem Blending und einmaliger Tiefen-/Stencil-Aktualisierung. Die automatische Quake-II-Demo muss noch vollständig geprüft werden; Gameplay-FPS unter D3D12 sind nicht belegt. Bisherige Spielbarkeitsangaben und Screenshots beziehen sich auf Vulkan.",
    },
    "quake2-d3d12-indirect-bias-20261029": {
      title: "DirectX 12: indirekte Zeichenbefehle und Schatten-Depth-Bias",
      summary: "Der Entwicklungsbuild vom 29. Oktober unterstützt gezählte indirekte Zeichenbefehle und gebrochenen Depth Bias für Quake II. Alle 39 D3D12-Unit-Tests und die vollständigen GPU-Prüfungen bestehen. Der Spieltest erreicht nun MissingAttachment bei der Tiefendekomprimierung. Menü, automatische Spielsequenz und FPS sind unter DirectX 12 noch nicht bestätigt. Bisherige Spielbarkeitsangaben und Screenshots gelten für Vulkan.",
    },
    "astro-bot-rgb-mask-performance-20261024": {
      "title": "Exakte Alpha-Erhaltung beschleunigt einen HDR-Durchlauf",
      "summary": "Ein RGBA16F-Durchlauf mit reinen RGB-Schreibzugriffen auf NVIDIA sinkt im isolierten Replay von 161,45 auf 3,59 ms. Ganzzahlige GPU-Sicherung und Wiederherstellung erhalten alle Alpha-Bits; Effekte und Auflösung bleiben erhalten. Alle 267 Vulkan-Tests und sämtliche 16-Bit-Alpha-Werte bestehen die Prüfung. Vergleich des Titelbildschirms im selben Prozess: 11,55 FPS zuvor, 12,20–12,35 FPS mit Optimierung. Im neu gebauten Runner standardmäßig aktiv. Ein vergleichbarer Gameplay-Test steht noch aus; dies sind keine Gameplay-FPS."
    },
    "astro-bot-texture-min-lod-20261024": {
      "title": "Textur-Streaming-Korrektur behebt Fehler im Eröffnungsfilm",
      "summary": "Image MIN_LOD verhindert nun das Abtasten noch nicht geladener Texturstufen. Farbrauschen auf Paneelen und übermäßiges Regenbogenleuchten verschwinden in wiederholten Eröffnungsszenen; der Projektbetreuer bestätigt die korrigierte Anfangsgrafik. Alle 266 Vulkan-Tests und acht native GPU-Fälle bestehen. Neue Vorher-/Nachher-Bilder dokumentieren den Entwicklungsbuild. Eröffnungsfilm: 327 Frames / 30,0001754 s = 10,90 FPS. Früheres Gameplay: 6,97 FPS in einer anderen Szene/Version; kein direkter Beschleunigungsvergleich. RTX 3070 Ti, Vulkan, 1080p-Ausgabe, spielgesteuerter 4K-Scanout. Entwicklungsbuild.",
      "imageAlt": "ASTRO BOT: Schiffsinneres nach der Texturkorrektur mit sauberen Paneelen und Roboteroberflächen"
    },
    "astro-bot-compute-loops-20261024": {
      "title": "Abbruch der Partikelschleife im isolierten Test reproduziert",
      "summary": "Eine rekonstruierte Vulkan-Arbeitslast bricht mit dem Limit von 65.536 Blöcken nach 2.340 von 4.000 Partikel-Iterationen ab. Höhere endliche Limits liefern vollständige, bytegleiche Ergebnisse. Das normale Compute-Limit beträgt nun 1.048.576 Blockbesuche mit ausdrücklicher Fehlermeldung bei Überschreitung; GPU-Tests prüfen auch eine umfangreiche Schleife mit 5.550 Iterationen. Die Zwischenversion zeigt weiterhin Farb- und Materialfehler. Der Gameplay-Test der endgültigen Version steht aus; neue Gameplay-FPS oder eine vollständige Grafikkorrektur werden nicht behauptet.",
      "imageAlt": "ASTRO BOT in einer Zwischenversion: Roboter, verrauschte Flächen und übermäßiges farbiges Leuchten"
    },
    "astro-bot-graphics-20261024": {
      "title": "Steuerung bestätigt: Grafikfixes und zwei neue Aufnahmen",
      "summary": "RG16F-DCC-Löschwerte und korrigierte Cache-Zuständigkeit erhalten vorbereitete Texturen. Der Betreuer meldet korrigierte Grafik nach dem Neustart. Das neue Intro erreicht 8,87 FPS über 266 Frames in 30 Sekunden; die früheren 6,97 FPS stammen aus einer anderen Spielszene. Native GPU-Prüfungen und 64 Überschreibkonfigurationen bestehen. Die geprüften Intro-Frames melden keine Fehler oder unaufgelösten Ressourcen; die erneute Prüfung der Absturzstelle steht aus. Eine spätere Aufnahme der Zwischensequenz zeigt weiterhin fleckige Oberflächen und Farbartefakte; die Grafik ist noch nicht vollständig korrigiert.",
      "imageAlt": "ASTRO BOT-Weltraumintro mit Planet und Asteroiden nach den Grafikfixes"
    },
    "gothic-ii-vulkan-20261215": {
      "title": "Gothic II startet mit Vulkan und zeigt das Intro in Farbe",
      "summary": "Beide Logos und das Intro eines neuen Spiels laufen ohne das verkleinerte Doppelbild oben links. Im ersten Gespräch mit Xardas erscheint nur Text auf dunklem Hintergrund. Die 3D-Szene fehlt. Das Gameplay ist noch ungeprüft.",
      "imageAlt": "Eine Gruppe am Lagerfeuer unter einem großen Felsen im Intro"
    },
    "record-of-lodoss-war-vulkan-20261213": {
      "title": "Nach der Audiokorrektur startet das Spiel mit Vulkan bis ins Labyrinth",
      "summary": "Titelbildschirm, Spielstart und Bewegung von Deedlit im ersten Gebiet wurden geprüft. Erstes Vulkan-Bild · 1,46–1,92 s · 8/8. Laut Projektleiter lässt sich das Spiel abschließen. Der Test mit der Entwicklungsversion nach 0.3.7 umfasste das erste Gebiet.",
      "imageAlt": "Deedlit im ersten Gebiet mit Lebensleiste und Minikarte"
    },
    "severed-steel-vulkan-20261213": {
      "title": "Fast doppelte Bildrate im Sprungtutorial mit Vulkan",
      "summary": "Der Mittelwert stieg von 11,00 auf 21,55 FPS. Über eine Minute lagen die Fünfsekundenmittel zwischen 20,4 und 22,0 FPS. Der Test umfasste eine Szene mit fester Kamera und -noraytracing. Die Änderungen kamen nach 0.3.7 in den main-Zweig.",
      "imageAlt": "Sprungtutorial in Severed Steel mit blauem Leuchtstreifen an der Kletterwand"
    },
    "raiden-iv-release-20261212": {
      "title": "Raiden IV · Vulkan · 0.3.7",
      "summary": "Raiden IV erreichte in Level 1-1 ohne Limit über 1.800 Bilder im Mittel 127,56 FPS unter Windows bei 1080p auf einer RTX 3070 Ti. Die langsamsten 60 Bilder lagen mit 87,72 FPS unter 120 FPS."
    },
    "severed-steel-exposure-20261021": {
      "title": "Flackernde schwarze Bilder im ersten Level behoben",
      "summary": "Die GPU-Belichtungsdaten erreichen den CPU-Speicher jetzt vor dem Abschlusssignal; der Nutzer bestätigt das Ende des Flackerns. Korrigiert wurden auch das Löschen des Geschwindigkeitsbuffers, das Clipping der endgültigen Vertexposition und einschichtige Tiefen-Array-Ansichten. Letzte stationäre Messung: 261 Frames / 30,0004 s = 8,70 FPS. RTX 3070 Ti, Vulkan, Speed, vorhandene Caches, Ausgabe 1920×1080; interne Ziele bis 3264×1836. Eine Beschleunigung ist nicht belegt. Entwicklungsbuild; weitere Läufe sind pausiert. Eine vollständig korrekte Darstellung ist nicht bestätigt. Raytracing fehlt weiterhin; der lokale Parameter -noraytracing bleibt nötig. Ein erster Kandidat scheiterte an der Speicherzuweisung; 13 FPS sind noch nicht erreicht.",
      "imageAlt": "Severed Steel: Trash Compactor nach der Belichtungskorrektur, mit Ziel und Bewegungshinweis"
    },
    "severed-steel-gameplay-20261021": {
      "title": "Level erneut geladen und Bewegung geprüft",
      "summary": "Continue erreicht erneut Trash Compactor; Tastaturbewegung ist bestätigt. Sechs stationäre Zählerwerte: 9,2–10,1 FPS, Mittel 9,75. Kein Gastabsturz oder abgewiesener Dispatch im Wiederholungslauf, aber sichtbare Fehler bleiben. Das unveränderte Bild zeigt 8,3 FPS nach dem Messintervall; vollständiges Durchspielen ist ungeprüft.",
      "imageAlt": "Severed Steel: Trash Compactor mit Ziel, Bewegungshinweis und dunklen, fleckigen Grafikfehlern"
    },
    "severed-steel-menu-20261020": {
      "title": "Menüoberfläche wieder sichtbar; Start ohne Raytracing",
      "summary": "Der ursprüngliche RT-Shader scheitert mit InvalidScalarCall, gefolgt von einer Zeitüberschreitung des Render-Threads. -noraytracing in der vorhandenen ue4commandline.txt umgeht diesen Pfad lokal. Scratch-Größen aus dem Shader-Header und korrigierte Videopräsentation begleiten die Wiederherstellung von New Game und Schwierigkeitswahl. Keine vollständige RT-Unterstützung.",
      "imageAlt": "Severed Steel: Schwierigkeitswahl für New Game mit lesbaren Beschriftungen und Play-Schaltfläche"
    },
    "raiden-iv-audio-rendering-20261017": {
      "title": "Playable-Einstufung, teilweise Audiokorrektur und neuer Gameplay-Screenshot",
      "imageAlt": "Raiden-IV-Gameplay mit Spielerschiff, Gegnerformation, Geschossen und HUD; Punktestand 14000",
      "summary": "Der Projektbetreiber vergibt Playable · Completable. NGS2-Stimmen, ATRAC9-Effekte, Renderpässe und Deskriptoren wurden verbessert. Ein bewegter Abschnitt des ersten Levels erreicht 39,75 FPS über 1.193 Frames; spätere Kämpfe etwa 18–22 FPS. Hintergrundmusik bleibt fehlerhaft, vollständiges Durchspielen ungeprüft. Aufnahme direkt aus dem Renderer."
    },
    "astro-bot-storage-readbacks-20261016": {
      "title": "Weniger Speicherkopien; Titelbildschirm im Mittel bei 20.07 FPS",
      "summary": "Der Renderer vermeidet 26,125 MiB veralteter Host-Kopien pro Frame; die Warteschlangensuche spart etwa 117 wiederholte Zeigerprüfungen. Die durchgehende Messung ergibt 20.07 FPS über 2.640 Frames, mit 60-Frame-Blöcken bei 18.39–21.68. 680 HLE-Tests, 274 Vulkan-Tests und 64 native Überschreibkonfigurationen bestehen. Zwölf ungelöste Ressourcenbindungen und Grafikfehler in Filmsequenzen bleiben; die Figurensteuerung ist unbestätigt.",
      "imageAlt": "Animierter ASTRO BOT-Titelbildschirm nach Änderungen an Speicherkopien und Warteschlangensuche"
    },
    "astro-bot-resource-walks-20261016": {
      "title": "Ressourcenaufbereitung aktualisiert: durchschnittlich 17,83 FPS im Titel",
      "summary": "Direkte Verweise auf Shaderdaten, kompakte Suchschlüssel, Inhaltsprüfsummen und gespeicherte Schleifenschreibmasken reduzieren CPU-Arbeit. Das Auslassen wirkungsloser CPU-Schritte ergibt 17,85 → 17,88 FPS, ohne belastbaren Gewinn. Der abschließende Lauf über 2.640 Frames erreicht 17,83 FPS; 582 GPU/Vulkan-Tests und fünf native Prüfungen bestehen. Zwölf ungelöste Ressourcenbindungen und Grafikfehler bleiben; 20 FPS und Figurensteuerung sind nicht bestätigt.",
      "imageAlt": "Animierter ASTRO BOT-Titelbildschirm nach Änderungen an Ressourcendurchläufen und Inhaltsprüfungen"
    },
    "astro-bot-resource-costs-20261015": {
      "title": "Weniger CPU-Aufwand; Titelbildschirm mit durchschnittlich 18,05 FPS",
      "summary": "Zusammenhängende Texturlesevorgänge, kleinere temporäre Initialisierungen und Caches für statische Analysen senken den CPU-Aufwand. Die neue GPU-Abfrage erreicht im Vergleich 17,78 → 18,02 FPS; die durchgehende Messung über 2.640 Frames ergibt 18,05 FPS. 573 GPU/Vulkan-Tests und native Validierung bestanden. Zwölf ungelöste Ressourcenbindungen und Grafikfehler bleiben; die Figurensteuerung wurde nicht geprüft.",
      "imageAlt": "Animierter ASTRO BOT-Titelbildschirm mit Logo und Tastenhinweis nach der Optimierung der Ressourcenvorbereitung"
    },
    "astro-bot-uniform-scan-20261015": {
      "title": "Weniger Lesezugriffe bei der Verzweigungsanalyse",
      "summary": "AnyPS5/KytyPS5 geprüft: 49 unnötige CPU-Lesezugriffe pro Frame vermieden und Indizes der Compute-Texturinstruktionen wiederverwendet. Später Titelvergleich: 14,95 gegenüber 14,91 FPS, je 660 Frames; kein belegter Gewinn, 25 FPS nicht erreicht. 560 GPU/Vulkan-Tests und native Validierung bestehen; 12 unaufgelöste Speicherbindungen bleiben. Die getestete Spezialisierung einheitlicher Grafikverzweigungen senkte die FPS und bleibt deaktiviert.",
      "imageAlt": "ASTRO BOT-Titel beim Test der Lesezugriffe und Texturinstruktionen"
    },
    "astro-bot-entry-scalars-20261015": {
      "title": "Geprüfte skalare Lesezugriffe wiederverwenden",
      "summary": "AnyPS5 und KytyPS5 geprüft; redundante Puffervorbereitung für nachgewiesene skalare Einstiegslesevorgänge entfernt. Titel: 14,92 gegenüber 15,02 FPS, je 660 Frames; kein messbarer Gewinn, 25 FPS nicht erreicht. Rund 411 Puffervorbereitungen pro Frame vermieden. 558 GPU/Vulkan-Tests und native Grafikprüfung bestehen.",
      "imageAlt": "ASTRO BOT-Titel nach Prüfung skalarer Lesezugriffe"
    },
    "astro-bot-descriptor-semantics-20261014": {
      "title": "Skalare Lesezugriffe und geteilte Texturdeskriptoren",
      "summary": "Die AnyPS5-Analyse führte zu Korrekturen ungenutzter Skalarpufferfelder und begrenzter, aus mehreren Ladevorgängen zusammengesetzter Texturdeskriptoren. Titel: 14.97 FPS über 660 Frames. 556 GPU/Vulkan-Tests und native Prüfungen bestehen; zehn RDNA2-Fehler treten auch in der Basisversion auf. Neue Aufnahme; 25 FPS und Charaktersteuerung unbestätigt.",
      "imageAlt": "ASTRO BOT-Titel nach Deskriptorkorrekturen"
    },
    "astro-bot-draw-capture-20261014": {
      "title": "Draw-Erfassung und Cache-Vergleich",
      "summary": "Titel: 15,33 gegenüber 15,22 FPS, 660 Frames je Einstellung. Nicht wiederverwendbare Daten werden nicht mehr kopiert oder gehasht. Ein größerer Cache verbessert die FPS nicht; der Standard bleibt unverändert. 553 Tests und native Vulkan-Prüfungen bestehen. Neue Titelaufnahme; 25 FPS und Charaktersteuerung bleiben unbestätigt.",
      "imageAlt": "ASTRO BOT-Titelbild nach Optimierung der Datenerfassung"
    },
    "astro-bot-storage-layouts-20261014": {
      "title": "Texturspeicher und genaue Schleifenbudgets",
      "summary": "Titelvergleich: 14.48 gegenüber 14.26 FPS, 660 Frames je Einstellung. GPU-Layoutkonvertierung erhält Padding; nachgewiesene vollständige Schreibzugriffe vermeiden Uploads. Gemeinsame Skalaranalysen beachten genaue Instruktionsbudgets. 551 Tests und native Vulkan-Prüfungen bestehen. Neue Titelaufnahme; 25 FPS und Charaktersteuerung bleiben unbestätigt.",
      "imageAlt": "ASTRO BOT-Titelbild nach Änderungen am Texturspeicher"
    },
    "astro-bot-static-analysis-20261014": {
      "title": "Statische Shaderanalyse und schmale Texturformate",
      "summary": "Titelvergleich: 14.25 gegenüber 14.19 FPS, 660 Frames je Einstellung. Wiederverwendete Aufruf-/NGG-Analyse, günstigere Pufferabfragen und begrenzte Vulkan-Wartephasen. Geprüfte 8/16-Bit-GPU-Layouttransformationen; langsamere Storage-Uploads bleiben deaktiviert. 548 Tests bestehen. Neue Titelaufnahme; 25 FPS und Charaktersteuerung nicht bestätigt.",
      "imageAlt": "ASTRO BOT-Titelbild nach Änderungen an der statischen Shaderanalyse"
    },
    "astro-bot-scalar-merges-20261014": {
      "title": "Skalaranalyse und geordnete Fertigstellung",
      "summary": "Ausgewogener Titelvergleich: 13.79 gegenüber 13.43 FPS, 660 Frames je Einstellung. Weniger wiederholte Shaderanalyse, indizierte geänderte Puffer, eingereihte erfüllte Wartebedingungen und schnellere große Kopien. 542 GPU/Vulkan-Tests bestehen. Neue Titelaufnahme; 25 FPS nicht erreicht, Charaktersteuerung nicht bestätigt.",
      "imageAlt": "ASTRO BOT-Titelbild nach Optimierung der Skalaranalyse"
    },
    "astro-bot-bounded-recording-20261014": {
      "title": "Begrenzte Befehlsaufzeichnung und genaue Speicherprüfung",
      "summary": "Ein Aufzeichnungsbudget von 250 μs erhöhte den ausgewogenen Titelvergleich von 11.69 auf 12.43 FPS. Spätere Speicheränderungen ergaben 12.55 gegenüber 12.49 FPS: kein belegter zusätzlicher Gewinn, aber 26,125 MiB redundantes Hashing weniger pro Frame. 537 GPU/Vulkan-Tests und 64 Überschreibkonfigurationen bestehen. Neue Titelaufnahme; 25 FPS und Charaktersteuerung sind nicht bestätigt.",
      "imageAlt": "ASTRO BOT-Titelbild nach Begrenzung der Befehlsaufzeichnung"
    },
    "astro-bot-scalar-checkpoints-20261014": {
      "title": "Kleinere Registerabbilder und Uploads",
      "summary": "Registerabbilder sind bei unveränderter Abhängigkeitsverfolgung halb so groß. Skalare Uploads schreiben nur die vom Shader verwendeten Werte. 535/535 GPU/Vulkan-Tests bestehen; native Prüfungen verwenden absichtlich mit Nichtnullwerten gefüllte Puffer und prüfen wechselnde Eingaben, Schleifen, Pixel und parallele/gemeinsame Vorbereitung. 1.320 Titelbildschirm-Frames ergeben 11,62 FPS. Der ausgewogene Upload-Vergleich misst 11,79 gegenüber 11,69 FPS bei 660 Frames pro Einstellung: nur 0,9 % beobachteter Unterschied. Kein neuer Screenshot oder Steuerungstest; 25 FPS bleiben unerreicht."
    },
    "astro-bot-cpu-baselines-20261014": {
      "title": "Weniger Bildkopien auf der CPU",
      "summary": "Prüfsummen der Texel ersetzen gespeicherte Bildkopien; geprüfte Gastzugriffe vermeiden den Zwischenspeicher. Titelvergleich: 11,19 gegenüber 10,83 FPS für Prüfsummen und 11,51 gegenüber 11,36 FPS für direkte Zugriffe, je 660 Frames. Jeder Schritt spart eine CPU-Kopie von 26,125 MiB pro Frame. 32 native Konfigurationen prüfen Padding, neuere CPU-Schreibzugriffe, fehlende Prüfsummen, Abbrüche und Rückfallpfade; auch die Mip-Veröffentlichung besteht. Keine neue Aufnahme oder Bild-/Steuerungsprüfung. 25 FPS bleiben unerreicht."
    },
    "astro-bot-relative-moves-20261014": {
      "title": "Indirekte Shader-Registerzugriffe",
      "summary": "M0-indizierte Registerbewegungen berücksichtigen nun indirekte Lese- und Schreibzugriffe, Ausführungsmasken und Schleifen. 128 native GPU-Prüfungen und 534/534 GPU/Vulkan-Tests bestanden. Die aufgewärmte Titelanimation erreichte 10,85 FPS über 1.320 Frames, vergleichbar mit dem vorherigen Build. Keine neuen Zeichen- oder Dispatch-Fehler im Protokoll. Kein neuer Screenshot und keine Bild- oder Steuerungsprüfung; das Ziel von 25 FPS bleibt unerreicht."
    },
    "astro-bot-full-stores-20261014": {
      "title": "Nachgewiesene vollständige Bildüberschreibung",
      "summary": "Eine konservative Shader-Analyse vermeidet das Hochladen alter Ausgabepixel und erhält Padding, neuere CPU-Schreibvorgänge sowie die Wiederherstellung nach abgebrochener Vorbereitung. Native GPU-Prüfungen bestehen mit sofortigen und gebündelten Befehlen; 532 GPU/Vulkan-Tests bestehen. Vergleichbare Titelsequenzen: 9,45 FPS aktiviert gegenüber 9,36 deaktiviert, je 660 Frames, mit 25,38 MiB weniger Uploads pro Frame. Der erste Raster-Readback-Vergleich ergab 9,64 gegenüber 9,67 FPS, übersprang aber keinen Readback. 25 FPS sind nicht erreicht; keine neue Aufnahme oder Bestätigung der Figurensteuerung. Mit DCC-Rasterquellen unter denselben Abdeckungsprüfungen erreicht der abschließende Vergleich 10,95 gegenüber 9,68 FPS (je 660 Frames, etwa 13,1% schneller), mit einer vermiedenen Raster-Rücklesung pro Frame. Native Tests erhalten auch die DCC-Metadaten."
    },
    "astro-bot-native-layouts-20261014": {
      "title": "Native Bildtransfers: Korrektheit und FPS",
      "summary": "Native GPU-Bildtests erhalten Texel, Padding und neuere CPU-Schreibvorgänge. Exakte Pufferlesevorgänge bewahren bereits veröffentlichte Bereiche; Abschlussstapel verwenden gültige vorab kopierte Daten erneut. 259/259 Vulkan-Tests bestehen. Vergleichbare Titelphasen: 9,42 FPS mit nativen Bildtransfers gegenüber 9,55 mit dem CPU-Pfad; nach der Prefetch-Korrektur 9,50 gegenüber 9,55 FPS. Diese experimentellen Transfers bleiben standardmäßig deaktiviert. Exakte innere Pufferbereiche wurden im Messintervall nicht verwendet. 25 FPS sind nicht erreicht; kein neuer Screenshot oder Nachweis der Figurensteuerung."
    },
    "astro-bot-gds-publication-20261014": {
      "title": "GDS-Reihenfolge und erneute Messungen der Titelsequenz",
      "summary": "Verzögerte GDS-Schnappschüsse bewahren Zählerwerte über spätere Rücksetzungen hinweg; gebündelte Transfers und vollständige Bildüberschreibungen bestehen native Prüfungen. Die aufgewärmte Titelsequenz erreicht im 20-Sekunden-Basislauf 9,20–9,65 FPS. Vergleiche mit aktivierten und deaktivierten Änderungen bleiben bei etwa 9–10 FPS und belegen keine Beschleunigung. 256/256 Vulkan-Tests bestehen. Inkompatible Bildansichten verursachen weiterhin etwa 20 MiB Renderziel-Rücklesen pro Bild. Kein neuer Screenshot oder Steuerungsnachweis: Die Fensterautomation war nicht verfügbar. Das Ziel von 25–30 FPS ist nicht erreicht."
    },
    "astro-bot-performance-20261014": {
      "title": "Renderer-Optimierung: Messungen der Titel- und Gruppenszene",
      "summary": "Entwicklungsstand vom 14. Oktober: rund 9–10 FPS in der aufgewärmten Titelsequenz; 46 Bilder in 10 Sekunden (4,60 FPS) in der Gruppenszene. Gemeinsam genutzte Befehlszustände, begrenzte Ressourcenanalyse, Cache-Erholung und native GPU-Transfers senken den Aufwand. 272/272 GPU- und 256/256 Vulkan-Tests bestehen. Der letzte 2D-Storage-to-Color-Transfer besteht native Tests, wurde aber noch nicht im Spiel gemessen. Grafikfehler bleiben, die Figurensteuerung ist unbestätigt und 25–30 FPS sind nicht erreicht. Kein neuer Screenshot; das Bild stammt vom 13. Oktober."
    },
    "astro-bot-lighting-20261013": {
      "title": "Wellensynchronisierung beseitigt horizontale Beleuchtungsstreifen",
      "summary": "Skalare Verzweigungen für die gesamte Wave und konvergente LDS-Barrieren beheben die Streifen. BVH-Grenzen und opake Kindzeiger sind korrigiert; optionale PSR-v9-Snapshots schließen die erfasste Abfrage mit einem Limit von 16.384 Blöcken ab. Spätere Stichproben zeigen keine Draw-/Dispatch-Fehler, aber vier Programme wurden vor Aktivierung abgelehnt. Dunkle/fleckige Flächen bleiben; Gameplay und dauerhafter FPS-Gewinn sind nicht bestätigt.",
      "imageAlt": "ASTRO BOT Ankunftssequenz mit kleinem Fluggerät und abgestürztem Schiff; dunkle und fleckige Flächen bleiben"
    },
    "astro-bot-startup-20261013": {
      "title": "Startkorrekturen und Beseitigung der Grünverfärbung",
      "summary": "JSON-, APR-, Schrift- und Shaderkorrekturen ermöglichen die diagnostische Hub-Sequenz mit lokalen Schrift-Aliasen und deaktivierter Schallausbreitung. Die SDWA-Korrektur beseitigt starke Grünverfärbungen; bei diesem ersten Stand werden noch vier BVH-Compute-Programme abgelehnt. Figurensteuerung ist nicht bestätigt.",
      "imageAlt": "ASTRO BOT Ankunftssequenz mit kleinem Fluggerät und abgestürztem Schiff; dunkle und fleckige Flächen bleiben"
    },
    "yotei-renderer-followup-20261013": {
      "title": "Gemeinsame Renderer-Verbesserungen und vollständige Compute-Wiederholungen",
      "summary": "Entwicklungsbuild vom 13. Oktober: Baum und Einstellungen liefern 38 Bilder in 30,001 Sekunden (1,27 FPS). Änderungen reduzieren wiederholte Vulkan-Zustandsbefehle und Kopien von Texturschichten, indexieren Shader-Metadaten, verkleinern große Snapshot-Shader und geben überschüssigen CPU-Bildspeicher frei. Native Prüfungen bestehen; zwei vollständige Compute-Wiederholungen reproduzieren alle 26 beziehungsweise 25 gebundenen Puffer bytegenau. Streifen am Baum, Beleuchtungsfehler, große Transfers und die Erstkompilierung bleiben. Ein früherer BVH-Hänger ist ungelöst: Diagnoseaufnahmen synchronisieren zusätzlich und belegen keine Behebung. Die Läufe wurden bei knappem Windows-Speicher beendet. Figurensteuerung und FPS-Zuwachs sind unbestätigt; die letzte Bildspeicheränderung wurde noch nicht im Spiel gemessen.",
      "imageAlt": ""
    },
    "goat-simulator-3-gameplay-20261013": {
      "title": "Erste Gameplay-Aufnahme auf der Farm und FPS-Messung",
      "summary": "PPSA04158 v01.000.000: Mit den vollständigen Spieldaten durchläuft der vorhandene Entwicklungsbuild das lange Laden der Welt und die Wagenfahrt. Ziege, Kompass und Goat-Castle-Aufgabe erscheinen; Tastaturbewegung ist geprüft. Median 1,8 FPS (1,7–1,8), 30 Fensterzähler-Messungen bei stillstehender Ziege über 30,011 Sekunden. RTX 3070 Ti, 1080p-Ausgabe, interne Ziele bis 3200×1800, Speed-Profil; Caches beibehalten. Szene und HUD bleiben nach dem Schließen der Pause vertikal gespiegelt; Menüübergänge wiederholen Bildbereiche. Materialfehler, nicht unterstützte 3D-Storage-Images und ungelöste Ressourcenbindungen bleiben. Audioqualität, Laden von Spielständen, Mehrspieler und Durchspielen sind ungeprüft.",
      "imageAlt": "Steuerbare Farmszene in Goat Simulator 3 mit kopfüber dargestellter Ziege, Kompass und Aufgabe"
    },
    "minecraft-legends-gameplay-20261013": {
      "title": "Kampagnendatenbank repariert und erstes Gameplay aufgenommen",
      "summary": "Echte rename-Operationen ersetzen die Nicht-unterstützt-Fehler und ermöglichen LevelDB das Anlegen der CURRENT-Datei. Alle 653 HLE-Tests bestehen. Der erneute Lauf erreicht das steuerbare Tutorial; schwere Grafik- und Textfehler bleiben. Entwicklungsbuild, kein Nachweis eines vollständigen Durchspielens.",
      "imageAlt": "Minecraft-Legends-Tutorial mit berittenem Helden, Lebensherzen, falschen Farben und schwarzen Bereichen"
    },
    "police-simulator-career-20261012": {
      "title": "Karriere und Bezirksauswahl erreicht",
      "summary": "PPSA05831 v01.000.000: Start, New Career und Bezirksbestätigung funktionieren. Hellgrüne Bildfehler überdecken den Menühintergrund; gespiegelte Oberfläche und rekursive Bildkopien behindern die Schichtauswahl. Straßenspiel wurde nicht verifiziert.",
      "imageAlt": "Police-Simulator-Hauptmenü mit stark fehlerhaftem grünem Hintergrund"
    },
    "monster-boy-gameplay-20261012": {
      "title": "Erster steuerbarer Level erreicht",
      "summary": "PPSA02787 v01.000.004: Nach Korrekturen an NGS2-Portabfragen, kurzen Tastendrücken und Speicherdiensten speichert New Game und lädt den ersten Level. Bewegung wurde geprüft; große schwarze Polygone bleiben sichtbar.",
      "imageAlt": "Erster Monster-Boy-Level mit HUD, Figur, Hütte und schwarzen Polygonfehlern"
    },
    "oxide-room-104-startup-20261011": {
      "title": "Der Speicherhinweis erscheint; spätere Grafikarbeit scheitert an Shadern und Queue.",
      "summary": "PPSA07653 v01.000.000: Zwei Starts passieren das Linken. Cross-Automatik führt zu schwarzem Bild mit FLAT-, IMAGE_BVH_INTERSECT_RAY-, InvalidScalarCall- und DMA_DATA-Fehlern. Die Tastatur-Wiederholung zeigt den Speicherhinweis. Gameplay ungeprüft.",
      "imageAlt": "Oxide Room 104 mit Speicherhinweis, weißem Symbol und Cross-OK-Aufforderung vor dunkelrotem Hintergrund"
    },
    "medieval-dynasty-startup-20261011": {
      "title": "Das Hauptmenü erscheint, aber Bild und Text stehen auf dem Kopf.",
      "summary": "PPSA07933 v01.413.001: Der Runner erreicht das Hauptmenü. Hintergrund, Logo und Optionen sind vertikal gespiegelt. Automatisches Cross öffnet während dieser Prüfung kein Level; Gameplay bleibt ungeprüft.",
      "imageAlt": "Medieval Dynasty mit vertikal gespiegeltem Winterdorf, Logo und Menütext"
    },
    "charons-staircase-startup-20261011": {
      "title": "Die illustrierte Einführung führt zur Waldstraße.",
      "summary": "PPSA06603 v01.000.000: Der Runner erreicht die erste 3D-Waldstraße. Ein Übergangsframe dauert 32,342 s, davon 26,810 s für Grafik-Pipeline-Cache-Misses. Die Szene erscheint; Steuerung und Spielbarkeit sind ungeprüft.",
      "imageAlt": "Erste Waldstraße in Charon's Staircase mit dunklen Bäumen, hellem Licht und Lens Flare"
    },
    "pac-man-world-re-pac-startup-20261011": {
      "title": "Introfilm und Titelbildschirm erreicht; Filmfarben fehlerhaft.",
      "summary": "PPSA06399 v01.000.002: Der vorhandene Runner initialisiert Unity und erreicht nach dem Introfilm den Titelbildschirm und die Nutzungsbedingungen. Die Filmfarben sind stark verfälscht. Automatische Cross-Eingaben wechseln zwischen Startbildschirmen; Gameplay ist ungeprüft.",
      "imageAlt": "PAC-MAN WORLD Re-PAC mit Titellogo und Cross-Aufforderung vor dunklem Inselhintergrund"
    },
    "keywe-pthread-audio3d": {
      "title": "Thread-Abbruchzustand und Audio3d-Importe ermöglichen den Start",
      "summary": "Implementiert wurden der Abbruchzustand pro Thread mit Rückgabe des alten Werts und Argumentprüfung sowie sieben Audio3d-APIs mit eigenen PCM-Warteschlangen, Position/Lautstärke und gleichzeitiger Stereo-Mischung. Alle 635 HLE-Tests bestehen. Die Slot-Auswahl wird erreicht; der anschließende schwarze Bildschirm bleibt offen. Vollständiges räumliches Audio und Gameplay sind nicht bestätigt. Entwicklungsbuild.",
      "imageAlt": "KeyWe SAVE SLOT mit drei leeren Feldern und Select/Delete-Hinweisen vor schwarzem Hintergrund"
    },
    "super-woden-gp-pthread-cleanup": {
      "title": "Thread-Aufräumhandler ermöglichen den Unity-Start",
      "summary": "__pthread_cleanup_push_imp und __pthread_cleanup_pop_imp sind mit einer eigenen LIFO-Liste je Gastthread im Speicher des Aufrufers implementiert. Pop entfernt den Eintrag vor dem Callback; pthread_exit führt verbleibende Handler vor TLS-Destruktoren aus. Alle 627 HLE-Tests bestehen. Ein dritter Start erreicht das Kartenmenü mit automatischen Cross/Down-Eingaben. Die Aufnahme zeigt 71,8 FPS, doch gespiegelte Beschriftungen und falsche Flaggenfarben bleiben. Rennen sind ungetestet. Entwicklungsversion.",
      "imageAlt": "Super-Woden-GP-Kartenmenü nach der Startkorrektur mit weiterhin gespiegelten Beschriftungen"
    },
    "arcade-spirits-pthread-semaphores": {
      "title": "Zählende pthread-Semaphoren ermöglichen Start und Einführung",
      "summary": "scePthreadSemInit, Wait, Trywait, Post und Destroy sind über den gemeinsamen Semaphorspeicher implementiert. Warten parkt den Thread und verbraucht Tokens; Post reserviert ein Token vor dem Aufwecken. Leeres Polling, Überlauf, veraltete Handles und das Löschen belegter Semaphoren melden Fehler. Alle 625 HLE-Tests bestehen. Der neu gebaute, signierte Runner erreicht das Menü mit einem Median von 252,9 FPS aus 30 Werten; automatische Cross-Eingaben öffnen im Wiederholungslauf das Einführungsvideo mit lesbaren Untertiteln. Manuelle Steuerung, Gameplay und Audioqualität bleiben ungeprüft. Entwicklungsversion.",
      "imageAlt": "Einführungsvideo zur Fist of Discomfort 2 Pro Tour in Arcade Spirits mit lesbaren Untertiteln; Fensterzähler bei 200,3 FPS"
    },
    "arkanoid-fiber-startup": {
      "title": "Fiber-Startfehler behoben und große Menüatlanten wiederhergestellt",
      "summary": "sceFiberGetInfo, sceFiberRename, prozessinternes pthread_mutexattr_setpshared und echtes fsync sind implementiert; sceKernelFsync nutzt dieselbe Dateioperation. Eigene Firmware-Stacks verhindern Überläufe; synchronisierte Migration setzt pausierte Ladeaufgaben auf einem anderen Thread fort. Eine separate Upload-Grenze von 512 MiB für Sampled Images erlaubt die 16K-BC7-Menüatlanten, ohne Framebuffer-Grenzen anzuheben. Alle 623 HLE- und 244 Vulkan-Tests bestehen; der neu gebaute, signierte Runner erreicht bei wiederholten Starts Titelbildschirm und Modusmenü. Menümedian: 45,6 FPS aus 30 Werten. Gameplay bleibt ungeprüft; getestet wurde eine Entwicklungsversion.",
      "imageAlt": "Wiederhergestellte Titelgrafik von Arkanoid: Eternal Battle mit START-Aufforderung; Fensterzähler bei 138,0 FPS"
    },
    "raiden-iv-startup-depth": {
      "title": "Start behoben; Tiefenlöschungen stellen den ersten Level wieder her",
      "summary": "Der Loader unterscheidet nun Bibliotheksversionsmetadaten von dynamischen Tabellen und liest kein fehlendes 39-Byte-Segment mehr. NGS2-Datei- und Rackabfragen sowie der Schriftcache sind implementiert; gepackte 16-Bit-Texturen erhalten die richtige Kanalreihenfolge. Vollständige Löschungen der rohen Tiefenebene werden an Vulkan weitergegeben und beheben den schwarzen Level. Der abschließende Lauf mit automatischer Eingabe erreicht den ersten Level mit sichtbaren Schüssen und Gegnern. Alle 921 Loader-, HLE- und Vulkan-Tests sowie zwei native GPU-Löschtests bestehen. Entwicklungsbuild: ATRAC9-Samplerwiedergabe, Abbruch laufender Threads und vollständige Spielbarkeit bleiben unvollständig.",
      "imageAlt": "Erster Level von Raiden IV mit schießendem Spielerschiff, Gegnern, Gelände und HUD; 4090 Punkte"
    },
    "dead-cells-level-menu-audio": {
      "title": "Szenen-Blending und Audio des benutzerdefinierten Samplers korrigiert",
      "summary": "Ein Kopierpfad ignorierte Blending und ersetzte die beleuchtete Szene durch ein schwarzes Emissionsbild. Die Beschränkung auf ersetzendes Blending stellt Level und Spielfigur wieder her. Das benutzerdefinierte NGS2-Rack (0x4001) übernimmt nun Format, Blöcke und Tonhöhe; der Menümix erreicht statt Stille eine Spitze von etwa 0,12 des Vollpegels. Eine Hörprüfung steht aus. Sieben Zählerwerte im Startraum liegen bei 59,2–68,1 FPS; Kampf, Fortschritt und Spielstände wurden nicht getestet.",
      "imageAlt": "Dead Cells im Gefangenenquartier mit beleuchtetem Raum, Spielfigur, Tutorial-Hinweis und HUD"
    },
    "dead-cells-ngs2-link": {
      "title": "NGS2-Audiofunktionen lassen Dead Cells linken und ins Spiel starten",
      "summary": "Der Entwicklungsbuild vom 11. Oktober implementiert acht libSceNgs2-Funktionen, die Dead Cells zum Linken braucht: das Anlegen von Audiosystem und Racks in einem Puffer des Spiels sowie die 3D-Audio-Geometriefunktionen — Hörerbasis, Entfernungsabfall, Kegel, Doppler und Lautsprecherpanning. Jeder beobachtete Aufruf ist erfolgreich. Das Hauptmenü wird korrekt gezeichnet, der Fensterzähler zeigt 71–72 FPS; im Spiel erscheinen HUD und Tutorial-Hinweis, Level und Spielfigur sind aber dunkel. Das Hauptmenü ist stumm, das Spielgeschehen hörbar.",
      "imageAlt": "Hauptmenü von Dead Cells mit dem Titelbild des Clean Cut Update"
    },
    "sarah-bounded-vertex-uploads": {
      "title": "Belegte Vertex-Bereiche vermeiden übergroße Sprite-Uploads",
      "summary": "Der Entwicklungsbuild vom 10. Oktober lädt nachweislich benötigte Vertex-Bereiche statt übergroßer Sprite-Puffer. Die Uploads sinken pro Anfangsbild von rund 78 auf 4,9 MiB. Bewegung, Springen und der nächste Plattformabschnitt wurden geprüft; der frühere Abschlussbericht bleibt bestehen. Anfang, 60 Sekunden: Median 198.25 FPS, Bereich 187.8–203.2. Nach dem Aufwachen: 197.25 FPS; nächste Plattformszene: 144.35 FPS (je 30 Sekunden). Dies sind Stichproben des Fensterzählers auf einer RTX 3070 Ti mit 1080p-Ausgabe und Ton, keine Mindestleistung für das gesamte Spiel.",
      "imageAlt": "Dreaming Sarah im ersten Waldabschnitt nach begrenzten Vertex-Uploads"
    },
    "subnautica-acm-convolution": {
      "title": "ACM-Hall behebt verzögerten und beschädigten Ton",
      "summary": "ACM berechnet jetzt den Faltungshall und weist das Warten auf einen ungültigen ersten Auftrag zurück. Zuvor mischte FMOD unbeschriebene Ausgabedaten ein: Knacken, NaNs und lange Stille folgten. Zwei neue Starts liefern nach 11–13 Sekunden gültiges PCM; der Projektbetreuer bestätigt klaren Ton. Die frühere Options-Erklärung ist zurückgenommen. Alle 606 HLE-Tests bestehen. Kurze Aussetzer, Grafikfehler und das 30-FPS-Ziel bleiben offen.",
      "imageAlt": "Subnautica-Menü beim ACM-Audiotest"
    },
    "asterix-msaa-depth-passes": {
      "title": "MSAA-Tiefen- und Stencil-Korrektur beschleunigt den ersten Wald",
      "summary": "Der Entwicklungsbuild vom 9. Oktober erhält die Samplezahl in reinen Tiefen-/Stencil-Pässen, stellt Masken wieder her und entfernt vier versehentliche Vollbild-Rücklesevorgänge pro Frame. Im stehenden Anfangsbild steigt der Median des FPS-Fensterzählers von 46,45 auf 162,20: je 30 Sekunden, RTX 3070 Ti, 1080p-Ausgabe. Bewegung und die erste Begegnung mit Römern wurden erneut geprüft. Alle 233 Vulkan-Tests und nativen 2×/4×-Prüfungen bestehen. Dies ist eine allgemeine Renderer-Korrektur nach 0.3.4, keine Mindestleistung für alle Level und kein neuer vollständiger Durchlauf.",
      "imageAlt": "Asterix im ersten Wald mit grünen HUD-Anzeigen nach der MSAA-Tiefen-/Stencil-Korrektur"
    },
    "quake2-raw-pcm-audio": {
      "title": "Native PCM-Blöcke stellen den Ton in Quake II wieder her",
      "summary": "Der Entwicklungsstand vom 9. Oktober verarbeitet Stereo-PCM-Blöcke, kompakte Wiedergabebefehle und das NGS2-Quantum mit 256 Samples. Eine zehnsekündige Aufnahme der Demosequenz enthält nun Ton statt völliger Stille, ohne vollständig stille 10-ms-Blöcke. Routing und Effekte sind noch unvollständig. Kein neuer Durchlauf oder FPS-Benchmark; alle 602 HLE-Tests bestehen.",
      "imageAlt": "Quake-II-Demosequenz beim PCM-Audiotest"
    },
    "subnautica-audio-clock": {
      "title": "Audiotakt korrigiert; Menüton und FPS geprüft",
      "summary": "Subnautica gab bereits vor der Änderung nach Bestätigung des Titelbildschirms Ton aus. Die Uhr einer Warteschlange mit nur einem Quantum verliert nun keine Zeitbruchteile mehr. Separate 30-Sekunden-Menüproben zeigen 14,4 FPS mit Ton, 14,9 ohne Ausgabe und 15,2 nach der Korrektur; die UI-Zähler belegen keinen kontrollierten Geschwindigkeitsgewinn. Kurze Aussetzer bleiben in längeren Aufnahmen.",
      "imageAlt": "Subnautica-Menü beim erneuten Audiotest"
    },
    "asterix-watched-video-buffers": {
      "title": "Intro läuft auch bei erneut verwendeten Videopuffern",
      "summary": "Die Entwicklungskorrektur vom 9. Oktober stellt den Start mit aktivierter GPU-Seitenverfolgung wieder her. FFmpeg schrieb zuvor direkt in nach dem Textur-Upload schreibgeschützte Gastseiten; die Wiedergabe blieb beim dritten Bild stehen. Video und Audio nutzen nun den vorhandenen Host-Puffer und veröffentlichen Änderungen über die Gast-Speicherverwaltung. Der erneute Test passiert das Intro und erreicht das Spiel. Alle 597 HLE-Tests bestehen. Die Korrektur ist neuer als 0.3.4; der zuvor bestätigte Durchspielstatus bleibt erhalten.",
      "imageAlt": "Asterix-Spielszene nach der Korrektur der überwachten Videopuffer"
    },
    "jets-independent-audio-streams": {
      "title": "Getrennte Musik- und Effektstreams; Audio erneut geprüft",
      "summary": "In einer 20-sekündigen Loopback-Aufnahme des Missionsmenüs sank der Anteil stiller 10-ms-Blöcke von 92,25 % mit 0.3.4 auf null. Zwei aktive Kampfintervalle von jeweils 13 Sekunden enthielten ebenfalls keine solchen Blöcke. Die vollständigen Aufnahmen enthalten Stille bei Übergängen und nach dem Tod. Getrennte Streams ersetzen Gerätewechsel; die Wiederherstellung hält die PCM-Reihenfolge im aktiven Ring ein. Alle 596 HLE-Tests bestanden. Die Korrektur entstand nach 0.3.4; kein erneuter vollständiger Durchlauf oder kontrollierter FPS-Vergleich.",
      "imageAlt": "Kampf auf Pirate Base beim Audiotest vom 9. Oktober"
    },
    "jurassic-font-atlas-startup": {
      "title": "Schriftatlas-Startfehler behoben; erster Level erreicht",
      "summary": "Entwicklungscommit a3d371e behebt den durch Font HLE eingeführten Startfehler. Beim Aufbau des ImGui-Atlas forderte die Sammlung U+007F an. Die Ablehnung dieses fehlenden Zeichens löste die CalcGlyphInfo-Assertion aus und beendete CarbonMainThread; die übrigen Threads warteten weiter auf ausstehende AGC-Befehle. Fehlende Zeichen verwenden nun die .notdef-Glyphe der Schrift. Beide erneuten Starts passierten die Fehlerstelle; der erste Level wurde gerendert und die Kartenansicht reagierte auf die Tastatur. Alle 569 HLE-Tests bestanden, einschließlich Metrik- und Renderingprüfungen für den vollständigen Latin-1-Bereich. Dieser Eintrag dokumentiert den erneuten Start- und Erstleveltest.",
      "imageAlt": "Erster Level von Jurassic Park am Parktor nach der Behebung des Schriftatlas-Startfehlers, von PS5PCEM gerendert"
    },
    "yotei-cache-memory": {
      "title": "Kosten nach dem Baum und weniger Cache-Speicher",
      "summary": "Der Test erreicht die 3D-Zwischensequenz nach dem Baum; Beleuchtung und Figurenoberflächen bleiben fehlerhaft. Am Baum sind es weiterhin 1,231 FPS, später zwei Bilder in 30 Sekunden (0,067 FPS). Ein Übergangsbild benötigt 198 Sekunden, davon 177 für die Pipeline-Erstellung. Weitere Bilder laden 1,4–2,6 GiB Texturen erneut. Shader-Varianten teilen nun kanonische Programmdaten; große Windows-Treiber-Cache-Snapshots verwenden eine temporäre Dateizuordnung. Ein isolierter 256-MiB-Test spart etwa 256 MiB zusätzlichen privaten Speicher bei identischen Dateien. Alle 21 Cache-Tests und drei Vulkan-Prüfungen bestehen. Neue Spiel-FPS für diese Änderungen und Figurensteuerung sind nicht bestätigt.",
      "imageAlt": "Pausenanzeige über der unvollständigen Szene nach dem Baum"
    },
    "yotei-color-export-routing": {
      "title": "Farbkanalmasken und Zuordnung der Renderziele",
      "summary": "Der Renderer berücksichtigt nun Shader-Kanalmasken und ordnet kompakte Farbausgaben den richtigen Renderzielen zu, auch bei Lücken zwischen den Slots. Sechs native Vulkan-Prüfungen bestehen: erhaltene Pixel, verschiedene Packformate und Pipeline-Wiederverwendung nach Maskenwechsel. Blending aktiver gepackter UNORM-Ziele bleibt nicht unterstützt. Compiler-Versuche zeigen keinen nützlichen Geschwindigkeitsgewinn und wurden nicht im Spiel aktiviert. Der Test misst 1,231 FPS am Baum und erreicht die fehlerhafte Zwischensequenz danach; Figurensteuerung bleibt unbestätigt.",
      "imageAlt": ""
    },
    "yotei-runtime-image-tables": {
      "title": "Texturtabellen zur Laufzeit und wieder gespeicherter Cache",
      "summary": "Kleine indirekte Texturtabellen halten Deskriptoradressen jetzt in Laufzeitdaten. Verschobene Texturen und andere Hash-Kollisionen allein erfordern keine neue Pipeline. Ein GPU-Test prüft drei korrekte Durchläufe mit einer Kompilierung; neun Vulkan-Prüfungen bestehen. Nach dem Entfernen überflüssiger Test-Cache-Kopien speichert der laufende Prozess wieder auf die Festplatte. Speicherfehler werden gemeldet und erneut versucht, der alte Cache bleibt erhalten. Mehr Spiel-FPS und Figurensteuerung sind nicht bestätigt; Baumstreifen, Beleuchtung und das Mischen gepackter Farben bleiben offen. Die Wiederholung zeigt 37 Bilder in 30,049 Sekunden auf Medium (1,231 FPS), entsprechend der vorigen Messung am Baum.",
      "imageAlt": "Schwierigkeitsmenü Medium mit Laufzeit-Texturtabellen; helle Baumstreifen bleiben"
    },
    "yotei-selected-flat-reads": {
      "title": "Weniger Speicherzugriffe und Compilerkosten",
      "summary": "FLAT-Lesezugriffe wählen zuerst den passenden Puffer; Überlappungen, unausgerichtete Adressen und Fehlerberichte bleiben erhalten. Im kontrollierten Shader-Test sinkt die Kompilierung von 46,55 auf 39,36 Sekunden und der private Spitzenspeicher von 3,96 auf 3,37 GB. Die langsamere Schleifenvariante wurde verworfen. Vulkan-Prüfungen bestehen. Das sind keine Spiel-FPS; Baumstreifen, unvollständige Grafik und unbestätigte Figurensteuerung bleiben. Der installierte Runner zeigt am Baum 37 Bilder in 30,046 Sekunden (1,231 FPS); kein Bildratengewinn ist belegt.",
      "imageAlt": "Baum bei der Schwierigkeitsauswahl; helle vertikale Streifen bleiben"
    },
    "yotei-compiler-memory-audit": {
      "title": "Erstkompilierung und Speicherbedarf",
      "summary": "Die Prüfung aktiver Threads bestätigt eine Treiberkompilierung beim Stillstand nach dem Baum. Das ursprüngliche Compute-Modul benötigt im isolierten Test 59,47 Sekunden und bis zu 7,40 GB privaten Speicher. Mit dem gespeicherten Cache-Eintrag dauert es 14 ms; der alte Cache wurde vor dem nächsten Spieltest gesichert. Die Offline-Optimierung von SPIR-V bringt hier keinen wesentlichen Vorteil. Dies sind Compilermessungen, keine Spiel-FPS. Streifen am Baum, unvollständige spätere Szenen und die unbestätigte Figurensteuerung bleiben offen.",
      "imageAlt": ""
    },
    "yotei-compact-shader-analysis": {
      "title": "Weniger Shader-Cache-Speicher; 1,26 FPS am Baum",
      "summary": "Nicht verwendete Diagnose-IR wird bei der Ausführung des dekodierten Befehlsstroms freigegeben. Am Baum belegen die zusätzlichen Arrays von 648 Shader-Analysen null Bytes; Originalcode und dekodierte Befehle bleiben erhalten. Der Lauf zeigt 38 Bilder in 30,044 Sekunden (1,26 FPS), im Bereich der bisherigen Messungen. Eine reproduzierbare Beschleunigung ist nicht belegt. Fünf gezielte Tests und native Vulkan-Bild- und Materialprüfungen bestehen. Streifen am Baum bleiben; die Figurensteuerung ist unbestätigt. Lokaler Runner und PDB wurden mit Sicherung aktualisiert.",
      "imageAlt": ""
    },
    "yotei-sparse-regions-repeat": {
      "title": "Erneuter Baumtest: 1,23 FPS und Speichergrenze danach",
      "summary": "Der aktualisierte lokale Runner zeigt am Baum 37 Bilder in 30,043 Sekunden (1,23 FPS), ohne nachgewiesenen Gewinn gegenüber zuvor 1,26 FPS. Er erreicht eine unvollständig gerenderte 3D-Zwischensequenz mit langer Erstkompilierung und nicht unterstütztem Blending gepackter Farben. Der Diagnosewächter beendet den Test nach 1.158 Sekunden nahe der Commit-Grenze des Systems. Die Figurensteuerung bleibt unbestätigt; das Bild zeigt weiterhin Material- und Beleuchtungsfehler.",
      "imageAlt": "Unvollständige Szene nach dem Baum mit Material- und Beleuchtungsfehlern"
    },
    "yotei-sparse-material-regions": {
      "title": "Gezielte Materialindizes und kleinere Shader",
      "summary": "Der vorherige Test am Baum erreicht 1,26 FPS; lange Erstkompilierungen und die dunkle Szene danach bleiben bestehen. Die Textursuche berücksichtigt nun die möglichen maskierten Indizes statt aller Zwischenwerte. Benachbarte erfasste Speicherseiten bilden einen gemeinsam geprüften Bereich. Ein nativer Fragmentshader mit großer Tabelle wird bei gleichem Pixelresultat um 22,8 % kleiner; 12 Speichertests und 26 Samplertests bestehen die Vulkan-Validierung. Der erneute Spieltest läuft. Höhere Spiel-FPS und die Figurensteuerung sind noch nicht bestätigt.",
      "imageAlt": ""
    },
    "yotei-integer-material-flat-reads": {
      "title": "Ganzzahlige Materialindizes und geprüfte Speicherzugriffe",
      "summary": "Die erfasste Materialtabelle liefert jetzt 84 gültige 2D-Texturen statt 229 Kandidaten mit falschen Array-Bildern. Der Spieltest passiert diesen Zugriff und zeigt danach einen nicht unterstützten FLAT-Lesezugriff. Der neue geprüfte Speicherpfad besteht zehn Vulkan-Fälle; auch 26 Sampler-Fälle bestehen. Die vorherige Wiederholung am Baum misst 1,16 FPS, ohne nachgewiesene Beschleunigung. Erste Pipeline-Kompilierung und Speicherdruck verursachen weiterhin lange Pausen. Beleuchtungsfehler bleiben; die Figurensteuerung ist unbestätigt.",
      "imageAlt": ""
    },
    "yotei-checked-material-samplers": {
      "title": "Material-Sampler wiederhergestellt; starke Stillstände bleiben",
      "summary": "Der kombinierte Sampler-/Cache-Test misst 1,23 FPS am Baum und fünf Bilder in 60 Sekunden danach (0,083 FPS). Der andere Filmabschnitt belegt keine Beschleunigung. Die ursprüngliche Materialablehnung wird überwunden; ein späterer Texturzugriff bleibt nicht unterstützt. Tests für vorzeichenbehaftete Indizes und 26 Vulkan-Fälle bestehen. Streifen, unvollständige Beleuchtung und das Mischen gepackter Farben bleiben offen. Figurensteuerung wird nicht erreicht. Der Testbuild bleibt separat; der installierte Runner ist unverändert.",
      "imageAlt": "Unvollständige Figuren nach dem Baum im Materialzeiger-Test"
    },

    "yotei-material-pointer-checks": {
      "title": "Baum-Szene mit 1,30 FPS; Materialzeiger",
      "summary": "Der erneute Lauf zeigt 39 Bilder in 30 Sekunden am Baum und nur vier in 60 Sekunden in der dunklen Zwischensequenz. Beleuchtung und Figuren bleiben unvollständig; die Steuerung ist nicht bestätigt. Die Wiedergabe erfasster Shaderdaten erkennt nun 60 Texturdeskriptoren. Zehn Vulkan-Tests prüfen lückenhafte Materialtabellen und melden aktiv ausgewählte ungültige Einträge. Die Prüfung der neuen Korrektur im Spiel läuft noch.",
      "imageAlt": "Unvollständige Figuren in der dunklen Szene nach dem Baum"
    },
    "yotei-color-content-generations": {
      "title": "Erneuter Farbtest und Cache-Korrekturen",
      "summary": "Der UNORM-Kandidat misst 1,23 FPS am Baum. Eine spätere Szene zeigt während eines Stillstands ein Bild in 60 Sekunden, keinen stabilen Gameplay-Wert. Beleuchtung, Geometrie und ein Blending-Pass bleiben fehlerhaft. Weitere Cache- und Speicherkorrekturen bestehen sieben Vulkan-Gruppen und fünf Kerneltests; ihr Spielnutzen und die Figurensteuerung sind unbestätigt.",
      "imageAlt": "Dunkle Szene nach dem Baum mit ungelösten Grafikfehlern"
    },
    "yotei-color-transfer-memory": {
      "title": "Gemeinsame Farbtransfers; Baumtest mit 1,40 FPS",
      "summary": "Separate Host-Lesepuffer für Farbziele entfallen. Helligkeit und Baum zeigen jeweils 42 Bilder in 30 Sekunden: etwa 1,40 statt zuvor 1,26 FPS. Unterschiedliche Cache-Verläufe verhindern eine eindeutige Zuordnung. Streifen bleiben; der gezeichnete Film wird erreicht, die Figurensteuerung ist unbestätigt.",
      "imageAlt": "Schwierigkeitsauswahl am Baum; helle Streifen bleiben"
    },
    "yotei-illustrated-movie-compilation": {
      "title": "Gezeichneter Film erreicht; lange Compute-Kompilierung",
      "summary": "Der aktualisierte Runner erreicht nach Baum und dunkler Filmsequenz den gezeichneten Erzählfilm. Die Figurensteuerung ist noch unbestätigt. Der Baumtest bleibt bei 1,26 FPS; die Wiederverwendung nach reinen Lesezugriffen bringt keinen zusätzlichen nachgewiesenen FPS-Gewinn. Ein späterer Frame dauert 239,4 Sekunden, davon 234,9 für Compute-Pipelines. Die Vergrößerung des Textur-Caches fällt mit dem Szenenwechsel zusammen und belegt keine Beschleunigung. Beleuchtung, Streifen und eine fehlende Pixel-Shader-Ressource bleiben offen.",
      "imageAlt": "Gezeichneter Film nach dem Baum und der dunklen Filmsequenz; Figurensteuerung unbestätigt"
    },
    "yotei-post-tree-texture-reuse": {
      "title": "Filmsequenz nach dem Baum: Kompilierung und Texturwechsel",
      "summary": "Der kombinierte Build erreicht nach der Einrichtung eine sehr dunkle Filmsequenz. Ein kalter Frame dauert 59,3 Sekunden, davon 35,4 für die Erstellung von Grafik-Pipelines. Kleinere Caches begrenzen den Speicherverbrauch, verursachen aber mehrere GiB Textur-Uploads pro Frame. Ein separater Vulkan-Test bestätigt, dass reine Storage-Image-Lesezugriffe gespeicherte Sampled-Texturen nicht mehr ungültig machen. Gameplay-FPS und Figurensteuerung sind unbestätigt; Streifen und eine fehlende Pixel-Shader-Ressource bleiben.",
      "imageAlt": "Sehr dunkle Filmsequenz nach dem Baum; Figurensteuerung unbestätigt"
    },
    "yotei-array-layer-coherence": {
      "title": "Korrekte Array-Schichten: Baumdetails wieder sichtbar",
      "summary": "Die Verfolgung von Farbflächen ist auf ausgewählte Schichten begrenzt; benachbarte Schichten verwerfen keine GPU-Inhalte mehr. Kompatible Texturarrays aktualisieren geänderte Schichten auf der GPU. Am Baum wurden über 30 Sekunden 1,23 FPS gemessen, gegenüber 1,03 im Kontrolllauf; Animationsphase und Cache-Verlauf unterscheiden sich. Die Rinde ist sichtbar, helle Streifen bleiben. Das Laden nach der Einrichtung erreicht weiterhin das Speicherlimit; Figurensteuerung ist nicht bestätigt.",
      "imageAlt": "Baumrinde und Äste sind sichtbar, helle vertikale Streifen bleiben"
    },
    "yotei-candidate-visual-check": {
      "title": "Prüfung des Kandidaten: Baum bleibt verschmiert",
      "summary": "Der dritte Lauf misst 1,30 FPS am Baum mit anderen Cache-Budgets, zeigt aber stärkeres Verschmieren. Das Wiederherstellen des Render-Target-Limits behebt dies nicht sichtbar. Der Nutzer beendet den Lauf während der Szenenvorbereitung; Spielgeschehen nach der Zwischensequenz ist nicht bestätigt. Kein verifizierter FPS-Gewinn; der installierte Runner bleibt bis zu einem sauberen Bildvergleich unverändert.",
      "imageAlt": "Prüfung des Kandidaten: Baum bleibt verschmiert"
    },
    "yotei-post-tree-dynamic-state": {
      "title": "Messungen am Baum und Wiederverwendung von Grafik-Pipelines",
      "summary": "Vor der Änderung ergeben Messintervalle am Baum 0,83–0,97 FPS. Zwei Versuche, weiterzukommen, werden nahe dem Windows-Commit-Limit gezielt beendet. Dynamischer Tiefenversatz und Stencil-Referenzwerte entfernen 61 redundante Varianten aus einer Aufnahme von 1.007 Pipelines; GPU-Prüfungen bestehen. Ein FPS-Gewinn im Gameplay ist damit nicht gemessen; die hellen Streifen bleiben.",
      "imageAlt": "Baum bei der Schwierigkeitsauswahl mit weiterhin sichtbaren hellen vertikalen Streifen"
    },
    "little-nightmares-saves-performance": {
      "title": "Speichern und Laden geprüft; 3,73–4,46 FPS im Spiel",
      "summary": "Schreibvorgänge und Dateigrößenänderungen speichern nun echte Daten; Fortsetzen lädt nach einem Neustart den ersten Raum. HTILE, gebündelte GPU-Rücklesevorgänge und vier Kopier-Threads ergeben 4,46 FPS am Koffer und 3,73 FPS nach Bewegung in zwei Messungen von je 30 Sekunden. Die installierte Datei entspricht dem gemessenen Build. 5 FPS, korrekte Materialien und ein zuverlässiger Start bleiben offen; Shader-Lücken und sporadische Speicherfehler sind dokumentiert.",
      "imageAlt": "Six am Koffer im ersten Raum; dunkle Beleuchtung und fehlerhafte reflektierende Materialien bleiben"
    },
    "little-nightmares-gameplay": {
      "title": "Spielszene erreicht: 2,16 FPS gemessen",
      "summary": "Native Compute-Ringe beheben den reproduzierbaren Stopp nach 510 Bildern. Verzögerte Rückschreibung führt danach beim Spielstart zu einem MallocBinned3-Fehler; ein neuer Lauf mit sofortiger Rückschreibung erreicht steuerbares Gameplay und 3.540 Bilder vor dem manuellen Testende. Zwei 30-Sekunden-Messungen liefern je 65 Bilder: zusammen 2,16 FPS. Das Spielprofil wählt sofortige Rückschreibung automatisch. Grafikfehler und leere Speicherdateien bleiben.",
      "imageAlt": "Six mit Feuerzeug im ersten Raum; Materialien und Beleuchtung sind noch fehlerhaft"
    },
    "little-nightmares-startup": {
      "title": "Titelbildschirm nach Start- und Deskriptorkorrekturen wieder sichtbar",
      "summary": "Trinity- und IPMI-Importe, native Grafikereignisse und die Prüfung von Dispatch-Größen wurden ergänzt. Die BITSET-Korrektur stellt Titelbildschirm und Ersteinrichtung wieder her. Zwei Starts erreichen den Titel; Gameplay und Langzeitstabilität sind nicht geprüft. Ein Wiederholungslauf endet nach 120 Sekunden Warten auf den Render-Thread während der Ersteinrichtung; Stabilität ist nicht bestätigt.",
      "imageAlt": "Little Nightmares Enhanced Edition mit Titel und Press-X-Aufforderung in PS5PCEM"
    },
    "subnautica-performance-repeat-2": {
      "title": "Zweite Leistungsmessung nach einem Neustart",
      "summary": "Neuer Prozess, gleiche Programmdatei und gleicher Survival-Spielstand: Menü 15,50 FPS; zwei unpausierte Messungen mit ruhender Kamera über je 30 Sekunden ergeben 12,70 und 8,50 FPS, zusammen 10,60 FPS. Ausgabe 1080p, Speed, warme Caches. Kein Zehn-Sekunden-Stillstand in diesen Intervallen, aber kürzere Verzögerungen bleiben. Der vorherige Lauf ergab 9,52 FPS im Mittel. Das zeigt Schwankungen zwischen Läufen, keine neue Optimierung; 30 FPS bleiben unerreicht.",
      "imageAlt": "Verschneite Absturzstelle und Survival-HUD in Subnautica: Below Zero bei der Messung am 3. Oktober"
    },
    "subnautica-performance-repeat": {
      "title": "Erneute Leistungsmessung mit dem aktuellen Runner",
      "summary": "Wiederholung vom 3. Oktober, PPSA02457 v1.022.125: Der installierte Runner lädt den Survival-Spielstand und zeigt die verschneite Absturzstelle samt HUD. Gemessen wird der aktuelle Build nach den gemeinsamen GTA-III-Rendereränderungen; dieser Durchlauf enthält keine neuen Emulatorfixes. Hauptmenü: 14,67 FPS. Zwei unpausierte Messungen mit ruhender Kamera über je 30 Sekunden: 7,27 und 11,77 FPS; zusammen 9,52 FPS. Die erste enthält einen Stillstand von 9,998 Sekunden. Ausgabe 1080p, Speed-Preset, warme Caches. Der frühere gültige Wert war 7,93 FPS, jedoch ist dies kein kontrollierter Beschleunigungsvergleich. 30 FPS bleiben unerreicht.",
      "imageAlt": "Verschneite Absturzstelle und Survival-HUD in Subnautica: Below Zero bei der Messung am 3. Oktober"
    },
    "gta3-startup-reflections": {
      "title": "Videoabschluss und Aktualisierung grüner Reflexionen korrigiert",
      "summary": "Der tatsächliche Launcher erreicht das Menü automatisch in 139 Sekunden, wenn beide aktiven Emulator-Caches fehlen. Ausstehende Puffer- und Bildlöschvorgänge werden vor neueren Reflexionsflächen abgeschlossen; der beobachtete Grünstich und neongrüne Reflexionen verschwinden. Geprüfte aktuelle Uniform-Werte entfernen inaktive Ressourcenverweise aus Vorbereitung und SPIR-V. Die getestete Anfangsszene meldet keine Zeichen-/Dispatch-Fehler oder unaufgelösten Speicherressourcen-Bindungen. Indizierte Ressourcenprüfungen und kompakte Shader-Variantenschlüssel verringern wiederholte Vorbereitung. Eine Messung bei fester Anfangsansicht ergibt 8,27 FPS; 10 FPS sind unbestätigt. Gemeldete mitwandernde/mehrfache Schatten und ein abgewiesener Vertex-only-Aufruf bei der Initialisierung bleiben in Untersuchung.",
      "imageAlt": "GTA-III-Anfangsszene im aktualisierten installierten Emulator nach Start- und Reflexionskorrekturen"
    },
    "gta3-renderer-performance": {
      "title": "Farben, Reflexionen und Ressourcenvorbereitung korrigiert",
      "summary": "Der aktualisierte installierte Runner erreicht Give Me Liberty mit steuerbarer Spielfigur. Messungen der Startposition ergeben 8.10–8.97 FPS im Performance-Modus, mit Bloom und Motion Blur aus und Classic Lighting an. Gemeinsame Skalaranalysen, GPU-interne Texturkopien und geringerer Verwaltungsaufwand ergänzen die Grafikfixes. Der Bericht nennt Einstellungen, langsamere Messungen und Prüfgrenzen; vollständige Spielbarkeit ist nicht belegt.",
      "imageAlt": "GTA-III-Spielfigur und Fahrzeug auf der Callahan Bridge nach den Farb- und Reflexionskorrekturen"
    },
    "gta3-ngg-gameplay": {
      "title": "NGG-Exporte korrigiert; erste Mission und Bewegung bestätigt",
      "summary": "Der installierte Runner erreicht Give Me Liberty mit sichtbarer Welt, Spielfigur, Fahrzeug, HUD und Minikarte. W bewegt die Figur, D ändert ihre Richtung. Die allgemeine NGG-Korrektur stellt alle 32 Farbkorrekturebenen wieder her. Gemessen wurden 0,97 FPS; grüne Überbelichtung, fehlende Ressourcen sowie sporadische Abstürze und Zeitüberschreitungen bleiben.",
      "imageAlt": "GTA-III-Spielfigur läuft auf der Callahan Bridge zu einem Auto; HUD und starke grüne Überbelichtung sind sichtbar"
    },
    "gta3-ampr-startup": {
      "title": "AMPR-Importe aufgelöst; Richtlinienbildschirm erreicht",
      "summary": "Entwicklungsstand vom 2. Oktober, PPSA03527 v1.007: 13 fehlende AMPR-Importe sind aufgelöst. Zwei neue Prozesse erreichen den lesbaren Richtlinienbildschirm, nachdem Cross den zunächst leeren Bildschirm weitergeschaltet hat. Der Richtlinienbildschirm zeigt etwa 30 FPS. Die Gameplay-Leistung wurde nicht gemessen. Gameplay, Speicherstände und Audiokorrektheit sind ungeprüft. Shader-Diagnosen und unvollständige Warte-/Zähleremulation bleiben.",
      "imageAlt": "GTA III mit dem von PS5PCEM gerenderten Rockstar-Richtlinienbildschirm"
    },
    "gta3-pkg-extraction": {
      "title": "NAPS-Ausrichtung korrigiert; Paket vollständig extrahiert",
      "summary": "Alle 48 Dateien werden extrahiert, darunter eboot.bin, sechs Module und zwei PAK-Archive. Beide PAK-Indexprüfsummen stimmen überein; alle 21 Pakettests bestehen. Der Start wurde separat geprüft."
    },
    "subnautica-startup": {
      title: "Startabsturz auf einen falsch gelesenen Shader-Header zurückgeführt",
      summary:
        "Frühe Läufe blieben an derselben Gastadresse stehen. Unitys Shader-Leser hatte vier Byte Mesh-Daten als vorzeichenbehaftete Stringlänge genommen und einen Terminator in nicht zugeordneten Speicher geschrieben. Die Korrektur des dahinterliegenden Dateideskriptor-Verhaltens brachte den Titel über den Start hinaus.",
    },
    "subnautica-menu-missing": {
      title: "Das Menü fehlte, weil die Audio-Initialisierung hängen blieb",
      summary:
        "Der animierte Hintergrund lief schon, doch kein Menü erschien: die Plattform-Initialisierungs-Koroutine war in FMOD stehen geblieben, sodass die Dienste, auf die der Startschirm wartet, für immer leer blieben. Dies waren die letzten Messungen aus der 4K-Zeit vor dem Wechsel auf natives 1080p.",
      imageAlt:
        "Titelschirm von Subnautica: Below Zero ohne Menü, gezeichnet von PS5PCEM",
    },
    "subnautica-native-1080p": {
      title: "Native 1080p-Ausgabe und günstigere Ressourcenvorbereitung",
      summary:
        "Die Ausgabe wechselte auf natives 1920×1080, und der gemeinsame Grafikpfad hörte auf, bei Ressourcenvorbereitung und skalarer Interpretation Strukturen dekodierter Befehle herumzukopieren. Play, Options und Credits sind lesbar; Wasser- und Beleuchtungsfehler bleiben.",
      imageAlt:
        "Menü von Subnautica: Below Zero in nativem 1080p, gezeichnet von PS5PCEM",
    },
    "subnautica-menu-performance": {
      title: "Eine Reihe CPU-seitiger Einsparungen im gemeinsamen Zeichenpfad",
      summary:
        "Indexbereitstellung, Pipelinesuche, skalare Registerschnappschüsse, Warteschlangenabfragen und die Initialisierung des Arbeitsspeichers wurden jeweils günstiger, alles ohne titelspezifische Bedingung. Das Menü landete bei rund 17 FPS — weiter weit entfernt vom Ziel von 30 FPS.",
      imageAlt:
        "Menü von Subnautica: Below Zero aus dem gemessenen Entwicklungsbuild, gezeichnet von PS5PCEM",
    },
    "subnautica-new-game": {
      "title": "Neues Spiel erreicht das Startgebiet",
      "summary": "Entwicklungsbuild vom 1. Oktober, PPSA02457 v1.022.125: Der Überlebensmodus lädt die Welt, spielt die Einleitung ab und zeigt die verschneite Absturzstelle mit HUD. Die Korrekturen verhindern veraltete GPU-Rückschreibungen in CPU-Speicher, wiederholte Zugriffe auf freigegebene Puffer und das Löschen der Farbe durch Tiefenpässe. Dieser Test umfasste keinen vollständigen Durchlauf, keine Wiederherstellung von Spielständen und keine Prüfung der Audiokorrektheit.",
      "imageAlt": "Verschneites Startgebiet von Subnautica: Below Zero mit Überlebens-HUD, aufgenommen in PS5PCEM"
    },
    "subnautica-lighting-baseline": {
      "title": "Beleuchtungsprüfung: Laden bleibt instabil",
      "summary": "Drei weitere Läufe des vorherigen Builds scheiterten beim Laden oder beim Übergang in die Spielwelt, nachdem zwei frühere Läufe das Gameplay erreicht hatten. Ein Arbeitsthread kann stoppen, während Audio weiterläuft und das Fenster schwarz bleibt. Das alte Protokoll bestätigt außerdem, dass ein 1×1-Mip die 512×512-Basistex­tur fälschlich aktualisierte. Diese Fehler stehen getrennt vom erfolgreichen Lauf; stabiles Laden ist noch nicht bestätigt."
    },
    "subnautica-colour-mips": {
      "title": "Farb-Mip-Abtastung auf der GPU korrigiert",
      "summary": "Die Suche nach residenten Texturen unterscheidet jetzt Mip-Stufen und Array-Schichten. Vollständige Farbpyramiden lassen sich auf der GPU zusammensetzen. Ein RG32F-Test mit sechs Stufen prüft die Werte, eine Änderung im selben Frame und die Abtastung ohne zusätzliche Rücklesungen oder Textur-Uploads; 128 gezielte Tests bestehen. Das Spiel scheitert weiterhin beim Laden, auch synchron und mit 8192 Cache-Einträgen. Mehr FPS in der Spielwelt und das endgültige Beleuchtungsergebnis sind noch nicht bestätigt."
    },
    "subnautica-windows-stack": {
      "title": "Windows-Stackgrenzen beheben den Startabbruch bei Diagnoseausgaben",
      "summary": "Ein Minimalbeispiel endete mit 0x40010006 bei Windows-Diagnoseausgaben auf dem Firmware-Stack. Der Wechsel aktualisiert nun Windows-Stackgrenzen; Gastausstiege stellen den umgebenden HLE-Zustand wieder her. ANSI/Unicode-Ausgaben, 8 Stack- und 9 Bridge-Tests bestehen. Der installierte Build startet ohne Debugger oder TEMP-Umleitung und lädt den Spielstand. Ohne Pause wurden 7.93 FPS über 30.02 Sekunden gemessen. Kein kontrollierter Leistungsvergleich; 30 FPS, vollständige Grafiktreue und Langzeitstabilität bleiben unbestätigt.",
      "imageAlt": "Subnautica: Below Zero — Windows stack-boundary fix, 2026-10-02"
    },
    "subnautica-resource-scratch": {
      "title": "Weniger Ressourcenaufwand; Stencil-Warnung zugeordnet",
      "summary": "Große indirekte Texturtabellen belegen nicht mehr den Stack gewöhnlicher Draw-/Dispatch-Aufrufe. Die Zeigerauflösung teilt einen unveränderlichen Registerzustand und initialisiert nur den benötigten Bitmap-Bereich. 72 Tests und gezielte Vulkan-Prüfungen bestehen. Ein neuer Prozess lädt den Spielstand: 11.96 FPS über 30.01 Sekunden ohne Pause. Wetter und Aufwärmzustand verhindern einen kontrollierten Vergleich; 30 FPS sind nicht erreicht. Die verbleibende Ressourcenwarnung gehört zu einem Stencil-Durchlauf ohne Farbschreibzugriff. Vollständige Grafik- und Langzeitstabilität bleiben unbestätigt. Eine gesonderte Analyse zeigt wiederholte 4-MiB-Abbildungen unter der Speichersperre. Wiederverwendete Seitenzusagen und weniger native Abfragen senken den Median im Abbildungs-Mikrotest um 18%; ein Spielgewinn ist nicht belegt.",
      "imageAlt": "Subnautica: Below Zero — resource preparation build, 2026-10-02"
    },
    "subnautica-descriptor-unmap": {
      "title": "Wiederverwendbarer Deskriptorspeicher und sicherere Unmap-Fehler",
      "summary": "Texturdeskriptoren verwenden temporäre Arrays erneut: Der Stack sinkt von 753.720 auf 56 Byte bei unverändertem Vulkan-Batch. Ein separater Test behebt Unmap-Fehler, nach denen entfernte native Seiten noch als lesbar galten. 154 Renderer-/Indextests, 29 Speichertests und 60 Übermittlungstests bestehen, ebenso Vulkan-Prüfungen mit 4352 Texturansichten. Der erste frische Lauf lädt den Spielstand; eine unbewegte Szene erreicht ohne Pause 12,03 FPS über 30,01 Sekunden. Wetter und Aufwärmzustand erlauben keinen kontrollierten Geschwindigkeitsvergleich. Eine skalare Ressource bleibt ungeklärt. 30 FPS, zuverlässiges Laden und ein vollständiger Durchlauf sind nicht bestätigt.",
      "imageAlt": "Subnautica: Below Zero — unpaused 12.03 FPS sample, 2026-10-02"
    },
    "subnautica-read-lease": {
      "title": "Kleinerer Draw-Stack und geschützte Speicherzugriffe",
      "summary": "Wiederverwendbarer Skalarspeicher verkleinert den Stack der Zeichenfunktion von 447.424 auf 32.640 Byte. Ein weiterer Absturz beim Hashen zeigte eine Lücke zwischen Prüfung und Lesen: GPU-Kopien und Hashes halten die Speicherzuordnung jetzt bis zum Abschluss. Der Test mit paralleler Freigabe, 34 Speicher-/Puffer-/Indextests und 60 Übermittlungstests bestehen. Der erste Folgelauf lädt die gespeicherte Welt mit 8,63 FPS über 30,01 Sekunden ohne Pause. Wetter und Aufwärmzustand verhindern einen direkten Vergleich mit früheren 10,00 FPS. Eine Shader-Ressource bleibt ungeklärt; 30 FPS und Langzeitstabilität sind nicht bestätigt. Ein frischer Wiederholungslauf mit derselben Programmdatei stürzt beim Laden erneut in hash + 0xf0 ab. Der Test für geschütztes Lesen besteht, dieser beobachtete Absturz ist jedoch nicht behoben; die aufrufende Stelle wird untersucht.",
      "imageAlt": "Subnautica: Below Zero — guest read lease build, 2026-10-02"
    },
    "subnautica-overlap-world": {
      "title": "Zweite Wiederherstellung und Messung der Pufferüberschneidungen",
      "summary": "Ein neuer Prozess lädt denselben Spielstand nach der Korrektur der Pufferzuordnung erneut. Begrenzte Indexabfragen ersetzen vollständige Durchläufe; Schreibreihenfolge und das Limit von 4096 Puffern bleiben erhalten. Ein pausierter ABBA-Vergleich ergibt 11,93–12,23 FPS linear und 12,30–12,43 mit Index, keinen belegten allgemeinen Gewinn. Eine separate Messung ohne Pause bei fester Kamera ergibt 300 Bilder in 30,01 Sekunden: 10,00 FPS bei wechselndem Wetter und Kälteeffekt. 154 Backend-/Indextests und fünf Vulkan-Prüfungen bestehen. 30 FPS, Langzeitstabilität und vollständig korrekte Grafik bleiben offen.",
      "imageAlt": "Subnautica: Below Zero — unpaused world, 2026-10-02"
    },
    "subnautica-save-recovery": {
      "title": "Gespeicherte Welt lädt nach Korrektur der Pufferzuordnung",
      "summary": "Eine protokollierte GPU-Rückkopie von 6 MiB überlappte beim Laden ein beschädigtes Spielobjekt. Der Puffercache verfolgt nun die Lebensdauer der Zuordnung und verwirft alte Ergebnisse bei neuer Belegung derselben Adresse. Der erste Folgelauf stellt die gespeicherte Schneewelt wieder her und reagiert auf Bewegung. Das belegt noch keine Langzeitstabilität. 29 Speicher-/Lebensdauertests, 60 Übermittlungstests und vier Vulkan-Prüfungen bestehen. Ein größerer Cache ergab 9,93 → 9,10 FPS in derselben pausierten Szene; der Standard bleibt unverändert. 30 FPS sind nicht erreicht.",
      "imageAlt": "Subnautica: Below Zero — recovered world, 2026-10-02"
    },
    "subnautica-save-metadata": {
      "title": "Speicherdaten und Metadaten korrigiert; Laden der Welt schlägt noch fehl",
      "summary": "Normales Speichern schreibt ein Archiv mit 213.388 Bytes, bestätigt es und kehrt ins Spiel zurück. Ein neuer Prozess erkennt den Spielstand mit korrektem Datum und Spielzeit, ohne Beschädigungswarnung. Allgemeine Korrekturen betreffen POSIX-Dateischreibzugriffe und die vollständige Parameterstruktur; 52 Speicher- und Dateisystemtests bestehen. Beim Wiederherstellen der Welt tritt weiterhin Speicherkorruption auf. Eine separate Prüfung freigegebener Befehlspuffer besteht 60 Tests; ihr Zusammenhang mit dem Ladefehler ist nicht belegt."
    },
    "subnautica-vector-walk": {
      "title": "Weniger CPU-Arbeit beim Shader-Durchlauf; Spielwelt bei 7 FPS",
      "summary": "Die CPU-Ressourcenanalyse überspringt reine Vektorinterpretation, behält aber Abhängigkeitsprüfungen und GPU-Befehle bei. Eine separate Korrektur verwirft beide Wörter geschriebener Vektormasken. 71 Skalartests und neun GPU-Prüfungen bestehen. Isolierte Durchläufe benötigen 15–36% weniger Zeit; die letzte 30-Sekunden-Weltmessung ergibt 7,00 FPS, ohne kontrollierten Leistungsnachweis. Kopieren, Ressourcenaufbereitung und Befehlsübermittlung bleiben teuer. Tastatureingaben beachten jetzt den Fensterfokus. Ladefehler, eine ungeklärte Bindung und das 30-FPS-Ziel bleiben offen.",
      "imageAlt": "Subnautica: Below Zero — 1920×1080 gameplay, 2026-10-02"
    },
    "subnautica-srgb-spans": {
      "title": "sRGB-Farbausgabe korrigiert; Mip-Prüfungen nutzen gespeicherte Bereiche",
      "summary": "Der erfasste G-Buffer und die finale Ausgabe verlangten sRGB, verwendeten aber UNORM-Anhänge. Das anschließende Lesen als sRGB verdunkelte die Farben. Der Renderer kodiert nun die Farbausgabe und erhält die kodierten Bytes bei der Anzeigeübertragung. Ein GPU-Test prüft Sampling, Alpha und Scanout mit Vulkan-Validierung; 129 gezielte Tests bestehen. Mip-Prüfungen verwenden berechnete Speicherbereiche erneut. Spieltests und verbleibende Grenzen stehen im Bericht. Der neue Lauf erreicht die verschneite Spielwelt mit sichtbar helleren Materialien und misst 9,49 FPS über 30,05 Sekunden (Basislauf: 9,13 FPS). Unterschiedliche Wetter- und Partikeleffekte erlauben keinen kontrollierten Leistungsnachweis; 30 FPS, eine ungeklärte Skalarbindung und sporadische Ladefehler bleiben offen.",
      "imageAlt": "Verschneite Absturzstelle und Überlebensanzeige in Subnautica Below Zero nach der Korrektur der sRGB-Farbausgabe"
    },
    "subnautica-mip-coherence": {
      "title": "Mip-Speicher: wiederholte Transfers beseitigt",
      "summary": "Die Spielaufzeichnung zeigte zehn RG32F-Mip-Rücklesevorgänge pro Frame (2730 KiB) und erneute Uploads. Die Speicherprüfung unterscheidet nun bestätigte GPU-Schreibvorgänge von CPU-Ersetzungen. Vier Vulkan-Fälle mit linearen/gepackten Mips und Speicherüberwachung sowie 129 gezielte Tests bestehen. Im neuen Lauf entfallen im Menü die Uploads und Rücklesevorgänge für Farbziele; die zehnstufige Pyramide bleibt auf der GPU. Dunkle Beleuchtung, sporadische Ladefehler und das Ziel von 30 FPS bleiben offen. Der Kandidat erreicht die Schneeszene: 260 Frames in 30,01 Sekunden ohne Bewegung ergeben 8,66 FPS. Eine Steigerung der Gesamtbildrate ist nicht belegt.",
      "imageAlt": "Verschneite Absturzstelle und HUD in Subnautica: Below Zero nach der Mip-Korrektur; dunkle Beleuchtung bleibt"
    },

    "yotei-intro-video": {
      title: "Das Introvideo wird dekodiert und abgespielt",
      summary:
        "H.264-Zugriffseinheiten, die der Titel an die Gast-Videobibliothek übergibt, werden nun auf dem Host dekodiert, aus NV12 mit BT.709-Koeffizienten umgewandelt und mit etwa einem Bild pro Anzeigeintervall ausgegeben, damit ein Titel, der Bilder so schnell nachschiebt, wie sie angenommen werden, nicht mehr einen ganzen Film in Sekunden verbraucht. Das Engine-Bild hinter dem Video war noch schwarz, dies war also nur eine Wiedergabe-Etappe.",
      imageAlt:
        "Ein Introbild von Ghost of Yōtei, dekodiert und dargestellt von PS5PCEM",
    },
    "yotei-bonus-notices": {
      title: "Durch das Intro zu den Bonushinweisen und zur Helligkeitskalibrierung",
      summary:
        "Die Introwiedergabe wurde durchgehend bei etwa den nativen 30 FPS des Streams, und der Lauf kam über das Streamen der Menüressourcen zur Ladeanzeige, zu den Hinweisen Digital Deluxe Bonus, Gift of the Northern Star und Pre-order Bonus und zur Helligkeitskalibrierung — Wolfsbild, Anweisungen, Schieber und Bestätigungszeichen alle lesbar.",
      imageAlt:
        "Helligkeitskalibrierungsschirm von Ghost of Yōtei mit dem Wolfsbild, gezeichnet von PS5PCEM",
    },
    "yotei-difficulty": {
      title: "Die Schwierigkeitswahl wird über einer geladenen 3D-Szene gezeichnet",
      summary:
        "Die Menükomposition erreichte die Schwierigkeitswahl, gezeichnet über echter 3D-Geometrie, mit sichtbaren Bäumen und Teilen des Hintergrunds und spielender Menümusik. Dorthin brauchte es mehrere Minuten Intro und Szenenladen, und die Bilder kamen mit 0,6 FPS an.",
      imageAlt:
        "Schwierigkeitswahl von Ghost of Yōtei über einer geladenen 3D-Szene, gezeichnet von PS5PCEM",
    },
    "yotei-tree-scene": {
      title: "Filmton funktioniert und spätere 3D-Szenen erscheinen",
      summary:
        "Introfilme bekamen Ton, der im Takt der Tonspur beginnt statt stumm zu bleiben, nachdem mehrkanaliges ATRAC9 als verschachtelte Monoströme über Layouts von 2 bis 36 Kanälen dekodiert wurde. Der Lauf erreichte spätere 3D-Szenen einschließlich der Baumszene, mit 0,73 FPS, und die folgende Ladesequenz verlor das Vulkan-Gerät.",
      imageAlt: "Baumszene von Ghost of Yōtei, gezeichnet von PS5PCEM",
    },
    "yotei-command-writes": {
      title: "Befehlsprozessor-Schreibzugriffe überleben verzögertes Zurücklesen",
      summary:
        "Ein ausdrücklicher Befehlsprozessor-Schreibzugriff in einem zwischengespeicherten Speicherpuffer konnte verloren gehen, wenn ein älteres GPU-Ergebnis darüber veröffentlicht wurde, weil der Flush-Pfad nur die Basisadresse eines Puffers abglich. Das Indexieren überlappender Puffer und das Veröffentlichen nur bewiesener Schreibbereiche behob die daraus entstandene Header-Beschädigung.",
      imageAlt:
        "Baumszene von Ghost of Yōtei nach den Befehlsschreib-Korrekturen, gezeichnet von PS5PCEM",
    },
    "yotei-null-images": {
      title:
        "Vollständig leere Texturen gelten als ungebunden, und schnellere Deskriptorwiederherstellung",
      summary:
        "Texturen, die beweisbar ganz aus Nullen bestehen, nutzen nun Semantik ungebundener Bilder, statt den Shader abzulehnen, und die skalare Deskriptorwiederherstellung verwendet Zwischenwerte innerhalb eines Aufrufs erneut — ein verschachtelter Testfall fiel von 504 Leseoperationen auf 18 und lief isoliert etwa 4,6× schneller. Zwei Prüfungen des installierten Runners blieben dennoch vor der Baumszene im Warten auf GPU-Abschluss stehen und wurden nach der Diagnose absichtlich beendet.",
      imageAlt:
        "Digital-Deluxe-Bonus-Hinweis von Ghost of Yōtei vor der GPU-Wartezeit am 1. Oktober, gezeichnet von PS5PCEM",
    },

    "bhh-startup": {
      title: "Ein endloses Warten während des Ladens, behoben",
      summary:
        "Der Titel konnte beim ersten schwarzen Bild oder mitten im Laden der Ressourcen stehen bleiben, während sein Prozess und seine Audiothreads weiterliefen: der Ladethread wartete endlos, nachdem ein Dateilesevorgang einen E/A-Fehler zurückgab. Das korrekte Behandeln GPU-beobachteter Dateilesevorgänge löste die Blockade.",
      imageAlt:
        "Hauptmenü von Big Helmet Heroes nach der Startkorrektur, gezeichnet von PS5PCEM",
    },
    "bhh-menu": {
      title: "Ein korrektes Hauptmenü, und wohin die Zeit geht",
      summary:
        "Mit korrigierter Gen5-Texturadressierung bei einfacher Abtastung, geschichteten Renderzielen und Kanalreihenfolge der Bildausgabe wird das Menü richtig gezeichnet, samt Figurenmodellen, Texturen und Beleuchtung. Die Profilierung verortete die Kosten im Grafik-Backend des Hosts — Ressourcenvorbereitung, Kopien von Gastspeicher nach Vulkan und Synchronisation — und nicht in der Pipelinekompilierung.",
      imageAlt:
        "Hauptmenü von Big Helmet Heroes mit Figurenmodellen und Beleuchtung, gezeichnet von PS5PCEM",
    },
    "bhh-copies": {
      title: "Breitere Kachelkopien, günstigere Verdrängung und gruppierte Seitenwächter",
      summary:
        "Der Layoutwandler kopiert nun einen vollen waagerechten 16-Byte-Lauf, wann immer seine Adressgleichung beweist, dass diese Bytes zusammenhängen, statt Pixel für Pixel zu bewegen. Die Verdrängung aus dem Puffercache hörte auf, alle 4.096 Einträge zu durchsuchen, benachbarte Gastseiten werden in Gruppen beobachtet, und abgeschlossene Vulkan-Puffer werden wiederverwendet.",
      imageAlt:
        "Tutorial-Szene von Big Helmet Heroes nach den Kopieroptimierungen, gezeichnet von PS5PCEM",
    },
    "bhh-menu-performance-20261010": {
      title: "Weniger Datentransfers, Gras bleibt sichtbar",
      summary: "Menütest vom 10. Oktober: Median 9,4 FPS (9,0–9,5) über 45 Sekunden statt zuvor 4,9 FPS. Ressourcenkohärenz, begrenzte GPU-Rücklesevorgänge, wiederverwendete Volumentexturen und asynchrone Übermittlung sparen Arbeit. Eine zwischenzeitliche Stencil-Regression wurde entfernt; dichtes Gras ist wieder sichtbar. Die erfassten Fehlerzähler sind null. Stabile 15 FPS und fehlerfreie Grafik sind nicht bestätigt.",
      imageAlt: "Big Helmet Heroes: Hauptmenü mit Figuren, lesbaren Einträgen und dichtem orangefarbenem Gras",
    },
    "bhh-scalar-history": {
      title: "Skalare Buchhaltung gekürzt, ohne Gewinn an Bildrate",
      summary:
        "Ressourcen-Prüfpunkte trugen keine unbenutzte Historie skalarer Ladevorgänge mehr, und die vollständige skalare Analyse vermeidet überflüssige Durchläufe bei Vorwärtsbesuchen. Isolierte Testfälle wurden 9–45 % günstiger, doch vergleichbare Spielproben blieben praktisch unverändert — 157 ms im Menü gegen 154,5 ms in der Kontrolle — und der Bericht sagt das unverblümt.",
      imageAlt:
        "Tutorial von Big Helmet Heroes nach der Änderung der skalaren Ladebuchhaltung, gezeichnet von PS5PCEM",
    },

    "quake-playable": {
      title: "Spielbar und durchspielbar",
      summary:
        "Der Entwickler bestätigte einen vollständigen Durchlauf. Die Arbeit dahinter betraf Startimporte und Verzeichnislisten, verzögerte G-Buffer-Schreibzugriffe, Sampler für Tiefenvergleiche und die typisierten Pufferlesezugriffe, von denen Modellvertices und Beleuchtungsdaten abhängen. Fehlende NPC-Geometrie kam zurück.",
      imageAlt: "Titelschirm von Quake II, gezeichnet von PS5PCEM",
    },
    "quake-rendering": {
      title: "Darstellung nachgeprüft, mit Spitzen von 60–70 FPS",
      summary:
        "Eine Nachprüfung als PPSA09477 v1.003 fand Levelbeleuchtung, Texturen, Waffen und NPCs alle sichtbar, womit die früheren Meldungen über dunkle Welt und fehlende Modelle erledigt sind. Pufferwiederverwendung und GPU-Clears senkten den Übertragungsaufwand; leichtere Szenen erreichen Spitzen von 60–70 FPS, während dichte Kämpfe langsamer bleiben.",
      imageAlt:
        "Quake II — Spielgeschehen mit beleuchtetem Level, sichtbaren Gegnern und der Waffe des Spielers, gezeichnet von PS5PCEM",
    },

    "tetris-first-render": {
      title: "Das erste erkennbare Bild aus dem Startgraphen",
      summary:
        "595 Gast-Zeichenaufrufe und 63 Compute-Dispatches liefen ohne abgewiesenen Zeichenaufruf durch und erzeugten das erste erkennbare Partikelbild. Weil das angemeldete 4K-Ausgabeziel noch schwarz war, fiel die Darstellung auf das Umwandeln eines 1920×1080-Zwischenbilds zurück — eine frühe Rendering-Etappe, kein Menü.",
      imageAlt:
        "Das erste erkennbare Tetris-Effect-Partikelbild, gezeichnet von PS5PCEM",
    },
    "tetris-license-journey": {
      title: "Lizenzschirm und Journey-Auswahl, mehrfach schneller",
      summary:
        "Eine übersetzte Komposition ersetzte die spekulativen 4K-Überschreibungen, und das Veröffentlichen linearer Metadatenfüllungen entfernte die doppelte Oberfläche und die senkrechte Naht. Die mittleren Lizenzbilder fielen von 235 ms auf 159 ms und abgetastete Journey-Bilder von 1127–1276 ms auf 318–396 ms. Dunkle UI-Elemente und ein Gast-Decoder-Fehler bleiben.",
    },

    "rita-intro-menu": {
      title: "Publisher-Intro, Titelmenü und die Szene dahinter",
      summary:
        "Der Titel fand in eine stabile Grafik- und Audioschleife in 1920×1080 und zeichnete seine animierte Publisher-Sequenz, das Titelmenü und die Szene nach dem Menü. Die Szene kommt aus einem echten 480×270-Gastziel und wird durch die CRT- und Nachbearbeitungskette geführt, was das frühere Vollbildrauschen ersetzte.",
      imageAlt:
        "Publisher-Intro von Mighty Morphin Power Rangers: Rita's Rewind, gezeichnet von PS5PCEM",
    },
    "rita-playable": {
      title: "Spielbar und durchspielbar",
      summary:
        "Der Entwickler bestätigte am 24. September einen vollständigen Durchlauf. Die Aufnahme zeigt den Red Ranger in der Trainingsstufe des Command Center mit HUD, Lebensanzeige, Zielen und Tastenhinweisen, alle reagieren auf Controllereingaben. Der eng zugeschnittene CRT-Skalierungsersatz ist auf dem Referenzrechner weiter nötig.",
      imageAlt:
        "Rita's Rewind — Spielgeschehen mit dem Red Ranger im Command Center, gezeichnet von PS5PCEM",
    },

    "jets-tutorial": {
      title: "START GAME erreicht das Tutorial in 4K",
      summary:
        "Die Titelinhalte wurden aufgelöst, die AGC-Ressourcenanmeldung vollendet und die vollständige Grafik-, Compute- und Ausgabeschleife gehalten. START GAME kam über den Ladeschirm in erkennbares Tutorial-Spielgeschehen in 3840×2160, und ein unbeaufsichtigter Lauf blieb über Bildwechsel 300 hinaus lebendig.",
      imageAlt: "Tutorial-Spielgeschehen von Jets 'n' Guns 2, gezeichnet von PS5PCEM",
    },
    "jets-playable": {
      title: "Spielbar und durchspielbar",
      summary:
        "Der Entwickler bestätigte einen vollständigen Durchlauf. Levels, HUD, Punktestand, Gegner und die Parallaxe-Szene werden alle korrekt gezeichnet. Die Profilierung eines 70-ms-Bilds fand 18 ms Warten auf die GPU über 33 Einreichungen, 11 ms für Ressourcen-Prüfpunkte und 13 ms für die Bereitstellung von 894 Gastpuffern.",
      imageAlt:
        "Jets 'n' Guns 2 — Spielgeschehen mit Spielerschiff, HUD und Punktestand, gezeichnet von PS5PCEM",
    },
    "jets-audio": {
      title: "Der Ton reißt sich nicht mehr selbst ab",
      summary:
        "Zwei aktive Ausgabeports hatten um das Audiogerät des Hosts gestritten, den Mix abgebaut und das Gerät mehrmals pro Bild neu geöffnet. Version 0.3.2 behob die Weiterleitung; der bestehende Status spielbar und durchspielbar blieb davon unberührt.",
    },

    "cat-quest-render-fixes": {
      title:
        "Eine kopfstehende Welt, verfälschter Text und vertauschte Farben, alle behoben",
      summary:
        "Die Welt wurde kopfstehend gezeichnet, die Oberfläche nicht; Fragmentabdeckung und Stencil-only-Durchläufe verfälschten Menütext; die ursprüngliche AGC-Schnittstelle für Interpolantenzuordnung fehlte, sodass Abenteuer-Artwork und Kulissen die falschen Vertex-zu-Fragment-Exporte nutzten; und angemeldete Ausgabeformate wurden ignoriert, was Rot und Blau vertauschte. Alle vier wurden korrigiert.",
      imageAlt:
        "Sprachliste von Cat Quest III mit lesbarem, innerhalb des Felds beschnittenem Text, gezeichnet von PS5PCEM",
    },
    "cat-quest-playable": {
      title: "Spielbar und durchspielbar",
      summary:
        "Der Entwickler bestätigte einen vollständigen Durchlauf. Begleitend fiel die Shaderübersetzungsarbeit pro abgetastetem Bild von etwa 40 ms auf 7 ms und die Pufferübertragung von rund 125 MiB auf 65–75 MiB, was die Startinsel von etwa 148 ms auf einen Median von 124 ms brachte.",
      imageAlt:
        "Cat Quest III — Inselspiel mit HUD, Bergen und blauem Meer, gezeichnet von PS5PCEM",
    },

    "precinct-title-menu": {
      title: "Beide Introfilme, das Titelmenü und ein erstes Spielbild",
      summary:
        "Der Gastgraph aus sechs Bildern wurde gebunden, Unity-Plug-ins starteten, und beide Introfilme liefen als synchrones 4K-Video mit Stereoton, bevor das Titel-Artwork und eine lesbare NEW-GAME-Bestätigung erschienen. Ein früherer abgesicherter Lauf erreichte die Kreuz-Aufforderung und erzeugte das erste bestätigte Bild aus der Engine.",
      imageAlt:
        "The Precinct — Titelmenü mit NEW-GAME-Bestätigung, gezeichnet von PS5PCEM",
    },
    "sarah-playable": {
      title: "Spielbar und durchspielbar an der Bildratengrenze",
      summary:
        "Ein bestätigter Durchlauf, bei dem Titelmenü und erste Szene die 60-FPS-Grenze halten — 5.280 Bildwechsel in 90 Sekunden. Zum Laden mussten zuerst eboot.bin und sce_module/libc.prx aus Sicherungen wiederhergestellt werden, die der eigene eboot-Patcher der Kopie hinterlassen hatte, nachdem er beide abgeschnitten hatte.",
      imageAlt: "Dreaming Sarah — Waldszene mit einem NPC, gezeichnet von PS5PCEM",
    },
    "terminator-playable": {
      title: "Spielbar und durchspielbar",
      summary:
        "Beendet, ohne gemeldete Fehler. Hintergründe, Figuren, HUD, Texturen und Farben sind alle korrekt, und aufgewärmte Startbilder messen 22–65 ms. Textur-Alpha, Kanalvertauschung und sRGB-Abtastung bewahren die beabsichtigte Farbbalance.",
      imageAlt:
        "Terminator 2D — Spielgeschehen mit Spielfigur, HUD und Wüstenszene, gezeichnet von PS5PCEM",
    },
    "asterix-playable": {
      title: "Spielbar und durchspielbar",
      summary:
        "Ein bestätigter Durchlauf bei 28–31 ms pro Bild, mit einem Entwicklungslauf über 3.000 Bildwechsel ohne abgewiesene Einreichungen. Die Vollbildkomposition bleibt GPU-resident, und die Bildausgabe behält die Ausrichtung des Gast-Viewports ohne Umweg über den Hostspeicher.",
      imageAlt:
        "Asterix & Obelix: Slap Them All! — Spielgeschehen mit HUD und GO-Schild, gezeichnet von PS5PCEM",
    },
    "jurassic-playable": {
      title: "Spielbar und durchspielbar",
      summary:
        "Ein bestätigter Durchlauf. Die Startdarstellung wurde wiederhergestellt, samt Titellogo, Bestätigungsabfrage, Cover-Artwork der Sammlung und animierter Vorschau. Wiederholtes Durchblättern der Vorschauen kann weiter einen Medien-Handle-Pool erschöpfen, danach bleiben spätere Vorschauen stehen.",
      imageAlt:
        "Auswahlschirm der Jurassic Park Classic Games Collection mit Cover-Artwork, gezeichnet von PS5PCEM",
    },
    "reanimal-title-menu": {
      title: "Ein animiertes 4K-Titelmenü ohne seine Beschriftungen",
      summary:
        "Native und Firmware-Module wurden aufgelöst, die Firmenlogo-Sequenz lief, und das animierte Titelmenü in 3840×2160 hielt durch, mit sichtbarem Bojen-Hintergrund, Titellogo, Wasserreflexen und SELECT-Aufforderung. Die mittleren Menübeschriftungen sind weiter nur kleine rote Markierungen, daher wurde die Navigation nie bestätigt.",
      imageAlt:
        "REANIMAL — animiertes Titelmenü mit unvollständigen Beschriftungen, gezeichnet von PS5PCEM",
    },
    "propagation-bootstrap": {
      title: "Unreal-Start bis zur ersten Einreichung",
      summary:
        "Das 8,8 GiB große Paket wurde eingebunden, ICU- und Konfigurationsstart vollendeten sich, das vorkompilierte globale Shaderarchiv öffnete, AGC-Shader wurden erzeugt, und der erste Befehlspuffer wurde eingereicht. Der Lauf liegt vor den heutigen Synchronisationspaket-Konstruktoren und muss wiederholt werden.",
    },
    "pistol-whip-modules": {
      title: "VR-Module werden eingebunden, Unity-Archive beginnen zu laden",
      summary:
        "Das native PS-VR2-Plug-in und das Burst-Modul wurden beide eingebunden, und der Titel begann seine Unity-Datenarchive zu laden. Weiteres Vorankommen wartet auf Headset-, Tracking- und Host-OpenXR-Unterstützung, die das Projekt bewusst zurückgestellt hat.",
    },
  },
};

export default de;
