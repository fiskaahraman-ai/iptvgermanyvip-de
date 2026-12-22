// Drei Ratgeber-Artikel. Fakten und Quellen: research-notes/iptvgermanyvip-de.md
import { terms } from '../config/site.js';
import { morePosts } from './posts2.js';

const basePosts = [
  {
    slug: 'iptv-ruckelt',
    published: '2026-12-21', updated: '2026-12-21',
    image: 'iptv-ruckelt-pruefliste-fernseher',
    title: 'IPTV ruckelt: Ursachen finden und Ruckeln beheben',
    description: 'IPTV Germany VIP: Wenn IPTV ruckelt, liegt es meist an WLAN, Bandbreite oder App. So prüfen Sie Schritt für Schritt die Ursache und beheben das Problem.',
    h1: 'IPTV ruckelt: So finden Sie die Ursache in der richtigen Reihenfolge',
    lead: 'Wenn IPTV ruckelt, liegt die Ursache fast immer in einer von vier Stellen: im WLAN, in der verfügbaren Bandbreite, im Gerät samt App oder auf der Seite des Senders. Prüfen Sie sie in dieser Reihenfolge, dann finden Sie den Fehler meist in weniger als einer Stunde.',
    blocks: [
      { t: 'img', name: 'iptv-ruckelt-pruefliste-fernseher', caption: 'Die Prüfliste folgt dem Weg des Signals: Netzwerk, Gerät, Decoder.' },
      { t: 'h2', x: 'Wenn IPTV ruckelt: erst eingrenzen, ob ein Sender oder alles betroffen ist' },
      { t: 'p', x: 'Bevor Sie am Router drehen, stellen Sie eine einzige Frage: Ruckelt nur ein Sender oder jeder Sender? Schalten Sie dafür auf zwei, drei andere Sender um, am besten einen Nachrichtensender und einen Sportsender, denn Sport hat viel Bewegung und fällt zuerst auf.' },
      { t: 'ul', items: [
        '**Nur ein Sender ruckelt:** Das Problem liegt meist bei genau diesem Stream. Merken Sie sich Uhrzeit und Sendername und melden Sie ihn dem [Support auf WhatsApp](wa:help).',
        '**Alle Sender ruckeln:** Das Problem liegt im Netzwerk, im Gerät oder in der App. Weiter mit der Prüfliste unten.',
        '**Alle Sender ruckeln, aber YouTube läuft glatt:** Dann spricht vieles für die App oder eine Einstellung im Player, nicht für den Anschluss.',
      ] },
      { t: 'p', x: 'Ein Vergleich mit einem zweiten Dienst hilft bei der Eingrenzung: Läuft ein anderer Videodienst auf demselben Gerät im selben Raum ohne Stocken, ist das Netz in der Regel nicht die Ursache.' },
      { t: 'h2', x: 'Die Prüfliste in fünf Minuten' },
      { t: 'p', x: 'Gehen Sie die folgenden Punkte nacheinander durch und testen Sie nach jedem Schritt zwei Minuten lang. So wissen Sie, welcher Schritt geholfen hat, und ändern nichts doppelt.' },
      { t: 'ol', items: [
        'Player-App schließen und neu öffnen. Beim [Fire TV Stick](/iptv-einrichten/iptv-fire-tv-stick/) hilft zusätzlich ein Neustart des Sticks.',
        'Router und Gerät für etwa eine Minute vom Strom nehmen, dann den Router zuerst starten.',
        'Den Abstand zwischen Gerät und Router prüfen und, wenn möglich, ein LAN-Kabel verwenden.',
        'Andere Geräte im Haushalt pausieren, die gerade große Dateien laden oder Videos streamen.',
        'Den Speicher des Geräts ansehen: Ist er fast voll, verlangsamt das die App spürbar.',
        'In der Player-App den Decoder wechseln, falls sie zwischen Hardware- und Software-Decoder unterscheidet.',
      ] },
      { t: 'h2', x: 'Ursache 1: das WLAN' },
      { t: 'p', x: 'Die häufigste Ursache ist ein schwaches oder überlastetes WLAN. Ein Stream in 4K braucht dauerhaft eine gleichmäßige Datenmenge. Schwankt die WLAN-Verbindung, füllt sich der Puffer der App nicht mehr, und das Bild bleibt hängen.' },
      { t: 'ul', items: [
        '**5-GHz-Band nutzen:** Es ist meist schneller und weniger überlaufen als 2,4 GHz, reicht aber weniger weit durch Wände. Steht der Fernseher im selben Raum wie der Router, ist 5 GHz die erste Wahl.',
        '**LAN statt WLAN:** Ein Kabel liefert gleichmäßigere Werte. Für Fernseher und Boxen mit Netzwerkbuchse ist es die einfachste Verbesserung, für Sticks gibt es LAN-Adapter.',
        '**Router frei aufstellen:** Nicht im Schrank, nicht hinter dem Fernseher, möglichst auf Augenhöhe.',
        '**Powerline oder Mesh:** Wenn der Weg zum Router zu weit ist, bringt ein Powerline-Set oder ein Mesh-System oft mehr als ein stärkeres Gerät.',
      ] },
      { t: 'h2', x: 'Ursache 2: zu wenig Bandbreite' },
      { t: 'p', x: 'Ein Anschluss kann auf dem Papier schnell sein und trotzdem abends ruckeln, wenn mehrere Personen gleichzeitig streamen. Netflix nennt in seinem Hilfecenter für 4K mindestens 15 Mbit/s, für Full HD 5 Mbit/s und für 720p 3 Mbit/s je Stream. Rechnen Sie diese Werte mit der Zahl der gleichzeitig laufenden Streams. Wie das geht, steht im Beitrag [4K-Bandbreite für IPTV: so rechnen Sie](/blog/iptv-bandbreite-4k/).' },
      { t: 'p', x: 'Messen Sie die Geschwindigkeit am Gerät selbst, nicht am Router. Das Hilfecenter von Netflix verweist dafür auf die Netzwerk-Prüfung in der App und auf fast.com. Liegt der Wert dort deutlich unter dem Tarif, liegt das Problem im Heimnetz, nicht beim Sender.' },
      { t: 'h2', x: 'Ursache 3: Gerät und Player-App' },
      { t: 'p', x: 'Ältere Sticks und günstige Boxen haben wenig Arbeitsspeicher. Eine große Senderliste mit TV-Programm (EPG) kostet Speicher. Zeigt das Ruckeln erst nach einer Weile, wird es meist schlimmer, solange die App läuft: Das ist ein Zeichen für zu wenig Speicher.' },
      { t: 'ul', items: [
        'Alte, nicht mehr genutzte Apps löschen, um Speicher freizugeben.',
        'In der Player-App den Cache leeren, falls sie diese Funktion hat, und die Senderliste neu laden.',
        'Die Zahl der geladenen Kategorien verkleinern: Wer nur deutsche Sender braucht, muss nicht die ganze Liste laden.',
        'Den Decoder wechseln, wenn die App ihn anbietet. Ein Wechsel behebt manchmal Bildfehler bei einzelnen Formaten.',
        'Das Gerät prüfen: Auf einem sehr alten Fernseher bringt eine [Android Box](/iptv-einrichten/iptv-android-box/) oder ein Stick mehr als jede Einstellung.',
      ] },
      { t: 'h2', x: 'Ursache 4: Tageszeit und Router' },
      { t: 'p', x: 'Ruckelt es nur abends, hilft ein Blick auf die Auslastung im Haushalt. Am Abend schauen viele gleichzeitig, auch in Ihrem eigenen Haushalt: Cloud-Sicherungen auf dem Handy, Spielekonsolen mit Updates und Videokonferenzen konkurrieren mit dem Stream. Prüfen Sie im Router, welche Geräte gerade Daten ziehen. Viele Router bieten eine Priorisierung für den Fernseher, die sich lohnt.' },
      { t: 'p', x: 'Ein zweiter Router-Punkt ist das Alter: Ältere Router mit nur 2,4 GHz kommen mit mehreren Streams schlechter zurecht. Ein Update der Router-Software kann ebenfalls helfen, weil Hersteller dort oft Fehler im WLAN beheben.' },
      { t: 'h2', x: 'Ursache 5: der Stream selbst' },
      { t: 'p', x: 'Bleibt nach allen Prüfungen ein einzelner Sender auffällig, liegt das Problem beim Stream. Das kommt bei Live-Fernsehen vor, etwa bei sehr beliebten Übertragungen mit vielen gleichzeitigen Zuschauern. Hier können Sie wenig tun, aber wir können es prüfen: Schreiben Sie uns Sendername, Uhrzeit und Gerät.' },
      { t: 'h2', x: 'Fehlermatrix: Symptom, Ursache, Maßnahme' },
      { t: 'table', caption: 'Ruckeln bei IPTV: Symptome und Maßnahmen', head: ['Symptom', 'Wahrscheinliche Ursache', 'Erste Maßnahme'], rows: [
        ['Bild friert kurz ein und läuft weiter', 'Schwankendes WLAN', 'LAN-Kabel oder 5-GHz-Band testen'],
        ['Ruckeln nur abends', 'Heimnetz ausgelastet', 'Andere Geräte pausieren, Priorisierung im Router prüfen'],
        ['Ruckeln nur in 4K', 'Bandbreite reicht nicht', 'Messen und mit den Mbit/s-Werten des [Bandbreite-Beitrags](/blog/iptv-bandbreite-4k/) vergleichen'],
        ['Ton läuft, Bild bleibt stehen', 'Decoder oder Speicher des Geräts', 'Decoder wechseln, Speicher freigeben, App neu starten'],
        ['Ein einzelner Sender ruckelt', 'Stream des Senders', 'Sender und Uhrzeit an den [Support](wa:help) melden'],
        ['Ruckeln nach Stunden', 'Zu wenig Arbeitsspeicher', 'Gerät neu starten, Cache leeren, Senderliste verkleinern'],
      ] },
      { t: 'h2', x: 'Wann Sie uns schreiben sollten' },
      { t: 'p', x: 'Wenn IPTV ruckelt, hilft die Prüfliste meist schon weiter; sind alle Punkte erledigt, melden Sie sich bitte. Haben Sie die Prüfliste durchlaufen und das Problem bleibt, schreiben Sie dem Support auf WhatsApp: Gerät, App, Sender, Uhrzeit und was Sie schon getestet haben. So lässt sich klären, warum IPTV ruckelt. Mit diesen vier Angaben lässt sich meist in einer Antwort eingrenzen, wo der Fehler liegt. Eine Anleitung für Ihr Gerät finden Sie in der [Einrichten-Übersicht](/iptv-einrichten/).' },
      { t: 'p', x: terms.refund + ' Die Bedingungen stehen in den [AGB](/agb/). Vor dem Kauf können Sie den Zugang kostenlos prüfen: Fragen Sie den Testzugang an ([Kostenlos: der IPTV-Test im Überblick](/iptv-test-kostenlos/)) und gehen Sie die Prüfliste auf Ihrem eigenen Fernseher durch.' },
      { t: 'h2', x: 'Häufige Fragen zum Ruckeln im Bild' },
      { t: 'faq', items: [
        { q: 'Warum ruckelt IPTV nur abends?', a: 'Abends sind mehr Geräte im Haushalt aktiv, und die Leitung wird stärker genutzt. Pausieren Sie andere Downloads und prüfen Sie die Auslastung im Router.' },
        { q: 'Hilft ein anderer Router wirklich?', a: 'Nur, wenn der alte Router das Problem ist. Prüfen Sie zuerst Kabel, Abstand und das 5-GHz-Band. Ein neuer Router löst keine Probleme, die vom Gerät oder der App kommen.' },
        { q: 'Welche Bandbreite brauche ich für 4K?', a: 'Netflix nennt mindestens 15 Mbit/s je Stream. Eine Rechnung für mehrere Geräte steht im [Beitrag zur Bandbreite](/blog/iptv-bandbreite-4k/).' },
      ] },
    ],
  },
  {
    slug: 'm3u-playlist-iptv-xtream-codes',
    published: '2026-12-21', updated: '2026-12-21',
    image: 'm3u-playlist-xtream-codes-zugang',
    title: 'M3U Playlist IPTV: Unterschied zu Xtream Codes erklärt',
    description: 'IPTV Germany VIP: M3U Playlist IPTV oder Xtream Codes? Wir erklären beide Zugangsarten, Vor- und Nachteile und wann welche passt. Jetzt Unterschiede nachlesen.',
    h1: 'M3U Playlist IPTV oder Xtream Codes: Welcher Zugang passt zu Ihrem Gerät?',
    lead: 'Eine M3U Playlist IPTV ist eine Textdatei mit Sender-Adressen, die Sie per Link laden. Xtream Codes ist eine Anmeldung mit Benutzername, Passwort und Server-Adresse, bei der die App Listen, Filme und TV-Programm selbst abfragt. Beide führen zum selben Fernsehbild, nur der Weg dahin unterscheidet sich.',
    blocks: [
      { t: 'img', name: 'm3u-playlist-xtream-codes-zugang', caption: 'Links drei Anmeldefelder, rechts eine einzige Wiedergabelisten-Adresse.' },
      { t: 'h2', x: 'Was eine M3U Playlist IPTV technisch ist' },
      { t: 'p', x: 'M3U ist ein einfaches Textformat für Wiedergabelisten. Laut Wikipedia gibt es dafür keine formale Spezifikation, es hat sich als gemeinsame Übereinkunft durchgesetzt. Eine erweiterte Datei beginnt mit der Zeile „#EXTM3U“. Danach folgt für jeden Eintrag eine Zeile mit „#EXTINF“, die Laufzeit und Anzeigename nennt und bei IPTV-Listen zusätzliche Angaben wie Gruppe oder Senderlogo enthalten kann, und darunter die Adresse des Streams.' },
      { t: 'p', x: 'Im Alltag bedeutet das: Die gesamte Senderliste steckt in einer Datei. Sie geben der App die Adresse dieser Datei, die App lädt sie herunter und zeigt die Sender in Gruppen an. Ändert sich das Angebot, laden Sie die Datei neu.' },
      { t: 'h2', x: 'Was Xtream Codes ist' },
      { t: 'p', x: 'Xtream Codes bezeichnet eine Schnittstelle, die viele IPTV-Apps unterstützen. Die App meldet sich mit Benutzername und Passwort an einer Server-Adresse an. Nach inoffiziellen Dokumentationen fragt sie dazu eine Adresse mit dem Namen „player_api.php“ ab und erhält bei falschen Daten eine Antwort, in der die Anmeldung als gescheitert markiert ist. Mit weiteren Angaben holt die App getrennt Livekategorien, Sender, Filme und Serien.' },
      { t: 'p', x: 'Weil die App diese Daten einzeln abruft, kann sie Filme und Serien übersichtlicher darstellen, Kategorien nachladen und das TV-Programm (EPG) direkt zuordnen. Dieselben Zugangsdaten können außerdem eine M3U-Liste erzeugen: Aus Benutzername und Passwort lässt sich bei vielen Servern eine Playlist-Adresse bilden.' },
      { t: 'h2', x: 'M3U Playlist IPTV und Xtream Codes im Vergleich' },
      { t: 'table', caption: 'M3U-Playlist und Xtream Codes im Vergleich', head: ['Merkmal', 'M3U-Playlist', 'Xtream Codes'], rows: [
        ['Was Sie eintragen', 'Eine Adresse (Link zur Liste)', 'Benutzername, Passwort, Server-Adresse'],
        ['Senderliste', 'Als eine Datei geladen', 'Von der App einzeln abgefragt'],
        ['Filme und Serien', 'Oft als lange Liste ohne Struktur', 'Meist in eigenen Bereichen mit Kategorien'],
        ['TV-Programm (EPG)', 'Braucht oft eine zusätzliche Adresse', 'Meist automatisch im Zugang enthalten'],
        ['Fehlersuche', 'Link prüfen, Liste neu laden', 'Drei Felder vergleichen'],
        ['Geeignet für', 'Apps und Fernseher, die nur eine Adresse annehmen', 'Die meisten Player-Apps auf Fire TV Stick und Android'],
      ] },
      { t: 'h2', x: 'Welcher Zugang passt zu welchem Gerät?' },
      { t: 'p', x: 'Auf dem [Fire TV Stick](/iptv-einrichten/iptv-fire-tv-stick/) und auf der [Android Box](/iptv-einrichten/iptv-android-box/) bieten die meisten Player-Apps beide Wege an. Wählen Sie dort Xtream Codes, weil Sie damit Kategorien, Filme und TV-Programm übersichtlicher nutzen. Auf einem Fernseher von Samsung oder LG hängt es von der App ab. Viele dieser Apps nehmen nur die Wiedergabelisten-Adresse an, die Hinweise stehen in der Anleitung [IPTV am Smart TV einrichten](/iptv-einrichten/iptv-smart-tv/).' },
      { t: 'ul', items: [
        '**Die App fragt nach drei Feldern:** Wählen Sie Xtream Codes.',
        '**Die App fragt nach einer Adresse oder einer Datei:** Wählen Sie die M3U-Playlist.',
        '**Die App bietet beides an:** Nehmen Sie Xtream Codes und behalten Sie die M3U-Adresse als Ersatz.',
      ] },
      { t: 'h2', x: 'Die häufigsten Fehler bei der Eingabe' },
      { t: 'table', caption: 'Eingabefehler und ihre Lösung', head: ['Fehler', 'Typisches Anzeichen', 'Lösung'], rows: [
        ['Leerzeichen am Ende', 'Anmeldung schlägt ohne erkennbaren Grund fehl', 'Feld löschen und die Daten ohne Leerzeichen neu einfügen'],
        ['Falsche Server-Adresse', 'Die App meldet keine Verbindung', 'Adresse mit „http“ am Anfang und Port exakt wie in der Nachricht übernehmen'],
        ['Verwechslung von O und 0', 'Passwort wird abgelehnt', 'Daten kopieren statt abtippen, falls das Gerät es erlaubt'],
        ['Zugang bei zwei Geräten gleichzeitig', 'Ein Gerät bricht ab', 'Anzahl der gleichzeitigen Geräte in Ihrem [Tarif](/iptv-abo-preise/) prüfen'],
        ['Liste ohne Bilder und Namen', 'Sender erscheinen als Nummern', 'Liste neu laden, in der App das Senderverzeichnis aktualisieren'],
      ] },
      { t: 'h2', x: 'Zugangsdaten schützen' },
      { t: 'p', x: 'Behandeln Sie Benutzername, Passwort und die Playlist-Adresse wie ein Passwort. Posten Sie sie nicht in Foren und geben Sie sie nicht an Bekannte weiter. Wer die Adresse kennt, kann Ihren Zugang mitnutzen, und dann sind die gleichzeitigen Geräte Ihres Tarifs schneller belegt, als Sie denken. Haben Sie den Verdacht, dass jemand Ihre Daten kennt, schreiben Sie uns auf [WhatsApp](wa:help).' },
      { t: 'h2', x: 'So testen Sie beide Wege vor dem Kauf' },
      { t: 'p', x: 'Beim [kostenlosen Test](/iptv-test-kostenlos/) erhalten Sie die Zugangsdaten für beide Zugangsarten. Probieren Sie in Ihrer App zuerst Xtream Codes. Klappt das nicht, laden Sie dieselbe Liste als M3U. So wissen Sie vor der Bestellung, welche Variante Ihr Gerät bevorzugt. Eine M3U Playlist IPTV läuft fast überall, Xtream Codes bietet mehr Komfort; eine M3U Playlist IPTV ist dafür der einfache Rückfall.' },
      { t: 'h2', x: 'Häufige Fragen zu M3U und Xtream Codes' },
      { t: 'faq', items: [
        { q: 'Ist M3U schlechter als Xtream Codes?', a: 'Nein. M3U ist einfacher aufgebaut und läuft in fast jeder App. Xtream Codes bietet mehr Komfort bei Filmen, Serien und TV-Programm.' },
        { q: 'Kann ich beides gleichzeitig verwenden?', a: 'Technisch ja, solange die Zahl der gleichzeitigen Geräte Ihres Tarifs nicht überschritten wird. Praktisch brauchen Sie nur einen Weg pro Gerät.' },
        { q: 'Was ist, wenn meine App nur M3U kennt?', a: 'Dann tragen Sie die Playlist-Adresse ein. Die Adresse zu Ihrem Zugang schicken wir Ihnen auf Anfrage.' },
      ] },
    ],
  },
  {
    slug: 'iptv-bandbreite-4k',
    published: '2026-12-21', updated: '2026-12-21',
    image: 'iptv-bandbreite-ethernet-wlan-vergleich',
    title: 'IPTV Bandbreite 4K: Wie viel Mbit/s sind nötig?',
    description: 'IPTV Germany VIP: IPTV Bandbreite 4K richtig einschätzen, mit Mbit/s je Auflösung, WLAN-Tipps und Messmethode. Prüfen Sie jetzt Ihren Anschluss in Ruhe.',
    h1: 'IPTV Bandbreite 4K: So rechnen Sie, wie viel Mbit/s Ihr Haushalt braucht',
    lead: 'Für IPTV Bandbreite 4K gilt als Richtwert: mindestens 15 Mbit/s pro Stream, besser mit Reserve. Wer mehrere Fernseher gleichzeitig nutzt, rechnet die Streams zusammen und plant für das WLAN zusätzliche Luft ein.',
    blocks: [
      { t: 'img', name: 'iptv-bandbreite-ethernet-wlan-vergleich', caption: 'Ein Kabel hält den Datenstrom gleichmäßiger als das WLAN.' },
      { t: 'h2', x: 'IPTV Bandbreite 4K und andere Richtwerte je Auflösung' },
      { t: 'p', x: 'Das Hilfecenter von Netflix nennt für 720p mindestens 3 Mbit/s, für Full HD 5 Mbit/s und für 4K 15 Mbit/s je Stream. Das sind Werte eines Streamingdienstes, kein Gesetz für alle Quellen. Live-Sender anderer Anbieter können je nach Codierung mehr oder weniger Daten brauchen. Als Planung für Ihren Anschluss eignen sich diese Zahlen trotzdem, weil sie den gleichen Bildqualitäten entsprechen. Andere Quellen, etwa Verbraucherratgeber, empfehlen für ruckelfreies 4K eher 15 bis 25 Mbit/s.' },
      { t: 'table', caption: 'Richtwerte der Bandbreite je Stream', head: ['Auflösung', 'Mindestens je Stream', 'Planung mit Reserve'], rows: [
        ['720p (HD)', '3 Mbit/s', '5 Mbit/s'],
        ['1080p (Full HD)', '5 Mbit/s', '8 Mbit/s'],
        ['4K (Ultra HD)', '15 Mbit/s', '25 Mbit/s'],
      ] },
      { t: 'note', x: 'Die Mindestwerte stammen aus dem Netflix-Hilfecenter. Die Spalte „Planung mit Reserve“ ist unsere Faustregel für schwankende Anschlüsse und WLAN, keine Messung.' },
      { t: 'h2', x: 'Der Haushaltsrechner: Streams zusammenzählen' },
      { t: 'p', x: 'Die Bandbreite reicht nur, wenn alle gleichzeitigen Streams zusammen in die Leitung passen, und zwar zusätzlich zu allem anderen, was im Haus Daten zieht. Die Rechnung ist einfach: Streams mal Mindestwert, dazu eine Reserve für Handys, Laptops und Updates.' },
      { t: 'table', caption: 'Beispielrechnung für drei Haushalte (nur Mindestwerte)', head: ['Haushalt', 'Streams', 'Rechnung', 'Mindest-Downloadrate'], rows: [
        ['Single mit einem 4K-Fernseher', 'Ein Stream in 4K', '1 x 15 Mbit/s', '15 Mbit/s'],
        ['Paar, ein Fernseher in 4K, ein zweiter in Full HD', 'Zwei Streams', '15 + 5 Mbit/s', '20 Mbit/s'],
        ['Familie mit zwei 4K-Fernsehern und einem Tablet in Full HD', 'Drei Streams', '15 + 15 + 5 Mbit/s', '35 Mbit/s'],
      ] },
      { t: 'p', x: 'Zu diesen Werten kommt der Rest des Haushalts hinzu. Wer zusätzlich Videokonferenzen führt oder große Dateien lädt, sollte mindestens die doppelte Menge einplanen. Die Anzahl der gleichzeitig erlaubten Geräte in Ihrem Tarif sehen Sie in der [Preisübersicht des IPTV-Abos](/iptv-abo-preise/): Ein Zugang für drei Geräte nützt nur, wenn die Leitung drei Streams trägt.' },
      { t: 'h2', x: 'Messen, bevor Sie raten' },
      { t: 'p', x: 'Messen Sie die Geschwindigkeit dort, wo Sie fernsehen. Netflix verweist im Hilfecenter auf die Netzwerk-Prüfung in der App und auf fast.com. Führen Sie die Messung zur Zeit durch, zu der Sie normalerweise schauen, am besten am Fernseher oder an einem Handy im selben Raum.' },
      { t: 'ol', items: [
        'Alle anderen Streams und Downloads kurz pausieren.',
        'Die Messung am Gerät im Wohnzimmer starten, nicht am Router.',
        'Den Wert mit der Rechnung aus dem Haushaltsrechner vergleichen.',
        'Die Messung zu einer zweiten Tageszeit wiederholen, etwa am späten Abend.',
      ] },
      { t: 'h2', x: 'WLAN oder Kabel?' },
      { t: 'p', x: 'Der Tarif Ihres Anbieters beschreibt nur den Weg bis zum Router. Im Haus entscheidet das WLAN, wie viel davon ankommt. Wände, Entfernung und fremde Netze im Haus drücken die Rate, und sie schwankt. Ein Kabel dagegen liefert Tag und Nacht ähnliche Werte. Für den Hauptfernseher in 4K lohnt deshalb der Weg zum Kabel fast immer. Bei Boxen und Fernsehern mit Netzwerkbuchse ist das ein Kabel, bei Sticks ein LAN-Adapter.' },
      { t: 'ul', items: [
        '**Kabel:** gleichmäßige Rate, ideal für den Fernseher mit 4K.',
        '**WLAN 5 GHz:** schnell, aber mit begrenzter Reichweite durch Wände.',
        '**WLAN 2,4 GHz:** weiter reichend, aber langsamer und anfälliger für Störungen.',
        '**Powerline und Mesh:** gut, wenn der Weg zum Router nicht anders zu überbrücken ist.',
      ] },
      { t: 'h2', x: 'Was bei zu wenig Bandbreite hilft' },
      { t: 'p', x: 'Reicht die Rate nicht, können Sie die Auflösung der App senken. Viele Player-Apps wählen die Qualität nicht selbst, sondern spielen das ab, was der Sender liefert. Dann hilft es, einen Sender in Full HD statt in 4K zu wählen oder die Streams zu verteilen. Läuft nur eine Person in 4K, ändern Sie den Plan der übrigen. Wer die IPTV Bandbreite 4K einmal gemessen hat, kennt seine Reserve. Zeigt der Fernseher trotz guter Messwerte Ruckeln, lesen Sie [Ruckeln bei IPTV: die Prüfliste](/blog/iptv-ruckelt/).' },
      { t: 'h2', x: 'Häufige Fragen zur Bandbreite' },
      { t: 'faq', items: [
        { q: 'Ist die Uploadrate wichtig?', a: 'Für das Fernsehschauen zählt der Download. Die Uploadrate spielt nur eine Rolle, wenn nebenbei große Dateien hochgeladen werden.' },
        { q: 'Reichen 16 Mbit/s für einen 4K-Stream?', a: 'Auf dem Papier ja, denn der Mindestwert liegt bei 15 Mbit/s. In der Praxis bleibt wenig Reserve. Besser sind 25 Mbit/s je Stream.' },
        { q: 'Zählt das WLAN oder der Tarif?', a: 'Beides. Der Tarif begrenzt, was am Router ankommt, das WLAN, was am Fernseher ankommt. Gemessen wird deshalb am Gerät.' },
      ] },
    ],
  },
];

