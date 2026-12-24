/**
 * Corrupted Coffee — Process & Origin Database (22 Profiles)
 * Base calibration: 1Zpresso ZP6 Special (0 = Burr Lock, 22 µm/click)
 * Workflow baseline: 45° Slow-Feeding + 3–5 s Steam RDT + 15 g : 225 ml
 * Praxis-Floor: V60 (Klassik & Neo) nicht unter 4.0 (40 Klicks); Decaf-Spielraum bis 3.8–3.9.
 * OXO Rapid Brewer / Soup (2.8–3.6) & AeroPress (3.6–4.1) bleiben davon unberührt.
 */

export const ROAST_MODIFIERS = {
  ultralight: { clickDelta: -2, tempDelta: +2, label: "Ultra-Light" },
  light:      { clickDelta: 0,  tempDelta: 0,  label: "Light" },
  medium:     { clickDelta: +2, tempDelta: -3, label: "Medium" },
  dark:       { clickDelta: +4, tempDelta: -6, label: "Dark" }
};

export const ZP6_V60_FLOOR = 40;   // 4.0 (40 Klicks) — Untergrenze für alle regulären V60-Rezepte (Klassik & Neo)
export const ZP6_DECAF_FLOOR = 38; // 3.8 (38 Klicks) — erlaubter Spielraum nur für Decaf

export const PAPER_BRAKE_LADDER = {
  "Cafec Abaca":       "Cafec Abaca+ (oder T-92 für spürbaren Rückstau)",
  "Cafec T-90 (TH-3)": "Cafec Abaca+ oder Cafec T-92 (TH-1)",
  "Cafec Abaca+":      "Cafec T-92 (TH-1) (oder Hario NL)",
  "Cafec T-92 (TH-1)": "Hario NL / 2–3 cm höher gießen (+Agitation)"
};

export const DRIPPER_MODIFIERS = {
  neo:     { clickDelta: -2, timeDeltaSec: -20, label: "Hario V60 Neo", note: "Etwas feiner (−0.2 Klicks, nie < 4.0) • schnellerer Brew (−20 s)" },
  classic: { clickDelta: 0, timeDeltaSec: 0,   label: "Klassik V60",   note: "Standard-V60 Referenz" }
};

export const BEAN_STATE_MODIFIERS = {
  frozen: { clickDelta: 0, timeDeltaSec: -10, label: "Gefroren (−18 °C)", note: "Zielzeit −10 s (weniger Brems-Fines / CO₂)" },
  fresh:  { clickDelta: 0, timeDeltaSec: 0,   label: "Raumtemp.",         note: "Entgast bei Raumtemperatur" }
};

