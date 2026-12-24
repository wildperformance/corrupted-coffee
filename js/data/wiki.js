export const WIKI_CARDS = [
  {
    id: "W01",
    cat: "science",
    badge: "Wissen • Temperatur",
    title: "Brüh- & Trinktemperatur",
    sub: "Warum kühler brühen und abgekühlt trinken alles verändert",
    svgs: [`
      <svg viewBox="0 0 340 192" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="thermGradCC" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stop-color="#38BDF8"/>
            <stop offset="35%" stop-color="#34D399"/>
            <stop offset="70%" stop-color="#FBBF24"/>
            <stop offset="100%" stop-color="#FB7185"/>
          </linearGradient>
          <linearGradient id="coolAreaCC" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#34D399" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#34D399" stop-opacity="0.03"/>
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="336" height="188" rx="12" fill="var(--svg-bg)"/>

        <!-- LINKE HÄLFTE: PRÄZISIONS-THERMOMETER -->
        <rect x="10" y="10" width="154" height="172" rx="10" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="87" y="27" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="800" fill="var(--svg-ink)">1. Brühtemperatur</text>

        <rect x="22" y="38" width="12" height="106" rx="6" fill="var(--svg-card-alt)" stroke="var(--svg-ink)" stroke-width="1.5"/>
        <rect x="24.5" y="42" width="7" height="100" rx="3.5" fill="url(#thermGradCC)"/>
        <circle cx="28" cy="148" r="9.5" fill="#38BDF8" stroke="var(--svg-ink)" stroke-width="1.5"/>

        <line x1="36" y1="46" x2="43" y2="46" stroke="#FB7185" stroke-width="1.8"/>
        <text x="46" y="49" font-family="JetBrains Mono, monospace" font-size="8.6" font-weight="800" fill="#FB7185">91–94 °C</text>
        <text x="95" y="49" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" fill="var(--svg-muted)">Hell (Säure)</text>

        <line x1="36" y1="74" x2="43" y2="74" stroke="#FBBF24" stroke-width="1.8"/>
        <text x="46" y="77" font-family="JetBrains Mono, monospace" font-size="8.6" font-weight="800" fill="#FBBF24">80–85 °C</text>
        <text x="95" y="77" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" font-weight="700" fill="var(--svg-ink)">Ultra-Sweet!</text>

        <line x1="36" y1="100" x2="43" y2="100" stroke="#34D399" stroke-width="1.8"/>
        <text x="46" y="103" font-family="JetBrains Mono, monospace" font-size="8.6" font-weight="800" fill="#34D399">82–88 °C</text>
        <text x="95" y="103" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" fill="var(--svg-muted)">Dark / Candy</text>

        <line x1="36" y1="128" x2="43" y2="128" stroke="#38BDF8" stroke-width="1.8"/>
        <text x="46" y="131" font-family="JetBrains Mono, monospace" font-size="8.6" font-weight="800" fill="#38BDF8">50–60 °C</text>
        <text x="95" y="131" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" fill="#38BDF8">Samo Bloom</text>

        <rect x="44" y="148" width="112" height="22" rx="6" fill="var(--violet-bg)"/>
        <text x="100" y="162" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="800" fill="var(--violet-bright)">Immer ≥ 3 °C Schritte!</text>

        <!-- RECHTE HÄLFTE: ABKÜHL- & SENSORIK-KURVE -->
        <rect x="172" y="10" width="158" height="172" rx="10" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="251" y="27" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="800" fill="var(--svg-ink)">2. Trinktemperatur-Kurve</text>

        <line x1="190" y1="126" x2="318" y2="126" stroke="var(--svg-muted)" stroke-width="1.2"/>
        <line x1="190" y1="40" x2="190" y2="126" stroke="var(--svg-muted)" stroke-width="1.2"/>

        <rect x="191" y="41" width="126" height="25" fill="var(--rescue-bg)"/>
        <text x="254" y="52" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="800" fill="#FB7185">✕ 56–60 °C Bitter-Peak</text>
        <text x="254" y="62" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.4" fill="#FB7185">Zunge betäubt, wenig Aroma</text>

        <rect x="191" y="76" width="126" height="38" fill="url(#coolAreaCC)"/>
        <line x1="190" y1="76" x2="318" y2="76" stroke="#34D399" stroke-width="1" stroke-dasharray="3,2"/>
        <line x1="190" y1="114" x2="318" y2="114" stroke="#34D399" stroke-width="1" stroke-dasharray="3,2"/>

        <path d="M194,46 Q224,68 252,85 T314,110" fill="none" stroke="var(--violet-bright)" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="250" cy="84" r="4.2" fill="#FBBF24" stroke="var(--svg-card)" stroke-width="1.3"/>
        <text x="257" y="87" font-family="Plus Jakarta Sans, sans-serif" font-size="7.8" font-weight="800" fill="#FBBF24">44 °C: Max. Süße</text>
        <circle cx="296" cy="104" r="4.2" fill="#34D399" stroke="var(--svg-card)" stroke-width="1.3"/>
        <text x="254" y="108" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.8" font-weight="800" fill="#34D399">31–37 °C: Volle Frucht!</text>

        <rect x="180" y="134" width="142" height="38" rx="7" fill="var(--abacaplus-bg)"/>
        <text x="251" y="148" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="800" fill="#34D399">Kanne abdecken + kleine Schlucke</text>
        <text x="251" y="161" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.6" fill="var(--svg-ink)">in Tulpen-Tasse (kühlt 2× schneller)</text>
      </svg>`],
    metrics: [
      { lbl: "Brühen (Hell)", val: "80–94 °C" },
      { lbl: "Samo Bloom", val: "50–60 °C" },
      { lbl: "Bitter-Peak ✕", val: "56–60 °C" },
      { lbl: "Trink-Optimum", val: "31–44 °C" }
    ],
    bullets: [
      "<strong>Brühtemperatur nach Zielprofil:</strong> 91–94 °C bringt lebendige Säure-Struktur; 80–86 °C senkt Bitterstoffe drastisch und betont florale Süße – selbst bei ultra-hellen Röstungen.",
      "<strong>Immer ≥ 3 °C Sprünge testen:</strong> Wasserkocher schwanken um ±1 °C; kleine 1 °C-Schritte sind sensorisch kaum unterscheidbar.",
      "<strong>Samo Bloom (50–60 °C):</strong> Den ersten Bloom kühl gießen, damit flüchtige Frucht- und Blüten-Ester nicht sofort verdampfen.",
      "<strong>Trinktemperatur (31–44 °C):</strong> Bei 56–60 °C nimmt die Zunge Bitterkeit maximal wahr. Bei 44 °C ist Kaffee am süßesten, bei 31–37 °C erreicht das Aroma über die retronasale Wahrnehmung sein Maximum."
    ],
    tip: "<strong>Karaffen-Trick:</strong> Karaffe nach dem Brühen abdecken (hält Aromen drin) und kleine Schlucke in eine Tulpen-Tasse gießen – dort kühlt der Kaffee doppelt so schnell auf Trinktemperatur ab."
  },
  {
    id: "W02",
    cat: "science",
    badge: "Wissen • Extraktion",
    title: "Bitter vs. Adstringierend & Gieß-Physik",
    sub: "Geschmack gezielt steuern über Mahlgrad, Gießhöhe & Pours",
    svgs: [`
      <svg viewBox="0 0 340 192" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="188" rx="12" fill="var(--svg-bg)"/>

        <!-- OBEN LINKS: BITTER -->
        <rect x="10" y="10" width="155" height="92" rx="10" fill="var(--svg-card)" stroke="rgba(251,113,133,0.45)" stroke-width="1.3"/>
        <circle cx="29" cy="29" r="11" fill="var(--rescue-bg)"/>
        <path d="M29 21c2.5 3.5 4.5 5.5 4.5 8.5a4.5 4.5 0 0 1-9 0c0-2.2 1.2-4.5 4.5-8.5z" fill="#FB7185"/>
        <text x="46" y="27" font-family="Plus Jakarta Sans, sans-serif" font-size="10.4" font-weight="800" fill="#FB7185">Bitter (Geschmack)</text>
        <text x="46" y="38" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="var(--svg-muted)">Dunkler Kakao / Röstnote</text>
        <line x1="18" y1="47" x2="157" y2="47" stroke="var(--svg-border)"/>
        <text x="18" y="62" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" font-weight="800" fill="var(--svg-ink)">1. Temp. −3 bis −5 °C</text>
        <text x="18" y="76" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" font-weight="800" fill="var(--svg-ink)">2. Mahlgrad gröber stellen</text>
        <text x="18" y="90" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" fill="var(--svg-muted)">3. Kürzere Ratio (1:14)</text>

        <!-- OBEN RECHTS: ADSTRINGIEREND -->
        <rect x="175" y="10" width="155" height="92" rx="10" fill="var(--svg-card)" stroke="rgba(52,211,153,0.45)" stroke-width="1.3"/>
        <circle cx="194" cy="29" r="11" fill="var(--abacaplus-bg)"/>
        <path d="M188 26q6 5.5 12 0M188 32q6 5.5 12 0" stroke="#34D399" stroke-width="2" fill="none" stroke-linecap="round"/>
        <text x="211" y="27" font-family="Plus Jakarta Sans, sans-serif" font-size="10.4" font-weight="800" fill="#34D399">Adstringierend</text>
        <text x="211" y="38" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="var(--svg-muted)">Pelzig / trocken auf der Zunge</text>
        <line x1="183" y1="47" x2="322" y2="47" stroke="var(--svg-border)"/>
        <text x="183" y="62" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" font-weight="800" fill="var(--svg-ink)">1. Max. 2–3 Pours (nie 5!)</text>
        <text x="183" y="76" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" font-weight="800" fill="var(--svg-ink)">2. Deutlich gröber mahlen</text>
        <text x="183" y="90" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" fill="var(--svg-muted)">3. Kein Swirl (nicht schwenken)</text>

        <!-- UNTEN: GIESSPHYSIK DIAGRAMM -->
        <rect x="10" y="110" width="320" height="72" rx="10" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="22" y="127" font-family="Plus Jakarta Sans, sans-serif" font-size="9.6" font-weight="800" fill="var(--svg-ink)">Gieß-Physik: Zeit steuern ohne Mühle zu verstellen</text>

        <rect x="20" y="134" width="146" height="40" rx="7" fill="var(--violet-bg)"/>
        <path d="M33,139 L33,157 M33,160 L33,162 M33,165 L33,167" stroke="var(--violet-bright)" stroke-width="2.4" stroke-linecap="round"/>
        <text x="45" y="149" font-family="Plus Jakarta Sans, sans-serif" font-size="8.6" font-weight="800" fill="var(--violet-bright)">Hoch &amp; schnell (9–10 ml/s)</text>
        <text x="45" y="163" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="var(--svg-ink)">Verwirbelt Bett → +10–15 s &amp; Säure</text>

        <rect x="174" y="134" width="146" height="40" rx="7" fill="var(--abaca-bg)"/>
        <path d="M187,147 L187,167" stroke="#38BDF8" stroke-width="2.6" stroke-linecap="round"/>
        <text x="199" y="149" font-family="Plus Jakarta Sans, sans-serif" font-size="8.6" font-weight="800" fill="#38BDF8">Tief &amp; ruhig (5 ml/s)</text>
        <text x="199" y="163" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="var(--svg-ink)">Laminarer Fluss → schneller &amp; runder</text>
      </svg>`],
    metrics: [
      { lbl: "Mahlgrad-Regel", val: "„Go Coarser!“" },
      { lbl: "Pour-Limit", val: "Max. 2–3 Pours" },
      { lbl: "Hoch / Schnell", val: "+10–15 s Zeit" },
      { lbl: "Tief / Ruhig", val: "Schneller & rund" }
    ],
    bullets: [
      "<strong>Bitterkeit (Geschmack wie dunkler Kakao):</strong> Temperatur um 3–5 °C senken, etwas gröber mahlen oder kürzeres Verhältnis (1:14) wählen.",
      "<strong>Adstringenz (trockenes, pelziges Mundgefühl):</strong> Entsteht durch zu viele Aufgüsse (4–5 Pours) oder zu feinen Mahlgrad. Bleibe bei 2–3 Pours und verzichte auf Swirls.",
      "<strong>Gieß-Physik ohne Mühlen-Verstellung:</strong> Ein zügiger Guss (9–10 ml/s) aus etwas mehr Höhe (kurz bevor der Strahl aufbricht) verwirbelt Fines an die Filterwand und verlängert die Zeit um 10–15 Sek. Ruhiges, tiefes Gießen (5 ml/s) beschleunigt den Durchlauf."
    ],
    tip: "<strong>Immer nur eine Variable ändern:</strong> Sensorik geht vor Stoppuhr! Gehe auf der ZP6 im V60 nicht unter <strong>4.0 (40 Klicks)</strong> – egal ob Klassik oder Neo. Bremse zu schnelle Aufgüsse primär über das <strong>Filterpapier</strong> (Abaca → Abaca+ → T-92), statt immer feiner zu mahlen."
  },
  {
    id: "W03",
    cat: "science",
    badge: "Wissen • Frische",
    title: "Kaffee lagern, ruhen lassen & einfrieren",
    sub: "Resting, Aromaventil abkleben & Bohnen richtig einfrieren",
    svgs: [`
      <svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="186" rx="12" fill="var(--svg-bg)"/>
        <!-- Kaffeebeutel Illustration -->
        <rect x="18" y="16" width="104" height="158" rx="11" fill="var(--svg-card)" stroke="var(--violet-bright)" stroke-width="2"/>
        <line x1="25" y1="34" x2="115" y2="34" stroke="#34D399" stroke-width="2.5"/>
        <line x1="25" y1="39" x2="115" y2="39" stroke="#34D399" stroke-width="1.2" stroke-dasharray="3,2"/>
        <!-- Etikett -->
        <rect x="30" y="50" width="80" height="58" rx="7" fill="var(--svg-card-alt)" stroke="var(--svg-border)"/>
        <text x="70" y="70" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8.6" font-weight="800" fill="var(--violet-bright)">CORRUPTED</text>
        <text x="70" y="82" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.8" font-weight="700" fill="var(--svg-ink)">COFFEE</text>
        <circle cx="70" cy="96" r="5" fill="#A855F7"/>
        <!-- Ventil + Tape -->
        <circle cx="70" cy="132" r="10.5" fill="var(--svg-card-alt)" stroke="var(--svg-ink)" stroke-width="1.5"/>
        <rect x="47" y="126.5" width="46" height="11" rx="2.5" fill="#FB7185" opacity="0.92" transform="rotate(-12 70 132)"/>
        <text x="70" y="159" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" font-weight="800" fill="#FB7185">Ventil abkleben!</text>

        <!-- 3 Regeln rechts -->
        <rect x="136" y="16" width="190" height="48" rx="9" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="148" y="35" font-family="Plus Jakarta Sans, sans-serif" font-size="10.2" font-weight="800" fill="#34D399">1. Erst ruhen lassen (Resting)</text>
        <text x="148" y="51" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" fill="var(--svg-muted)">Hell: 2–4 Wochen • Medium: 1–2 Wochen</text>

        <rect x="136" y="71" width="190" height="48" rx="9" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="148" y="90" font-family="Plus Jakarta Sans, sans-serif" font-size="10.2" font-weight="800" fill="var(--svg-ink)">2. In der Tüte + Zip-Beutel</text>
        <text x="148" y="106" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" fill="var(--svg-muted)">Luft rausdrücken • Nicht in große Dosen</text>

        <rect x="136" y="126" width="190" height="48" rx="9" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="148" y="145" font-family="Plus Jakarta Sans, sans-serif" font-size="10.2" font-weight="800" fill="#38BDF8">3. Einfrieren stoppt die Zeit</text>
        <text x="148" y="161" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" fill="var(--svg-muted)">Zugeklebt bei −18 °C • Geschlossen auftauen!</text>
      </svg>`],
    metrics: [
      { lbl: "Ruhezeit Hell", val: "2–4 Wochen" },
      { lbl: "Aromaventil", val: "Zukleben!" },
      { lbl: "Aufbewahrung", val: "Tüte + Zip" },
      { lbl: "Einfrieren", val: "−18 °C (12,5×)" }
    ],
    bullets: [
      "<strong>Resting einplanen:</strong> Frisch geröstet ist oft zu frisch. Helle Röstungen brauchen 2–4 Wochen Ruhezeit, damit überschüssiges CO₂ entweicht und sich die Süße öffnet (Medium/Dark: 1–2 Wochen).",
      "<strong>Einweg-Ventil mit Klebeband verschließen:</strong> Bei hellen Röstungen sofort, bei dunkleren nach ca. 7 Tagen. Das verbleibende CO₂ schützt wie ein Schutzgas vor Sauerstoff.",
      "<strong>Originalbeutel schlägt Vorratsdose:</strong> Beim Umfüllen in Dosen gelangt viel Sauerstoff an die Bohnen. Luft aus dem Beutel drücken und zusätzlich in einen Zip-Beutel legen.",
      "<strong>Einfrieren bei −18 °C:</strong> Ganze Tüte im Zip-Beutel einfrieren. Vor dem Öffnen 12 Std. geschlossen auf Raumtemperatur auftauen lassen, damit kein Kondenswasser entsteht."
    ],
    tip: "<strong>Einzeldosen im Gefrierfach:</strong> Zentrifugenröhrchen (PP, bis zum Rand gefüllt ohne Kopfraum) lassen sich direkt gefroren oder nach 45 Min. Auftauen vermahlen."
  },
  {
    id: "W04",
    cat: "pourover",
    badge: "Rezept • V60 Non-Decaf",
    title: "V60 Klassik (3-Pour / 2× Bloom)",
    sub: "Das universelle 1:15 Rezept für koffeinhaltige Filterkaffees",
    svgs: [`
      <svg viewBox="0 0 340 186" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="182" rx="12" fill="var(--svg-bg)"/>
        <!-- V60 Kegel -->
        <polygon points="32,34 142,34 99,116 75,116" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M142,45 C159,45 159,78 128,84" fill="none" stroke="var(--svg-ink)" stroke-width="2.2"/>
        <!-- 3 Wasser-Ebenen -->
        <polygon points="72,97 102,97 98,113 76,113" fill="var(--svg-coffee)"/>
        <polygon points="62,80 112,80 102,97 72,97" fill="#FBBF24" opacity="0.6"/>
        <polygon points="51,62 123,62 112,80 62,80" fill="#A855F7" opacity="0.52"/>
        <polygon points="40,42 134,42 123,62 51,62" fill="#34D399" opacity="0.42"/>
        <path d="M87,15 L87,28 M82,24 L87,29 L92,24" stroke="var(--violet-bright)" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <!-- Karaffe -->
        <path d="M63,123 L111,123 L120,162 C121,167 117,170 111,170 L63,170 C57,170 53,167 54,162 Z" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="2"/>
        <path d="M57,146 L117,146 L120,163 C121,167 117,169 111,169 L63,169 C57,169 53,167 54,163 Z" fill="#A855F7" opacity="0.72"/>

        <!-- Timeline Cards rechts -->
        <rect x="170" y="16" width="156" height="45" rx="9" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <circle cx="189" cy="38.5" r="11" fill="#FBBF24"/>
        <text x="189" y="42.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800" fill="#141022">1</text>
        <text x="207" y="34" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="800" fill="var(--svg-ink)">Bloom 1 • 0:00</text>
        <text x="207" y="49" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--svg-muted)">45 g (Kein Swirl!)</text>

        <rect x="170" y="69" width="156" height="45" rx="9" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <circle cx="189" cy="91.5" r="11" fill="#A855F7"/>
        <text x="189" y="95.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800" fill="#FFFFFF">2</text>
        <text x="207" y="87" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="800" fill="var(--svg-ink)">Bloom 2 • 0:30</text>
        <text x="207" y="102" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--svg-muted)">+45 g → 90 g (CO₂ raus)</text>

        <rect x="170" y="122" width="156" height="45" rx="9" fill="var(--svg-card)" stroke="#34D399" stroke-width="1.4"/>
        <circle cx="189" cy="144.5" r="11" fill="#34D399"/>
        <text x="189" y="148.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800" fill="#141022">3</text>
        <text x="207" y="140" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="800" fill="var(--svg-ink)">Hauptguss • 1:00</text>
        <text x="207" y="155" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#34D399" font-weight="700">+135 g → 225 g zügig</text>
      </svg>`],
    metrics: [
      { lbl: "Dosis / Wasser", val: "15 g : 225 ml" },
      { lbl: "Bloom 1 (0:00)", val: "45 g (kein Swirl)" },
      { lbl: "Bloom 2 (0:30)", val: "+45 g → 90 g" },
      { lbl: "Hauptguss (1:00)", val: "→ 225 g (10 ml/s)" }
    ],
    bullets: [
      "<strong>Vorbereitung:</strong> Filterpapier heiß ausspülen, 15 g Kaffee einfüllen und glatt klopfen.",
      "<strong>0:00 – Erster Bloom (45 g):</strong> Zügig alle Bohnen benetzen (ca. 7 ml/s). Nicht schwenken (kein Swirl), damit keine Fines in die Spitze wandern.",
      "<strong>0:30 – Zweiter Bloom (auf 90 g):</strong> Nochmal 45 g aufgießen – treibt restliches CO₂ aus und verhindert Channeling.",
      "<strong>1:00 – Hauptguss (auf 225 g):</strong> Zügig (9–10 ml/s) in kleinen Kreisen in der Mitte eingießen. Ziel-Durchlaufzeit: 2:00–2:30 Min."
    ],
    tip: "<strong>Zeit-Kalibrierung (Klassik vs. Neo):</strong> Im <strong>V60 Neo</strong> kannst du etwas feiner mahlen (−0.2 Klicks), aber nie unter <strong>4.0</strong>: Mit Neo + Gefroren sind <strong>1:30–2:00 Min.</strong> völlig normal und belohnen mit mehr Klarheit und besserem Geschmack in der Tasse."
  },
  {
    id: "W05",
    cat: "pourover",
    badge: "Rezept • V60 Decaf",
    title: "V60 Decaf (2-Pour / 1× Bloom)",
    sub: "Sanfte Extraktion für entkoffeinierte Spezialitätenkaffees",
    svgs: [`
      <svg viewBox="0 0 340 186" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="182" rx="12" fill="var(--svg-bg)"/>
        <polygon points="32,34 142,34 99,116 75,116" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M142,45 C159,45 159,78 128,84" fill="none" stroke="var(--svg-ink)" stroke-width="2.2"/>
        <polygon points="72,97 102,97 98,113 76,113" fill="var(--svg-coffee)"/>
        <polygon points="59,76 115,76 102,97 72,97" fill="#38BDF8" opacity="0.5"/>
        <polygon points="41,44 133,44 115,76 59,76" fill="#34D399" opacity="0.35"/>
        <path d="M63,123 L111,123 L120,162 C121,167 117,170 111,170 L63,170 C57,170 53,167 54,162 Z" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="2"/>
        <path d="M57,146 L117,146 L120,163 C121,167 117,169 111,169 L63,169 C57,169 53,167 54,163 Z" fill="#38BDF8" opacity="0.72"/>

        <rect x="170" y="20" width="156" height="53" rx="9" fill="var(--svg-card)" stroke="#38BDF8" stroke-width="1.3"/>
        <circle cx="189" cy="46.5" r="11" fill="#38BDF8"/>
        <text x="189" y="50.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800" fill="#141022">1</text>
        <text x="207" y="42" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="800" fill="var(--svg-ink)">Nur 1× Bloom • 0:00</text>
        <text x="207" y="56" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#38BDF8">45 g sanft (wenig CO₂)</text>

        <rect x="170" y="83" width="156" height="53" rx="9" fill="var(--svg-card)" stroke="#34D399" stroke-width="1.3"/>
        <circle cx="189" cy="109.5" r="11" fill="#34D399"/>
        <text x="189" y="113.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800" fill="#141022">2</text>
        <text x="207" y="105" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="800" fill="var(--svg-ink)">Hauptguss • 0:30</text>
        <text x="207" y="119" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#34D399">+180 g → 225 g ruhig</text>

        <rect x="170" y="144" width="156" height="25" rx="7" fill="var(--abaca-bg)"/>
        <text x="248" y="160" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" font-weight="800" fill="#38BDF8">Gröber mahlen + Abaca Papier!</text>
      </svg>`],
    metrics: [
      { lbl: "Dosis / Wasser", val: "15 g : 225 ml" },
      { lbl: "Bloom (0:00)", val: "45 g (1× sanft)" },
      { lbl: "Hauptguss (0:30)", val: "→ 225 g ruhig" },
      { lbl: "Temperatur", val: "85–87 °C" }
    ],
    bullets: [
      "<strong>Warum nur 1× Bloom:</strong> Durch die Entkoffeinierung enthält die Bohne kaum noch CO₂, ist aber deutlich poröser und löslicher.",
      "<strong>Schnelles Papier & gröberer Mahlgrad:</strong> Cafec Abaca (Range 3.8–4.9 auf ZP6) verhindert, dass die vielen Decaf-Fines den Filter verstopfen.",
      "<strong>Kühler brühen (85–87 °C):</strong> Bewahrt Fruchtigkeit und Süße und verhindert einen trockenen, holzigen Nachgeschmack."
    ],
    tip: "<strong>Zielzeit 1:45–2:10 Min. (V60 Neo: ~1:20–1:45 Min.):</strong> Sobald das Wasser durchgelaufen ist, Filter direkt abnehmen. <em>Decaf-Spielraum:</em> Neben gröberen Settings funktionieren bei Decaf oft auch <strong>3.8–3.9</strong> (1–2 Klicks feiner) hervorragend."
  },
  {
    id: "W06",
    cat: "pourover",
    badge: "Rezept • 2 Tassen (30 g)",
    title: "V60 Großer Aufguss (30 g • „Two & Through“)",
    sub: "Zwei volle Tassen (450 ml) ohne Qualitäts- oder Aromaverlust",
    svgs: [`
      <svg viewBox="0 0 340 186" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="182" rx="12" fill="var(--svg-bg)"/>
        <polygon points="24,24 148,24 99,118 73,118" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M148,36 C167,36 167,74 134,81" fill="none" stroke="var(--svg-ink)" stroke-width="2.2"/>
        <polygon points="63,86 109,86 97,114 75,114" fill="var(--svg-coffee)"/>
        <polygon points="54,69 118,69 109,86 63,86" fill="#FBBF24" opacity="0.55"/>
        <polygon points="43,51 129,51 118,69 54,69" fill="#A855F7" opacity="0.48"/>
        <polygon points="31,31 141,31 129,51 43,51" fill="#34D399" opacity="0.4"/>
        <path d="M57,124 L115,124 L125,163 C126,168 122,171 116,171 L56,171 C50,171 46,168 47,163 Z" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="2"/>
        <path d="M50,140 L122,140 L125,164 C126,168 122,170 116,170 L56,170 C50,170 46,168 47,164 Z" fill="#FBBF24" opacity="0.72"/>

        <rect x="172" y="14" width="154" height="35" rx="8" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="182" y="29" font-family="Plus Jakarta Sans, sans-serif" font-size="9.8" font-weight="800" fill="var(--svg-ink)">1. Sanft • 0:00 → 90 g</text>
        <text x="182" y="42" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" fill="var(--svg-muted)">Spirale (5 g/s), tiefes Bett benetzen</text>

        <rect x="172" y="53" width="154" height="35" rx="8" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="182" y="68" font-family="Plus Jakarta Sans, sans-serif" font-size="9.8" font-weight="800" fill="var(--svg-ink)">2. Sanft • 0:20 → 155 g</text>
        <text x="182" y="81" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" fill="var(--svg-muted)">CO₂ lösen, trockene Stellen füllen</text>

        <rect x="172" y="92" width="154" height="35" rx="8" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="182" y="107" font-family="Plus Jakarta Sans, sans-serif" font-size="9.8" font-weight="800" fill="var(--svg-ink)">3. Sanft • 0:40 → 205 g</text>
        <text x="182" y="120" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" fill="var(--svg-muted)">Drittes Vorbrühen vor Hauptguss</text>

        <rect x="172" y="131" width="154" height="39" rx="8" fill="var(--violet-bg)" stroke="var(--violet)" stroke-width="1.4"/>
        <text x="182" y="147" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="800" fill="var(--violet-bright)">4. Blast • 1:00 → 450 g</text>
        <text x="182" y="161" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" fill="var(--svg-ink)">So schnell wie möglich in die Mitte!</text>
      </svg>`],
    metrics: [
      { lbl: "Dosis / Wasser", val: "30 g : 450 ml" },
      { lbl: "Filterhalter", val: "V60 02 oder 03!" },
      { lbl: "Temperatur", val: "85–87 °C" },
      { lbl: "ZP6 Klicks", val: "+0.5–0.8 gröber" }
    ],
    bullets: [
      "<strong>3× sanftes Vorbrühen im 20-Sekunden-Takt:</strong> 0:00 → <strong>90 g</strong> (Spirale, 5 g/s), 0:20 → <strong>155 g</strong>, 0:40 → <strong>205 g</strong>. Durch das tiefe Bett braucht das Wasser drei sanfte Etappen bis nach unten.",
      "<strong>1:00 – Schneller Center-Blast bis 450 g:</strong> Direkt in die Mitte gießen, so zügig wie deine Kanne erlaubt. Erzeugt Süße und Körper bei kurzer Gesamtzeit (2:00–2:30 Min.).",
      "<strong>Kühlere Temperatur (85–88 °C):</strong> Verhindert Bitterkeit bei großen Kaffeemengen."
    ],
    tip: "<strong>Alternative für maximale Florals:</strong> Für maximale Blüten-Komplexität zwei separate 15-g-Aufgüsse brühen; für runden Frühstückskörper ist dieses 30-g-Rezept ideal."
  },
  {
    id: "W07",
    cat: "pourover",
    badge: "Setup • Bett-Tiefe & Halter",
    title: "Grammzahl & Filterhalter-Größe (01 / 02 / 03)",
    sub: "Warum Bett-Tiefe, Kopfraum und Röstvolumen entscheidend sind",
    svgs: [`
      <svg viewBox="0 0 340 186" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="182" rx="12" fill="var(--svg-bg)"/>
        <!-- Links: Zu voll im V60 01 -->
        <rect x="12" y="12" width="152" height="162" rx="10" fill="var(--svg-card)" stroke="rgba(251,113,133,0.55)" stroke-width="1.4"/>
        <text x="88" y="31" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="800" fill="#FB7185">✕ V60 01 mit 25–30 g</text>
        <polygon points="49,52 127,52 98,112 78,112" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="2"/>
        <polygon points="47,49 129,49 119,73 57,73" fill="#FB7185" opacity="0.48"/>
        <polygon points="57,73 119,73 98,111 78,111" fill="var(--svg-coffee)"/>
        <path d="M47,49 Q38,58 40,73" fill="none" stroke="#FB7185" stroke-width="2.2" stroke-dasharray="3,2"/>
        <path d="M129,49 Q138,58 136,73" fill="none" stroke="#FB7185" stroke-width="2.2" stroke-dasharray="3,2"/>
        <text x="88" y="132" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.4" font-weight="800" fill="#FB7185">Filter läuft über!</text>
        <text x="88" y="146" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" fill="var(--svg-muted)">Bett zu tief • Wasser staut</text>
        <text x="88" y="159" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" fill="var(--svg-muted)">Kein Kopfraum zum Gießen</text>

        <!-- Rechts: Richtig im V60 02 / 03 -->
        <rect x="176" y="12" width="152" height="162" rx="10" fill="var(--svg-card)" stroke="rgba(52,211,153,0.55)" stroke-width="1.4"/>
        <text x="252" y="31" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="800" fill="#34D399">✓ V60 02/03 mit Platz</text>
        <polygon points="203,42 301,42 264,117 240,117" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="2"/>
        <polygon points="217,68 287,68 275,91 229,91" fill="#34D399" opacity="0.4"/>
        <polygon points="229,91 275,91 264,116 240,116" fill="var(--svg-coffee)"/>
        <text x="252" y="132" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.4" font-weight="800" fill="#34D399">Genug Kopfraum!</text>
        <text x="252" y="146" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" fill="var(--svg-muted)">Gleichmäßige Betthöhe</text>
        <text x="252" y="159" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" fill="var(--svg-muted)">Zügiger Guss problemlos</text>
      </svg>`],
    metrics: [
      { lbl: "V60 01", val: "15–18 g (2:00–3:00)" },
      { lbl: "V60 02", val: "15–25 g (2:30–3:45)" },
      { lbl: "V60 03", val: "25–30 g+ (3:00–4:30)" },
      { lbl: "Volumen-Faktor", val: "Dark +20% höher" }
    ],
    bullets: [
      "<strong>Nie 25–30 g in den kleinen V60 01 quetschen:</strong> Es fehlt der Kopfraum für den Hauptguss, der Filter läuft über und das Kaffeebett wird viel zu tief.",
      "<strong>Unter 15 g im normalen V60 vermeiden:</strong> Das Bett ist zu flach, Wasser rauscht ohne Widerstand durch (Bypass). Für 7–10 g den Cafec Deep 27 nutzen!",
      "<strong>Volumen statt nur Gewicht:</strong> 15 g dunkle Röstung füllen den Filter fast 20 % höher als 15 g dichte, helle Röstung."
    ],
    tip: "<strong>20-g-Alltagsrezept (V60 02):</strong> 60 g Bloom (0:00) → 120 g Bloom (0:30) → 300 g Hauptguss (1:00), Zielzeit 2:30–3:15 Min."
  },
  {
    id: "W08",
    cat: "pourover",
    badge: "Rezept • Micro-Dosing",
    title: "Cafec Deep 27 (7–10 g Micro-Brews)",
    sub: "Volles Aroma aus winzigen Portionen dank steilem 27°-Winkel",
    svgs: [`
      <svg viewBox="0 0 340 186" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="182" rx="12" fill="var(--svg-bg)"/>
        <text x="54" y="24" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="700" fill="var(--svg-muted)">V60 (60°): 8 g flach</text>
        <polygon points="22,35 86,35 60,84 48,84" fill="var(--svg-cone)" stroke="var(--svg-muted)" stroke-width="1.6"/>
        <polygon points="44,73 64,73 60,83 48,83" fill="var(--svg-coffee)" opacity="0.65"/>

        <text x="128" y="24" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="800" fill="#34D399">Deep 27: tiefes Bett!</text>
        <polygon points="98,33 158,33 135,128 121,128" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="116,90 140,90 135,126 121,126" fill="var(--svg-coffee)"/>
        <polygon points="108,56 148,56 140,90 116,90" fill="#34D399" opacity="0.42"/>
        <rect x="109" y="135" width="38" height="33" rx="6" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="2"/>
        <rect x="111" y="149" width="34" height="17" rx="4" fill="#34D399" opacity="0.78"/>

        <rect x="174" y="16" width="152" height="154" rx="10" fill="var(--svg-card)" stroke="rgba(52,211,153,0.45)" stroke-width="1.3"/>
        <text x="186" y="36" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="800" fill="var(--svg-ink)">5 sanfte Pours (8 g)</text>
        <text x="186" y="57" font-family="JetBrains Mono, monospace" font-size="9.6" fill="var(--svg-ink)">0:00 →  20 g (Bloom 1)</text>
        <text x="186" y="76" font-family="JetBrains Mono, monospace" font-size="9.6" fill="var(--svg-ink)">0:20 →  40 g (Bloom 2)</text>
        <text x="186" y="95" font-family="JetBrains Mono, monospace" font-size="9.6" fill="#34D399" font-weight="800">0:40 →  90 g (+50 g)</text>
        <text x="186" y="114" font-family="JetBrains Mono, monospace" font-size="9.6" fill="var(--svg-ink)">1:00 → 115 g (+25 g)</text>
        <text x="186" y="133" font-family="JetBrains Mono, monospace" font-size="9.6" fill="var(--svg-ink)">1:20 → 140 g (+25 g)</text>
        <line x1="186" y1="143" x2="314" y2="143" stroke="var(--svg-border)"/>
        <text x="186" y="158" font-family="Plus Jakarta Sans, sans-serif" font-size="8.6" font-weight="700" fill="var(--svg-muted)">Ruhig &amp; mittig • &lt; 2:00 Min.</text>
      </svg>`],
    metrics: [
      { lbl: "Standard-Dosis", val: "8 g : 140 ml" },
      { lbl: "ZP6 Klicks", val: "5.5 – 6.5 (grob!)" },
      { lbl: "5 Pours (8 g)", val: "20→40→90→115→140" },
      { lbl: "Zielzeit", val: "< 2:00 Min." }
    ],
    bullets: [
      "<strong>Steiler 27°-Winkel:</strong> Erzeugt selbst bei 7–9 g ein tiefes Kaffeebett, das sich selbst filtert.",
      "<strong>Gröber als im V60 mahlen (5.5–6.5 auf ZP6):</strong> Trotz kleiner Menge nicht fein mahlen – verhindert Clogging und bringt tee-artige Klarheit.",
      "<strong>5 sanfte Pours (8 g → 140 ml):</strong> 20 g (0:00) → 40 g (0:20) → 90 g (0:40) → 115 g (1:00) → 140 g (1:20). Ruhig und mittig ohne Verwirbeln gießen.",
      "<strong>10-g-Variante (4 Pours auf 160–170 ml):</strong> 25 g + 25 g Doppel-Bloom, dann 70 g hoch aufgießen und zum Schluss 40 g."
    ],
    tip: "<strong>Perfekt für Microlots & Nachmittag:</strong> Teilt kostbare Raritäten auf viele Genussmomente auf oder reduziert die Koffeinmenge pro Tasse."
  },
  {
    id: "W09",
    cat: "papers",
    badge: "Papiere • Hersteller-Guide",
    title: "Alle Kegel-Filterpapiere & Spezialfilter",
    sub: "Sibarist, Cafec (T-92, Abaca+, T-90, T-83, Abaca), Hario, Origami, Kono & Flat",
    svgs: [`
      <svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="186" rx="12" fill="var(--svg-bg)"/>
        <!-- 1. Ultra-Fast -->
        <rect x="10" y="10" width="320" height="39" rx="8" fill="var(--svg-card)" stroke="rgba(251,113,133,0.45)" stroke-width="1.2"/>
        <rect x="16" y="16" width="84" height="27" rx="6" fill="var(--rescue-bg)"/>
        <text x="58" y="28" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="800" fill="#FB7185">ULTRA-FAST</text>
        <text x="58" y="39" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.2" fill="#FB7185">15–40 % schneller</text>
        <text x="108" y="28" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="800" fill="var(--svg-ink)">Sibarist FAST &amp; Sibarist B3</text>
        <text x="108" y="40" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="var(--svg-muted)">High-Speed-Vlies • Kein Clogging • Max. Klarheit</text>

        <!-- 2. Fast -->
        <rect x="10" y="54" width="320" height="39" rx="8" fill="var(--svg-card)" stroke="rgba(56,189,248,0.45)" stroke-width="1.2"/>
        <rect x="16" y="60" width="84" height="27" rx="6" fill="var(--abaca-bg)"/>
        <text x="58" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="800" fill="#38BDF8">SCHNELL</text>
        <text x="58" y="83" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.2" fill="#38BDF8">Hoher Durchfluss</text>
        <text x="108" y="72" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="800" fill="var(--svg-ink)">Cafec Abaca • T-90 (TH-3) • Origami</text>
        <text x="108" y="84" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="var(--svg-muted)">+ Hario Japan 40er Karton (ohne Lasche)</text>

        <!-- 3. Medium -->
        <rect x="10" y="98" width="320" height="39" rx="8" fill="var(--svg-card)" stroke="rgba(52,211,153,0.45)" stroke-width="1.2"/>
        <rect x="16" y="104" width="84" height="27" rx="6" fill="var(--abacaplus-bg)"/>
        <text x="58" y="116" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="800" fill="#34D399">MITTEL</text>
        <text x="58" y="127" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.2" fill="#34D399">Linear &amp; ausgewogen</text>
        <text x="108" y="116" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="800" fill="var(--svg-ink)">Cafec Abaca+ • Hario JP (Lasche) • Kono</text>
        <text x="108" y="128" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="var(--svg-muted)">Feine Kreppung • Tee-artige Geschmacks-Trennung</text>

        <!-- 4. Slow / Dense -->
        <rect x="10" y="142" width="320" height="39" rx="8" fill="var(--svg-card)" stroke="rgba(192,132,252,0.5)" stroke-width="1.3"/>
        <rect x="16" y="148" width="84" height="27" rx="6" fill="var(--t92-bg)"/>
        <text x="58" y="160" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="800" fill="#C084FC">LANGSAM</text>
        <text x="58" y="171" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.2" fill="#C084FC">Gezielter Rückstau</text>
        <text x="108" y="160" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="800" fill="var(--svg-ink)">Cafec T-92 (TH-1) • T-83 • Hario NL</text>
        <text x="108" y="172" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="var(--svg-muted)">Mehr Süße &amp; Körper • Gröber mahlen!</text>
      </svg>`,
      `<svg viewBox="0 0 340 186" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="182" rx="12" fill="var(--svg-bg)"/>
        <!-- Links: Viel Feinstaub -->
        <rect x="10" y="10" width="155" height="86" rx="9" fill="var(--svg-card)" stroke="rgba(56,189,248,0.45)" stroke-width="1.2"/>
        <text x="87.5" y="26" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.4" font-weight="800" fill="#38BDF8">Viel Feinstaub (Fines)</text>
        <text x="18" y="42" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" font-weight="700" fill="var(--svg-ink)">● Co-Ferment / Candyshop</text>
        <text x="18" y="54" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" font-weight="700" fill="var(--svg-ink)">● Decaf, Natural &amp; Äthiopien</text>
        <text x="18" y="66" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" font-weight="700" fill="var(--svg-ink)">● Dunkle / Wet-Hulled Lots</text>
        <rect x="18" y="73" width="139" height="17" rx="5" fill="var(--abaca-bg)"/>
        <text x="87.5" y="84.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="800" fill="#38BDF8">→ Abaca • T-90 • Sibarist</text>

        <!-- Rechts: Wenig Feinstaub -->
        <rect x="175" y="10" width="155" height="86" rx="9" fill="var(--svg-card)" stroke="rgba(192,132,252,0.45)" stroke-width="1.2"/>
        <text x="252.5" y="26" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.4" font-weight="800" fill="#C084FC">Wenig Feinstaub (Dicht)</text>
        <text x="183" y="42" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" font-weight="700" fill="var(--svg-ink)">● Ultra-Light (Nordic Light)</text>
        <text x="183" y="54" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" font-weight="700" fill="var(--svg-ink)">● Südamerika Washed</text>
        <text x="183" y="66" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" font-weight="700" fill="var(--svg-ink)">● White / Yellow Honey</text>
        <rect x="183" y="73" width="139" height="17" rx="5" fill="var(--t92-bg)"/>
        <text x="252.5" y="84.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="800" fill="#C084FC">→ T-92 / Abaca+ (Körper)</text>

        <!-- Unten: Spezialfilter-Übersicht -->
        <rect x="10" y="103" width="320" height="73" rx="9" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="20" y="119" font-family="Plus Jakarta Sans, sans-serif" font-size="9.4" font-weight="800" fill="var(--svg-ink)">Weitere Filterformen im Überblick:</text>
        <text x="20" y="134" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" fill="var(--svg-muted)"><tspan font-weight="700" fill="var(--svg-ink)">● Flat-Bottom (Kalita Wave, April, Orea, Sibarist Flat):</tspan> Flaches Bett, runde Süße.</text>
        <text x="20" y="148" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" fill="var(--svg-muted)"><tspan font-weight="700" fill="var(--svg-ink)">● Chemex Bonded:</tspan> Extra schwer – filtert Öle &amp; Fines → glasklar wie Tee (grob mahlen!).</text>
        <text x="20" y="162" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" fill="var(--svg-muted)"><tspan font-weight="700" fill="var(--svg-ink)">● Cafec Deep 27 Abaca &amp; AeroPress (Aesir / Standard):</tspan> Spezialschnitte für 27°-Kegel.</text>
      </svg>`],
    metrics: [
      { lbl: "Ultra-Fast", val: "Sibarist FAST / B3" },
      { lbl: "Schnell", val: "Abaca • T-90 • Origami" },
      { lbl: "Mittel", val: "Abaca+ • Hario JP" },
      { lbl: "Langsam", val: "T-92 • T-83 • Hario NL" }
    ],
    bullets: [
      "<strong>Krepp-Struktur entscheidet (nicht Dicke!):</strong> <em>Cafec T-90 (TH-3)</em> ist 0,28 mm dick, hat aber grobe 2-Seiten-Kreppung → extrem durchlässig. <em>Cafec T-92 (TH-1)</em> ist 0,15 mm dünn, aber innen glatt → gewollter Rückstau für Süße & Körper.",
      "<strong>Cafec Abaca+ vs. Abaca:</strong> <em>Abaca+</em> hat enge, feine Kreppung für linearen Fluss und maximale Tee-Klarheit; <em>Abaca</em> hat maximale Flussrate gegen Clogging.",
      "<strong>Hario-Unterschiede:</strong> <em>Japan 40er Karton (ohne Lasche)</em> = schnell; <em>Japan 100er Beutel (mit Lasche, knisternde Folie)</em> = mittel; <em>Niederlande/EU (glatte Folie)</em> = deutlich langsamer!",
      "<strong>Spezialformen:</strong> <em>Sibarist FAST/B3</em> (High-Speed), <em>Kalita Wave / Orea / April</em> (Flat-Bottom), <em>Chemex Bonded</em> (maximal ölfrei & klar)."
    ],
    tip: "<strong>Immer weiß (sauerstoffgebleicht) wählen:</strong> Ungebleichte braune Papiere bringen oft einen holzigen Eigengeschmack mit."
  },
  {
    id: "W10",
    cat: "papers",
    badge: "Guide • Alle Röstgrade",
    title: "Röstgrade objektiv: Dark bis Ultra-Light & Co-Ferment",
    sub: "So passen sich Dichte, Temperatur, Ratio und Papier an jede Röstung an",
    svgs: [`
      <svg viewBox="0 0 340 188" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="184" rx="12" fill="var(--svg-bg)"/>
        <!-- 1. Dark -->
        <rect x="10" y="10" width="320" height="30" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <circle cx="26" cy="25" r="7.5" fill="#4A2E1B" stroke="var(--svg-ink)" stroke-width="1"/>
        <text x="41" y="28.5" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="800" fill="var(--svg-ink)">Dark</text>
        <text x="108" y="28.5" font-family="JetBrains Mono, monospace" font-size="8.6" font-weight="700" fill="#FB7185">82–85 °C</text>
        <text x="164" y="28.5" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" fill="var(--svg-muted)">Gröber • 1:14 (210 ml) • 2 Pours (kein Rauch)</text>

        <!-- 2. Medium -->
        <rect x="10" y="44" width="320" height="30" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <circle cx="26" cy="59" r="7.5" fill="#7B4F30"/>
        <text x="41" y="62.5" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="800" fill="var(--svg-ink)">Medium</text>
        <text x="108" y="62.5" font-family="JetBrains Mono, monospace" font-size="8.6" font-weight="700" fill="#FBBF24">87–89 °C</text>
        <text x="164" y="62.5" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" fill="var(--svg-muted)">Mittel-grob • 1:15 (225 ml) • 2–3 Pours</text>

        <!-- 3. Light -->
        <rect x="10" y="78" width="320" height="30" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <circle cx="26" cy="93" r="7.5" fill="#B07A4B"/>
        <text x="41" y="96.5" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="800" fill="var(--svg-ink)">Light</text>
        <text x="108" y="96.5" font-family="JetBrains Mono, monospace" font-size="8.6" font-weight="700" fill="#34D399">90–93 °C</text>
        <text x="164" y="96.5" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" fill="var(--svg-muted)">Standard • 1:15–1:16 • 3 Pours (2× Bloom)</text>

        <!-- 4. Ultra-Light -->
        <rect x="10" y="112" width="320" height="30" rx="7" fill="var(--svg-card)" stroke="#38BDF8" stroke-width="1.2"/>
        <circle cx="26" cy="127" r="7.5" fill="#D9AE7E"/>
        <text x="41" y="130.5" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="800" fill="var(--svg-ink)">Ultra-Light</text>
        <text x="108" y="130.5" font-family="JetBrains Mono, monospace" font-size="8.6" font-weight="700" fill="#38BDF8">85 / 94 °C</text>
        <text x="164" y="130.5" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" fill="var(--svg-muted)">T-92 Papier • 3 Pours (85 °C = ultra-sweet)</text>

        <!-- 5. Co-Ferment / Candy -->
        <rect x="10" y="146" width="320" height="32" rx="7" fill="var(--violet-bg)" stroke="var(--violet)" stroke-width="1.3"/>
        <circle cx="26" cy="162" r="7.5" fill="#A855F7"/>
        <text x="41" y="165.5" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="800" fill="var(--violet-bright)">Co-Ferment</text>
        <text x="108" y="165.5" font-family="JetBrains Mono, monospace" font-size="8.6" font-weight="700" fill="var(--violet-bright)">82–86 °C</text>
        <text x="164" y="165.5" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" font-weight="700" fill="var(--svg-ink)">Gröber • Abaca • 2–3 sanfte Pours</text>
      </svg>`],
    metrics: [
      { lbl: "Dark (Agtron ~85)", val: "82–85 °C • 1:14" },
      { lbl: "Medium (~105)", val: "87–89 °C • 1:15" },
      { lbl: "Light / Ultra (120–145)", val: "85 / 91–94 °C • 1:15–16" },
      { lbl: "Co-Ferment / Candy", val: "82–86 °C • Abaca" }
    ],
    bullets: [
      "<strong>Dunkle Röstungen:</strong> Spröde Bohnen, viele Fines, geringes Schüttgewicht, leicht löslich. Niedrige Temperatur (82–85 °C), 1:14 Ratio und 2 Pours bewahren Schokolade & Nuss ohne Rauch.",
      "<strong>Mittlere Röstungen:</strong> Harmonische Balance aus Karamell-Süße und milder Frucht bei 87–89 °C und 1:15.",
      "<strong>Helle & Super Helle Röstungen:</strong> Hohe Bohnendichte, wenig Fines. 3-Pour-Rezept mit doppeltem Bloom; 91–94 °C für brillante Säure oder 85 °C für pure florale Süße.",
      "<strong>Co-Ferments / Thermal Shock:</strong> Extrem hohe Löslichkeit durch Fermentation – kühler (82–86 °C) und mit schnellem Abaca-Papier brühen."
    ],
    tip: "<strong>Neutraler Dial-In:</strong> Beurteile jeden Kaffee zuerst nach seiner Bohnendichte und Aufbereitung – nicht nach Vorurteilen über den Röstgrad."
  },
  {
    id: "W11",
    cat: "other",
    badge: "Rezept • Espresso Klassik",
    title: "Espresso Normale (1:2)",
    sub: "Cremiger Klassiker mit Balance, Süße und dichter Textur",
    svgs: [`
      <svg viewBox="0 0 340 186" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="182" rx="12" fill="var(--svg-bg)"/>
        <!-- Siebträger & Tasse -->
        <rect x="32" y="20" width="88" height="25" rx="5" fill="var(--violet)" stroke="var(--svg-ink)" stroke-width="1.5"/>
        <line x1="120" y1="32.5" x2="156" y2="32.5" stroke="var(--svg-ink)" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M68,45 L68,66 M84,45 L84,66" stroke="#FBBF24" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Espressotasse -->
        <path d="M42,74 L110,74 L104,132 C103,140 96,144 88,144 L64,144 C56,144 49,140 48,132 Z" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="2.2"/>
        <path d="M109,85 C125,85 125,115 106,118" fill="none" stroke="var(--svg-ink)" stroke-width="2.2"/>
        <!-- Crema + Espresso -->
        <rect x="46" y="89" width="60" height="11" fill="#FBBF24"/>
        <path d="M46,100 L106,100 L102,132 C101,138 95,141 88,141 L64,141 C57,141 51,138 50,132 Z" fill="var(--svg-coffee)"/>
        <text x="76" y="166" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.8" font-weight="800" fill="var(--svg-ink)">18 g → 36 g in 28 s</text>

        <!-- Dial-In Guide rechts -->
        <rect x="170" y="18" width="156" height="45" rx="9" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="182" y="36" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="800" fill="var(--svg-ink)">Sieb nach Volumen füllen</text>
        <text x="182" y="51" font-family="Plus Jakarta Sans, sans-serif" font-size="8.5" fill="var(--svg-muted)">Helle Bohnen = dichter (19–21 g)</text>

        <rect x="170" y="70" width="156" height="45" rx="9" fill="var(--svg-card)" stroke="rgba(251,113,133,0.45)"/>
        <text x="182" y="88" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="800" fill="#FB7185">Unter 22 s / sauer?</text>
        <text x="182" y="103" font-family="Plus Jakarta Sans, sans-serif" font-size="8.5" fill="var(--svg-muted)">→ Feiner mahlen (mehr Widerstand)</text>

        <rect x="170" y="122" width="156" height="45" rx="9" fill="var(--svg-card)" stroke="rgba(52,211,153,0.45)"/>
        <text x="182" y="140" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="800" fill="#34D399">Über 33 s / bitter?</text>
        <text x="182" y="155" font-family="Plus Jakarta Sans, sans-serif" font-size="8.5" fill="var(--svg-muted)">→ Gröber mahlen oder bei 1:1.7 stoppen</text>
      </svg>`],
    metrics: [
      { lbl: "Verhältnis", val: "1:2 (18 → 36 g)" },
      { lbl: "Bezugszeit", val: "25–30 Sek." },
      { lbl: "Druck", val: "~9 Bar" },
      { lbl: "Temperatur", val: "88–93 °C" }
    ],
    bullets: [
      "<strong>Siebfüllung nach Volumen:</strong> Fülle das Sieb so, dass nach dem Tampen ca. 1–2 mm Kopfraum zum Duschsieb bleiben. Bei hellen Röstungen passen wegen höherer Dichte oft 19–21 g in ein 18-g-Sieb; bei dunklen eher 17 g.",
      "<strong>Dial-In über Widerstand (Mahlgrad):</strong> Unter 22 s & sauer → feiner mahlen. Über 33 s & bitter → gröber mahlen.",
      "<strong>Geschmack über Output abrunden:</strong> Zu spitz? Bis 1:2.3 (41 g) laufen lassen. Zu schwer? Bei 1:1.7 (31 g) stoppen."
    ],
    tip: "<strong>Totraum beachten:</strong> Nach jeder Mahlgrad-Änderung 2–3 g Kaffee ausmahlen und verwerfen."
  },
  {
    id: "W12",
    cat: "other",
    badge: "Rezept • Espresso Modern",
    title: "Espresso Turbo-Shot (1:2.5 bis 1:3)",
    sub: "Gröber mahlen, schneller beziehen – fruchtige Klarheit ohne Channeling",
    svgs: [`
      <svg viewBox="0 0 340 186" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="182" rx="12" fill="var(--svg-bg)"/>
        <!-- Vergleichskurve Klassik vs Turbo -->
        <rect x="12" y="12" width="180" height="162" rx="10" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="102" y="31" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.2" font-weight="800" fill="var(--svg-ink)">Druck- &amp; Zeitverlauf</text>
        <line x1="32" y1="138" x2="176" y2="138" stroke="var(--svg-muted)" stroke-width="1.4"/>
        <line x1="32" y1="48" x2="32" y2="138" stroke="var(--svg-muted)" stroke-width="1.4"/>
        <!-- Klassisch 9 Bar 30s -->
        <path d="M32,138 L46,58 L150,58 L164,138" fill="none" stroke="var(--svg-muted)" stroke-width="2" stroke-dasharray="4,3"/>
        <text x="116" y="51" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" fill="var(--svg-muted)">Klassisch (9 Bar • 30 s)</text>
        <!-- Turbo 4-6 Bar 14s -->
        <path d="M32,138 L42,84 L88,104 L102,138" fill="none" stroke="var(--violet-bright)" stroke-width="3.2"/>
        <text x="104" y="92" font-family="Plus Jakarta Sans, sans-serif" font-size="9.2" font-weight="800" fill="var(--violet-bright)">Turbo (11–16 s)</text>
        <text x="102" y="158" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" fill="var(--svg-muted)">Gleichmäßiger Fluss • Kein Channeling</text>

        <!-- Vorteile rechts -->
        <rect x="200" y="12" width="128" height="162" rx="10" fill="var(--svg-card)" stroke="rgba(192,132,252,0.45)" stroke-width="1.3"/>
        <text x="212" y="33" font-family="Plus Jakarta Sans, sans-serif" font-size="10.2" font-weight="800" fill="var(--violet-bright)">Warum Turbo?</text>
        <text x="212" y="55" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" fill="var(--svg-ink)">✓ Deutlich gröber mahlen</text>
        <text x="212" y="75" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" fill="var(--svg-ink)">✓ Maximale Frucht &amp; Süße</text>
        <text x="212" y="95" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" fill="var(--svg-ink)">✓ Praktisch null Bitterkeit</text>
        <text x="212" y="115" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" fill="var(--svg-ink)">✓ Funktioniert auf jeder</text>
        <text x="221" y="128" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" fill="var(--svg-ink)">Espressomaschine!</text>
        <rect x="212" y="142" width="104" height="22" rx="6" fill="var(--violet-bg)"/>
        <text x="264" y="157" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="800" fill="var(--violet-bright)">18 g → 45–54 g</text>
      </svg>`],
    metrics: [
      { lbl: "Verhältnis", val: "1:2.5–3 (18 → 50 g)" },
      { lbl: "Bezugszeit", val: "11–16 Sek." },
      { lbl: "Druck", val: "4–6 Bar (automatisch)" },
      { lbl: "Ideal für", val: "Light, Ultra & Candy" }
    ],
    bullets: [
      "<strong>Deutlich gröber mahlen:</strong> Senkt den Puck-Widerstand automatisch auf 4–6 Bar und verhindert Channeling komplett.",
      "<strong>11–16 Sekunden Bezugszeit:</strong> Durch die kurze Kontaktzeit werden primär fruchtige, süße Verbindungen gelöst, bevor bittere Komponenten dominieren.",
      "<strong>Funktioniert auf jeder Maschine:</strong> Kein OPV-Umbau nötig – allein der gröbere Mahlgrad erzeugt das ideale Turbo-Profil."
    ],
    tip: "<strong>Sauer? Länger laufen lassen:</strong> Einfach bis 1:3 (54–60 g) beziehen oder einen winzigen Schritt feiner gehen."
  },
  {
    id: "W13",
    cat: "other",
    badge: "Rezept • Low-Pressure Hybrid",
    title: "Soup / Zuppa (Klassik & Lunga)",
    sub: "Saftiger Espresso-Filter-Hybrid im OXO Rapid Brewer oder AeroPress",
    svgs: [`
      <svg viewBox="0 0 340 186" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="182" rx="12" fill="var(--svg-bg)"/>
        <!-- OXO / Brewer Aufbau -->
        <rect x="24" y="16" width="98" height="126" rx="11" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="2.2"/>
        <rect x="28" y="32" width="90" height="60" fill="#38BDF8" opacity="0.24"/>
        <text x="73" y="65" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.2" font-weight="800" fill="#38BDF8">Wasser + Duschsieb</text>
        <line x1="28" y1="94" x2="118" y2="94" stroke="var(--violet-bright)" stroke-width="2.4"/>
        <rect x="28" y="96" width="90" height="27" fill="var(--svg-coffee)"/>
        <line x1="28" y1="125" x2="118" y2="125" stroke="var(--violet-bright)" stroke-width="2.4"/>
        <text x="73" y="162" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="800" fill="var(--svg-ink)">Papier oben &amp; unten</text>

        <!-- Zwei Varianten rechts -->
        <rect x="140" y="16" width="186" height="71" rx="10" fill="var(--svg-card)" stroke="#38BDF8" stroke-width="1.3"/>
        <text x="152" y="36" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="800" fill="#38BDF8">Zuppa Klassik (Intensiv ~1:3)</text>
        <text x="152" y="53" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--svg-ink)">22 g (ZP6 2.8–3.2) • 85 ml • 98 °C</text>
        <text x="152" y="70" font-family="Plus Jakarta Sans, sans-serif" font-size="8.6" fill="var(--svg-muted)">Anpumpen → 10 s warten → pressen (~60 g)</text>

        <rect x="140" y="98" width="186" height="71" rx="10" fill="var(--svg-card)" stroke="#34D399" stroke-width="1.3"/>
        <text x="152" y="118" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="800" fill="#34D399">Zuppa Lunga (Lang ~1:10)</text>
        <text x="152" y="135" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--svg-ink)">22 g (ZP6 3.3–3.6) • 220 ml • 95 °C</text>
        <text x="152" y="152" font-family="Plus Jakarta Sans, sans-serif" font-size="8.6" fill="var(--svg-muted)">Leicht klopfen → langsam pressen (~190 g)</text>
      </svg>`],
    metrics: [
      { lbl: "ZP6 Klicks", val: "2.8 – 3.3" },
      { lbl: "Zuppa Klassik", val: "22 g : 85 ml (98 °C)" },
      { lbl: "Zuppa Lunga", val: "22 g : 220 ml (95 °C)" },
      { lbl: "Pressen", val: "Sanft vor Zischen" }
    ],
    bullets: [
      "<strong>Aufbau:</strong> Filter-Mahlgrad verwenden, Papierfilter unten UND oben auf dem Kaffeebett platzieren (verteilt das Wasser wie ein Duschsieb).",
      "<strong>Zuppa Klassik (22 g / 85 ml, 98 °C):</strong> Leicht anpumpen bis der Boden benetzt ist, 10 Sek. warten, dann gleichmäßig durchdrücken (ergibt ca. 60 g sirupartigen Shot).",
      "<strong>Zuppa Lunga (22 g / 220 ml, 95 °C):</strong> Etwas gröber (3.3–3.6), 220 ml aufgießen, kurz klopfen und langsam pressen. Kurz vor dem Zischen stoppen!"
    ],
    tip: "<strong>AeroPress-Variante:</strong> Mit Flow-Control / Prismo: 15 g Kaffee auf 150 ml Wasser, Filter-Mahlgrad, ohne Wartezeit langsam pressen."
  },
  {
    id: "W14",
    cat: "other",
    badge: "Rezept • Immersion",
    title: "AeroPress (Bloom & Slow Press)",
    sub: "Drei Regeln für saftige, glasklare AeroPress-Tassen ohne Bitterkeit",
    svgs: [`
      <svg viewBox="0 0 340 186" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="182" rx="12" fill="var(--svg-bg)"/>
        <!-- AeroPress Zylinder -->
        <rect x="40" y="18" width="70" height="108" rx="6" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="2.2"/>
        <rect x="49" y="8" width="52" height="15" rx="3" fill="var(--violet)"/>
        <rect x="44" y="23" width="62" height="8" rx="2" fill="#34D399"/>
        <rect x="43" y="45" width="64" height="60" fill="#FBBF24" opacity="0.25"/>
        <rect x="43" y="105" width="64" height="18" fill="var(--svg-coffee)"/>
        <rect x="34" y="126" width="82" height="8" rx="2" fill="var(--svg-ink)"/>
        <path d="M42,138 L108,138 L104,168 C103,171 100,172 96,172 L54,172 C50,172 47,171 46,168 Z" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="2"/>

        <!-- 3 Goldene Regeln rechts -->
        <rect x="136" y="16" width="190" height="47" rx="9" fill="var(--svg-card)" stroke="#34D399" stroke-width="1.2"/>
        <text x="148" y="35" font-family="Plus Jakarta Sans, sans-serif" font-size="10.2" font-weight="800" fill="#34D399">1. Gröber mahlen (ZP6 3.6–4.1)</text>
        <text x="148" y="51" font-family="Plus Jakarta Sans, sans-serif" font-size="8.6" fill="var(--svg-muted)">Filter-Mahlgrad verhindert Adstringenz</text>

        <rect x="136" y="69" width="190" height="47" rx="9" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="148" y="88" font-family="Plus Jakarta Sans, sans-serif" font-size="10.2" font-weight="800" fill="var(--svg-ink)">2. 45 s Bloom + Stempel aufsetzen</text>
        <text x="148" y="104" font-family="Plus Jakarta Sans, sans-serif" font-size="8.6" fill="var(--svg-muted)">50 ml Bloom (0:45) → 250 ml → Vakuum ziehen</text>

        <rect x="136" y="122" width="190" height="47" rx="9" fill="var(--svg-card)" stroke="#FB7185" stroke-width="1.2"/>
        <text x="148" y="141" font-family="Plus Jakarta Sans, sans-serif" font-size="10.2" font-weight="800" fill="#FB7185">3. Federleicht pressen (45–60 s)</text>
        <text x="148" y="157" font-family="Plus Jakarta Sans, sans-serif" font-size="8.6" fill="var(--svg-muted)">Nur Handgewicht • Vor dem Zischen stoppen!</text>
      </svg>`],
    metrics: [
      { lbl: "Dosis / Wasser", val: "15–17 g : 250 ml" },
      { lbl: "ZP6 Klicks", val: "3.6 – 4.1" },
      { lbl: "Bloom (0:00)", val: "50 ml für 45 Sek." },
      { lbl: "Pressen (2:00)", val: "45–60 s (Handgewicht)" }
    ],
    bullets: [
      "<strong>1. Gröber mahlen (Filtergrad):</strong> Verhindert ungleichmäßige Extraktion und Adstringenz.",
      "<strong>2. Standard-Methode mit 45 s Bloom:</strong> 50 ml aufgießen und schwenken (verhindert unextrahiertes Durchtropfen ohne riskantes Umdrehen). Bei 0:45 auf 250 ml auffüllen und Stempel 1 cm aufsetzen.",
      "<strong>3. Mit dem Gewicht der Hand pressen:</strong> Ab 2:00 Min. über 45–60 Sek. ganz sanft drücken und <strong>sofort stoppen, sobald es zischt</strong>."
    ],
    tip: "<strong>Dosis nach Röstgrad:</strong> 15 g bei Hell (92 °C), 16 g bei Medium (88 °C), 17 g bei Dunkel (82–84 °C)."
  },
  {
    id: "W15",
    cat: "other",
    badge: "Rezept • Signature Cold Brew",
    title: "Corrupted Cold Brew (1:10 + 69 °C SAMO-Bloom)",
    sub: "Hot-Bloom-Aktivierung mit sofortiger Kalt-Abschreckung",
    svgs: [`
      <svg viewBox="0 0 340 186" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="182" rx="12" fill="var(--svg-bg)"/>
        <!-- Phase 1: SAMO Hot Bloom 69°C -->
        <rect x="10" y="14" width="100" height="158" rx="10" fill="var(--svg-card)" stroke="#FB7185" stroke-width="1.3"/>
        <rect x="10" y="14" width="100" height="25" rx="9" fill="var(--rescue-bg)"/>
        <text x="60" y="30" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.4" font-weight="800" fill="#FB7185">1. SAMO-Bloom</text>
        <text x="60" y="52" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="800" fill="#FB7185">69 °C</text>
        <text x="60" y="65" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.6" font-weight="700" fill="var(--svg-ink)">0–120 Sek.</text>
        <rect x="35" y="75" width="50" height="60" rx="6" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="1.8"/>
        <rect x="37" y="106" width="46" height="27" rx="4" fill="#FB7185" opacity="0.45"/>
        <rect x="43" y="88" width="34" height="39" rx="8" fill="var(--svg-coffee)"/>
        <text x="60" y="150" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.8" font-weight="700" fill="var(--svg-ink)">100 g Kaffee mit</text>
        <text x="60" y="161" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.8" fill="var(--svg-muted)">~250 ml 69 °C bloomen</text>

        <path d="M112,92 L118,92" stroke="var(--svg-ink)" stroke-width="2"/>

        <!-- Phase 2: Herausnehmen & Kalt auffüllen -->
        <rect x="120" y="14" width="100" height="158" rx="10" fill="var(--svg-card)" stroke="#38BDF8" stroke-width="1.3"/>
        <rect x="120" y="14" width="100" height="25" rx="9" fill="var(--abaca-bg)"/>
        <text x="170" y="30" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.4" font-weight="800" fill="#38BDF8">2. Wechsel</text>
        <text x="170" y="52" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" font-weight="800" fill="#38BDF8">Bett kurz raus!</text>
        <text x="170" y="65" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.4" fill="var(--svg-muted)">Kalt → 1.000 ml</text>
        <rect x="145" y="75" width="50" height="60" rx="6" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="1.8"/>
        <rect x="147" y="84" width="46" height="49" rx="4" fill="#38BDF8" opacity="0.38"/>
        <path d="M170,70 L170,97 M165,92 L170,98 L175,92" stroke="#38BDF8" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <text x="170" y="150" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.8" font-weight="700" fill="var(--svg-ink)">Kaltes Wasser einfüllen,</text>
        <text x="170" y="161" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.8" fill="var(--svg-muted)">Kaffee wieder eintunken</text>

        <path d="M222,92 L228,92" stroke="var(--svg-ink)" stroke-width="2"/>

        <!-- Phase 3: 12-24h Cold Steep -->
        <rect x="230" y="14" width="100" height="158" rx="10" fill="var(--svg-card)" stroke="#34D399" stroke-width="1.3"/>
        <rect x="230" y="14" width="100" height="25" rx="9" fill="var(--abacaplus-bg)"/>
        <text x="280" y="30" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.4" font-weight="800" fill="#34D399">3. Ziehen lassen</text>
        <text x="280" y="52" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.8" font-weight="800" fill="#34D399">12–24 Std.</text>
        <text x="280" y="65" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" fill="var(--svg-muted)">Im Kühlschrank</text>
        <rect x="255" y="75" width="50" height="60" rx="6" fill="var(--svg-coffee)" stroke="var(--svg-ink)" stroke-width="1.8"/>
        <rect x="263" y="83" width="13" height="13" rx="2.5" fill="#38BDF8" opacity="0.85" transform="rotate(12 269 89)"/>
        <rect x="282" y="88" width="12" height="12" rx="2.5" fill="#38BDF8" opacity="0.85" transform="rotate(-10 288 94)"/>
        <text x="280" y="150" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.8" font-weight="700" fill="var(--svg-ink)">12 h: fruchtig &amp; klar</text>
        <text x="280" y="161" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.8" fill="var(--svg-muted)">24 h: voll &amp; schokoladig</text>
      </svg>`],
    metrics: [
      { lbl: "Verhältnis", val: "100 g : 1.000 ml" },
      { lbl: "ZP6 Klicks", val: "7.6 – 8.8" },
      { lbl: "SAMO-Bloom", val: "69 °C (0–120 Sek.)" },
      { lbl: "Kalt-Ziehzeit", val: "Min. 12 h / Max. 24 h" }
    ],
    bullets: [
      "<strong>1. SAMO-Hot Bloom bei 69 °C (0–120 Sek.):</strong> 100 g grob gemahlenen Kaffee (im Filterbeutel/Sieb) mit ca. 250 ml 69 °C warmem Wasser benetzen und 2 Minuten bloomen lassen. Öffnet Aromen und treibt CO₂ aus – unterhalb der Bitter-Schwelle.",
      "<strong>2. Kaffeebett entnehmen & kalt auffüllen:</strong> Bei 2:00 Min. Kaffee kurz herausnehmen, restliches kaltes Wasser bis 1.000 ml einfüllen und den Kaffee wieder sanft eintunken.",
      "<strong>3. Kalt ziehen lassen (12–24 Std.):</strong> Im Kühlschrank ziehen lassen. 12–16 h = maximal fruchtig-spritzig; 18–24 h = tiefer und schokoladiger."
    ],
    tip: "<strong>Warum erst raus & kalt rein?</strong> Das Eintauchen ins kalte Wasser schreckt den 69 °C-Bloom sofort ab, konserviert flüchtige Frucht-Ester und wühlt das Bett nicht auf."
  },
  {
    id: "W16",
    cat: "papers",
    badge: "Mühlen • Vergleichs-Kompass",
    title: "Mahlgrad-Kompass: Hand- & Elektromühlen",
    sub: "ZP6 Special (0 = Burr Lock) im Vergleich zu C40, K-Ultra, K6, 078 & Ode 2",
    svgs: [`
      <svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="186" rx="12" fill="var(--svg-bg)"/>
        <!-- Tabellen-Header -->
        <rect x="10" y="10" width="320" height="23" rx="6" fill="var(--svg-card-alt)" stroke="var(--svg-border)"/>
        <text x="18" y="25" font-family="Plus Jakarta Sans, sans-serif" font-size="8.4" font-weight="800" fill="var(--svg-ink)">Mühle</text>
        <text x="118" y="25" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="700" fill="#FBBF24">Zuppa/AP</text>
        <text x="180" y="25" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="700" fill="#38BDF8">V60 Abaca</text>
        <text x="244" y="25" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="700" fill="#C084FC">T-92 / 30g</text>
        <text x="304" y="25" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="700" fill="#34D399">Cold Brew</text>

        <!-- ZP6 Special -->
        <rect x="10" y="37" width="320" height="33" rx="7" fill="var(--violet-bg)" stroke="var(--violet)" stroke-width="1.3"/>
        <text x="18" y="51" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="800" fill="var(--violet-bright)">1Zpresso ZP6</text>
        <text x="18" y="62" font-family="Plus Jakarta Sans, sans-serif" font-size="7.4" fill="var(--svg-muted)">0 = Lock (22 µm)</text>
        <text x="118" y="56" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="800" fill="var(--svg-ink)">2.8–4.1</text>
        <text x="180" y="56" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="800" fill="#38BDF8">4.2–5.2</text>
        <text x="244" y="56" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="800" fill="#C084FC">5.5–6.8</text>
        <text x="304" y="56" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="800" fill="#34D399">7.6–8.8</text>

        <!-- Comandante C40 -->
        <rect x="10" y="74" width="320" height="32" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="18" y="88" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" font-weight="800" fill="var(--svg-ink)">Comandante C40</text>
        <text x="18" y="99" font-family="Plus Jakarta Sans, sans-serif" font-size="7.3" fill="var(--svg-muted)">Clix (Red Clix = ×2)</text>
        <text x="118" y="93" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="var(--svg-ink)">18–22</text>
        <text x="180" y="93" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#38BDF8">22–26</text>
        <text x="244" y="93" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#C084FC">26–30</text>
        <text x="304" y="93" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#34D399">32–38</text>

        <!-- Sculptor 078 -->
        <rect x="10" y="110" width="320" height="32" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="18" y="124" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" font-weight="800" fill="var(--svg-ink)">Sculptor 078</text>
        <text x="18" y="135" font-family="Plus Jakarta Sans, sans-serif" font-size="7.3" fill="var(--svg-muted)">78 mm Turbo Burrs</text>
        <text x="118" y="129" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="var(--svg-ink)">5.0–7.0</text>
        <text x="180" y="129" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#38BDF8">8.0–10.5</text>
        <text x="244" y="129" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#C084FC">10.5–12.5</text>
        <text x="304" y="129" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#34D399">14–16</text>

        <!-- Fellow Ode Gen 2 -->
        <rect x="10" y="146" width="320" height="32" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="18" y="160" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" font-weight="800" fill="var(--svg-ink)">Fellow Ode Gen 2</text>
        <text x="18" y="171" font-family="Plus Jakarta Sans, sans-serif" font-size="7.3" fill="var(--svg-muted)">1–11 (Gen 2 Burrs)</text>
        <text x="118" y="165" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="var(--svg-ink)">2.2–3.2</text>
        <text x="180" y="165" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#38BDF8">4.0–5.2</text>
        <text x="244" y="165" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#C084FC">5.2–6.2</text>
        <text x="304" y="165" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#34D399">8.0–10</text>
      </svg>`],
    metrics: [
      { lbl: "ZP6 Special", val: "0 = Lock (22 µm)" },
      { lbl: "C40 MK4", val: "22–30 Clix (V60)" },
      { lbl: "K-Ultra / K6", val: "6.5–8.5 / 90–120" },
      { lbl: "Lagom P64 / DF64", val: "5.5–7.8 / 50–72" }
    ],
    bullets: [
      "<strong>1Zpresso ZP6 Special (kalibriert auf 0 = Burr Lock):</strong> Durch 45° Slow-Feeding und 3–5 s Dampf-RDT entstehen sehr wenige Fines. V60-Untergrenze (Klassik &amp; Neo): <strong>≥ 4.0 (40 Klicks)</strong> – bei <strong>Decaf</strong> sind auch <strong>3.8–3.9</strong> oft sehr gut. Für <strong>OXO/Zuppa (2.8–3.6)</strong> &amp; <strong>AeroPress (3.6–4.1)</strong> bleiben feinere Werte ausdrücklich empfohlen.",
      "<strong>Wechsel des Filterpapiers:</strong> Beim Wechsel von schnellem Abaca auf dichteres T-92 immer 15–25 % gröber stellen.",
      "<strong>Zielzeit entscheidet:</strong> Jedes Mahlwerk produziert eine eigene Partikelverteilung – nutze die Klicks als Startwert und steuere über die Durchlaufzeit (2:00–2:30 Min.)."
    ],
    tip: "<strong>Dosis-Korrektur:</strong> Bei 30 g V60 (+15 g gegenüber Standard) in der Regel +0.5 bis +0.8 Klicks gröber stellen."
  }

  ,{
    id: "W17",
    cat: "science",
    badge: "Wissen • Honey & Herkunft",
    title: "Honey-Aufbereitung jenseits der Farbnamen",
    sub: "Was „Honey“ ohne Farbe bedeutet & was die Herkunft über die Bohne verrät",
    svgs: [`
      <svg viewBox="0 0 340 188" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="184" rx="12" fill="var(--svg-bg)"/>
        <!-- 4 Herkunfts- & Prozess-Typen -->
        <rect x="10" y="10" width="155" height="80" rx="9" fill="var(--svg-card)" stroke="#34D399" stroke-width="1.2"/>
        <text x="18" y="26" font-family="Plus Jakarta Sans, sans-serif" font-size="9.2" font-weight="800" fill="#34D399">Costa Rica / Zentralamerika</text>
        <text x="18" y="39" font-family="Plus Jakarta Sans, sans-serif" font-size="7.8" fill="var(--svg-muted)">Ursprung des Honey-Prozesses</text>
        <text x="18" y="53" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="var(--svg-ink)">● Aerobe Trocknung auf Betten</text>
        <text x="18" y="65" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="var(--svg-ink)">● Moderate Fines • Honig/Steinobst</text>
        <text x="18" y="79" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="800" fill="#34D399">→ Abaca+ (oder T-92) @ 90 °C</text>

        <rect x="175" y="10" width="155" height="80" rx="9" fill="var(--svg-card)" stroke="#C084FC" stroke-width="1.2"/>
        <text x="183" y="26" font-family="Plus Jakarta Sans, sans-serif" font-size="9.2" font-weight="800" fill="#C084FC">Kolumbien (Tank / Lactic)</text>
        <text x="183" y="39" font-family="Plus Jakarta Sans, sans-serif" font-size="7.8" fill="var(--svg-muted)">Oft Anaerobic / Double Lactic</text>
        <text x="183" y="53" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="var(--svg-ink)">● Hohe Porosität &amp; Löslichkeit</text>
        <text x="183" y="65" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="var(--svg-ink)">● Cremige Frucht &amp; Lactic-Ester</text>
        <text x="183" y="79" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="800" fill="#C084FC">→ Abaca @ 85–86 °C (1:15.5)</text>

        <rect x="10" y="96" width="155" height="80" rx="9" fill="var(--svg-card)" stroke="#FBBF24" stroke-width="1.2"/>
        <text x="18" y="112" font-family="Plus Jakarta Sans, sans-serif" font-size="9.2" font-weight="800" fill="#FBBF24">Brasilien (Pulped Natural)</text>
        <text x="18" y="125" font-family="Plus Jakarta Sans, sans-serif" font-size="7.8" fill="var(--svg-muted)">Cereja Descascado • Patio</text>
        <text x="18" y="139" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="var(--svg-ink)">● Schnelle Trocknung, wenig Säure</text>
        <text x="18" y="151" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="var(--svg-ink)">● Haselnuss, Schokolade, Körper</text>
        <text x="18" y="165" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="800" fill="#FBBF24">→ T-90 (TH-3) @ 89 °C</text>

        <rect x="175" y="96" width="155" height="80" rx="9" fill="var(--svg-card)" stroke="#38BDF8" stroke-width="1.2"/>
        <text x="183" y="112" font-family="Plus Jakarta Sans, sans-serif" font-size="9.2" font-weight="800" fill="#38BDF8">Äthiopien / Ruanda (Afrika)</text>
        <text x="183" y="125" font-family="Plus Jakarta Sans, sans-serif" font-size="7.8" fill="var(--svg-muted)">Heirloom / Bourbon Honeys</text>
        <text x="183" y="139" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="var(--svg-ink)">● Spröde Bohne = viele Fines!</text>
        <text x="183" y="151" font-family="Plus Jakarta Sans, sans-serif" font-size="8" fill="var(--svg-ink)">● Jasmin, Bergamotte, Aprikose</text>
        <text x="183" y="165" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="800" fill="#38BDF8">→ T-90 / Abaca @ 90 °C</text>
      </svg>`],
    metrics: [
      { lbl: "Farbnamen", val: "Nicht genormt!" },
      { lbl: "Ohne Farbangabe", val: "Profil #7 (Abaca+)" },
      { lbl: "Tank / Lactic", val: "Profil #10–11 (Abaca)" },
      { lbl: "Afrika Honey", val: "Profil #8 (T-90)" }
    ],
    bullets: [
      "<strong>Warum Farben (White/Yellow/Red/Black) oft fehlen &amp; trügen:</strong> Es gibt keinen internationalen Standard. Ein „Red Honey“ aus Costa Rica hat oft weniger Fermentation als ein schlicht als „Honey“ deklariertes Tank-Lot aus Kolumbien.",
      "<strong>Die zwei echten Entscheidungs-Achsen:</strong> Entscheidend für Papier und Mahlgrad sind (1) die <strong>Herkunft/Bohnendichte</strong> (spröde afrikanische Heirlooms vs. homogene amerikanische Bohnen) und (2) die <strong>Fermentations-Intensität</strong> (offen an der Luft getrocknet vs. anaerob/lactic im Tank).",
      "<strong>Was „Honey“ über die Herkunft verrät:</strong> Pionierland ist <strong>Costa Rica</strong> (entwickelt zur Wassereinsparung in Micromills), gefolgt von Zentralamerika. In <strong>Brasilien</strong> heißt die klassische Variante <em>Pulped Natural</em> (nussig-schokoladig), während <strong>Kolumbien</strong> Honey heute meist mit <em>Anaerobic / Double Lactic / Mosto</em> kombiniert."
    ],
    tip: "<strong>Faustregel für unbekannte Honey-Packungen:</strong> Steht nur „Honey“ + Zentralamerika drauf → starte mit <strong>Cafec Abaca+ @ 90 °C</strong>. Steht „Kolumbien + Honey + Lactic/Anaerobic“ drauf → wechsle auf <strong>Cafec Abaca @ 85 °C</strong>."
  }

  ,{
    id: "W18",
    cat: "science",
    badge: "Praxis • ZP6 & V60 Neo",
    title: "ZP6-Floor (4.0), kurze Zeiten & das Gröber-Paradoxon",
    sub: "Warum kein V60-Rezept unter 4.0 geht & warum ein schnellerer Brew besser schmeckt",
    svgs: [`
      <svg viewBox="0 0 340 198" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="336" height="194" rx="12" fill="var(--svg-bg)"/>

        <!-- OBEN LINKS: < 4.0 Klicks (Verdichtet / Backig) -->
        <rect x="10" y="10" width="155" height="106" rx="10" fill="var(--svg-card)" stroke="rgba(251,113,133,0.5)" stroke-width="1.3"/>
        <text x="87.5" y="26" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.2" font-weight="800" fill="#FB7185">✕ ZP6 &lt; 4.0 (zu dicht!)</text>
        <polygon points="48,34 127,34 98,79 77,79" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="1.6"/>
        <polygon points="62,53 113,53 97,78 78,78" fill="#5A3420"/>
        <path d="M84,39 L80,55 L85,68 L79,78" stroke="#38BDF8" stroke-width="1.6" stroke-dasharray="2.5,2" fill="none"/>
        <path d="M111,45 Q116,58 103,75" stroke="#FB7185" stroke-width="1.6" fill="none"/>
        <text x="87.5" y="94" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="800" fill="#FB7185">Backig, klebrig, zu dicht</text>
        <text x="87.5" y="106" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.3" fill="var(--svg-muted)">Channeling / Rand-Bypass täuscht!</text>

        <!-- OBEN RECHTS: >= 4.0 Klicks (Klar / Juicy / Kurz) -->
        <rect x="175" y="10" width="155" height="106" rx="10" fill="var(--svg-card)" stroke="rgba(52,211,153,0.5)" stroke-width="1.3"/>
        <text x="252.5" y="26" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.2" font-weight="800" fill="#34D399">✓ ZP6 ≥ 4.0 (Sweetspot)</text>
        <polygon points="213,34 292,34 263,79 242,79" fill="var(--svg-cone)" stroke="var(--svg-ink)" stroke-width="1.6"/>
        <polygon points="227,54 278,54 262,78 243,78" fill="var(--svg-coffee)"/>
        <path d="M239,40 L241,72 M252,39 L252,73 M266,40 L264,72" stroke="#34D399" stroke-width="1.6" stroke-linecap="round"/>
        <text x="252.5" y="94" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="800" fill="#34D399">Klar, juicy &amp; kurz (1:30–2:00)</text>
        <text x="252.5" y="106" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.3" fill="var(--svg-muted)">Mut zur kurzen Zeit = max. Aroma</text>

        <!-- UNTEN: BREMS-HIERARCHIE & GRÖBER-PARADOXON -->
        <rect x="10" y="124" width="320" height="64" rx="10" fill="var(--svg-card)" stroke="var(--svg-border)"/>
        <text x="20" y="140" font-family="Plus Jakarta Sans, sans-serif" font-size="8.8" font-weight="800" fill="var(--violet-bright)">Brems-Reihenfolge (wenn es wirklich zu dünn/schnell schmeckt):</text>
        <rect x="18" y="147" width="102" height="33" rx="6" fill="var(--t92-bg)"/>
        <text x="69" y="160" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="800" fill="#C084FC">1. Papier wechseln</text>
        <text x="69" y="172" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="6.9" fill="var(--svg-ink)">Abaca → Abaca+ → T-92</text>

        <rect x="125" y="147" width="96" height="33" rx="6" fill="var(--abaca-bg)"/>
        <text x="173" y="160" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="800" fill="#38BDF8">2. Höher gießen</text>
        <text x="173" y="172" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="6.9" fill="var(--svg-ink)">+Agitation (+10–15 s)</text>

        <rect x="226" y="147" width="96" height="33" rx="6" fill="var(--abacaplus-bg)"/>
        <text x="274" y="160" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="800" fill="#34D399">3. Klicks (≥ 4.0)</text>
        <text x="274" y="172" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="6.9" fill="var(--svg-ink)">Evtl. gröber testen!</text>
      </svg>`],
    metrics: [
      { lbl: "V60 &amp; Neo Floor", val: "≥ 4.0 (40 Klicks)" },
      { lbl: "Neo-Anpassung", val: "−0.2 (nie < 4.0)" },
      { lbl: "Neo + Gefroren", val: "−20 bis −30 s Zielzeit" },
      { lbl: "Hauptbremse", val: "Filterpapier!" }
    ],
    bullets: [
      "<strong>Warum unter 4.0 (40 Klicks) backig &amp; klebrig schmeckt:</strong> Feineres Mahlen auf der ZP6 verdichtet den Kern des Betts stark. Mehr gelöste Feinstoffe und Öle verschieben das Mundgefühl oft ins Schwere/Klebrige, während Wasser über feine Risse (Micro-Channeling) oder die Neo-Rippen ausweicht – der Brew bremst also häufig gar nicht zuverlässig ab.",
      "<strong>Das „Gröber-Paradoxon“ (warum gröber manchmal langsamer läuft):</strong> Bei engerem Mahlgrad klemmen sich Partikel gegenseitig fest („Bridging“). Öffnest du den Spalt leicht, können freie Fines durch die breiteren Kanäle nach unten wandern und die Filterporen bzw. die Spitze zusetzen (Fines-Migration) – die Endphase läuft dadurch mitunter langsamer.",
      "<strong>Filterpapier schlägt Mühlen-Gewalt:</strong> Willst du spürbar mehr Kontaktzeit und Körper, wechsle meist besser eine Stufe dichter (z. B. <em>Cafec Abaca → Abaca+ → T-92</em> oder <em>Hario NL</em>), statt unter 4.0 zu drehen.",
      "<strong>Sensorik schlägt Stoppuhr:</strong> Kurze Zeiten von <strong>1:30–1:55 Min.</strong> sind im Hario V60 Neo (selbst mit −0.2 Klicks feiner, aber nie unter 4.0) kein Fehler – der schnellere Durchlauf belohnt mit saubererer Sensorik und besserem Geschmack in der Tasse."
    ],
    tip: "<strong>Klarheit vor Stoppuhr:</strong> Die <strong>4.0-Regel</strong> gilt für <strong>alle regulären V60-Aufbereitungen</strong> (Klassik &amp; Neo – Neo darf etwas feiner, aber nie unter 4.0). Bei <strong>Decaf</strong> sind <strong>3.8–3.9</strong> oft top; <strong>OXO Brewer (2.8–3.6)</strong> &amp; <strong>AeroPress (3.6–4.1)</strong> bleiben unberührt! Ein schnellerer V60 Neo-Brew belohnt mit saubererer Sensorik und besserem Geschmack in der Tasse."
  }
];