// Zusätzliche Bilder und Weiterlesen-Karten für die ersten drei Artikel (Upgrade 22. Dezember 2026)
const beforeH2 = (post, k, blocks) => {
  let n = -1;
  const idx = post.blocks.findIndex((b) => b.t === 'h2' && ++n === k);
  post.blocks.splice(idx < 0 ? post.blocks.length : idx, 0, ...blocks);
};
const extend = (slug, inserts, more, heading = 'Weiterlesen im IPTV Ratgeber', closing = '') => {
  const p = basePosts.find((x) => x.slug === slug);
  inserts.sort((a, b) => b[0] - a[0]).forEach(([k, blocks]) => beforeH2(p, k, blocks));
  p.blocks.push({ t: 'h2', x: heading }, { t: 'related', keys: more });
  if (closing) p.blocks.push({ t: 'p', x: closing });
  p.updated = '2026-12-22';
};
extend('iptv-ruckelt', [
  [2, [{ t: 'img', name: 'iptv-bandbreite-ethernet-wlan-vergleich', caption: 'Ein LAN-Kabel ist stabiler als WLAN, besonders abends.' }]],
  [4, [{ t: 'img', name: 'iptv-box-anschluss-router-hdmi-diagramm', caption: 'Der kürzeste Weg vom Router zum Gerät hat die wenigsten Fehlerquellen.' }]],
  [6, [{ t: 'img', name: 'iptv-vpn-tunnel-geschwindigkeit-diagramm', caption: 'Auch ein VPN kann das Bild bremsen, wenn der Weg der Daten länger wird.' }]],
], ['bandbreite', 'epg', 'vpn'], 'Weiterlesen im IPTV Ratgeber', 'Wenn IPTV ruckelt und die Prüfliste nicht reicht, helfen diese Beiträge weiter.');
extend('iptv-bandbreite-4k', [
  [2, [{ t: 'img', name: 'iptv-4k-bandbreite-balken-diagramm', caption: 'Richtwerte je Auflösung im Vergleich, gerechnet pro Stream.' }]],
], ['vier', 'ruckelt', 'vpn']);
extend('m3u-playlist-iptv-xtream-codes', [
  [2, [{ t: 'img', name: 'm3u-adresse-in-der-app-eintragen-diagramm', caption: 'Bei M3U tragen Sie eine Adresse statt dreier Felder ein.' }]],
], ['m3u', 'handy', 'bestapp']);

export const posts = [...basePosts, ...morePosts];

export const postBySlug = (slug) => posts.find((p) => p.slug === slug);