export const PROCESSES = [
  {
    name: "1. Washed – Südamerika (Kolumbien, Peru, Ecuador)",
    origin: "Huila, Tolima, Cajamarca, Loja • Hohe Dichte, ausgewogen",
    originInsight: "Südamerikanische Hochland-Washeds (Caturra, Castillo, Pink Bourbon, Typica) besitzen eine sehr homogene Zelldichte und bilden wenig Feinstaub.",
    cat: "washed",
    planA: {
      paper: "Cafec T-92 (TH-1)",
      tagClass: "tag-t92",
      baseClick: 58,
      spread: 3,
      baseTemp: 92,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "2:05–2:30",
      isTwoPour: false,
      rationale: "Geringer Fines-Anteil ermöglicht den Einsatz des langsameren T-92 für maximale Karamell-Süße und seidige Textur.",
      setup: "<strong>3-Pour (2× 45 g Bloom):</strong> Zügiger Hauptguss bei 1:00 (10 ml/s). Für maximale Klarheit alternativ <strong>Cafec Abaca+</strong>."
    },
    planB: {
      trigger: "Problem: Charge ist spröde / staut unerwartet",
      paper: "Cafec Abaca+",
      tagClass: "tag-abacaplus",
      baseClick: 53,
      spread: 3,
      baseTemp: 91,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "2:00–2:20",
      isTwoPour: false,
      rationale: "Löst Rückstau auf und hält den Durchfluss linear und glasklar ohne Adstringenz.",
      setup: "<strong>Kein Swirl:</strong> Ruhig in kleinen Kreisen in der Mitte gießen."
    }
  },
  {
    name: "2. Washed – Zentralamerika (Guatemala, Costa Rica, Honduras)",
    origin: "Huehuetenango, Tarrazú, Santa Bárbara • Vulkanböden, spritzige Säure",
    originInsight: "Zentralamerikanische Washeds kombinieren oft Zitrus-/Apfelsäure mit nussiger Schokoladensüße und profitieren von sauberem Durchfluss.",
    cat: "washed",
    planA: {
      paper: "Cafec Abaca+",
      tagClass: "tag-abacaplus",
      baseClick: 52,
      spread: 3,
      baseTemp: 92,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "2:05–2:25",
      isTwoPour: false,
      rationale: "Abaca+ trennt die feine Zitrus- und Steinfruchtsäure glasklar von der Schokoladen-Basis.",
      setup: "<strong>3-Pour (2× 45 g Bloom):</strong> Bei sehr dichten Tarrazú-Lots alternativ <strong>Cafec T-92</strong> für mehr Körper."
    },
    planB: {
      trigger: "Problem: Tasse wirkt zu dünn / Säure zu spitz",
      paper: "Cafec T-92 (TH-1)",
      tagClass: "tag-t92",
      baseClick: 57,
      spread: 3,
      baseTemp: 92,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "2:10–2:30",
      isTwoPour: false,
      rationale: "Erhöht die Kontaktzeit im Bett und bettet die Säure in mehr Süße ein.",
      setup: "<strong>Zügiger Hauptguss (10 ml/s):</strong> Hebt die Süße-Extraktion."
    }
  },
  {
    name: "3. Washed – Afrika (Äthiopien, Ruanda, Burundi)",
    origin: "Yirgacheffe, Guji, Nyamasheke • Heirloom & Red Bourbon (spröde!)",
    originInsight: "Afrikanische Hochland-Heirlooms splittern beim Mahlen stärker als amerikanische Bohnen und erzeugen mehr natürliche Fines.",
    cat: "washed",
    planA: {
      paper: "Cafec T-90 (TH-3)",
      tagClass: "tag-t90",
      baseClick: 44,
      spread: 3,
      baseTemp: 91,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "2:05–2:25",
      isTwoPour: false,
      rationale: "Die tiefen Krepp-Täler des T-90 fangen Heirloom-Feinstaub an der Filterwand ab, bevor er die Spitze verstopft.",
      setup: "<strong>3-Pour (2× 45 g Bloom):</strong> Aus niedriger Höhe ruhig gießen, kein Schwenken."
    },
    planB: {
      trigger: "Problem: Extreme Heirloom-Fines / Drawdown > 2:45",
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 48,
      spread: 3,
      baseTemp: 90,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "1:55–2:15",
      isTwoPour: false,
      rationale: "Maximale Durchflussrate des Abaca rettet Jasmin- und Bergamotte-Noten vor Überextraktion.",
      setup: "<strong>Tief & mittig gießen:</strong> Filterwände nicht unnötig abspülen."
    }
  },
  {
    name: "4. Kenyan Washed (72h Double Fermentation)",
    origin: "Nyeri, Kirinyaga (SL28, SL34, Ruiru 11) • Zweifach fermentiert",
    originInsight: "Durch die 72h-Doppelfermentation sind SL28/SL34 extrem spröde und besitzen höchste Phosphorsäure-Brillanz.",
    cat: "washed",
    planA: {
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 45,
      spread: 3,
      baseTemp: 92,
      targetWater: 240,
      ratio: "1:16 (240g)",
      time: "2:00–2:20",
      isTwoPour: false,
      rationale: "Abaca + 1:16 Ratio öffnet schwarze Johannisbeere & Zitrus brillant und verhindert Clogging.",
      setup: "<strong>1:16 Ratio (240 g Wasser):</strong> Streckt die intensive Säure harmonisch."
    },
    planB: {
      trigger: "Problem: Säure wirkt zu spitz / unreif",
      paper: "Cafec Abaca+",
      tagClass: "tag-abacaplus",
      baseClick: 52,
      spread: 3,
      baseTemp: 93,
      targetWater: 240,
      ratio: "1:16 (240g)",
      time: "2:15–2:35",
      isTwoPour: false,
      rationale: "Abaca+ rundet spitze Säuren mit mehr seidiger Süße ab.",
      setup: "<strong>Höhere Agitation:</strong> Hauptguss bei 1:00 mit 10 ml/s zügig in die Mitte geben."
    }
  },
  {
    name: "5. Washed – Asien & Pazifik",
    origin: "Papua-Neuguinea, Sumatra Washed, Yunnan, Hawaii",
    originInsight: "Mittlere Bohnendichte mit würzig-kräutrigem und steinobstigem Profil.",
    cat: "washed",
    planA: {
      paper: "Cafec Abaca+",
      tagClass: "tag-abacaplus",
      baseClick: 51,
      spread: 3,
      baseTemp: 90,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "2:00–2:20",
      isTwoPour: false,
      rationale: "Abaca+ sorgt für saubere Geschmacks-Trennung ohne erdige Schwere.",
      setup: "<strong>3-Pour:</strong> 90 °C (Light) hält Kräuter- und Steinobstnoten in Balance."
    },
    planB: {
      trigger: "Problem: Charge wirkt holzig / zu erdig",
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 47,
      spread: 3,
      baseTemp: 86,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "1:50–2:05",
      isTwoPour: false,
      rationale: "Niedrigere Temperatur und schneller Durchfluss schneiden schwere Holznoten ab.",
      setup: "<strong>Low-Temp Test:</strong> 4 °C kühler brühen und unter 2:05 Min. abschließen."
    }
  },
  {
    name: "6. Pulped Natural / Cereja Descascado",
    origin: "Brasilien (Cerrado, Mogiana, Sul de Minas) • Mechanisch entpulpt",
    originInsight: "Typisch brasilianisch: Kirsche wird entpulpt und sofort auf Patios getrocknet → geringe Fermentation, niedrige Säure, viel Haselnuss & Kakao.",
    cat: "honey",
    planA: {
      paper: "Cafec T-90 (TH-3)",
      tagClass: "tag-t90",
      baseClick: 44,
      spread: 3,
      baseTemp: 89,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "2:00–2:20",
      isTwoPour: false,
      rationale: "T-90 betont den runden, schokoladigen Körper und hält den Durchfluss stabil.",
      setup: "<strong>3-Pour @ 89 °C:</strong> Ideal für cremige Nuss- und Milchschokoladen-Noten."
    },
    planB: {
      trigger: "Problem: Tasse schmeckt flach / eindimensional",
      paper: "Cafec T-92 (TH-1)",
      tagClass: "tag-t92",
      baseClick: 56,
      spread: 3,
      baseTemp: 91,
      targetWater: 218,
      ratio: "1:14.5 (218g)",
      time: "2:15–2:35",
      isTwoPour: false,
      rationale: "Rückstau des T-92 + 1:14.5 Ratio schenkt milden Brasilianern spürbar mehr Sirup-Dichte.",
      setup: "<strong>Kürzere Ratio (1:14.5):</strong> Konzentriert die Süße."
    }
  },
  {
    name: "7. Honey – Klassisch / Ohne Farbangabe (Amerika)",
    origin: "Costa Rica, El Salvador, Kolumbien, Honduras • Standard-Honey",
    originInsight: "Steht nur „Honey“ ohne Farbe auf der Tüte (meist Zentral-/Südamerika), liegt ein aerobes Mucilage-Lot mit mittlerer Porosität und Honig-/Steinobstsüße vor.",
    cat: "honey",
    planA: {
      paper: "Cafec Abaca+",
      tagClass: "tag-abacaplus",
      baseClick: 53,
      spread: 3,
      baseTemp: 90,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "2:00–2:20",
      isTwoPour: false,
      rationale: "Der ideale, risikofreie Einstieg für jeden Honey ohne Farbangabe: verbindet Washed-Klarheit mit seidiger Honigsüße.",
      setup: "<strong>3-Pour @ 90 °C:</strong> Schmeckt er zu dünn → <strong>Cafec T-92</strong>; wirkt er zu schwer → <strong>Cafec Abaca</strong>."
    },
    planB: {
      trigger: "Problem: Lot hat viel Mucilage (wirkt schwer/klebrig)",
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 47,
      spread: 3,
      baseTemp: 87,
      targetWater: 232,
      ratio: "1:15.5 (232g)",
      time: "1:50–2:05",
      isTwoPour: false,
      rationale: "Schnellerer Fluss im Abaca + 87 °C + 1:15.5 Ratio öffnet fruchtige Transparenz.",
      setup: "<strong>Kurze Kontaktzeit:</strong> Maximal 2:05 Min. durchlaufen lassen."
    }
  },
  {
    name: "8. Honey – Afrika (Äthiopien, Ruanda, Burundi)",
    origin: "Hochland-Heirloom & Bourbon • Florale & tee-artige Honeys",
    originInsight: "Afrikanische Honeys sind selten und verbinden die spröde Heirloom-Bohnenstruktur mit zarter Blüten- und Aprikosensüße (viel mehr Fines als Costa-Rica-Honeys!).",
    cat: "honey",
    planA: {
      paper: "Cafec T-90 (TH-3)",
      tagClass: "tag-t90",
      baseClick: 45,
      spread: 3,
      baseTemp: 90,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "2:00–2:20",
      isTwoPour: false,
      rationale: "Fängt die afrikanischen Heirloom-Fines ab und bewahrt die zarte Pfirsich- und Jasmin-Süße.",
      setup: "<strong>3-Pour ohne Swirl:</strong> Ruhig gießen, damit der Filterboden frei bleibt."
    },
    planB: {
      trigger: "Problem: Hoher Fines-Anteil bremst den Filter",
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 48,
      spread: 3,
      baseTemp: 89,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "1:50–2:10",
      isTwoPour: false,
      rationale: "Maximale Durchflussrate verhindert jede Bitterkeit im Nachgeschmack.",
      setup: "<strong>Tief & mittig gießen:</strong> Kein Verwirbeln."
    }
  },
  {
    name: "9. Honey – Intensiv (Black & Raisin Honey)",
    origin: "Costa Rica, Kolumbien • 80–100 % Mucilage, langsam getrocknet",
    originInsight: "Durch tagelange Trocknung mit vollem Fruchtfleisch ist die Bohne dunkler, zuckerreicher und deutlich löslicher als klassischer Honey.",
    cat: "honey",
    planA: {
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 46,
      spread: 3,
      baseTemp: 87,
      targetWater: 232,
      ratio: "1:15.5 (232g)",
      time: "1:50–2:10",
      isTwoPour: false,
      rationale: "Schnelles Abaca-Papier bei 87 °C schützt die tiefe Karamell-, Rosinen- und Beerensüße vor Überextraktion.",
      setup: "<strong>1:15.5 Ratio @ 87 °C:</strong> Gibt der hohen Zuckerdichte Klarheit."
    },
    planB: {
      trigger: "Problem: Zu weinlastig / trocken im Abgang",
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 51,
      spread: 3,
      baseTemp: 84,
      targetWater: 240,
      ratio: "1:16 (240g)",
      time: "1:45–2:00",
      isTwoPour: false,
      rationale: "Gröber + 84 °C + 1:16 reduziert schwere Polyphenole drastisch.",
      setup: "<strong>Sanfter Guss:</strong> Nicht verwirbeln, tief aus der Kanne gießen."
    }
  },
  {
    name: "10. Anaerobic Honey / Sealed-Tank Honey",
    origin: "Kolumbien, Costa Rica • Entpulpt mit Mucilage im Tank fermentiert",
    originInsight: "Kombiniert klebriges Fruchtfleisch mit Sauerstoffausschluss im Tank → höhere Zell-Porosität und intensive tropische Frucht-Ester.",
    cat: "honey",
    planA: {
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 46,
      spread: 3,
      baseTemp: 86,
      targetWater: 232,
      ratio: "1:15.5 (232g)",
      time: "1:50–2:10",
      isTwoPour: false,
      rationale: "Hohe Löslichkeit verlangt schnellen Abfluss im Abaca und moderate 86 °C für saubere Frucht-Separation.",
      setup: "<strong>Samo-Bloom Option:</strong> Ersten Bloom (45 g) mit <strong>55–60 °C</strong> gießen, Hauptguss mit 87 °C."
    },
    planB: {
      trigger: "Problem: Ferment-Note zu dominant / schwer",
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 51,
      spread: 3,
      baseTemp: 83,
      targetWater: 240,
      ratio: "1:16 (240g)",
      time: "1:40–1:55",
      isTwoPour: true,
      rationale: "2-Pour bei 83 °C + 1:16 glättet unruhige Ferment-Spitzen sofort.",
      setup: "<strong>2-Pour (1× Bloom):</strong> 45 g @ 0:00 → 240 g @ 0:30."
    }
  },
  {
    name: "11. Honey Double Lactic / Lactic Fermentation",
    origin: "Kolumbien (z. B. Huila / Cauca) • Zweifache Milchsäure-Fermentation",
    originInsight: "Durch zweifache anaerobe Milchsäure-Fermentation im Mucilage ist die Bohne extrem porös und reich an cremigen Lactic-/Joghurt- und reifen Steinobst-Estern.",
    cat: "honey",
    planA: {
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 47,
      spread: 3,
      baseTemp: 85,
      targetWater: 232,
      ratio: "1:15.5 (232g)",
      time: "1:50–2:05",
      isTwoPour: false,
      rationale: "Sehr hohe Löslichkeit! Abaca + 85 °C bewahrt die samtige Lactic-Süße und tropische Frucht, ohne dass der Kaffee schwer oder bitter wird.",
      setup: "<strong>Sanfte Agitation (85 °C):</strong> Ruhig gießen, kein Swirl. Für extra Rundheit <strong>Abaca+</strong> bei 5.4 testen."
    },
    planB: {
      trigger: "Problem: Kippt ins Bittere oder zu schwer-cremig",
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 52,
      spread: 3,
      baseTemp: 82,
      targetWater: 240,
      ratio: "1:16 (240g)",
      time: "1:40–1:55",
      isTwoPour: true,
      rationale: "2-Pour bei 82 °C + 1:16 Ratio schneidet bittere Ferment-Komponenten komplett ab.",
      setup: "<strong>2-Pour (1× Bloom):</strong> 45 g @ 0:00 → 240 g @ 0:30."
    }
  },
  {
    name: "12. Natural – Süd- & Zentralamerika",
    origin: "Brasilien, Kolumbien, Nicaragua • Sonnengetrocknet in Kirsche",
    originInsight: "Moderate Fines, ausgeprägte Schokoladen- und Beeren-Süße durch Trocknung in der ganzen Kirsche.",
    cat: "natural",
    planA: {
      paper: "Cafec Abaca+",
      tagClass: "tag-abacaplus",
      baseClick: 55,
      spread: 3,
      baseTemp: 89,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "2:00–2:15",
      isTwoPour: false,
      rationale: "Abaca+ sorgt für einen sauberen, runden Durchlauf zwischen Beerenfrucht und Kakao.",
      setup: "<strong>3-Pour @ 89 °C:</strong> Hält Süße und Frucht in perfekter Balance."
    },
    planB: {
      trigger: "Problem: Erdige / trockene Natural-Charge",
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 47,
      spread: 3,
      baseTemp: 86,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "1:50–2:05",
      isTwoPour: false,
      rationale: "Schneller Durchfluss bei 86 °C lässt holzige Schalen-Noten im Filter zurück.",
      setup: "<strong>Trinktemperatur beachten:</strong> Bei 35–42 °C entfaltet sich die volle Süße."
    }
  },
  {
    name: "13. Natural – Afrika (Äthiopien, Jemen, Ruanda)",
    origin: "Guji, Yirgacheffe, Sidama, Haraz • Hochland-Natural (viele Fines!)",
    originInsight: "Kombiniert afrikanische Heirloom-Sprödigkeit mit poröser Natural-Struktur → sehr hoher Feinstaub-Anteil.",
    cat: "natural",
    planA: {
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 46,
      spread: 3,
      baseTemp: 88,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "1:55–2:15",
      isTwoPour: false,
      rationale: "Abaca reduziert Clogging deutlich und lässt Blaubeer- und Jasminnoten strahlen.",
      setup: "<strong>Kein Swirl!</strong> Ruhig gießen, damit der Filterboden offen bleibt."
    },
    planB: {
      trigger: "Problem: Filter staut trotzdem (> 2:35 Min.)",
      paper: "Cafec T-90 (TH-3)",
      tagClass: "tag-t90",
      baseClick: 49,
      spread: 3,
      baseTemp: 87,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "1:55–2:15",
      isTwoPour: false,
      rationale: "Gröbere Klicks + tiefe T-90-Kreppung fangen extremen Heirloom-Feinstaub auf.",
      setup: "<strong>Tief & mittig gießen:</strong> Filterwände nicht abspülen."
    }
  },
  {
    name: "14. Anaerobic Washed / Anoxic Washed",
    origin: "Kolumbien, Costa Rica • Entpulpt im versiegelten Tank fermentiert",
    originInsight: "Verbindet klare Washed-Säurestruktur mit komplexen Tank-Estern (Pfirsich, Florals, Tropenfrucht).",
    cat: "ferment",
    planA: {
      paper: "Cafec Abaca+",
      tagClass: "tag-abacaplus",
      baseClick: 54,
      spread: 3,
      baseTemp: 88,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "2:00–2:20",
      isTwoPour: false,
      rationale: "Abaca+ trennt florale und tropische Aromen-Layer glasklar.",
      setup: "<strong>Samo-Bloom Option:</strong> Ersten Bloom (45 g) mit <strong>55–60 °C</strong> gießen, Hauptguss mit 89 °C."
    },
    planB: {
      trigger: "Problem: Ferment-Note wirkt zu dominant / spitz",
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 47,
      spread: 3,
      baseTemp: 85,
      targetWater: 240,
      ratio: "1:16 (240g)",
      time: "1:50–2:05",
      isTwoPour: false,
      rationale: "Schnellerer Fluss + 85 °C + 1:16 Ratio glättet unruhige Ferment-Spitzen sofort.",
      setup: "<strong>1:16 Ratio (240 g):</strong> Macht den Aufguss deutlich eleganter."
    }
  },
  {
    name: "15. Anaerobic Natural",
    origin: "Ganze Kirschen unter Sauerstoffausschluss fermentiert",
    originInsight: "Hohe Zell-Porosität und intensive, oft weinige Frucht-Ester durch Fermentation der ganzen Kirsche.",
    cat: "ferment",
    planA: {
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 45,
      spread: 3,
      baseTemp: 86,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "1:50–2:10",
      isTwoPour: false,
      rationale: "Abaca hält die Kontaktzeit kurz und sauber und verhindert alkoholische Schwere.",
      setup: "<strong>85–87 °C (Light):</strong> Nicht zu heiß brühen."
    },
    planB: {
      trigger: "Problem: Zu schwer / klebrig im Nachgeschmack",
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 51,
      spread: 3,
      baseTemp: 83,
      targetWater: 240,
      ratio: "1:16 (240g)",
      time: "1:40–1:55",
      isTwoPour: true,
      rationale: "Wechsel auf <strong>2-Pour</strong> bei 83 °C reduziert Agitation und Extraktion schwerer Verbindungen.",
      setup: "<strong>2-Pour (1× Bloom):</strong> 45 g @ 0:00 → 240 g @ 0:30."
    }
  },
  {
    name: "16. Carbonic Maceration (CM)",
    origin: "Ganze Kirschen in CO₂-Atmosphäre fermentiert",
    originInsight: "Intrazelluläre CO₂-Fermentation erzeugt lebendige Säure und rote Beeren-/Wein-Aromatik bei hoher Porosität.",
    cat: "ferment",
    planA: {
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 45,
      spread: 3,
      baseTemp: 87,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "1:50–2:10",
      isTwoPour: false,
      rationale: "Bewahrt die spritzige CM-Textur ohne Adstringenz.",
      setup: "<strong>3-Pour @ 86–88 °C:</strong> Sauberer Durchfluss im Abaca."
    },
    planB: {
      trigger: "Problem: Charge wirkt zu dünn / wenig Körper",
      paper: "Cafec Abaca+",
      tagClass: "tag-abacaplus",
      baseClick: 55,
      spread: 3,
      baseTemp: 87,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "2:05–2:20",
      isTwoPour: false,
      rationale: "Abaca+ gibt strukturarmen CM-Lots mehr seidige Mitte und Rundheit.",
      setup: "<strong>Zügiger Hauptguss (10 ml/s):</strong> Erhöht die Süße-Extraktion."
    }
  },
  {
    name: "17. Thermal Shock (Washed / Honey / Natural)",
    origin: "Kolumbien (z. B. Diego Bermudez) • Heiß- & Kaltwasser-Schock",
    originInsight: "Durch Heiß- und Kaltwasser-Schock werden Poren geöffnet und Aromen im Korn eingeschlossen → extrem hohe Aromendichte.",
    cat: "ferment",
    planA: {
      paper: "Cafec Abaca+",
      tagClass: "tag-abacaplus",
      baseClick: 57,
      spread: 3,
      baseTemp: 85,
      targetWater: 240,
      ratio: "1:16 (240g)",
      time: "2:00–2:20",
      isTwoPour: false,
      rationale: "Abaca+ + 1:16 Ratio separiert Pfirsich & Blüten glasklar und gibt der Aromendichte Raum.",
      setup: "<strong>1:16 Ratio (240 g) @ 85 °C:</strong> Optimal für hochkonzentrierte Lots."
    },
    planB: {
      trigger: "Problem: Spröde Bohne / überladene Süße",
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 48,
      spread: 3,
      baseTemp: 82,
      targetWater: 240,
      ratio: "1:16 (240g)",
      time: "1:45–2:00",
      isTwoPour: false,
      rationale: "82 °C im schnellen Abaca verwandelt schwere Lots in einen kristallklaren, floralen Aufguss.",
      setup: "<strong>Abgekühlt bei 35 °C trinken:</strong> Maximale retronasale Frucht!"
    }
  },
  {
    name: "18. Double Anaerobic / Mosto / Yeast Inoculated",
    origin: "Spezialhefen oder Kirschsaft (Mosto) im Bioreaktor",
    originInsight: "Gesteuerte Hefe- oder Mosto-Fermentationen sind sehr löslich und neigen bei zu hoher Temperatur zu Bitterkeit.",
    cat: "ferment",
    planA: {
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 46,
      spread: 3,
      baseTemp: 85,
      targetWater: 232,
      ratio: "1:15.5 (232g)",
      time: "1:50–2:10",
      isTwoPour: false,
      rationale: "Abaca verhindert Überextraktion und hält die komplexe Fruchtsüße rein.",
      setup: "<strong>84–86 °C (Light):</strong> Sanfte Agitation ohne Swirl."
    },
    planB: {
      trigger: "Problem: Kippt ins Bittere oder Muffige",
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 52,
      spread: 3,
      baseTemp: 81,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "1:40–1:55",
      isTwoPour: true,
      rationale: "2-Pour bei 81 °C reduziert bittere Ferment-Verbindungen spürbar.",
      setup: "<strong>2-Pour (1× Bloom):</strong> 45 g @ 0:00 → 225 g @ 0:30."
    }
  },
  {
    name: "19. Osmotic Dehydration (Sirup- / Frucht-Osmose)",
    origin: "Kolumbien • Wasserentzug durch konzentrierte Zucker-/Fruchtlösung",
    originInsight: "Durch osmotischen Druck wird Zellwasser gegen konzentrierte Frucht-/Zucker-Ester ausgetauscht → extrem süß und schnell löslich.",
    cat: "coferment",
    planA: {
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 47,
      spread: 3,
      baseTemp: 85,
      targetWater: 232,
      ratio: "1:15.5 (232g)",
      time: "1:45–2:05",
      isTwoPour: false,
      rationale: "Schneller Durchfluss im Abaca bei 85 °C hält die intensive Frucht-Süße saftig und verhindert Sirup-Schwere.",
      setup: "<strong>84–86 °C (Light):</strong> Wenig Agitation, Zielzeit unter 2:05 Min."
    },
    planB: {
      trigger: "Problem: Zu intensiv / parfümiert / bitter",
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 53,
      spread: 3,
      baseTemp: 81,
      targetWater: 210,
      bypassWater: 15,
      ratio: "1:14 + 15ml",
      time: "1:35–1:50",
      isTwoPour: true,
      rationale: "2-Pour bei 81 °C bis 210 g + 15 ml Bypass-Wasser macht den Aufguss glasklar und elegant.",
      setup: "<strong>2-Pour + Bypass:</strong> 45 g → 210 g, danach 15 g frisches Wasser in die Karaffe."
    }
  },
  {
    name: "20. Co-Ferment / Infused & Koji",
    origin: "Mit Früchten, Gewürzen oder Reis-Koji fermentiert (Candyshop)",
    originInsight: "Höchste Löslichkeit aller Kaffees überhaupt; verträgt keine hohen Brühtemperaturen.",
    cat: "coferment",
    planA: {
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 48,
      spread: 3,
      baseTemp: 84,
      targetWater: 232,
      ratio: "1:15.5 (232g)",
      time: "1:45–2:05",
      isTwoPour: false,
      rationale: "Schneller Abfluss im Abaca bei ~84 °C hält ihn maximal juicy und verhindert Parfüm-Schwere.",
      setup: "<strong>Grüntee-Ansatz:</strong> Möglichst nicht über 88 °C brühen, wenig Agitation, Zielzeit unter 2:05 Min."
    },
    planB: {
      trigger: "Problem: Extreme Candy-Charge wird bitter / künstlich",
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 55,
      spread: 3,
      baseTemp: 80,
      targetWater: 210,
      bypassWater: 15,
      ratio: "1:14 + 15ml",
      time: "1:35–1:50",
      isTwoPour: true,
      rationale: "Nur 2 Pours bei 80 °C bis 210 g + 15 ml Bypass-Wasser mildert Bitterspitzen meist deutlich ab.",
      setup: "<strong>2-Pour + Bypass:</strong> 45 g → 210 g, danach 15 g frisches Wasser zugeben."
    }
  },
  {
    name: "21. Giling Basah (Wet-Hulled) & Monsooned",
    origin: "Sumatra, Sulawesi, Flores • Indien Monsooned Malabar",
    originInsight: "Bei hoher Restfeuchte geschälte oder Monsunwinden ausgesetzte Bohnen sind weich/spröde und haben kaum Säure.",
    cat: "special",
    planA: {
      paper: "Cafec T-90 (TH-3)",
      tagClass: "tag-t90",
      baseClick: 48,
      spread: 3,
      baseTemp: 84,
      targetWater: 218,
      ratio: "1:14.5 (218g)",
      time: "1:45–2:05",
      isTwoPour: true,
      rationale: "T-90 fängt den hohen Feinstaub ab; 2-Pour bei 84 °C betont Gewürze, Kakao und vollen Körper.",
      setup: "<strong>2-Pour @ 84 °C:</strong> 45 g Bloom (30 s) → 218 g."
    },
    planB: {
      trigger: "Problem: Zu erdig / rauchig / bitter",
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 53,
      spread: 3,
      baseTemp: 80,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "1:35–1:50",
      isTwoPour: true,
      rationale: "80 °C + schnelles Abaca macht selbst schwere Sumatra-/Monsun-Lots weich und sauber.",
      setup: "<strong>Low-Temp 80 °C:</strong> Kurze Kontaktzeit unter 1:50 Min."
    }
  },
  {
    name: "22. Decaf (EA Sugarcane / SWP / CO₂ / Anoxic)",
    origin: "Entkoffeiniert • Poröse Zellstruktur, wenig CO₂, viele Fines",
    originInsight: "Durch die Entkoffeinierung gasen die Bohnen kaum aus, splittern feiner und extrahieren deutlich schneller.",
    cat: "special",
    floorOverride: 38,
    planA: {
      paper: "Cafec Abaca",
      tagClass: "tag-abaca",
      baseClick: 44,
      spread: 5,
      baseTemp: 86,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "1:45–2:10",
      isTwoPour: true,
      rationale: "1× Bloom (2-Pour) + Abaca senkt das Risiko für Bitterkeit & Trockenheit. Die Range deckt sowohl gröbere Starts als auch 3.8–3.9 ab.",
      setup: "<strong>2-Pour (1× Bloom):</strong> 45 g @ 0:00 → 225 g @ 0:30 ruhig in die Mitte gießen. Bei Decaf funktionieren neben gröberen Settings oft auch <strong>3.8–3.9</strong> hervorragend."
    },
    planB: {
      trigger: "Problem: Brüchige Charge staut oder wirkt zu dünn",
      paper: "Cafec T-90 (TH-3)",
      tagClass: "tag-t90",
      baseClick: 49,
      spread: 3,
      baseTemp: 85,
      targetWater: 225,
      ratio: "1:15 (225g)",
      time: "1:50–2:15",
      isTwoPour: true,
      rationale: "Die tiefen Krepp-Täler des T-90 fangen Decaf-Feinstaub ab und schenken mehr Körper.",
      setup: "<strong>2-Pour @ 85 °C:</strong> Ruhig gießen, kein Swirl."
    }
  }
];
