const SHEET_1 = "assets/catalogo-vettoriali-1.webp";
const SHEET_2 = "assets/catalogo-vettoriali-2.webp";
const SHEET_EXTRA = "assets/catalogo-vettoriali-extra.webp";
// foto nuove fatte con Gemini nello stesso stile (ottobre 2026): ravanelli, radicchi, zucca butternut
const SHEET_NUOVE = "assets/catalogo-vettoriali-nuove.webp";
// verdure d'autunno (27 ottobre 2026), stesso stile: castagne, melone invernale, cime di rapa, cavolo a punta.
// Nascono spente: si accendono dalla dashboard la settimana che ci sono.
const SHEET_AUTUNNO = "assets/catalogo-vettoriali-autunno.webp";
// foto vere (Wikimedia Commons, licenze libere: autori nelle condizioni di vendita), scontornate, 6 caselle in riga
const SHEET_VERE = "assets/catalogo-foto-vere.webp";
// finocchi (2 novembre 2026): foto Wikimedia Commons di Tiia Monto (CC BY-SA 4.0), scontornata e ripulita
// dalle macchiette marroni, una casella sola
const SHEET_FINOCCHI = "assets/catalogo-finocchi.webp";
// cardi (11 novembre 2026): foto fatta con Gemini nello stesso stile delle altre, scontornata, una casella sola
const SHEET_CARDI = "assets/catalogo-cardi.webp";
// puntarelle (12 novembre 2026): foto fatta con Gemini come i cardi, scontornata, una casella sola
const SHEET_PUNTARELLE = "assets/catalogo-puntarelle.webp";
// radicchio pan di zucchero (17 novembre 2026): foto fatta con Gemini come cardi e puntarelle, una casella sola
const SHEET_PAN_DI_ZUCCHERO = "assets/catalogo-pan-di-zucchero.webp";
// cavolo cappuccio verde (24 novembre 2026): foto fatta con Gemini (quella del catalogo era tagliata in cima e stirata)
const SHEET_CAPPUCCIO_VERDE = "assets/catalogo-cappuccio-verde.webp";
const WHATSAPP_NUMBER = "393202732892";
const ADMIN_PIN = "2892";
const ADMIN_SESSION_KEY = "sole-terra-acqua-admin-unlocked";
const OWNER_QUERY = "a";
const OWNER_VALUE = "1";
const ORDERS_STORAGE_KEY = "sole-terra-acqua-orders";
const CUSTOMERS_STORAGE_KEY = "sole-terra-acqua-customers";
const POINTS_FOR_REWARD = 10;
const PRESERVES_STORAGE_KEY = "sole-terra-acqua-conserve";
// La settimana (giorni di consegna e verdure) sta in settimana.json, pubblicato sul sito:
// e' l'unico posto che vedono tutti i clienti. La dashboard lo riscrive su GitHub.
// deve essere uguale al numero di CACHE_NAME in sw.js e al ?v= di app.js/styles.css in index.html:
// si alzano tutti insieme a ogni pubblicazione
const VERSIONE_SITO = 99;
const SITO_REPO = "soleterraacqua/soleterraacqua.github.io";
const SETTIMANA_FILE = "settimana.json";
const SETTIMANA_COPIA_KEY = "sole-terra-acqua-settimana";
const CHIAVE_GITHUB_KEY = "sole-terra-acqua-chiave-pubblicazione";
// Statistiche anonime dei click: il sito le manda al mio Foglio Google (script e guida in SITO/statistiche)
// e la dashboard le legge con la parola segreta scelta la prima volta in dashboard. Vuoto = statistiche spente.
const STATISTICHE_URL = "https://script.google.com/macros/s/AKfycbwcCvqGJ6j35nKpCoyNpnOr0aBELSlewzfRc9xq3uS6nuCjGnwy5PzSvilsAR6Mhhs/exec";
const NON_CONTARE_KEY = "sole-terra-acqua-non-contare";
const PAROLA_STATISTICHE_KEY = "sole-terra-acqua-parola-statistiche";
// v86: quante recensioni ho gia' visto su questo dispositivo (le altre sono NUOVE)
const RECENSIONI_VISTE_KEY = "sole-terra-acqua-recensioni-viste";
const PERIODO_STATISTICHE_KEY = "sole-terra-acqua-periodo-statistiche";
// Viterbo: fasce da 40 minuti fino alle 19:00 (l'ultima e' di mezz'ora). Zone vicine (+2,50 €): dalle 19:00 alle 20:40.
const FASCE_ORARIE = [
  ["14:30", "15:10"], ["15:10", "15:50"], ["15:50", "16:30"], ["16:30", "17:10"],
  ["17:10", "17:50"], ["17:50", "18:30"], ["18:30", "19:00"]
];
const FASCIA_ZONE_VICINE = [["19:00", "20:40"]];
// ogni fascia ha al massimo 5 ordini (4 fino alla v75); i posti presi li conta lo script Google (prenotazioni senza dati personali)
const MAX_ORDINI_FASCIA = 5;
// il giorno fisso di consegna (0 domenica … 6 sabato, -1 nessuno) e' in calendario ogni settimana anche
// senza pubblicare la settimana; dalla dashboard si cambia o si salta una data. Si ordina fino alle 21:00 del giorno prima
const GIORNO_FISSO_INIZIALE = 5;
const ORA_CHIUSURA_ORDINI = 21;
const ORA_RIAPERTURA_ORDINI = 13;   // il giorno di consegna gli ordini riaprono alle 13, per la consegna dopo
const NOMI_GIORNI = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
const LOCALITA = [
  { nome: "Viterbo", costo: 0 },
  { nome: "Vitorchiano", costo: 2.5 },
  { nome: "Bagnaia", costo: 2.5 },
  { nome: "Vetralla", costo: 2.5 },
  { nome: "San Martino", costo: 2.5 },
  { nome: "Tobia", costo: 2.5 },
  { nome: "Quercia", costo: 2.5 }
];
// la cassetta composta (e le conserve) restano salvate sul telefono del cliente fino all'ordine
const CARRELLO_KEY = "sole-terra-acqua-carrello";
// Le conserve vere, dalle etichette. Ingredienti e pesi copiati dalle etichette:
// se cambia un'etichetta, cambiare anche qui.
// Niente frasi su nutrienti o salute ("poche calorie", "fonte di..."): le regole UE (Reg. 1924/2006) le
// permettono solo a condizioni precise. Sotto ogni conserva c'e' come si conserva, uguale per tutte in etichetta.
const COME_SI_CONSERVA = ["Lontano da fonti di calore e dalla luce.", "Una volta aperto, in frigorifero: da consumare entro 5 giorni."];
const CONSERVE = [
  {
    id: "salsa-ciliegino", nome: "Salsa di pomodoro ciliegino", peso: "680 g", tinta: "#a3302a",
    foto: "assets/conserve/salsa-ciliegino-fronte-piccola.webp",
    ingredienti: "Pomodoro ciliegino 100%. Pomodoro italiano.",
    usi: [
      "Sugo in dieci minuti: aglio e olio in padella, la salsa, un pizzico di sale e una foglia di basilico.",
      "Base per pizza e focaccia, stesa a crudo prima di infornare.",
      "Uova in purgatorio, polpette al sugo o il ragù cotto piano la domenica."
    ]
  },
  {
    id: "pesto-zucchine", nome: "Pesto di zucchine e basilico con nocciole", peso: "170 g", tinta: "#2e6f37",
    foto: "assets/conserve/pesto-zucchine-fronte-piccola.webp",
    ingredienti: "Zucchine 68%, basilico 11,3%, olio extravergine di oliva, <b>nocciole</b> tostate 6%, succo di limone, sale, aglio.",
    usi: [
      "Sulla pasta, sciolto con un cucchiaio dell'acqua di cottura: si condisce a fuoco spento.",
      "Spalmato su bruschette e crostini, con una scaglia di pecorino.",
      "In un panino o in una piadina con mozzarella e pomodoro."
    ]
  },
  {
    id: "crema-zucchine-semi", nome: "Crema di zucchine ai semi", peso: "170 g", tinta: "#5a8f3c",
    foto: "assets/conserve/crema-zucchine-semi-fronte-piccola.webp",
    ingredienti: "Zucchine 81%, olio extravergine di oliva, succo di limone, semi di girasole 1,6%, semi di zucca 1,6%, semi di <b>sesamo</b> 0,8%, semi di cumino dei prati 0,3%, sale, aglio.",
    usi: [
      "Su crostini caldi come antipasto, con un filo d'olio a crudo.",
      "Al posto della maionese in un panino o in un tramezzino.",
      "Per mantecare un risotto o condire la pasta corta all'ultimo momento."
    ]
  },
  {
    id: "zucchine-capperi-olive", nome: "Zucchine sott'olio con capperi e olive", peso: "270 g · sgocciolato 170 g", tinta: "#6b7d32",
    foto: "assets/conserve/zucchine-capperi-olive-fronte-piccola.webp",
    ingredienti: "Zucchine romanesche 63%, aceto di vino bianco (contiene <b>solfiti</b>), vino bianco (contiene <b>solfiti</b>), olio extravergine di oliva, capperi sotto sale 2%, olive 3%, origano secco, sale.",
    usi: [
      "Antipasto pronto, sul tagliere con salumi e formaggi.",
      "Nell'insalata di riso, di farro o di pasta fredda.",
      "Sulla pizza appena sfornata o dentro una focaccia farcita."
    ]
  },
  {
    id: "zucchine-aglio-prezzemolo", nome: "Zucchine sott'olio con aglio e prezzemolo", peso: "270 g · sgocciolato 170 g", tinta: "#3a7a45",
    foto: "assets/conserve/zucchine-aglio-prezzemolo-fronte-piccola.webp",
    ingredienti: "Zucchine romanesche 63%, aceto di vino bianco (contiene <b>solfiti</b>), vino bianco (contiene <b>solfiti</b>), olio extravergine di oliva, prezzemolo 2%, aglio 2%, sale.",
    usi: [
      "Contorno pronto per carne o pesce alla griglia.",
      "Su una fetta di pane casereccio tostato, come bruschetta.",
      "A pezzetti in una frittata o in una torta salata."
    ]
  },
  {
    id: "crema-zucca", nome: "Crema di zucca, cipolla e nocciole", peso: "180 g", tinta: "#c2622a",
    foto: "assets/conserve/crema-zucca-fronte-piccola.webp",
    ingredienti: "Zucca butternut 58%, cipolla 19%, <b>nocciole</b> tostate 9%, olio extravergine di oliva, succo di limone, sale, pepe.",
    usi: [
      "Sulla pasta, allungata con un mestolo d'acqua di cottura.",
      "Su crostini, con una scaglia di formaggio stagionato.",
      "Come base per un risotto alla zucca pronto in poco tempo."
    ]
  },
  {
    id: "composta-zucca-zenzero", nome: "Composta di zucca e zenzero", peso: "190 g", tinta: "#b98222",
    foto: "assets/conserve/composta-zucca-zenzero-fronte-piccola.webp",
    ingredienti: "Zucca butternut 59%, zucchero di canna grezzo, succo di limone, scorza di limone 0,1%, zenzero fresco 1,9%.",
    usi: [
      "Con formaggi stagionati o erborinati, come una mostarda gentile.",
      "Su yogurt bianco o ricotta, per una colazione diversa.",
      "Su pane tostato e burro, oppure per farcire una crostata."
    ]
  }
];

// l'olio in latta da 5 litri: nei nomi e sulla latta solo "Olio", la provenienza (Soriano nel Cimino)
// sta nella descrizione. Prezzo al litro e disponibilita' si cambiano dalla dashboard (voce "olio"
// di settimana.json); finche' non c'e', valgono questi
// foto vere dei vasetti (ottobre 2026), scontornate su fondo trasparente: davanti, ingredienti e com'e' dentro.
// "foto" qui sopra e' la piccola di davanti (miniature); la scheda in home mostra le tre grandi.
const VISTE_CONSERVA = [["fronte", "DAVANTI"], ["ingredienti", "INGREDIENTI"], ["dentro", "COM'È DENTRO"]];
const fotoConserva = (conserva, vista, piccola) => `assets/conserve/${conserva.id}-${vista}${piccola ? "-piccola" : ""}.webp`;
const testoFotoConserva = (conserva, vista) => `${conserva.nome}: ${vista === "ingredienti" ? "l'etichetta con gli ingredienti" : vista === "dentro" ? "com'è dentro il vasetto" : "il vasetto visto davanti"}`;
const OLIO = { nome: "Olio", litri: 5, prezzoLitro: 14, disponibile: true, foto: "assets/olio-latta.svg" };

CONSERVE.forEach(conserva => { conserva.prezzo = 0; conserva.disponibile = true; });

const DEFAULT_PRESERVES = CONSERVE.map(conserva => ({ id: conserva.id, name: conserva.nome, enabled: true }));

// cm = quanto e' grande dal vero quello che si vede nella foto (il lato piu' lungo): le cassette lo usano
// per disegnare ogni verdura in proporzione con le altre e con la cassetta (la media e' larga 56 cm)
const PRODUCTS = [
  { id: "peperoni", name: "Peperoni", weight: "500 g", emoji: "🫑", cm: 20, sheet: SHEET_VERE, cols: 6, rows: 1, x: 2, y: 0, enabled: true },
  { id: "melanzane", name: "Melanzane", weight: "500 g", emoji: "🍆", cm: 18, sheet: SHEET_1, cols: 5, rows: 4, x: 1, y: 0, enabled: true },
  { id: "pomodori", name: "Pomodori", weight: "500 g", emoji: "🍅", cm: 16, sheet: SHEET_VERE, cols: 6, rows: 1, x: 3, y: 0, enabled: true },
  { id: "lattuga-romana", name: "Lattuga romana", weight: "1 cespo", emoji: "🥬", cm: 30, sheet: SHEET_VERE, cols: 6, rows: 1, x: 0, y: 0, enabled: true },
  { id: "lattuga-canasta", name: "Lattuga canasta", weight: "1 cespo", emoji: "🥬", cm: 26, sheet: SHEET_1, cols: 5, rows: 4, x: 4, y: 0, enabled: true },
  { id: "lattuga-gentilina", name: "Lattuga gentilina", weight: "1 cespo", emoji: "🥬", cm: 24, sheet: SHEET_1, cols: 5, rows: 4, x: 0, y: 1, enabled: true },
  { id: "lattuga-iceberg", name: "Lattuga iceberg", weight: "1 cespo", emoji: "🥬", cm: 16, sheet: SHEET_1, cols: 5, rows: 4, x: 1, y: 1, enabled: true },
  { id: "cicoria", name: "Cicoria", weight: "500 g", emoji: "🥬", cm: 25, sheet: SHEET_1, cols: 5, rows: 4, x: 2, y: 1, enabled: true },
  { id: "radicchio-treviso", name: "Radicchio di Treviso", weight: "500 g", emoji: "🥬", cm: 18, sheet: SHEET_NUOVE, cols: 4, rows: 1, x: 1, y: 0, enabled: true },
  { id: "radicchio-chioggia", name: "Radicchio di Chioggia", weight: "1 cespo", emoji: "🥬", cm: 13, sheet: SHEET_NUOVE, cols: 4, rows: 1, x: 2, y: 0, enabled: true },
  { id: "bieta-colorata", name: "Bieta colorata", weight: "500 g", emoji: "🥬", cm: 30, sheet: SHEET_1, cols: 5, rows: 4, x: 3, y: 1, enabled: true },
  { id: "bieta-verde", name: "Bieta verde", weight: "500 g", emoji: "🥬", cm: 30, sheet: SHEET_1, cols: 5, rows: 4, x: 4, y: 1, enabled: true },
  { id: "cocomero", name: "Cocomero", weight: "1 pz", emoji: "🍉", cm: 26, sheet: SHEET_1, cols: 5, rows: 4, x: 0, y: 2, enabled: true },
  { id: "melone", name: "Melone", weight: "1 pz", emoji: "🍈", cm: 15, sheet: SHEET_1, cols: 5, rows: 4, x: 1, y: 2, enabled: true },
  { id: "broccolo-romanesco", name: "Broccolo romanesco", weight: "1 pz", emoji: "🥦", cm: 15, sheet: SHEET_1, cols: 5, rows: 4, x: 2, y: 2, enabled: true },
  { id: "broccolo-siciliano", name: "Broccolo siciliano", weight: "1 pz", emoji: "🥦", cm: 17, sheet: SHEET_1, cols: 5, rows: 4, x: 3, y: 2, enabled: true },
  { id: "cavolfiore", name: "Cavolfiore", weight: "1 pz", emoji: "🥦", cm: 18, sheet: SHEET_1, cols: 5, rows: 4, x: 4, y: 2, enabled: true },
  { id: "cavolo-cappuccio", name: "Cavolo cappuccio verde", weight: "2-3 pz", emoji: "🥬", cm: 18, sheet: SHEET_CAPPUCCIO_VERDE, cols: 1, rows: 1, x: 0, y: 0, enabled: true },
  { id: "cavolo-cappuccio-viola", name: "Cavolo cappuccio viola", weight: "1 pz", emoji: "🥬", cm: 15, sheet: SHEET_1, cols: 5, rows: 4, x: 1, y: 3, enabled: true },
  { id: "verza", name: "Verza", weight: "1 pz", emoji: "🥬", cm: 22, sheet: SHEET_1, cols: 5, rows: 4, x: 2, y: 3, enabled: true },
  { id: "cipolle-tropea", name: "Cipolle di Tropea", weight: "500 g", emoji: "🧅", cm: 18, sheet: SHEET_1, cols: 5, rows: 4, x: 3, y: 3, enabled: true },
  { id: "cipolle-bianche", name: "Cipolle bianche", weight: "500 g", emoji: "🧅", cm: 16, sheet: SHEET_1, cols: 5, rows: 4, x: 4, y: 3, enabled: true },
  { id: "ravanelli", name: "Ravanelli", weight: "1 mazzo", emoji: "🌱", cm: 25, sheet: SHEET_NUOVE, cols: 4, rows: 1, x: 0, y: 0, enabled: true },
  { id: "aglio", name: "Mazzo di aglio", weight: "1 mazzo", emoji: "🧄", cm: 28, sheet: SHEET_2, cols: 5, rows: 3, x: 0, y: 0, enabled: true },
  { id: "odori-misti", name: "Odori misti", weight: "1 mazzo", emoji: "🌿", cm: 25, sheet: SHEET_2, cols: 5, rows: 3, x: 1, y: 0, enabled: true },
  { id: "zucca", name: "Zucca butternut", weight: "1 kg", emoji: "🎃", cm: 23, sheet: SHEET_VERE, cols: 6, rows: 1, x: 5, y: 0, enabled: true },
  { id: "carciofi", name: "Carciofi", weight: "3 pz", emoji: "🌿", cm: 21, sheet: SHEET_2, cols: 5, rows: 3, x: 3, y: 0, enabled: true },
  { id: "asparagi", name: "Asparagi", weight: "1 mazzo", emoji: "🌿", cm: 22, sheet: SHEET_2, cols: 5, rows: 3, x: 4, y: 0, enabled: true },
  { id: "patate", name: "Patate", weight: "1 kg", emoji: "🥔", cm: 24, sheet: SHEET_VERE, cols: 6, rows: 1, x: 1, y: 0, enabled: true },
  { id: "zucchine-romanesche", name: "Zucchine romanesche", weight: "500 g", emoji: "🥒", cm: 20, sheet: SHEET_EXTRA, cols: 2, rows: 1, x: 0, y: 0, enabled: true },
  { id: "cetrioli", name: "Cetrioli", weight: "500 g", emoji: "🥒", cm: 22, sheet: SHEET_2, cols: 5, rows: 3, x: 2, y: 1, enabled: true },
  { id: "fiori-zucca", name: "Fiori di zucca", weight: "10 pz", emoji: "🌼", cm: 22, sheet: SHEET_2, cols: 5, rows: 3, x: 3, y: 1, enabled: true },
  { id: "peperoncini", name: "Peperoncini", weight: "200 g", emoji: "🌶️", cm: 13, sheet: SHEET_2, cols: 5, rows: 3, x: 4, y: 1, enabled: true },
  { id: "scarola-riccia", name: "Scarola riccia", weight: "1 cespo", emoji: "🥬", cm: 28, sheet: SHEET_2, cols: 5, rows: 3, x: 0, y: 2, enabled: true },
  { id: "scarola-liscia", name: "Scarola liscia", weight: "1 cespo", emoji: "🥬", cm: 28, sheet: SHEET_2, cols: 5, rows: 3, x: 1, y: 2, enabled: true },
  { id: "cavolo-nero", name: "Cavolo nero", weight: "1 mazzo", emoji: "🥬", cm: 32, sheet: SHEET_2, cols: 5, rows: 3, x: 2, y: 2, enabled: true },
  { id: "friggitelli", name: "Peperoni friggitelli", weight: "500 g", emoji: "🫑", cm: 18, sheet: SHEET_EXTRA, cols: 2, rows: 1, x: 1, y: 0, enabled: true },
  { id: "castagne", name: "Castagne", weight: "500 g", emoji: "🌰", cm: 15, sheet: SHEET_VERE, cols: 6, rows: 1, x: 4, y: 0, enabled: false },
  { id: "melone-invernale", name: "Melone invernale", weight: "1 pz", emoji: "🍈", cm: 22, sheet: SHEET_AUTUNNO, cols: 4, rows: 1, x: 1, y: 0, enabled: false },
  { id: "cime-rapa", name: "Cime di rapa", weight: "500 g", emoji: "🥬", cm: 30, sheet: SHEET_AUTUNNO, cols: 4, rows: 1, x: 2, y: 0, enabled: false },
  { id: "cavolo-punta", name: "Cavolo cappuccio a punta", weight: "1 pz", emoji: "🥬", cm: 20, sheet: SHEET_AUTUNNO, cols: 4, rows: 1, x: 3, y: 0, enabled: false },
  { id: "finocchi", name: "Finocchi", weight: "2 pz", emoji: "🌿", cm: 18, sheet: SHEET_FINOCCHI, cols: 1, rows: 1, x: 0, y: 0, enabled: true },
  // cm = lato del riquadro della foto: il mazzo e' in diagonale, cosi' resta lungo come il cavolo nero e non di piu'
  { id: "cardi", name: "Cardi", weight: "1 mazzo", emoji: "🌿", cm: 26, sheet: SHEET_CARDI, cols: 1, rows: 1, x: 0, y: 0, enabled: true },
  // v85: spente finche' non le accendo dalla dashboard
  { id: "puntarelle", name: "Puntarelle", weight: "1 cespo", emoji: "🥬", cm: 26, sheet: SHEET_PUNTARELLE, cols: 1, rows: 1, x: 0, y: 0, enabled: false },
  // v87: acceso (lo vendo dalla consegna del 20 novembre); si spegne dalla dashboard come le altre
  { id: "radicchio-pan-di-zucchero", name: "Radicchio pan di zucchero", weight: "2-3 cespi", emoji: "🥬", cm: 26, sheet: SHEET_PAN_DI_ZUCCHERO, cols: 1, rows: 1, x: 0, y: 0, enabled: true }
];

// v85: l'ordine delle verdure nel sito (lista "Riempi la tua cassetta", dashboard, raccolta) e' quello di
// importanza scelto da me; quelle che non sono qui vengono dopo, nell'ordine di prima.
// Il link degli ordini non dipende da questo ordine (usa VERDURE_NEL_LINK).
const ORDINE_VERDURE = [
  "cavolo-nero", "cicoria", "bieta-verde", "bieta-colorata", "puntarelle", "cime-rapa", "patate", "castagne",
  "zucchine-romanesche", "lattuga-romana", "lattuga-canasta", "scarola-riccia", "scarola-liscia", "radicchio-pan-di-zucchero", "aglio",
  "melanzane", "peperoni", "cardi", "cavolo-punta", "cavolo-cappuccio", "cavolo-cappuccio-viola", "verza", "cavolfiore", "zucca", "melone-invernale"
];
{
  const posto = product => { const n = ORDINE_VERDURE.indexOf(product.id); return n < 0 ? ORDINE_VERDURE.length : n; };
  const ordinate = PRODUCTS.map((product, prima) => ({ product, prima })).sort((a, b) => posto(a.product) - posto(b.product) || a.prima - b.prima).map(voce => voce.product);
  PRODUCTS.splice(0, PRODUCTS.length, ...ordinate);
}

const BOXES = {
  piccola: { label: "PICCOLA", price: 12, min: 3, included: 5 },
  media: { label: "MEDIA", price: 14, min: 4, included: 6 },
  grande: { label: "GRANDE", price: 17, min: 5, included: 8 }
};

const CRATE_IMAGES = {
  piccola: "assets/cassetta-piccola-nuova.webp",
  media: "assets/cassetta-media-nuova.webp",
  grande: "assets/cassetta-grande-nuova.webp"
};

const CRATE_SLOTS = [
  { left: 26, top: 43, w: 34, h: 39, r: -10 },
  { left: 41, top: 38, w: 35, h: 40, r: 8 },
  { left: 57, top: 39, w: 35, h: 40, r: -6 },
  { left: 72, top: 44, w: 34, h: 39, r: 10 },
  { left: 31, top: 55, w: 36, h: 41, r: 7 },
  { left: 48, top: 53, w: 37, h: 42, r: -8 },
  { left: 65, top: 55, w: 36, h: 41, r: 6 },
  { left: 39, top: 49, w: 35, h: 40, r: -5 },
  { left: 57, top: 48, w: 36, h: 41, r: 9 },
  { left: 74, top: 50, w: 34, h: 39, r: -9 },
  { left: 50, top: 29, w: 34, h: 39, r: -3 },
  { left: 63, top: 31, w: 33, h: 38, r: 7 },
  { left: 35, top: 34, w: 33, h: 38, r: -8 },
  { left: 44, top: 45, w: 34, h: 39, r: 5 },
  { left: 63, top: 44, w: 34, h: 39, r: -6 },
  { left: 52, top: 46, w: 38, h: 43, r: 3 }
];

const DEMO_ORDERS = [];

const state = {
  view: "home",
  step: 1,
  box: "media",
  // il cliente non ha ancora scelto la dimensione: nessuna cassetta e' evidenziata come scelta
  boxScelta: false,
  verdurePrese: {},
  quantities: Object.fromEntries(PRODUCTS.map(p => [p.id, 0])),
  selectionOrder: [],
  // le cassette dell'ordine (una, o due per chi ne ha bisogno): quella che si sta riempiendo
  // vive in box / quantities / selectionOrder, l'altra resta qui finche' non la si riapre
  cassette: [{ box: "media", selectionOrder: [], scelta: false }],
  attiva: 0,
  deliveryDays: [],
  giornoFisso: GIORNO_FISSO_INIZIALE,
  giornoFisso2: -1,
  posti: {},          // giorno -> fascia -> posti gia' presi (dallo script Google)
  postiLetti: 0,
  idOrdine: "",       // codice dell'ordine, nato quando il cliente arriva al riepilogo (tiene il posto)
  ordineInviato: null,
  saltati: [],
  ordiniChiusi: false,
  deliveryFee: 0,
  selectedDate: "",
  selectedTime: "",
  area: "",
  conserve: {},
  olio: 0,
  orderData: {},
  orders: [...DEMO_ORDERS],
  customers: {},
  orderFilter: "all",
  giornoDashboard: "",
  preserves: [],
  optimized: false
};

// ---------- Versione leggera per i telefoni deboli ----------
// Con poca memoria o pochi processori, rete lenta o "risparmio dati" il sito parte leggero: niente 3D
// (campo e cassetta), niente furgoncino, inclinazioni e animazioni. Se non lo sa in anticipo, appena
// aperto misura quanto e' fluido: se il telefono fa fatica passa al leggero per questa visita (alla
// prossima rimisura: un momento storto non deve togliere il 3D per sempre).
// Dal fondo della pagina si cambia a mano; quella scelta resta su quel telefono.
const LEGGERO_KEY = "sole-terra-acqua-leggero";
function telefonoDebole() {
  const memoria = navigator.deviceMemory;          // in GB, la danno solo i browser Chrome
  const processori = navigator.hardwareConcurrency;
  const rete = navigator.connection;
  return Boolean((memoria && memoria <= 2) || (processori && processori <= 2) || rete?.saveData || /(^|-)2g$|^3g$/.test(rete?.effectiveType || ""));
}
function sceltaLeggero() {
  try { return localStorage.getItem(LEGGERO_KEY) || ""; } catch (_) { return ""; }
}
const versioneLeggera = () => document.documentElement.classList.contains("leggero");
function leggeroInQuestaVisita() {
  try { return sessionStorage.getItem(LEGGERO_KEY) === "auto"; } catch (_) { return false; }
}
if (sceltaLeggero() === "1" || (!sceltaLeggero() && (telefonoDebole() || leggeroInQuestaVisita()))) document.documentElement.classList.add("leggero");

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const money = value => new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(value);
const quotaCount = () => Object.values(state.quantities).reduce((sum, value) => sum + value, 0);
const boxData = () => BOXES[state.box];
const extraCost = () => Math.max(0, quotaCount() - boxData().included) * 2;
const conserveInVendita = () => CONSERVE.filter(conserva => conserva.disponibile !== false && conserva.prezzo > 0);
const pezziConserve = () => Object.values(state.conserve).reduce((sum, value) => sum + value, 0);
const costoConserve = () => CONSERVE.reduce((sum, conserva) => sum + (state.conserve[conserva.id] || 0) * conserva.prezzo, 0);
const extraCassetta = cassetta => Math.max(0, cassetta.selectionOrder.length - BOXES[cassetta.box].included) * 2;
const prezzoCassetta = cassetta => (cassetta.scelta === false ? 0 : BOXES[cassetta.box].price + extraCassetta(cassetta));
const costoCassette = () => cassetteOrdine().reduce((sum, cassetta) => sum + prezzoCassetta(cassetta), 0);
const extraTotale = () => cassetteOrdine().reduce((sum, cassetta) => sum + extraCassetta(cassetta), 0);
const prodottiTotali = () => cassetteOrdine().reduce((sum, cassetta) => sum + cassetta.selectionOrder.length, 0);
const nomeScatola = key => BOXES[key].label[0] + BOXES[key].label.slice(1).toLowerCase();
// l'olio non si compra piu' dal sito: lo propongo io nel messaggio WhatsApp di conferma dell'ordine
// (prezzo e disponibilita' restano nella dashboard)
const OLIO_SUL_SITO = false;
const olioDaProporre = () => OLIO.disponibile !== false && OLIO.prezzoLitro > 0;
const olioInVendita = () => OLIO_SUL_SITO && olioDaProporre();
const prezzoLatta = () => Math.round(OLIO.litri * OLIO.prezzoLitro * 100) / 100;
const costoOlio = () => state.olio * prezzoLatta();
const latte = quante => `${quante} ${quante === 1 ? "latta" : "latte"} da ${OLIO.litri} L`;
const total = () => costoCassette() + state.deliveryFee + costoConserve() + costoOlio() + costoRegali();   // natale: + i pacchi regalo

// tutte le cassette dell'ordine, con quella aperta aggiornata a come e' adesso
function cassetteOrdine() {
  state.cassette[state.attiva] = { box: state.box, selectionOrder: [...state.selectionOrder], scelta: state.boxScelta };
  return state.cassette;
}

function caricaCassetta(cassetta) {
  state.box = cassetta.box;
  state.boxScelta = cassetta.scelta !== false;
  state.selectionOrder = [...cassetta.selectionOrder];
  Object.keys(state.quantities).forEach(id => { state.quantities[id] = 0; });
  state.selectionOrder.forEach(id => { state.quantities[id]++; });
  aggiornaSceltaScatole();
}

// Finche' il cliente non sceglie, nessuna cassetta e' verde (prima la media sembrava gia' scelta e
// si andava avanti senza guardare): tutte e tre hanno il bordo che invita a toccarle.
function aggiornaSceltaScatole() {
  $("#boxOptions").classList.toggle("da-scegliere", !state.boxScelta);
  $$(".box-option").forEach(el => {
    const scelta = state.boxScelta && el.dataset.box === state.box;
    el.classList.toggle("selected", scelta);
    el.setAttribute("aria-pressed", String(scelta));
  });
  $("#invitoSceltaCassetta").hidden = state.boxScelta;
  $("#avantiPasso1").classList.toggle("in-attesa", !state.boxScelta);
  aggiornaBarraAvanti();
}

// Sul telefono il pulsante per andare avanti sta anche nella barra in basso, sotto il totale: quello del
// passo e' in fondo alla pagina e, scelta la cassetta o finiti i prodotti, non si vedeva. La barra copia
// scritta e stato del pulsante del passo e, toccata, lo preme lei.
const AVANTI_DEL_PASSO = { 1: "#avantiPasso1", 2: "#toDelivery", 3: "#toReview", 4: "#confirmOrder" };
function aggiornaBarraAvanti() {
  const bottone = $("#barraAvanti");
  if (!bottone) return;
  const fonte = $(AVANTI_DEL_PASSO[state.step]);
  bottone.hidden = !fonte || $("#orderSuccess").classList.contains("active");
  if (bottone.hidden) return;
  bottone.innerHTML = fonte.innerHTML;
  bottone.classList.toggle("in-attesa", fonte.disabled || fonte.classList.contains("in-attesa"));
}

function premiBarraAvanti() {
  const fonte = $(AVANTI_DEL_PASSO[state.step]);
  if (!fonte) return;
  if (!fonte.disabled) return fonte.click();
  // al passo 2 il pulsante e' spento: dico perche' invece di non fare niente
  if (state.step !== 2) return;
  if (state.ordiniChiusi) return avvisaOrdiniChiusi();
  const mancano = Math.max(1, boxData().min - quotaCount());
  showToast(`Scegli ancora ${mancano} ${mancano === 1 ? "prodotto" : "prodotti"} per completare la cassetta.`);
}

// Cosa c'e' nella cassetta, scritto: si capisce senza guardare il disegno. Sul telefono sta accanto alla
// cassetta (anche quando resta in alto mentre si scorre), sul computer sotto la cassetta del riepilogo.
function aggiornaContenutoCassetta() {
  const quante = new Map();
  state.selectionOrder.forEach(id => quante.set(id, (quante.get(id) || 0) + 1));
  const voci = [...quante].map(([id, n]) => {
    const prodotto = PRODUCTS.find(product => product.id === id);
    return prodotto ? `<span>${escapeHtml(prodotto.name)}${n > 1 ? ` <b>×${n}</b>` : ""}</span>` : "";
  }).filter(Boolean);
  // separati da uno spazio: e' li' che la riga puo' andare a capo (attaccati, il telefono tagliava l'elenco)
  const html = voci.length ? voci.join(" ") : `<span class="contenuto-vuoto">Ancora vuota: tocca + sui prodotti</span>`;
  $$("[data-contenuto-cassetta]").forEach(el => { el.innerHTML = html; });
}

// "SCELGO I PRODOTTI" prima di aver scelto la cassetta: lo dico e scuoto le tre caselle
function chiediSceltaCassetta() {
  showToast("Prima scegli la cassetta: piccola, media o grande.", 3500);
  const scatole = $("#boxOptions");
  scatole.classList.remove("richiamo");
  void scatole.offsetWidth;   // fa ripartire l'animazione anche al secondo tocco
  scatole.classList.add("richiamo");
  const alto = scatole.getBoundingClientRect().top;
  if (alto < 80 || alto > window.innerHeight - 160) window.scrollTo({ top: Math.max(0, alto + window.scrollY - 140), behavior: "smooth" });
}

function normalizePhone(value = "") {
  const digits = String(value).replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("00")) return digits.slice(2);
  if (digits.startsWith("39")) return digits;
  return `39${digits}`;
}

function customerKeyFromOrder(order) {
  const phone = normalizePhone(order.phone || "");
  if (phone) return phone;
  return `demo-${String(order.name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

function customerDisplayPhone(value = "") {
  const phone = normalizePhone(value);
  if (!phone) return "Telefono mancante";
  return phone.startsWith("39") ? `+${phone.slice(0, 2)} ${phone.slice(2)}` : `+${phone}`;
}

function getOrderItems(selectionOrder = state.selectionOrder) {
  const grouped = new Map();
  selectionOrder.forEach(id => {
    const product = PRODUCTS.find(item => item.id === id);
    if (!product) return;
    const current = grouped.get(id) || { id, name: product.name, weight: product.weight, emoji: product.emoji, quantity: 0 };
    current.quantity++;
    grouped.set(id, current);
  });
  return [...grouped.values()];
}

function seedMissingOrderData() {
  state.orders.forEach((order, index) => {
    if (!order.phone) order.phone = `333101${String(index + 1).padStart(4, "0")}`;
    if (!order.date) order.date = state.deliveryDays[0] || new Date().toISOString().slice(0, 10);
    if (!order.items) order.items = [];
    if (order.status === "Consegnato") order.loyaltyCredited = true;
  });
}

function saveBusinessData({ copia = true } = {}) {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(state.orders));
    localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(state.customers));
  } catch (_) {
    showToast("Memoria piena: alcuni dati potrebbero non essere salvati.");
  }
  if (copia) programmaCopia();
}

function upsertCustomerFromOrder(order) {
  const key = customerKeyFromOrder(order);
  const existing = state.customers[key] || {
    id: key,
    name: order.name,
    phone: order.phone || "",
    points: 0,
    orders: 0,
    rewardsEarned: 0,
    rewardsUsed: 0,
    lastOrderId: "",
    lastDelivery: ""
  };
  existing.name = order.name || existing.name;
  existing.phone = order.phone || existing.phone;
  existing.orders = Math.max(existing.orders || 0, state.orders.filter(item => customerKeyFromOrder(item) === key && item.status === "Consegnato").length);
  existing.lastOrderId = order.id || existing.lastOrderId;
  existing.lastDelivery = order.date || existing.lastDelivery;
  state.customers[key] = existing;
  return existing;
}

function rebuildCustomersFromOrders() {
  const savedCustomers = { ...state.customers };
  state.customers = {};
  state.orders.forEach(order => {
    const key = customerKeyFromOrder(order);
    if (savedCustomers[key]) state.customers[key] = savedCustomers[key];
    if (order.status === "Consegnato") upsertCustomerFromOrder(order);
  });
}

// v82: ogni ordine entrato nelle consegne vale un punto, senza aspettare CONSEGNATO. I punti si contano dagli ordini,
// cosi' telefono e computer danno lo stesso numero e un ordine eliminato non conta piu'. Gli ordini della prima
// settimana contano tutti: allora la dashboard li prendeva da soli e nessuno li segnava consegnati.
const FINE_PRIMA_SETTIMANA = "2026-11-01";
const ordineDaPunto = order => !order.soloUova && (ordineArrivato(order) || String(order.date || "") < FINE_PRIMA_SETTIMANA);   // v88: senza cassetta (sole uova o sole conserve) non vale un punto

function ricalcolaFedelta() {
  const perCliente = new Map();
  state.orders.filter(ordineDaPunto).forEach(order => {
    const chiave = customerKeyFromOrder(order);
    perCliente.set(chiave, [...(perCliente.get(chiave) || []), order]);
  });
  Object.entries(state.customers).forEach(([chiave, cliente]) => {
    if (!perCliente.has(chiave)) Object.assign(cliente, { points: 0, orders: 0, rewardsEarned: 0 });
  });
  perCliente.forEach((ordini, chiave) => {
    const ultimo = ordini.reduce((prima, order) => (String(order.date || "") >= String(prima.date || "") ? order : prima));
    // niente "aggiornato" sui clienti che ci sono gia': i punti rinascono ovunque, gli omaggi dati non vanno sovrascritti
    state.customers[chiave] ||= { id: chiave, rewardsUsed: 0, aggiornato: Date.now() };
    Object.assign(state.customers[chiave], {
      name: ultimo.name,
      phone: ultimo.phone || "",
      points: ordini.length,
      orders: ordini.length,
      rewardsEarned: Math.floor(ordini.length / POINTS_FOR_REWARD),
      lastOrderId: ultimo.id,
      lastDelivery: ultimo.date
    });
  });
}

function rewardStatus(customer) {
  const available = Math.max(0, customer.rewardsEarned || 0) - Math.max(0, customer.rewardsUsed || 0);
  if (available > 0) return `${available} omaggio da consegnare`;
  const missing = POINTS_FOR_REWARD - ((customer.points || 0) % POINTS_FOR_REWARD);
  return missing === 1 ? "1 ordine all'omaggio" : `${missing} ordini all'omaggio`;
}

function loadPreserves() {
  try {
    const saved = JSON.parse(localStorage.getItem(PRESERVES_STORAGE_KEY));
    if (Array.isArray(saved) && saved.length) {
      state.preserves = saved
        .filter(item => item && typeof item.name === "string")
        .map(item => ({ id: item.id || `c${Math.random().toString(36).slice(2)}`, name: item.name, enabled: item.enabled !== false }));
      return;
    }
  } catch (_) {}
  state.preserves = DEFAULT_PRESERVES.map(item => ({ ...item }));
}

function savePreserves() {
  try {
    localStorage.setItem(PRESERVES_STORAGE_KEY, JSON.stringify(state.preserves));
  } catch (_) {
    showToast("Memoria piena: l'elenco conserve potrebbe non essere salvato.");
  }
}

function availablePreserves() {
  return state.preserves.filter(item => item.enabled !== false && item.name.trim());
}

function encodeForUrl(data) {
  const json = JSON.stringify(data);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  bytes.forEach(byte => { binary += String.fromCharCode(byte); });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function decodeFromUrl(payload = "") {
  try {
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch (_) {
    return null;
  }
}

// dati dell'ordine nel link "Registra l'ordine": versione 2, piu' corta (le conserve sono
// "posizione x quantita'"); i link della versione 1 si leggono ancora
function compactOrderForLink(order) {
  return [
    2,
    order.id || "",
    order.date || "",
    order.deliveryWindow || "",
    order.name || "",
    normalizePhone(order.phone || ""),
    order.address || "",
    order.area || "",
    order.box || "",
    Number(order.total || 0),
    order.source || "",
    (order.conserve || []).map(item => `${CONSERVE.findIndex(conserva => conserva.id === item.id)}x${item.quantita}`).join(",")
  ];
}

function expandImportedOrder(data) {
  if (!Array.isArray(data)) return data;
  let id, date, time, deliveryWindow, name, phone, address, area, box, total, source, conserve;
  if (data[0] === 2) {
    let codice;
    [, id, date, deliveryWindow, name, phone, address, area, box, total, source, codice] = data;
    time = String(deliveryWindow || "").slice(0, 5);
    conserve = String(codice || "").split(",").filter(Boolean).map(pezzo => {
      const [posizione, quantita] = pezzo.split("x").map(Number);
      const conserva = CONSERVE[posizione];
      return conserva ? `${quantita}× ${conserva.nome}` : "";
    }).filter(Boolean).join("; ");
  } else {
    [id, date, time, deliveryWindow, name, phone, address, area, box, total, source, conserve] = data;
  }
  return {
    id,
    date,
    time,
    deliveryWindow,
    name,
    phone,
    address,
    area,
    box,
    total: Number(total || 0),
    source,
    status: "Confermato",
    items: [],
    notes: conserve ? `Conserve: ${conserve}` : "",
    loyaltyCredited: false
  };
}

function ownerDashboardUrl(hash = "dashboard") {
  return `${window.location.origin}${window.location.pathname}?${OWNER_QUERY}=${OWNER_VALUE}#${hash}`;
}

// Link "Registra l'ordine", formato 3: campi corti separati da punti, spazi come trattini.
// Niente _ * ~ (WhatsApp li usa per corsivo, grassetto e barrato e spezzerebbe il link).
const ORIGINI_CLIENTE = ["Instagram", "Facebook", "Amici", "Già cliente"];
const testoPerLink = valore => encodeURIComponent(String(valore || ""))
  .replace(/[-_.!~*'()]/g, carattere => `%${carattere.charCodeAt(0).toString(16).toUpperCase()}`)
  .replace(/%20/g, "-");
const testoDalLink = valore => {
  try { return decodeURIComponent(String(valore || "").replace(/-/g, "%20")); } catch (_) { return ""; }
};

// verdure nel link: posizione in questo elenco (x quantita' se piu' di una), cassette separate da "-".
// Le verdure nuove vanno SOLO in fondo: spostarle cambierebbe il significato dei link gia' mandati.
const VERDURE_NEL_LINK = [
  "peperoni", "melanzane", "pomodori", "lattuga-romana", "lattuga-canasta", "lattuga-gentilina", "lattuga-iceberg",
  "cicoria", "radicchio-treviso", "radicchio-chioggia", "bieta-colorata", "bieta-verde", "cocomero", "melone",
  "broccolo-romanesco", "broccolo-siciliano", "cavolfiore", "cavolo-cappuccio", "cavolo-cappuccio-viola", "verza",
  "cipolle-tropea", "cipolle-bianche", "ravanelli", "aglio", "odori-misti", "zucca", "carciofi", "asparagi", "patate",
  "zucchine-romanesche", "cetrioli", "fiori-zucca", "peperoncini", "scarola-riccia", "scarola-liscia", "cavolo-nero",
  "friggitelli",
  // aggiunte dopo (v66): le verdure nuove vanno sempre in fondo, mai in mezzo, o i link gia' mandati sbagliano verdura
  "castagne", "melone-invernale", "cime-rapa", "cavolo-punta",
  // v80
  "finocchi",
  // v84
  "cardi",
  // v85
  "puntarelle",
  // v87
  "radicchio-pan-di-zucchero"
];

const codiceVerdure = cassette => (cassette || []).map(cassetta => (cassetta.items || []).map(item => {
  const posizione = VERDURE_NEL_LINK.indexOf(item.id);
  if (posizione < 0) return "";
  return item.quantity > 1 ? `${posizione}x${item.quantity}` : `${posizione}`;
}).filter(Boolean).join(",")).join("-");

// Formato 4 (v66): lo stesso ordine in circa 70 caratteri invece di 100 e piu'. Campi separati da punti:
//   4+codice . giorno(3) fascia(1) zona(1) origine(1) cassette(P/M/G) . totale . nome . telefono . indirizzo
//   . verdure (una lettera per pezzo, cassette separate da "-") . conserve (una lettera per pezzo) . latte d'olio
// giorno = giorni dal 1/1/2026 in base 36; totale (centesimi) e telefono in base 36; "-" = campo vuoto.
const CIFRE_LINK = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const GIORNO_ZERO_LINK = Date.UTC(2026, 0, 1);
const FASCE_NEL_LINK = () => [...FASCE_ORARIE, ...FASCIA_ZONE_VICINE];

function codificaOrdine(order) {
  const [anno, mese, giorno] = String(order.date || "").split("-").map(Number);
  const giorni = anno ? Math.round((Date.UTC(anno, mese - 1, giorno) - GIORNO_ZERO_LINK) / 86400000) : 0;
  const fascia = FASCE_NEL_LINK().findIndex(([da]) => da === String(order.deliveryWindow || order.time || "").slice(0, 5));
  const origine = ORIGINI_CLIENTE.indexOf(order.source);
  const telefono = normalizePhone(order.phone || "");
  const pezzi = (posizione, quante) => (posizione >= 0 && posizione < CIFRE_LINK.length ? CIFRE_LINK[posizione].repeat(Math.max(1, quante || 1)) : "");
  const verdure = (order.cassette || []).map(cassetta => (cassetta.items || [])
    .map(item => pezzi(VERDURE_NEL_LINK.indexOf(item.id), item.quantity)).join("")).join("-");
  const conserve = (order.conserve || []).map(item => pezzi(CONSERVE.findIndex(conserva => conserva.id === item.id), item.quantita)).join("");
  const campi = [
    `4${order.id}`,
    Math.max(0, giorni).toString(36).padStart(3, "0") + (fascia >= 0 ? fascia.toString(36) : "z")
      + Math.max(0, LOCALITA.findIndex(localita => localita.nome === order.area)).toString(36)
      + (origine >= 0 ? origine : 9)
      + String(order.box || "M").split(" + ").map(nome => nome.charAt(0).toUpperCase()).join(""),
    Math.round(Number(order.total || 0) * 100).toString(36),
    testoPerLink(order.name),
    /^[1-9]\d{0,14}$/.test(telefono) ? Number(telefono).toString(36) : `X${telefono}`,
    testoPerLink(order.address),
    verdure,
    conserve,
    order.olio ? Number(order.olio).toString(36) : ""
  ];
  while (campi.length && !campi[campi.length - 1]) campi.pop();   // mai un punto finale: WhatsApp lo lascerebbe fuori
  return campi.map(campo => campo || "-").join(".");
}

// il formato 4 riscritto nel formato 3: da li' in poi lo legge decodificaOrdine come prima
function daFormato4(testo) {
  const [testa, blocco = "", totale = "", nome = "", telefono = "", indirizzo = "", verdure = "", conserve = "", olio = ""] = testo.split(".");
  const vuoto = campo => (campo === "-" ? "" : campo);
  const giorni = parseInt(blocco.slice(0, 3), 36) || 0;
  const data = new Date(GIORNO_ZERO_LINK + giorni * 86400000).toISOString().slice(2, 10).replace(/-/g, "");
  const fascia = FASCE_NEL_LINK()[parseInt(blocco.charAt(3), 36)];
  const conta = codice => {
    const pezzi = new Map();
    [...codice].forEach(cifra => { const n = CIFRE_LINK.indexOf(cifra); if (n >= 0) pezzi.set(n, (pezzi.get(n) || 0) + 1); });
    return [...pezzi];
  };
  const cassette = vuoto(verdure).split("-").map(codice => conta(codice).map(([n, q]) => (q > 1 ? `${n}x${q}` : `${n}`)).join(",")).join("-");
  const extra = [
    ...conta(vuoto(conserve)).map(([n, q]) => `${n}x${q}`),
    vuoto(olio) ? `O${parseInt(olio, 36)}` : ""
  ].filter(Boolean).join(",");
  return [
    3, testa.slice(1), data, fascia ? fascia[0].replace(":", "") : "",
    nome, telefono.startsWith("X") ? telefono.slice(1) : parseInt(telefono, 36).toString(), indirizzo,
    parseInt(blocco.charAt(4), 36) || 0, blocco.slice(6) || "M", parseInt(totale, 36) || 0,
    blocco.charAt(5) || "9", extra || "n", cassette
  ].join(".");
}

// ordine dal codice del link "Registra l'ordine": formato 4, formato 3 o i link vecchi in base64
function ordineDalCodice(codice) {
  if (/^4[A-Z0-9]/.test(codice)) return decodificaOrdine(daFormato4(codice));
  if (codice.startsWith("3.")) return decodificaOrdine(codice);
  return expandImportedOrder(decodeFromUrl(codice));
}


function decodificaOrdine(testo) {
  const [, id, data, inizio, nome, telefono, indirizzo, zona, scatola, centesimi, origine, codiceConserve, codiceCassette] = testo.split(".");
  const codiceOlio = String(codiceConserve || "").split(",").find(pezzo => pezzo.startsWith("O")) || "";
  const olio = Math.max(0, Math.floor(Number(codiceOlio.slice(1)) || 0));
  const area = LOCALITA[Number(zona)]?.nome || "Viterbo";
  const ora = `${String(inizio || "").slice(0, 2)}:${String(inizio || "").slice(2, 4)}`;
  const fascia = [...FASCE_ORARIE, ...FASCIA_ZONE_VICINE].find(([da]) => da === ora);
  const conserveOrdinate = String(codiceConserve || "").split(",").map(pezzo => {
    const [posizione, quantita] = pezzo.split("x").map(Number);
    const conserva = /^\d+x\d+$/.test(pezzo) ? CONSERVE[posizione] : null;
    return conserva ? { id: conserva.id, nome: conserva.nome, quantita } : null;
  }).filter(Boolean);
  const conserve = conserveOrdinate.map(item => `${item.quantita}× ${item.nome}`).join("; ");
  const scatole = [...String(scatola || "")].map(lettera => ({ P: "Piccola", M: "Media", G: "Grande" }[lettera])).filter(Boolean);
  if (!scatole.length) scatole.push("Media");
  // i link mandati prima della versione 46 non hanno le verdure: restano solo nel messaggio WhatsApp
  const codici = codiceCassette === undefined ? null : String(codiceCassette).split("-");
  const cassette = scatole.map((box, indice) => {
    if (!codici) return { box, items: [], senzaElenco: true };
    const items = String(codici[indice] || "").split(",").filter(Boolean).map(pezzo => {
      const [posizione, quantita] = pezzo.split("x").map(Number);
      const product = PRODUCTS.find(item => item.id === VERDURE_NEL_LINK[posizione]);
      return product ? { id: product.id, name: product.name, weight: product.weight, emoji: product.emoji, quantity: quantita || 1 } : null;
    }).filter(Boolean);
    return { box, items };
  });
  return {
    id,
    date: data ? `20${data.slice(0, 2)}-${data.slice(2, 4)}-${data.slice(4, 6)}` : "",
    time: ora,
    deliveryWindow: fascia ? `${fascia[0]}–${fascia[1]}` : ora,
    name: testoDalLink(nome),
    phone: telefono || "",
    address: testoDalLink(indirizzo),
    area,
    box: scatole.join(" + "),
    cassette,
    total: Number(centesimi || 0) / 100,
    source: /^\d+$/.test(origine || "") ? ORIGINI_CLIENTE[Number(origine)] || "" : testoDalLink(origine),
    status: "Confermato",
    items: cassette.flatMap(cassetta => cassetta.items),
    conserve: conserveOrdinate,
    olio,
    registrato: Date.now(),
    notes: [conserve ? `Conserve: ${conserve}` : "", olio ? `Olio: ${latte(olio)}` : ""].filter(Boolean).join(" · "),
    loyaltyCredited: false
  };
}

function dashboardImportUrl(order) {
  // senza "?a=1": basta #o= perche' il sito apra la dashboard
  return `${window.location.origin}${window.location.pathname}#o=${codificaOrdine(order)}`;
}

function importOrderFromHash() {
  const match = window.location.hash.match(/(?:import-order|o)=([^&]+)/);
  if (!match) return false;
  const imported = ordineDalCodice(match[1]);
  if (!imported?.id || !imported?.name) {
    showToast("Link ordine non valido.");
    return false;
  }
  const order = {
    ...imported,
    status: imported.status || "Confermato",
    loyaltyCredited: Boolean(imported.loyaltyCredited),
    daWhatsapp: true,   // v74: il link sta nel messaggio arrivato, quindi l'ordine e' arrivato davvero
    aggiornato: Date.now()
  };
  seedMissingOrderData();
  const presente = state.orders.find(item => item.id === order.id);
  if (!presente) {
    state.orders.unshift(order);
    saveBusinessData();
    showToast(`Ordine ${order.id} importato: premi CONFERMA per scrivere al cliente.`, 5000);
  } else {
    // arrivato prima dal sito: ora so che il messaggio su WhatsApp c'e' (v80: e solo da qui entra tra gli ordini)
    const eraTraGliOrdini = ordineArrivato(presente);
    if (!presente.daWhatsapp) {
      presente.daWhatsapp = true;
      presente.aggiornato = Date.now();
      saveBusinessData();
    }
    showToast(eraTraGliOrdini
      ? `Ordine ${order.id} già presente in dashboard.`
      : `Ordine ${order.id} registrato: premi CONFERMA per scrivere al cliente.`, 5000);
  }
  history.replaceState(null, "", `${window.location.pathname}?${OWNER_QUERY}=${OWNER_VALUE}#dashboard`);
  state.giornoDashboard = (presente || order).date || "";   // v78: la dashboard si apre sulla sua giornata
  navigate("dashboard");
  return true;
}

function vectorMetrics(product) {
  const positionX = product.cols > 1 ? product.x * 100 / (product.cols - 1) : 0;
  const positionY = product.rows > 1 ? product.y * 100 / (product.rows - 1) : 0;
  return {
    size: `${product.cols * 100}% ${product.rows * 100}%`,
    position: `${positionX}% ${positionY}%`
  };
}

function productVisualStyle(product, useCustomerPhoto = true) {
  if (useCustomerPhoto && product.customImage) {
    return `background-image:url('${product.customImage}');background-size:cover;background-position:center`;
  }
  const vector = vectorMetrics(product);
  return `background-image:url('${product.sheet}');background-size:${vector.size};background-position:${vector.position}`;
}

function vectorCustomProperties(product) {
  const vector = vectorMetrics(product);
  return `--vector-sheet:url('${product.sheet}');--vector-size:${vector.size};--vector-position:${vector.position}`;
}

function showToast(message, durata = 2600) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), durata);
}

function openMenu(open) {
  $("#sideMenu").classList.toggle("open", open);
  $("#menuBackdrop").classList.toggle("open", open);
  $("#sideMenu").setAttribute("aria-hidden", String(!open));
  $("#menuButton").setAttribute("aria-expanded", String(open));
}

function isDashboardUnlocked() {
  try { return sessionStorage.getItem(ADMIN_SESSION_KEY) === "true"; }
  catch (_) { return false; }
}

function isOwnerRoute() {
  const params = new URLSearchParams(window.location.search);
  return params.get(OWNER_QUERY) === OWNER_VALUE || window.location.hash.startsWith("#o=") || isDashboardUnlocked();
}

function showDashboardGate() {
  const unlocked = isDashboardUnlocked();
  const dashboard = $("#dashboardView");
  const lock = $("#dashboardLock");
  dashboard.classList.toggle("locked", !unlocked);
  if (lock) lock.hidden = unlocked;
  if (!unlocked) {
    requestAnimationFrame(() => $("#adminPinInput")?.focus());
  }
  return unlocked;
}

function unlockDashboard() {
  const input = $("#adminPinInput");
  const error = $("#adminPinError");
  const value = input?.value.trim() || "";
  if (value !== ADMIN_PIN) {
    if (error) error.textContent = "PIN non corretto.";
    input?.classList.add("invalid");
    showToast("PIN area azienda non corretto.");
    return;
  }
  try { sessionStorage.setItem(ADMIN_SESSION_KEY, "true"); } catch (_) {}
  if (error) error.textContent = "";
  input.value = "";
  // da qui in poi i click di questo dispositivo non finiscono nelle statistiche (si cambia dalla dashboard)
  try { if (localStorage.getItem(NON_CONTARE_KEY) === null) localStorage.setItem(NON_CONTARE_KEY, "1"); } catch (_) {}
  showDashboardGate();
  renderDashboard();
  caricaStatistiche({ forza: true });
  showToast("Area azienda sbloccata.");
}

function lockDashboard() {
  try { sessionStorage.removeItem(ADMIN_SESSION_KEY); } catch (_) {}
  showDashboardGate();
  showToast("Area azienda bloccata.");
}

// il pulsante "Problemi? Scrivimi" sale sopra la barra del totale quando c'e'; e sui telefoni piccoli
// si fa da parte se coprirebbe i pulsanti dell'apertura (ricompare appena si scorre)
function aggiornaPostoAiuto() {
  const barra = $("#mobileBasketBar");
  document.body.classList.toggle("con-barra", Boolean(barra) && getComputedStyle(barra).display !== "none");
  document.body.classList.toggle("vista-azienda", state.view === "dashboard");
  const aiuto = $("#aiutoWhatsapp");
  if (!aiuto) return;
  let copre = false;
  if (state.view === "home") {
    const a = aiuto.getBoundingClientRect();
    copre = [".hero-button", ".hero-extra"].some(selettore => {
      const el = $(selettore);
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && a.left < r.right && a.right > r.left && a.top < r.bottom + 6 && a.bottom > r.top - 6;
    });
  }
  aiuto.classList.toggle("si-fa-da-parte", copre);
}

function navigate(view, anchor) {
  if (state.inserisco && view !== "builder") fineInserimento();
  if (view === "dashboard" && !isOwnerRoute()) {
    view = "home";
    anchor = null;
    showToast("Area azienda riservata.");
  }
  if (view !== state.view && view !== "dashboard") traccia("pagina", view === "builder" ? "componi" : view);
  state.view = view;
  $$(".view").forEach(el => el.classList.toggle("active", el.dataset.view === view));
  $$(".desktop-nav a").forEach(el => el.classList.toggle("active", el.dataset.viewLink === view));
  $("#mobileBasketBar").style.display = view === "builder" && window.innerWidth <= 980 ? "flex" : "";
  aggiornaPostoAiuto();
  openMenu(false);
  requestAnimationFrame(() => {
    if (anchor && $(`#${anchor}`)) $(`#${anchor}`).scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  });
  if (view === "dashboard" && showDashboardGate()) {
    renderDashboard();
    caricaStatistiche();
  }
  aggiornaCassettaFluttuante();
  controllaVersione();
  if (view === "builder") {
    ricontrollaSettimana();
    setupDatesAndTimes();
    requestAnimationFrame(() => dropCrates());
    setupCassetta3D();
  }
}

function dropCrates() {
  ["summaryCrateVisual", "liveCrateVisual"].forEach(id => {
    const crate = $(`#${id}`);
    if (!crate) return;
    crate.classList.remove("crate-drop");
    void crate.offsetWidth;
    crate.classList.add("crate-drop");
  });
}

function applyCrateVisual(crate) {
  if (!crate) return;
  const image = CRATE_IMAGES[state.box] || CRATE_IMAGES.media;
  crate.classList.remove("size-piccola", "size-media", "size-grande");
  crate.classList.add(`size-${state.box}`);
  crate.style.setProperty("--crate-image", `url("${image}")`);
  const img = $(".realistic-crate", crate);
  if (img && !img.src.endsWith(image)) img.src = image;
}

// Sul telefono, scendendo tra i prodotti, la cassetta resta visibile in alto in piccolo.
// Il segnaposto tiene lo spazio della cassetta grande, cosi' la pagina non salta.
// mentre si scorrono le verdure la cassetta 3D gira lenta su se stessa; tornando su si rimette di fronte
function aggiornaGiroCassetta() {
  if (!cassetta3D?.gira) return;
  const griglia = $("#productGrid");
  const scorre = state.view === "builder" && state.step === 2 && Boolean(griglia)
    && griglia.getBoundingClientRect().top < window.innerHeight * 0.45;
  if (scorre === aggiornaGiroCassetta.attivo) return;
  aggiornaGiroCassetta.attivo = scorre;
  cassetta3D.gira(scorre);
}

function aggiornaCassettaFluttuante() {
  aggiornaGiroCassetta();
  const slot = $(".live-crate-slot");
  const card = $(".live-crate-card");
  const sezione = slot?.closest(".order-step");
  if (!slot || !card || !sezione) return;
  const giaFluttua = card.classList.contains("fluttuante");
  const inVista = state.view === "builder" && sezione.classList.contains("active")
    && getComputedStyle(card).display !== "none";
  let fluttua = false;
  if (inVista) {
    const posto = slot.getBoundingClientRect();
    const fineSezione = sezione.getBoundingClientRect().bottom;
    fluttua = posto.bottom < 170 && fineSezione > 320;
  }
  if (fluttua === giaFluttua) return;
  if (fluttua) {
    // il margine sotto la cassetta sparisce quando diventa fissa: il segnaposto lo tiene
    slot.style.height = `${card.offsetHeight + (parseFloat(getComputedStyle(card).marginBottom) || 0)}px`;
    card.style.setProperty("--larghezza-cassetta", `${$(".crate-visual", card).offsetWidth}px`);
    card.classList.add("fluttuante");
  } else {
    card.classList.remove("fluttuante");
    slot.style.height = "";
  }
}

function avvisaOrdiniChiusi() {
  const riapre = prossimaRiapertura();
  showToast(riapre ? `Ordini chiusi: si riapre ${riapre.alle}, ${riapre.perQuale} (${riapre.consegna}).` : "Ordini chiusi per ora: riapro appena fisso le prossime consegne.", 4500);
}

function goToStep(step) {
  // a ordini chiusi (dalle 21 della sera prima alle 13 del giorno di consegna) il sito resta tutto
  // visibile, ma non si va alla consegna
  if (step > 2 && state.ordiniChiusi) {
    avvisaOrdiniChiusi();
    if (state.step <= 2) return;
    step = 2;
  }
  if (step >= 2 && !state.boxScelta) {
    state.boxScelta = true;
    aggiornaSceltaScatole();
  }
  if (step > 2) {
    // con due cassette devono essere pronte tutte e due: se manca qualcosa riapro quella giusta
    const cassette = cassetteOrdine();
    const incompleta = cassette.findIndex(cassetta => cassetta.selectionOrder.length < BOXES[cassetta.box].min);
    if (incompleta >= 0) {
      const mancano = BOXES[cassette[incompleta].box].min - cassette[incompleta].selectionOrder.length;
      if (incompleta !== state.attiva) scegliCassetta(incompleta);
      showToast(cassette.length > 1
        ? `Completa la ${incompleta + 1}ª cassetta: ${mancano === 1 ? "manca ancora 1 prodotto" : `mancano ancora ${mancano} prodotti`}.`
        : `Scegli almeno ${boxData().min} prodotti per continuare.`);
      step = 2;
    }
  }
  if (step !== state.step) traccia("passo", String(step));
  if (step === 3 || (step === 2 && Object.keys(scorteDellaSettimana()).length)) leggiPosti();
  state.step = step;
  $$(".order-step").forEach(el => el.classList.toggle("active", Number(el.dataset.step) === step));
  $$(".stepper button").forEach((el, index) => {
    el.classList.toggle("active", index + 1 === step);
    el.classList.toggle("done", index + 1 < step);
  });
  $("#orderSuccess").classList.remove("active");
  updateSummary();
  aggiornaCassettaFluttuante();
  window.scrollTo({ top: Math.max(0, $("#builderView").offsetTop), behavior: "smooth" });
}

function selectBox(key) {
  state.box = key;
  state.boxScelta = true;
  aggiornaSceltaScatole();
  renderProducts();
  updateSummary();
  dropCrates();
}

// passa dalla 1ª alla 2ª cassetta e viceversa: quella lasciata resta com'era
function scegliCassetta(indice) {
  if (indice === state.attiva || !state.cassette[indice]) return;
  cassetteOrdine();
  state.attiva = indice;
  caricaCassetta(state.cassette[indice]);
  renderProducts();
  updateSummary();
  dropCrates();
}

// "uguale": la 2ª nasce gia' piena come la prima e si puo' ancora cambiare;
// "nuova": si sceglie la dimensione e poi le verdure, come per la prima
function aggiungiSecondaCassetta(come) {
  const [prima] = cassetteOrdine();
  const copiate = come === "uguale" ? prima.selectionOrder.filter(id => !unaSola(id)) : [];
  const lasciate = come === "uguale" ? prima.selectionOrder.length - copiate.length : 0;
  // "nuova": la dimensione della 2a la sceglie il cliente, nessuna e' gia' evidenziata
  state.cassette = [prima, { box: prima.box, selectionOrder: copiate, scelta: come === "uguale" }];
  state.attiva = 0;
  scegliCassetta(1);
  if (come === "uguale") {
    goToStep(2);
    showToast(lasciate
      ? "2ª cassetta aggiunta, uguale alla prima tranne le verdure che si prendono una sola volta: se vuoi cambiala qui."
      : "2ª cassetta aggiunta, uguale alla prima: se vuoi cambiala qui.", 4500);
  } else {
    goToStep(1);
    showToast("1ª cassetta pronta ✓ Ora scegli la dimensione della 2ª.", 4000);
  }
}

function togliSecondaCassetta() {
  if (state.cassette.length < 2) return;
  if (!window.confirm("Tolgo la 2ª cassetta e le verdure che ci hai messo?")) return;
  if (state.attiva !== 0) scegliCassetta(0);
  state.cassette = cassetteOrdine().slice(0, 1);
  updateSummary();
  showToast("2ª cassetta tolta.");
}

function renderSecondaCassetta() {
  const cassette = cassetteOrdine();
  const due = cassette.length > 1;
  const schede = $("#cassetteSchede");
  schede.hidden = !due || state.step > 2;
  if (due) {
    schede.innerHTML = cassette.map((cassetta, indice) => {
      const quante = cassetta.selectionOrder.length;
      const mancano = BOXES[cassetta.box].min - quante;
      return `
        <button type="button" data-cassetta="${indice}" class="${indice === state.attiva ? "attiva" : ""}" aria-pressed="${indice === state.attiva}">
          <b>${indice + 1}ª CASSETTA</b>
          <small>${BOXES[cassetta.box].label} · ${mancano > 0 ? `MANCANO ${mancano}` : `${quante} PRODOTTI ✓`}</small>
        </button>`;
    }).join("") + `<button type="button" class="togli" data-togli-seconda aria-label="Togli la 2ª cassetta" title="Togli la 2ª cassetta">✕</button>`;
  }
  // la proposta compare quando la prima cassetta e' pronta
  $("#secondaCassetta").hidden = due || quotaCount() < boxData().min;
  const quale = due ? `${state.attiva + 1}ª ` : "";
  $("#titoloPasso1").textContent = due ? `SCEGLI LA DIMENSIONE DELLA ${quale}CASSETTA` : "SCEGLI LA DIMENSIONE";
  $("#titoloPasso2").textContent = due ? `RIEMPI LA ${quale}CASSETTA` : "RIEMPI LA TUA CASSETTA";
}

function renderProducts() {
  const grid = $("#productGrid");
  grid.innerHTML = PRODUCTS.filter(product => product.enabled !== false).map(product => {
    const quantity = state.quantities[product.id];
    const restano = perMe(product.id) - quanteNelCarrello(product.id);
    const esaurita = perMe(product.id) === 0 && !quanteNelCarrello(product.id);
    const scritte = [
      product.unoSolo ? "Una sola per ordine" : "",
      esaurita ? "Esaurita questa settimana"
        : restano < 0 ? (perMe(product.id) ? `Ne restano solo ${perMe(product.id)}: togline ${-restano}` : "Finita: toglila dal carrello")
        : restano === 0 ? "Hai preso le ultime"
        : restano <= 5 ? (restano === 1 ? "Ne resta 1" : `Ne restano ${restano}`) : ""
    ].filter(Boolean);
    const piuSpento = (product.unoSolo && quanteNelCarrello(product.id) >= 1) || restano <= 0;
    return `
      <article class="product-card ${quantity ? "selected" : ""} ${esaurita ? "esaurita" : ""} ${restano < 0 ? "troppe" : ""}" data-product-card="${product.id}">
        <div class="product-card-image" style="${productVisualStyle(product)}" role="img" aria-label="${product.name}"></div>
        <div class="product-card-body">
          <small>1 PRODOTTO · ${product.weight.toUpperCase()}</small>
          <h3>${product.name.toUpperCase()}</h3>
          <p class="${scritte.length ? "una-sola" : ""}">${scritte.join(" · ") || "Disponibile questa settimana"}</p>
          <div class="counter">
            <button data-product-minus="${product.id}" ${quantity === 0 ? "disabled" : ""} aria-label="Togli ${product.name}">−</button>
            <b>${quantity}</b>
            <button data-product-plus="${product.id}" ${piuSpento ? "disabled" : ""} aria-label="Aggiungi ${product.name}">+</button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  $$("[data-product-plus]").forEach(button => button.addEventListener("click", () => changeProduct(button.dataset.productPlus, 1)));
  $$("[data-product-minus]").forEach(button => button.addEventListener("click", () => changeProduct(button.dataset.productMinus, -1)));
}

// verdure "una sola per ordine" (scelte dalla dashboard, per quelle che ho in poche quantita'):
// in tutto il carrello, anche con due cassette, ce ne puo' essere una sola
const unaSola = id => PRODUCTS.find(product => product.id === id)?.unoSolo === true;
const quanteNelCarrello = id => cassetteOrdine().reduce((somma, cassetta) => somma + cassetta.selectionOrder.filter(voce => voce === id).length, 0);

// Massimo della settimana (v67): lo scelgo in dashboard per ogni verdura, in porzioni (1 porzione = 1 "prodotto"
// del sito, cioe' il suo peso: 800 g, 1 mazzo, 1-2 cespi...). Vale per tutti i clienti insieme: lo script Google
// conta le porzioni prese nelle prenotazioni della settimana (state.verdurePrese, senza quelle di questo cliente).
const massimoDi = id => PRODUCTS.find(product => product.id === id)?.massimo ?? null;
const perMe = id => {
  if (state.inserisco) return Infinity;   // v75: l'ordine c'e' gia' stato su WhatsApp, lo registro com'e'
  const massimo = massimoDi(id);
  return massimo === null ? Infinity : Math.max(0, massimo - (state.verdurePrese[id] || 0));
};
// le porzioni di ogni verdura in tutto il carrello (anche con due cassette): {id: pezzi}
function verdureDelCarrello() {
  const conti = {};
  cassetteOrdine().forEach(cassetta => cassetta.selectionOrder.forEach(id => { conti[id] = (conti[id] || 0) + 1; }));
  return conti;
}
const scorteDellaSettimana = () => Object.fromEntries(PRODUCTS.filter(product => product.massimo !== null && product.massimo !== undefined).map(product => [product.id, product.massimo]));
// la settimana pubblicata: i giorni ancora prenotabili piu' quelli della lista gia' passati da meno di 7 giorni
// (con due consegne nella stessa settimana il massimo vale per tutte e due)
function giorniDellaSettimana() {
  const settimanaFa = new Date(`${oggiLocale()}T12:00:00`);
  settimanaFa.setDate(settimanaFa.getDate() - 6);
  const da = `${settimanaFa.getFullYear()}-${String(settimanaFa.getMonth() + 1).padStart(2, "0")}-${String(settimanaFa.getDate()).padStart(2, "0")}`;
  return [...new Set([...giorniPrenotabili(), ...state.deliveryDays.filter(giorno => giorno >= da && giorno <= oggiLocale())])].sort();
}

// tiene solo la prima di ogni verdura "una sola" (carrelli salvati prima della regola, seconda cassetta copiata)
function togliDoppieUnaSola(cassette) {
  const viste = new Set();
  let tolte = 0;
  cassette.forEach(cassetta => {
    cassetta.selectionOrder = cassetta.selectionOrder.filter(id => {
      if (!unaSola(id)) return true;
      if (viste.has(id)) { tolte++; return false; }
      viste.add(id);
      return true;
    });
  });
  return tolte;
}

function changeProduct(id, amount) {
  if (amount > 0 && quanteNelCarrello(id) >= perMe(id)) {
    const nome = PRODUCTS.find(product => product.id === id)?.name || "Questa verdura";
    const quante = perMe(id);
    showToast(quante ? `${nome}: questa settimana ne ho ancora ${quante === 1 ? "1 porzione" : `${quante} porzioni`}, sono tutte nel tuo carrello.` : `${nome}: questa settimana è esaurita.`, 4000);
    return;
  }
  if (amount > 0 && unaSola(id) && quanteNelCarrello(id) >= 1 && !state.inserisco) {
    const nome = PRODUCTS.find(product => product.id === id)?.name || "Questa verdura";
    showToast(`${nome}: se ne può prendere una sola per ordine.`, 3500);
    return;
  }
  const nextTotal = quotaCount() + amount;
  if (nextTotal < 0) return;
  state.quantities[id] = Math.max(0, state.quantities[id] + amount);
  if (amount > 0) {
    state.selectionOrder.push(id);
  } else {
    const lastMatchingIndex = state.selectionOrder.lastIndexOf(id);
    if (lastMatchingIndex >= 0) state.selectionOrder.splice(lastMatchingIndex, 1);
  }
  renderProducts();
  updateSummary();
}

function updateSummaryLegacy() {
  const count = quotaCount();
  const box = boxData();
  $("#headerCartCount").textContent = count;
  $("#summaryBoxLabel").textContent = `${box.label} · ${box.price} €`;
  $("#summaryQuota").textContent = `${count} PRODOTTI`;
  $("#summaryExtras").textContent = money(extraCost());
  $("#summaryDelivery").textContent = state.selectedTime ? `${state.selectedTime}${state.deliveryFee ? ` · ${money(state.deliveryFee)}` : " · GRATIS"}` : "DA DEFINIRE";
  $("#summaryTotal").textContent = money(total());
  $("#mobileTotal").textContent = money(total());
  $("#mobileQuota").textContent = `${count} prodotti`;
  $("#quotaStatus").textContent = `${count} PRODOTTI SCELTI`;
  $("#quotaHint").textContent = count <= box.included ? `Fino a ${box.included} prodotti sono inclusi` : `${count - box.included} ${count - box.included === 1 ? "prodotto extra" : "prodotti extra"} · ${money(extraCost())}`;
  $("#liveCrateLabel").textContent = `CASSETTA ${box.label}`;
  $("#toDelivery").disabled = count < box.included;

  $("#quotaDots").innerHTML = Array.from({ length: Math.max(box.included, count) }, (_, index) => {
    const filled = index < count;
    const extra = filled && index >= box.included;
    return `<i class="${filled ? "filled" : ""} ${extra ? "extra" : ""}"></i>`;
  }).join("");

  const selected = state.selectionOrder.map(id => PRODUCTS.find(product => product.id === id));
  const crateContent = selected.length
    ? selected.map((item, index) => {
        const slots = CRATE_SLOTS;
        const slot = slots[index % slots.length];
        const sameBefore = selected.slice(0, index).filter(previous => previous.id === item.id).length;
        const duplicateShift = sameBefore % 3;
        const left = slot.left + [0, 5, -5][duplicateShift];
        const top = slot.top + [0, -4, 4][duplicateShift];
        const rotation = slot.r + [0, 13, -13][duplicateShift];
        const densityScale = selected.length === 1 ? 1.24 : selected.length === 2 ? 1.12 : 1;
        const boxScale = state.box === "piccola" ? .82 : state.box === "grande" ? 1.15 : 1;
        const finalScale = (densityScale * boxScale).toFixed(2);
        const enterScale = (finalScale * .96).toFixed(2);
        return `<span class="crate-item" style="${vectorCustomProperties(item)};--left:${left}%;--top:${top}%;--w:${slot.w}%;--h:${slot.h}%;--r:${rotation}deg;--z:${10 + index};--s:${finalScale};--enter-s:${enterScale};--delay:${160 + index * 45}ms" title="${item.name}" aria-label="${item.name}"></span>`;
      }).join("")
    : `<span class="empty-crate">LA CASSETTA È VUOTA<br>AGGIUNGI IL PRIMO PRODOTTO</span>`;
  $("#crateItems").innerHTML = crateContent;
  $("#liveCrateItems").innerHTML = crateContent;

  ["summaryCrateVisual", "liveCrateVisual"].forEach(id => {
    const crate = $(`#${id}`);
    applyCrateVisual(crate);
  });
}

function crateItemStyle(item, index, selected) {
  const slot = CRATE_SLOTS[index % CRATE_SLOTS.length];
  const sameBefore = selected.slice(0, index).filter(previous => previous.id === item.id).length;
  const duplicateShift = sameBefore % 3;
  const left = slot.left + [0, 5, -5][duplicateShift];
  const top = slot.top + [0, -4, 4][duplicateShift];
  const rotation = slot.r + [0, 13, -13][duplicateShift];
  const densityScale = selected.length === 1 ? 1.24 : selected.length === 2 ? 1.12 : 1;
  const boxScale = state.box === "piccola" ? .82 : state.box === "grande" ? 1.15 : 1;
  // in proporzione con le altre: una verdura "media" della foto e' grande 19 cm (senza cm resta com'era)
  const veraScale = item.cm ? Math.min(1.5, Math.max(.7, item.cm / 19)) : 1;
  const finalScale = (densityScale * boxScale * veraScale).toFixed(2);
  return `${vectorCustomProperties(item)};--left:${left}%;--top:${top}%;--w:${slot.w}%;--h:${slot.h}%;--r:${rotation}deg;--z:${10 + index};--s:${finalScale}`;
}

// Aggiorna le verdure dentro la cassetta tenendo quelle gia' presenti:
// cade solo quella appena aggiunta, le altre scivolano al nuovo posto.
function renderCrateItems(container, selected) {
  if (!container) return;
  if (!selected.length) {
    container.innerHTML = `<span class="empty-crate">LA CASSETTA È VUOTA<br>AGGIUNGI IL PRIMO PRODOTTO</span>`;
    return;
  }
  container.querySelector(".empty-crate")?.remove();

  const presenti = new Map($$(".crate-item", container).map(el => [el.dataset.key, el]));
  const occorrenze = {};
  let nuove = 0;
  selected.forEach((item, index) => {
    occorrenze[item.id] = (occorrenze[item.id] || 0) + 1;
    const key = `${item.id}#${occorrenze[item.id]}`;
    let el = presenti.get(key);
    const stile = crateItemStyle(item, index, selected);
    if (el) {
      presenti.delete(key);
      el.style.cssText = stile + (el.classList.contains("in-arrivo") ? `;--ritardo:${el.style.getPropertyValue("--ritardo") || "0ms"}` : "");
      return;
    }
    el = document.createElement("span");
    el.className = "crate-item in-arrivo";
    el.dataset.key = key;
    el.title = item.name;
    el.setAttribute("aria-label", item.name);
    el.style.cssText = `${stile};--ritardo:${nuove * 110}ms`;
    el.addEventListener("animationend", () => el.classList.remove("in-arrivo"), { once: true });
    container.appendChild(el);
    nuove += 1;
  });
  presenti.forEach(el => el.remove());
}

// Cassetta 3D: si carica quando entri nel compositore, se il dispositivo la regge.
// Finche' non e' pronta (o se non parte) resta la cassetta 2D.
let cassetta3D = null;
let cassetta3DPartita = false;
function setupCassetta3D() {
  if (cassetta3DPartita || versioneLeggera()) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData) return;
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) return;
  cassetta3DPartita = true;
  import(`./cassetta3d.js?v=${VERSIONE_SITO}`)
    .then(m => m.avviaCassetta3D({ contenitori: [$("#liveCrateVisual"), $("#summaryCrateVisual")], prodotti: PRODUCTS }))
    .then(c => { cassetta3D = c; sincronizzaCassetta3D(); aggiornaGiroCassetta(); })
    .catch(() => $$(".crate-visual").forEach(el => el.classList.remove("crate-3d")));
}

function sincronizzaCassetta3D() {
  if (!cassetta3D) return;
  const volte = {};
  const selezione = state.selectionOrder.map(id => {
    volte[id] = (volte[id] || 0) + 1;
    return { chiave: `${id}#${volte[id]}`, id };
  });
  cassetta3D.sincronizza(selezione, state.box);
}

function updateSummary() {
  const count = quotaCount();
  const box = boxData();
  const includedRange = `${box.min}-${box.included}`;
  const missing = Math.max(0, box.min - count);
  const extraItems = Math.max(0, count - box.included);

  const pezzi = pezziConserve();
  const cassette = cassetteOrdine();
  const due = cassette.length > 1;
  $("#headerCartCount").textContent = prodottiTotali() + pezzi + state.olio;
  $("#summaryCassetteTitolo").textContent = due ? "LE TUE 2 CASSETTE" : "LA TUA CASSETTA";
  $("#summaryBoxLabel").textContent = due
    ? cassette.map(cassetta => BOXES[cassetta.box].label).join(" + ")
    : state.boxScelta ? `${box.label} · ${box.price} €` : "DA SCEGLIERE";
  $("#summaryQuota").textContent = due
    ? `${cassette.map(cassetta => cassetta.selectionOrder.length).join(" + ")} PRODOTTI`
    : state.boxScelta ? `${count} PRODOTTI · INCLUSI ${includedRange}` : "PICCOLA, MEDIA O GRANDE";
  $("#summaryExtras").textContent = money(extraTotale());
  $("#summaryDelivery").textContent = state.selectedTime ? `${state.selectedTime}${state.deliveryFee ? ` · ${money(state.deliveryFee)}` : " · GRATIS"}` : "DA DEFINIRE";
  $("#summaryTotal").textContent = money(total());
  $("#mobileTotal").textContent = money(total());
  $("#mobileQuotaTitolo").textContent = due ? "2 CASSETTE" : "CASSETTA";
  $("#mobileQuota").textContent = `${prodottiTotali()} prodotti${pezzi ? ` + ${pezzi} ${pezzi === 1 ? "conserva" : "conserve"}` : ""}${state.olio ? " + olio" : ""}${(state.regali || []).length ? ` + ${state.regali.length} ${state.regali.length === 1 ? "pacco regalo" : "pacchi regalo"}` : ""}`;
  $("#summaryConserveRiga").hidden = !pezzi;
  $("#summaryConserve").textContent = `${pezzi} · ${money(costoConserve())}`;
  $("#summaryOlioRiga").hidden = !state.olio;
  const nRegali = (state.regali || []).length;
  $("#summaryRegaliRiga").hidden = !nRegali;
  $("#summaryRegali").textContent = `${nRegali} · ${money(costoRegali())}`;
  const pieno = due || prodottiTotali() + pezzi + state.olio > 0;
  $$("[data-svuota-carrello]").forEach(pulsante => { pulsante.hidden = !pieno; });
  $("#summaryOlio").textContent = `${latte(state.olio).toUpperCase()} · ${money(costoOlio())}`;
  $("#quotaStatus").textContent = `${count} PRODOTTI SCELTI`;
  $("#quotaHint").textContent = missing
    ? `Scegli ancora ${missing} ${missing === 1 ? "prodotto" : "prodotti"} per completare la cassetta`
    : extraItems
      ? `${extraItems} ${extraItems === 1 ? "prodotto extra" : "prodotti extra"} · ${money(extraCost())}`
      : `Nel prezzo sono inclusi da ${box.min} a ${box.included} prodotti`;
  $("#liveCrateLabel").textContent = due ? `${state.attiva + 1}ª CASSETTA · ${box.label}` : state.boxScelta ? `CASSETTA ${box.label}` : "SCEGLI LA DIMENSIONE";
  aggiornaPulsanteConsegna();
  aggiornaBarraAvanti();
  aggiornaContenutoCassetta();
  $("#invitoConserve").hidden = count < box.min || !conserveInVendita().length;
  renderSecondaCassetta();

  $("#quotaDots").innerHTML = Array.from({ length: Math.max(box.included, count) }, (_, index) => {
    const filled = index < count;
    const extra = filled && index >= box.included;
    return `<i class="${filled ? "filled" : ""} ${extra ? "extra" : ""}"></i>`;
  }).join("");

  const selected = state.selectionOrder.map(id => PRODUCTS.find(product => product.id === id));
  renderCrateItems($("#crateItems"), selected);
  renderCrateItems($("#liveCrateItems"), selected);

  ["summaryCrateVisual", "liveCrateVisual"].forEach(id => {
    const crate = $(`#${id}`);
    applyCrateVisual(crate);
  });
  sincronizzaCassetta3D();
  salvaCarrello();
}

function salvaCarrello() {
  if (state.inserisco) return;   // l'ordine che inserisco per un cliente non e' il carrello di questo telefono
  try {
    const cassette = cassetteOrdine().map(cassetta => ({ box: cassetta.box, prodotti: cassetta.selectionOrder, scelta: cassetta.scelta !== false }));
    localStorage.setItem(CARRELLO_KEY, JSON.stringify({ box: state.box, prodotti: state.selectionOrder, conserve: state.conserve, olio: state.olio, cassette, attiva: state.attiva }));
  } catch (_) {}
}

function ripristinaCarrello() {
  let salvato = null;
  try { salvato = JSON.parse(localStorage.getItem(CARRELLO_KEY)); } catch (_) {}
  if (!salvato || typeof salvato !== "object") return;
  const attivi = new Set(PRODUCTS.filter(product => product.enabled !== false).map(product => product.id));
  const pulisci = prodotti => (Array.isArray(prodotti) ? prodotti : []).filter(id => attivi.has(id));
  // i carrelli salvati prima della seconda cassetta hanno solo box e prodotti
  const salvate = (Array.isArray(salvato.cassette) ? salvato.cassette : []).filter(cassetta => BOXES[cassetta?.box]).slice(0, 2);
  // la dimensione resta scelta solo se nella cassetta ci sono gia' verdure: chi l'aveva soltanto
  // toccata in una visita di prima ritrova le tre caselle da scegliere, nessuna gia' verde
  const scelta = (cassetta, prodotti) => prodotti.length > 0 && cassetta.scelta !== false;
  state.cassette = salvate.length
    ? salvate.map(cassetta => ({ box: cassetta.box, selectionOrder: pulisci(cassetta.prodotti), scelta: scelta(cassetta, pulisci(cassetta.prodotti)) }))
    : [{ box: BOXES[salvato.box] ? salvato.box : state.box, selectionOrder: pulisci(salvato.prodotti), scelta: scelta(salvato, pulisci(salvato.prodotti)) }];
  state.attiva = Math.min(Math.max(0, Number(salvato.attiva) || 0), state.cassette.length - 1);
  togliDoppieUnaSola(state.cassette);
  caricaCassetta(state.cassette[state.attiva]);
  const vendibili = new Set(conserveInVendita().map(conserva => conserva.id));
  state.conserve = {};
  Object.entries(salvato.conserve || {}).forEach(([id, quante]) => {
    if (vendibili.has(id) && quante > 0) state.conserve[id] = Math.min(20, Math.floor(quante));
  });
  state.olio = olioInVendita() ? Math.max(0, Math.min(10, Math.floor(Number(salvato.olio) || 0))) : 0;
}

function svuotaCarrello() {
  state.conserveProposte = false;
  // dopo l'ordine si riparte da una cassetta sola, della dimensione della prima
  const [prima] = cassetteOrdine();
  state.cassette = [{ box: prima.box, selectionOrder: [], scelta: prima.scelta }];
  state.attiva = 0;
  caricaCassetta(state.cassette[0]);
  state.conserve = {};
  state.olio = 0;
  try { localStorage.removeItem(CARRELLO_KEY); } catch (_) {}
  renderProducts();
  renderConserve();
  renderConserveCarrello();
  renderOlio();
  updateSummary();
}

// il cliente puo' ricominciare da capo quando vuole: prima il carrello si svuotava solo dopo l'ordine
function chiediSvuotaCarrello() {
  const due = cassetteOrdine().length > 1;
  const cose = [
    due ? "la 2ª cassetta" : "",
    prodottiTotali() ? "le verdure" : "",
    pezziConserve() ? "le conserve" : "",
    state.olio ? "l'olio" : ""
  ].filter(Boolean);
  if (!cose.length) return;
  const elenco = cose.length > 1 ? `${cose.slice(0, -1).join(", ")} e ${cose[cose.length - 1]}` : cose[0];
  if (!window.confirm(`Vuoi svuotare il carrello? Tolgo ${elenco} che hai scelto.`)) return;
  svuotaCarrello();
  if (state.step > 2) goToStep(1);
  showToast("Carrello svuotato: puoi ricominciare da capo.");
}

function conserveOrdinate() {
  return CONSERVE
    .filter(conserva => state.conserve[conserva.id] > 0)
    .map(conserva => ({ id: conserva.id, nome: conserva.nome, peso: conserva.peso, quantita: state.conserve[conserva.id], prezzo: conserva.prezzo }));
}

function changeConserva(id, delta) {
  const conserva = conserveInVendita().find(item => item.id === id);
  if (!conserva) return;
  const quante = Math.max(0, Math.min(20, (state.conserve[id] || 0) + delta));
  if (quante) state.conserve[id] = quante;
  else delete state.conserve[id];
  renderConserve();
  renderConserveCarrello();
  updateSummary();
  if (delta > 0) showToast(`${conserva.nome}: nel carrello.`);
}

// le conserve si aggiungono alla cassetta, in fondo alla scelta dei prodotti
function renderConserveCarrello() {
  renderRegalo();
  const blocco = $("#conserveCarrello");
  if (!blocco) return;
  const inVendita = conserveInVendita();
  blocco.hidden = !inVendita.length;
  $("#conserveCarrelloGriglia").innerHTML = inVendita.map(conserva => {
    const quante = state.conserve[conserva.id] || 0;
    return `
      <article class="conserva-card ${quante ? "selected" : ""}" style="--tinta:${conserva.tinta}">
        <img src="${conserva.foto}" alt="" loading="lazy">
        <div class="conserva-card-body">
          <small>${conserva.peso.toUpperCase()} · ${money(conserva.prezzo)}</small>
          <h4>${conserva.nome.toUpperCase()}</h4>
          <div class="counter">
            <button type="button" data-conserva-meno="${conserva.id}" ${quante ? "" : "disabled"} aria-label="Togli ${conserva.nome}">−</button>
            <b>${quante}</b>
            <button type="button" data-conserva-piu="${conserva.id}" aria-label="Aggiungi ${conserva.nome}">+</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

let conservaScelta = CONSERVE[0].id;
let vistaConserva = "fronte";

function renderConserve() {
  const scelta = $("#conserveScelta");
  const scheda = $("#conservaScheda");
  if (!scelta || !scheda) return;
  const conserva = CONSERVE.find(item => item.id === conservaScelta) || CONSERVE[0];
  scelta.innerHTML = CONSERVE.map(item => `
    <button type="button" role="tab" aria-selected="${item.id === conserva.id}" data-conserva="${item.id}" style="--tinta:${item.tinta}">
      <img src="${item.foto}" alt="" loading="lazy">
      <span>${item.nome}</span>
      ${item.disponibile !== false && item.prezzo > 0 ? `<small>${money(item.prezzo)}</small>` : ""}
    </button>
  `).join("");
  const inVendita = conserva.disponibile !== false && conserva.prezzo > 0;
  const quante = state.conserve[conserva.id] || 0;
  const whatsapp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Ciao Alessio, vorrei informazioni sulla conserva "${conserva.nome}".`)}`;
  const azioni = !inVendita
    ? `<a class="primary-button conserva-chiedi" href="${whatsapp}" target="_blank" rel="noopener">CHIEDIMELA SU WHATSAPP <span>→</span></a>`
    : quante
      ? `<div class="conserva-nel-carrello">
          <div class="counter">
            <button type="button" data-conserva-meno="${conserva.id}" aria-label="Togli ${conserva.nome}">−</button>
            <b>${quante}</b>
            <button type="button" data-conserva-piu="${conserva.id}" aria-label="Aggiungi ${conserva.nome}">+</button>
          </div>
          <button type="button" class="primary-button conserva-chiedi" data-vai-carrello>VAI AL CARRELLO <span>→</span></button>
        </div>`
      : `<button type="button" class="primary-button conserva-chiedi" data-conserva-piu="${conserva.id}">AGGIUNGI AL CARRELLO · ${money(conserva.prezzo)} <span>+</span></button>`;
  scheda.style.setProperty("--tinta", conserva.tinta);
  scheda.innerHTML = `
    <div class="conserva-foto">
      <img class="conserva-foto-grande" src="${fotoConserva(conserva, vistaConserva)}" alt="${testoFotoConserva(conserva, vistaConserva)}" width="800" height="1000" loading="lazy">
      <div class="conserva-viste" role="group" aria-label="Le foto del vasetto">
        ${VISTE_CONSERVA.map(([vista, nome]) => `<button type="button" data-vista="${vista}" aria-pressed="${vista === vistaConserva}"><img src="${fotoConserva(conserva, vista, true)}" alt="" width="320" height="400" loading="lazy"><span>${nome}</span></button>`).join("")}
      </div>
    </div>
    <div class="conserva-testo">
      <p class="conserva-peso">VASETTO · ${conserva.peso.toUpperCase()}${inVendita ? ` · <b>${money(conserva.prezzo)}</b>` : ""}</p>
      <h3>${conserva.nome.toUpperCase()}</h3>
      <p class="conserva-ingredienti"><strong>INGREDIENTI</strong> ${conserva.ingredienti}</p>
      <div class="conserva-liste">
        <div>
          <h4>3 MODI PER USARLA</h4>
          <ol>${conserva.usi.map(uso => `<li>${uso}</li>`).join("")}</ol>
        </div>
        <div>
          <h4>COME SI CONSERVA</h4>
          <ul>${COME_SI_CONSERVA.map(voce => `<li>${voce}</li>`).join("")}</ul>
        </div>
      </div>
      ${azioni}
      ${inVendita ? `<p class="conserva-nota">Arriva insieme alla tua cassetta di verdure. Domande? <a href="${whatsapp}" target="_blank" rel="noopener">Scrivimi su WhatsApp</a></p>` : ""}
    </div>
  `;
}

function changeOlio(delta) {
  if (!olioInVendita()) return;
  state.olio = Math.max(0, Math.min(10, state.olio + delta));
  renderOlio();
  updateSummary();
  if (delta > 0) showToast(`Olio: ${latte(state.olio)} nel carrello.`);
}

// l'olio compare in home (sezione dedicata) e in fondo ai prodotti, sotto le conserve
function renderOlio() {
  const inVendita = olioInVendita();
  const quante = state.olio;
  const contatore = `
    <div class="counter">
      <button type="button" data-olio-meno ${quante ? "" : "disabled"} aria-label="Togli una latta d'olio">−</button>
      <b>${quante}</b>
      <button type="button" data-olio-piu aria-label="Aggiungi una latta d'olio">+</button>
    </div>`;
  const prezzi = $("#olioPrezzi");
  if (prezzi) {
    prezzi.innerHTML = `
      <strong>${money(prezzoLatta()).replace(",00", "")}</strong>
      <span>LA LATTA DA ${OLIO.litri} LITRI<small>${money(OLIO.prezzoLitro).replace(",00", "")} al litro</small></span>`;
    prezzi.hidden = !inVendita;
  }
  const azioni = $("#olioAzioni");
  if (azioni) {
    const whatsapp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Ciao Alessio, vorrei informazioni sull'olio.")}`;
    azioni.innerHTML = !inVendita
      ? `<p class="olio-esaurito">In questo momento è finito: scrivimi e ti dico quando torna.</p>
         <a class="primary-button" href="${whatsapp}" target="_blank" rel="noopener">CHIEDIMELO SU WHATSAPP <span>→</span></a>`
      : quante
        ? `<div class="olio-nel-carrello">${contatore}<button type="button" class="primary-button" data-vai-carrello>VAI AL CARRELLO <span>→</span></button></div>
           <p class="olio-nota">${latte(quante)} nel carrello: arriva insieme alla tua cassetta.</p>`
        : `<button type="button" class="primary-button" data-olio-piu>AGGIUNGI AL CARRELLO · ${money(prezzoLatta())} <span>+</span></button>
           <p class="olio-nota">Arriva insieme alla tua cassetta, nella stessa consegna.</p>`;
  }
  const carrello = $("#olioCarrello");
  if (carrello) {
    carrello.hidden = !inVendita;
    carrello.classList.toggle("selected", quante > 0);
    $("#olioCarrelloPrezzo").innerHTML = `<b>${money(prezzoLatta()).replace(",00", "")}</b> la latta <small>· ${money(OLIO.prezzoLitro).replace(",00", "")} al litro</small>`;
    $("#olioCarrelloContatore").innerHTML = contatore;
  }
}

function oggiLocale() {
  const adesso = new Date();
  return new Date(adesso.getTime() - adesso.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function spostaGiorno(giorno, quanti) {
  const data = new Date(`${giorno}T12:00:00Z`);
  data.setUTCDate(data.getUTCDate() + quanti);
  return data.toISOString().slice(0, 10);
}

// il primo giorno della settimana dato (0 domenica … 6 sabato) dopo il giorno dato
function giornoSettimanaDopo(giorno, giornoSettimana) {
  const oggiSettimana = new Date(`${giorno}T12:00:00Z`).getUTCDay();
  return spostaGiorno(giorno, ((giornoSettimana - oggiSettimana + 6) % 7) + 1);
}

// i giorni fissi della settimana: il primo e, se serve, un secondo (lunedi' prima, domenica ultima)
const giorniFissi = () => [...new Set([state.giornoFisso, state.giornoFisso2])].filter(giorno => giorno >= 0).sort((a, b) => (a + 6) % 7 - (b + 6) % 7);

// il primo giorno fisso dopo il giorno dato, saltando le date che ho tolto dalla dashboard
function prossimoGiornoFisso(giorno, giornoSettimana = state.giornoFisso) {
  if (!(giornoSettimana >= 0)) return "";
  let candidato = giornoSettimanaDopo(giorno, giornoSettimana);
  for (let volte = 0; volte < 12 && state.saltati.includes(candidato); volte++) candidato = spostaGiorno(candidato, 7);
  return state.saltati.includes(candidato) ? "" : candidato;
}

// si consegna nel giorno dato? (un giorno fisso non saltato o un giorno in piu' pubblicato dalla dashboard)
const giornoDiConsegna = giorno => state.deliveryDays.includes(giorno)
  || giorniFissi().some(fisso => prossimoGiornoFisso(spostaGiorno(giorno, -1), fisso) === giorno);

// il giorno delle consegne, da mezzanotte alle 13, non si ordina niente: preparo e porto le cassette
// e metto le verdure nuove
const mattinaDiConsegna = adesso => adesso.getHours() < ORA_RIAPERTURA_ORDINI && giornoDiConsegna(oggiLocale());

// si ordina fino alle 21:00 del giorno prima della consegna; il giorno fisso c'e' sempre, anche senza
// pubblicare la settimana, e i giorni in piu' pubblicati dalla dashboard si aggiungono: dalle 21 della
// sera prima alle 13 del giorno di consegna non si ordina, poi si apre la consegna dopo
function giorniPrenotabiliDa(oggi, tardi) {
  const domani = spostaGiorno(oggi, 1);
  return [...new Set([...state.deliveryDays, ...giorniFissi().map(fisso => prossimoGiornoFisso(oggi, fisso))])]
    .filter(giorno => giorno && giorno > oggi && !(giorno === domani && tardi))
    .sort();
}

function giorniPrenotabili() {
  // v75: l'ordine arrivato su WhatsApp lo inserisco io anche a ordini chiusi, per oggi compreso
  if (state.inserisco) return giorniPrenotabiliDa(spostaGiorno(oggiLocale(), -1), false);
  const adesso = new Date();
  if (mattinaDiConsegna(adesso)) return [];
  return giorniPrenotabiliDa(oggiLocale(), adesso.getHours() >= ORA_CHIUSURA_ORDINI);
}

// a ordini chiusi: quando si riapre (alle 13 del giorno di consegna, oggi o domani) e per quale consegna;
// null se non si riapre da solo (nessuna consegna in calendario)
function prossimaRiapertura() {
  const oggi = oggiLocale();
  const giorno = mattinaDiConsegna(new Date()) ? oggi : spostaGiorno(oggi, 1);
  const consegna = giorniPrenotabiliDa(giorno, false)[0];
  if (!consegna) return null;
  const quando = new Date(`${giorno}T${String(ORA_RIAPERTURA_ORDINI).padStart(2, "0")}:00:00`);
  const giorniDopo = Math.round((new Date(`${consegna}T12:00:00Z`) - new Date(`${giorno}T12:00:00Z`)) / 864e5);
  return {
    oggi: giorno === oggi,
    quando,
    alle: `${giorno === oggi ? "oggi" : "domani"} alle ${ORA_RIAPERTURA_ORDINI}:00`,
    consegna: formatDate(consegna).toLowerCase(),
    // con un solo giorno fisso la consegna dopo e' sempre la settimana dopo; con due puo' essere la stessa
    perQuale: giorniDopo >= 5 ? "per la prossima settimana" : "per la prossima consegna"
  };
}

// "tra 2 ore e 15 minuti"
function traQuanto(quando) {
  const minuti = Math.max(1, Math.ceil((quando - new Date()) / 60000));
  const ore = Math.floor(minuti / 60), resto = minuti % 60;
  const testoOre = ore ? `${ore} ${ore === 1 ? "ora" : "ore"}` : "";
  const testoMinuti = resto ? `${resto} ${resto === 1 ? "minuto" : "minuti"}` : "";
  return `tra ${[testoOre, testoMinuti].filter(Boolean).join(" e ")}`;
}

// prima a ordini chiusi il compositore spariva; ora resta visibile e si blocca solo il passaggio alla consegna
function aggiornaOrdiniAperti() {
  const aperti = giorniPrenotabili().length > 0 || !state.settimanaArrivata;
  const cambiato = state.ordiniChiusi === aperti;
  state.ordiniChiusi = !aperti;
  $("#builderView").classList.toggle("chiuso", !aperti);
  $("#ordiniChiusi").hidden = aperti;
  if (!aperti) {
    // chiusi dalle 21 della sera prima alle 13 del giorno di consegna; senza consegne in calendario: finche' non le fisso
    const avviso = avvisoOrdiniChiusi();
    $("#ordiniChiusiOcchiello").textContent = avviso.occhiello;
    $("#ordiniChiusiTitolo").innerHTML = avviso.titolo;
    $("#ordiniChiusiTesto").innerHTML = `${avviso.testo} Intanto puoi guardare le cassette, le verdure e le conserve.`;
    if (!$("#popupChiusi").hidden) riempiPopupChiusi();
    proponiPopupChiusi();
  } else {
    chiudiPopupChiusi();
  }
  aggiornaPulsanteConsegna();
  // chiusi alle 21 mentre il cliente sceglieva la consegna: torna alle verdure, con l'avviso sopra
  if (cambiato && !aperti && state.step > 2 && !$("#orderSuccess").classList.contains("active")) goToStep(2);
  aggiornaPostoAiuto();
  return aperti;
}

// i testi degli ordini chiusi, uguali nell'avviso sopra il compositore e nel popup
function avvisoOrdiniChiusi() {
  const riapre = prossimaRiapertura();
  if (!riapre) {
    return {
      occhiello: "ORDINI CHIUSI PER ORA",
      titolo: "LA PROSSIMA CONSEGNA <em>STA CRESCENDO.</em>",
      testo: "Potrai ordinare appena fisso le prossime consegne."
    };
  }
  const dopo = `${riapre.oggi ? "Dalle" : "Da domani alle"} ${ORA_RIAPERTURA_ORDINI}:00 puoi fare il tuo ordine ${riapre.perQuale}: la consegna è <strong>${riapre.consegna}</strong>.`;
  return riapre.oggi
    ? {
      occhiello: `ORDINI CHIUSI FINO ALLE ${ORA_RIAPERTURA_ORDINI}:00`,
      titolo: "OGGI CONSEGNO <em>LE CASSETTE.</em>",
      testo: `Le ordinazioni per oggi sono chiuse. ${dopo}`,
      riapre
    }
    : {
      occhiello: `ORDINI CHIUSI FINO A DOMANI ALLE ${ORA_RIAPERTURA_ORDINI}:00`,
      titolo: "LE CASSETTE DI DOMANI <em>SONO IN PREPARAZIONE.</em>",
      testo: `Le ordinazioni per domani sono chiuse: si ordina fino alle ${ORA_CHIUSURA_ORDINI}:00 del giorno prima. ${dopo}`,
      riapre
    };
}

function aggiornaPulsanteConsegna() {
  const pulsante = $("#toDelivery");
  pulsante.disabled = state.ordiniChiusi || quotaCount() < boxData().min;
  const riapre = state.ordiniChiusi ? prossimaRiapertura() : null;
  pulsante.innerHTML = !state.ordiniChiusi ? "SCELGO LA CONSEGNA <span>→</span>"
    : riapre ? `SI ORDINA ${riapre.oggi ? "" : "DOMANI "}DALLE ${ORA_RIAPERTURA_ORDINI}:00` : "ORDINI CHIUSI PER ORA";
}

// Popup degli ordini chiusi: esce quando il cliente entra nel compositore (il momento in cui vuole
// ordinare), una volta per visita. La home resta libera: e' la vetrina, e un popup appena arrivati
// la coprirebbe prima che si veda cosa offro.
let popupChiusiVisto = false;
function proponiPopupChiusi() {
  if (popupChiusiVisto || !state.ordiniChiusi || !state.settimanaArrivata || state.view !== "builder") return;
  popupChiusiVisto = true;
  setTimeout(() => {
    if (!state.ordiniChiusi || state.view !== "builder") return;
    riempiPopupChiusi();
    popupApertoAlle = performance.now();
    $("#popupChiusi").hidden = false;
    document.body.style.overflow = "hidden";
    traccia("click", "Ordini chiusi: popup mostrato");
  }, 700);
}

// anche a popup aperto (a mezzanotte "domani" diventa "oggi")
function riempiPopupChiusi() {
  const avviso = avvisoOrdiniChiusi();
  $("#popupChiusiOcchiello").textContent = avviso.occhiello;
  $("#popupChiusiTitolo").innerHTML = avviso.titolo;
  $("#popupChiusiTesto").innerHTML = avviso.testo;
  $("#popupChiusiOra").hidden = !avviso.riapre;
  if (avviso.riapre) {
    $("#popupChiusiOraOre").textContent = `${ORA_RIAPERTURA_ORDINI}:00`;
    $("#popupChiusiOraQuando").textContent = `${avviso.riapre.oggi ? "oggi" : "domani"}, ${traQuanto(avviso.riapre.quando)}`;
  }
}

function chiudiPopupChiusi() {
  const popup = $("#popupChiusi");
  if (!popup || popup.hidden) return;
  popup.hidden = true;
  document.body.style.overflow = "";
}

function minutiFascia(da, a) {
  const minuti = orario => Number(orario.slice(0, 2)) * 60 + Number(orario.slice(3, 5));
  return minuti(a) - minuti(da);
}

function setupDatesAndTimes() {
  const giorni = giorniPrenotabili();
  state.firmaGiorni = `${oggiLocale()}|${giorni.join()}`;
  aggiornaOrdiniAperti();
  // v95: con dei pacchi regalo nel carrello propongo il primo giorno in cui li consegno
  const conRegali = (state.regali || []).length > 0 && !state.inserisco;   // v97: negli ordini che inserisco io il giorno lo decido io
  if (!giorni.includes(state.selectedDate)) state.selectedDate = (conRegali && giorni.find(giornoDeiRegali)) || giorni[0] || "";
  $("#dateChoices").innerHTML = giorni.length
    ? giorni.map((value, index) => {
      const day = new Date(`${value}T12:00:00`).toLocaleDateString("it-IT", { weekday: "short", day: "numeric", month: "short" }).toUpperCase();
      const nota = conRegali && !giornoDeiRegali(value) ? "NO PACCHI REGALO" : index === 0 ? "PROSSIMA CONSEGNA" : "DISPONIBILE";
      return `<label><input type="radio" name="deliveryDate" value="${value}" ${value === state.selectedDate ? "checked" : ""}><span>${day}<small>${nota}</small></span></label>`;
    }).join("")
    : `<p class="date-empty">Sto preparando il calendario delle prossime consegne. Torna a trovarmi tra poco, oppure scrivimi su WhatsApp.</p>`;

  $("#areaChoices").innerHTML = LOCALITA.map(localita => `
    <label>
      <input type="radio" name="area" value="${localita.nome}" ${state.area === localita.nome ? "checked" : ""}>
      <span>${localita.nome.toUpperCase()}<small>${localita.costo ? `+${money(localita.costo)} · ORE 19–20:40` : "CONSEGNA GRATUITA"}</small></span>
    </label>
  `).join("");
  disegnaFasce();

  $$('input[name="deliveryDate"]').forEach(input => input.addEventListener("change", event => {
    state.selectedDate = event.target.value;
    disegnaFasce();   // le fasce piene cambiano da un giorno all'altro
  }));
}

// le fasce della zona scelta; quelle gia' al massimo di ordini nel giorno scelto sono PIENE e non si scelgono
function disegnaFasce() {
  const zona = LOCALITA.find(localita => localita.nome === state.area);
  const fasce = !zona ? [] : zona.costo ? FASCIA_ZONE_VICINE : FASCE_ORARIE;
  const presi = state.posti[state.selectedDate] || {};
  // v75: inserendo io un ordine arrivato su WhatsApp posso usare anche le fasce piene
  const piena = fascia => !state.inserisco && (presi[fascia] || 0) >= MAX_ORDINI_FASCIA;
  if (!fasce.some(([from, to]) => `${from}–${to}` === state.selectedTime) || piena(state.selectedTime)) {
    // nelle zone vicine la fascia e' una sola: la scelgo io (se non e' piena)
    const unica = fasce.length === 1 ? `${fasce[0][0]}–${fasce[0][1]}` : "";
    state.selectedTime = unica && !piena(unica) ? unica : "";
  }
  $("#timeGrid").innerHTML = !zona
    ? `<p class="date-empty">Prima scegli dove consegno: le fasce orarie dipendono dalla zona.</p>`
    : fasce.map(([from, to]) => {
      const fascia = `${from}–${to}`;
      const chiusa = piena(fascia);
      const ultimo = !chiusa && (presi[fascia] || 0) === MAX_ORDINI_FASCIA - 1;
      const nota = state.inserisco ? `${presi[fascia] || 0}/${MAX_ORDINI_FASCIA} PRESI`
        : chiusa ? (zona.costo ? "PIENA · SCEGLI UN ALTRO GIORNO" : "PIENA") : ultimo ? "ULTIMO POSTO" : zona.costo ? "ZONE VICINE" : `${minutiFascia(from, to)} MINUTI`;
      return `
      <label class="${chiusa ? "piena" : ""}">
        <input type="radio" name="deliveryTime" value="${fascia}" ${state.selectedTime === fascia ? "checked" : ""} ${chiusa ? "disabled" : ""}>
        <span>${fascia}<small>${nota}</small></span>
      </label>`;
    }).join("");
  $$('input[name="deliveryTime"]').forEach(input => input.addEventListener("change", event => {
    state.selectedTime = event.target.value;
    updateSummary();
  }));
}

// ---------- posti nelle fasce (script Google): nessun dato personale, solo codice, giorno, fascia e zona ----------
const postiAttivi = () => Boolean(indirizzoStatistiche()) && sitoPubblicato();
const nuovoCodiceOrdine = () => `R${Date.now().toString(36).slice(-5).toUpperCase()}${Math.floor(Math.random() * 36).toString(36).toUpperCase()}`;

async function chiediAlFoglio(corpo, attesa = 6000) {
  const controllo = new AbortController();
  const tempo = setTimeout(() => controllo.abort(), attesa);
  try {
    const risposta = await fetch(indirizzoStatistiche(), { method: "POST", body: JSON.stringify(corpo), cache: "no-store", signal: controllo.signal });
    if (!risposta.ok) throw new Error(risposta.status);
    return await risposta.json();
  } finally {
    clearTimeout(tempo);
  }
}

async function leggiPosti(forza = false) {
  if (!postiAttivi() || (!forza && Date.now() - state.postiLetti < 30000)) return;
  state.postiLetti = Date.now();
  try {
    const dati = await chiediAlFoglio({ azione: "posti", giorni: giorniPrenotabili(), giorniVerdure: giorniDellaSettimana(), tranne: state.idOrdine || undefined });
    if (!dati?.posti) return;
    // lo script senza le verdure (prima della v67) non risponde "verdure": il massimo vale allora per il singolo ordine
    const verdure = dati.verdure && typeof dati.verdure === "object" ? dati.verdure : {};
    if (JSON.stringify(verdure) !== JSON.stringify(state.verdurePrese)) {
      state.verdurePrese = verdure;
      renderProducts();
      updateSummary();
    }
    if (JSON.stringify(dati.posti) === JSON.stringify(state.posti)) return;
    state.posti = dati.posti;
    if (state.step === 3) disegnaFasce();
  } catch (_) {
    state.postiLetti = 0;   // riprovo alla prossima occasione: senza rete il sito funziona come prima
  }
}

// al passaggio al riepilogo tengo il posto per 20 minuti; se nel frattempo la fascia si e' riempita lo dico subito
async function tieniPosto() {
  if (!postiAttivi()) return null;
  state.idOrdine ||= nuovoCodiceOrdine();
  try {
    const esito = await chiediAlFoglio({
      azione: "tieni", id: state.idOrdine, giorno: state.orderData.date, fascia: state.orderData.time, zona: state.orderData.area,
      verdure: verdureDelCarrello(), scorte: scorteDellaSettimana(), giorniVerdure: giorniDellaSettimana()
    }, 5000);
    if (esito?.pieno) {
      state.posti[state.orderData.date] = esito.posti || {};
      state.postiLetti = Date.now();
    }
    if (esito?.esaurite && esito.verdure && typeof esito.verdure === "object") state.verdurePrese = esito.verdure;
    return esito;
  } catch (_) {
    return null;
  }
}

// v73: insieme al posto mando l'ordine completo, che compare da solo nella mia dashboard
// (prima arrivava li' solo toccando il link "Registra l'ordine" in ogni messaggio WhatsApp)
function corpoConferma(order, inviato = false) {
  const verdure = {};
  (order.cassette || []).forEach(cassetta => (cassetta.items || []).forEach(item => { verdure[item.id] = (verdure[item.id] || 0) + (item.quantity || 1); }));
  const ordine = { ...order, cliente: customerKeyFromOrder(order), notes: noteConRegali(order) };
  return { azione: "conferma", id: order.id, giorno: order.date, fascia: order.deliveryWindow, zona: order.area, verdure, ordine, ...(inviato ? { inviato: true } : {}) };
}

function confermaPosto(order) {
  if (!postiAttivi()) return;
  const corpo = JSON.stringify(corpoConferma(order));
  try { if (navigator.sendBeacon && navigator.sendBeacon(indirizzoStatistiche(), corpo)) return; } catch (_) {}
  fetch(indirizzoStatistiche(), { method: "POST", mode: "no-cors", keepalive: true, body: corpo }).catch(() => {});
}

// v74: il 28/10 per 5 ordini su 15 l'avviso al Foglio non e' mai arrivato (passando a WhatsApp il telefono
// sospende la pagina). Lo tengo in memoria e lo ripeto quando il cliente torna sul sito, finche' lo script
// risponde ok: ripeterlo non crea doppioni. Dopo 6 ore lascio stare.
const CONFERMA_DA_RIPETERE_KEY = "sole-terra-acqua-conferma-da-ripetere";

function segnaDaRiconfermare(order, inviato = false) {
  try { localStorage.setItem(CONFERMA_DA_RIPETERE_KEY, JSON.stringify({ order, inviato, quando: Date.now() })); } catch (_) {}
}

async function ripetiConferma() {
  if (!postiAttivi() || ripetiConferma.inCorso) return;
  let salvata = null;
  try { salvata = JSON.parse(localStorage.getItem(CONFERMA_DA_RIPETERE_KEY) || "null"); } catch (_) {}
  if (!salvata?.order?.id) return;
  const togli = () => { try { localStorage.removeItem(CONFERMA_DA_RIPETERE_KEY); } catch (_) {} };
  if (!(Date.now() - (Number(salvata.quando) || 0) < 6 * 3600000)) return togli();
  ripetiConferma.inCorso = true;
  try {
    const esito = await chiediAlFoglio(corpoConferma(salvata.order, salvata.inviato === true), 10000);
    if (esito?.ok) togli();
  } catch (_) {
    // senza rete riprovo alla prossima occasione
  } finally {
    ripetiConferma.inCorso = false;
  }
}

function validateDelivery() {
  const form = $("#deliveryForm");
  const giornoScelto = state.selectedDate;
  setupDatesAndTimes();
  if (!state.selectedDate) {
    showToast("Gli ordini di questa settimana sono chiusi.");
    return false;
  }
  if (state.selectedDate !== giornoScelto) {
    showToast("Il giorno che avevi scelto non è più disponibile: scegline un altro.");
    return false;
  }
  // v95: i pacchi regalo li consegno solo fino al 23 dicembre
  if (!state.inserisco && (state.regali || []).length && !giornoDeiRegali(state.selectedDate)) {
    showToast(regaliChiusi() ? "Gli ordini dei pacchi regalo di Natale sono chiusi: togli i pacchi dal carrello per ordinare la cassetta." : `I pacchi regalo li consegno ${testoGiorniRegali()}: scegli uno di questi giorni.`, 6000);
    $("#dateChoices").scrollIntoView({ behavior: "smooth", block: "center" });
    return false;
  }
  if (!state.area) {
    showToast("Prima dimmi dove consegno.");
    $("#areaChoices").scrollIntoView({ behavior: "smooth", block: "center" });
    return false;
  }
  let valid = true;
  $$("[required]", form).forEach(field => {
    const ok = field.value.trim() !== "";
    field.classList.toggle("invalid", !ok);
    valid = valid && ok;
  });
  if (!state.selectedTime) {
    showToast("Scegli una fascia oraria disponibile.");
    valid = false;
  } else if (!valid) {
    showToast("Completa i campi obbligatori.");
  }
  if (valid) {
    state.orderData = Object.fromEntries(new FormData(form).entries());
    state.orderData.date = state.selectedDate;
    state.orderData.time = state.selectedTime;
  }
  return valid;
}

function renderCheckout() {
  const cassette = cassetteOrdine();
  const due = cassette.length > 1;
  $("#checkoutCard").innerHTML = `
    <h3>IL TUO ORDINE</h3>
    <div class="checkout-products">
      ${cassette.map((cassetta, indice) => `
        ${due ? `<b class="checkout-cassetta">${indice + 1}ª CASSETTA · ${BOXES[cassetta.box].label}</b>` : ""}
        ${getOrderItems(cassetta.selectionOrder).map(item => `<span>${item.emoji} ${item.quantity}× ${item.name.toUpperCase()}</span>`).join("")}
      `).join("")}
      ${due && pezziConserve() ? `<b class="checkout-cassetta">CONSERVE</b>` : ""}
      ${conserveOrdinate().map(item => `<span>🫙 ${item.quantita}× ${item.nome.toUpperCase()}</span>`).join("")}
      ${due && state.olio ? `<b class="checkout-cassetta">OLIO</b>` : ""}
      ${state.olio ? `<span>🫒 ${state.olio}× OLIO · LATTA ${OLIO.litri} L</span>` : ""}
      ${state.regali.map((r, i) => `<span>🎁 PACCO REGALO${state.regali.length > 1 ? ` ${i + 1}` : ""} · ${escapeHtml(testoRegalo(r).toUpperCase())}</span>`).join("")}
    </div>
    <div class="checkout-detail">
      <div><small>${due ? "CASSETTE" : "CASSETTA"}</small><strong>${cassette.map(cassetta => `${BOXES[cassetta.box].label} · ${cassetta.selectionOrder.length} PRODOTTI`).join("<br>")}</strong></div>
      ${pezziConserve() ? `<div><small>CONSERVE</small><strong>${pezziConserve()} ${pezziConserve() === 1 ? "VASETTO" : "VASETTI"} · ${money(costoConserve())}</strong></div>` : ""}
      ${state.olio ? `<div><small>OLIO</small><strong>${latte(state.olio).toUpperCase()} · ${money(costoOlio())}</strong></div>` : ""}
      ${state.regali.length ? `<div><small>REGALI</small><strong>${state.regali.length} ${state.regali.length === 1 ? "PACCO" : "PACCHI"} · ${money(costoRegali())}</strong></div>` : ""}
      <div><small>CONSEGNA</small><strong>${formatDate(state.orderData.date)}<br>${state.orderData.time}</strong></div>
      <div><small>CLIENTE</small><strong>${escapeHtml(state.orderData.fullName)}<br>${escapeHtml(state.orderData.phone)}</strong></div>
      <div><small>INDIRIZZO</small><strong>${escapeHtml(state.orderData.address)}<br>${escapeHtml(state.orderData.area)}</strong></div>
    </div>
    <div class="checkout-total">
      <span>TOTALE ORDINE<br><small>Consegna inclusa</small></span>
      <strong>${money(total())}</strong>
    </div>
  `;
}

function selectedProductLines() {
  return getOrderItems().map(item => `- ${item.quantity} x ${item.name} (${item.weight})`);
}

// messaggio che il cliente mi manda: corto, una riga per cosa. "Come mi hai conosciuto" non ci va (v66):
// il cliente la vedeva scritta nel messaggio. Resta nel link "Registra l'ordine" (un numero) e da li'
// arriva nella dashboard, accanto al nome del cliente.
// v89: nel messaggio del cliente, in grassetto, a che punto e' con la conserva in omaggio. Il suo telefono non sa
// quanti ordini ha fatto: lo chiedo allo script (copia degli ordini della dashboard) quando arriva al riepilogo;
// se la risposta non c'e' ancora (o il nome non e' quello dei suoi ordini) la riga non c'e'.
async function chiediPuntiCliente() {
  state.puntiCliente = null;
  const telefono = normalizePhone(state.orderData.phone);
  if (state.inserisco || !postiAttivi() || !telefono) return;
  try {
    const esito = await chiediAlFoglio({ azione: "punti", telefono: state.orderData.phone, nome: state.orderData.fullName, id: state.idOrdine }, 8000);
    if (esito?.ok && Number.isInteger(esito.punti) && esito.punti >= 0 && normalizePhone(state.orderData.phone) === telefono) {
      state.puntiCliente = { telefono, punti: esito.punti, usati: Math.max(0, Number(esito.usati) || 0) };
    }
  } catch (_) {}
}

function rigaOmaggioCliente() {
  const conto = state.puntiCliente;
  if (!conto || conto.telefono !== normalizePhone(state.orderData.phone)) return "";
  return testoOmaggio(conto.punti + 1, conto.usati);   // + questo ordine
}

function buildWhatsAppUrl(orderInput) {
  const order = typeof orderInput === "object" ? orderInput : null;
  const orderId = order?.id || orderInput;
  const notes = (order?.notes || state.orderData.notes || "").trim();
  const elenco = voci => voci.map(item => `${item.quantity > 1 ? `${item.quantity}× ` : ""}${item.name}`).join(", ");
  const cassette = order?.cassette?.length
    ? order.cassette
    : cassetteOrdine().map(cassetta => ({ box: nomeScatola(cassetta.box), items: getOrderItems(cassetta.selectionOrder) }));
  const righeCassette = cassette.length > 1
    ? cassette.map((cassetta, indice) => `🧺 ${indice + 1}ª cassetta ${cassetta.box.toLowerCase()}: ${elenco(cassetta.items)}`)
    : [`🧺 Cassetta ${cassette[0].box.toLowerCase()}: ${elenco(cassette[0].items)}`];
  const conserve = (order?.conserve || conserveOrdinate()).map(item => `${item.quantita > 1 ? `${item.quantita}× ` : ""}${item.nome}`).join(", ");
  const olio = order ? order.olio || 0 : state.olio;
  const area = order?.area || state.orderData.area;
  const giorno = formatDate(order?.date || state.orderData.date);
  const importUrl = order ? dashboardImportUrl(order) : "";
  const message = [
    `*NUOVO ORDINE ${orderId}*`,
    `📅 ${giorno.charAt(0)}${giorno.slice(1).toLowerCase()}, ${order?.deliveryWindow || state.orderData.time}`,
    `📍 ${order?.address || state.orderData.address}, ${area}`,
    `👤 ${order?.name || state.orderData.fullName} · ${order?.phone || state.orderData.phone}`,
    "",
    ...righeCassette,
    // le righe facoltative entrano solo se ci sono: una riga vuota in mezzo lascerebbe un buco nel messaggio
    ...(conserve ? [`🫙 Conserve: ${conserve}`] : []),
    ...righeRegali(order ? order.regali || [] : state.regali || []),
    ...(olio ? [`🫒 Olio: ${latte(olio)}`] : []),
    ...(notes ? [`📝 ${notes}`] : []),
    "",
    `💶 *Totale ${money(order?.total || total())}* (${area === "Viterbo" ? "consegna gratuita" : `consegna ${money(2.5)} inclusa`})`,
    ...(rigaOmaggioCliente() ? ["", rigaOmaggioCliente()] : []),
    // v93: niente proposta dell'olio nell'ordine che il cliente mi manda (c'era dalla v72): resta solo nella conferma che mando io
    // v80: il link della recensione resta nella chat del cliente, per quando ha ricevuto la cassetta
    order ? `\n⭐ Dopo la consegna, se ti va, lasciami una recensione anonima (da 1 a 5 stelle): ${linkRecensione(order)}` : "",
    importUrl ? `\nRegistra l'ordine: ${importUrl}` : ""
  ].filter((riga, indice, righe) => riga !== "" || (righe[indice - 1] && righe[indice - 1] !== "")).join("\n").trim();
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function renderPopupConserve() {
  $("#popupConserveLista").innerHTML = conserveInVendita().map(conserva => {
    const quante = state.conserve[conserva.id] || 0;
    return `
      <div class="popup-conserva ${quante ? "aggiunta" : ""}" style="--tinta:${conserva.tinta}">
        <img src="${conserva.foto}" alt="" loading="lazy">
        <div><strong>${conserva.nome.toUpperCase()}</strong><small>${conserva.peso} · ${money(conserva.prezzo)}</small></div>
        <button type="button" data-popup-conserva="${conserva.id}">${quante ? `✓ ${quante} NEL CARRELLO` : "+ AGGIUNGI"}</button>
      </div>
    `;
  }).join("");
  const pezzi = pezziConserve();
  $("#popupConserveConferma").innerHTML = pezzi
    ? `CONFERMA CON ${pezzi} ${pezzi === 1 ? "CONSERVA" : "CONSERVE"} · ${money(total())} <span>→</span>`
    : `SCEGLI UNA CONSERVA QUI SOPRA <span>↑</span>`;
  $("#popupConserveConferma").disabled = !pezzi;
  // "No grazie" sta sopra (v66): appena c'e' una conserva nel carrello sparisce, perche' l'ordine
  // partirebbe comunque con la conserva e la scritta "solo la cassetta" sarebbe sbagliata
  $("#popupConserveNo").hidden = pezzi > 0;
}

// sul telefono il popup compare sotto il dito: un doppio tocco premeva subito "No grazie"
// e il popup non si vedeva nemmeno. Per il primo secondo i suoi pulsanti non rispondono.
let popupApertoAlle = 0;
const popupAppenaAperto = () => performance.now() - popupApertoAlle < 900;

function apriPopupConserve() {
  popupApertoAlle = performance.now();
  renderPopupConserve();
  $("#popupConserve").hidden = false;
  document.body.style.overflow = "hidden";
}

function chiudiPopupConserve() {
  $("#popupConserve").hidden = true;
  document.body.style.overflow = "";
}

// informativa privacy: si apre dalla crocetta del passo 4 e dal fondo della pagina
function apriPrivacy() {
  $("#popupPrivacy").hidden = false;
  $("#popupPrivacy .privacy-testo").scrollTop = 0;
  document.body.style.overflow = "hidden";
}

function chiudiPrivacy() {
  $("#popupPrivacy").hidden = true;
  document.body.style.overflow = $("#popupConserve").hidden ? "" : "hidden";
}

function apriCondizioni() {
  $("#popupCondizioni").hidden = false;
  $("#popupCondizioni .privacy-testo").scrollTop = 0;
  document.body.style.overflow = "hidden";
}

function chiudiCondizioni() {
  $("#popupCondizioni").hidden = true;
  document.body.style.overflow = $("#popupConserve").hidden ? "" : "hidden";
}

function confirmOrder() {
  if (state.inserisco) {
    salvaOrdineInserito();
    return;
  }
  // "come mi hai conosciuto" e' facoltativa: se non risponde, va bene lo stesso
  const origine = $('input[name="discovery"]:checked')?.value || "";
  const privacy = $("#privacyCheck").checked;
  $(".privacy-check").classList.toggle("da-completare", !privacy);
  if (!privacy) {
    // prima l'avviso compariva lontano dal punto giusto e sembrava che "conferma ordine" non
    // funzionasse: ora porto il cliente alla crocetta e la evidenzio
    const riquadro = $(".privacy-check");
    riquadro.scrollIntoView({ behavior: "smooth", block: "center" });
    riquadro.classList.remove("richiamo");
    void riquadro.offsetWidth;
    riquadro.classList.add("richiamo");
    showToast("Manca la crocetta sulla privacy: toccala e poi conferma.", 4500);
    return;
  }
  // tutto a posto: via l'eventuale avviso rimasto, non deve coprire il popup o la conferma
  clearTimeout(showToast.timer);
  $("#toast").classList.remove("show");
  // nessuna conserva nel carrello: prima di confermare gliele propongo una volta
  if (!pezziConserve() && conserveInVendita().length && !state.conserveProposte) {
    apriPopupConserve();
    return;
  }
  if (!giorniPrenotabili().includes(state.orderData.date)) {
    setupDatesAndTimes();
    if (state.selectedDate) goToStep(3);
    showToast("Il giorno scelto non è più disponibile per gli ordini.");
    return;
  }

  // prima di aprire WhatsApp spiego bene che li' bisogna premere INVIA (tanti si fermavano prima)
  apriPopupInvia();
}

function apriPopupInvia() {
  popupApertoAlle = performance.now();
  $("#popupInvia").hidden = false;
  document.body.style.overflow = "hidden";
}

function chiudiPopupInvia() {
  $("#popupInvia").hidden = true;
  document.body.style.overflow = "";
}

// v75: gli ordini arrivati su WhatsApp senza passare dal sito li inserisco io dalla dashboard con lo stesso
// compositore: anche a ordini chiusi, nelle fasce piene e senza i massimi delle verdure. Alla fine niente
// WhatsApp: l'ordine va in dashboard (e nella copia), occupa il suo posto e le sue verdure contano.
function entraInserimento() {
  if (!isDashboardUnlocked()) return;
  state.inserisco = true;
  document.body.classList.add("inserisco");
  $("#inseriscoBanner").hidden = false;
  $("#confirmOrder").innerHTML = "SALVA IN DASHBOARD <span>→</span>";
  svuotaCarrello();
  svuotaRegali();
  state.conserveProposte = true;   // niente popup delle conserve: le metto io se le ha chieste
  state.idOrdine = "";
  state.selectedTime = "";
  $("#deliveryForm").reset();
  navigate("builder");
  goToStep(1);
  leggiPosti(true);
}

function fineInserimento() {
  state.inserisco = false;
  document.body.classList.remove("inserisco");
  $("#inseriscoBanner").hidden = true;
  $("#confirmOrder").innerHTML = "INVIA L'ORDINE <span>→</span>";
  svuotaCarrello();
  svuotaRegali();   // v97: se no i pacchi di questo cliente finivano nell'ordine del prossimo
  state.idOrdine = "";
  state.selectedTime = "";
  $("#deliveryForm").reset();
  setupDatesAndTimes();
}

async function salvaOrdineInserito() {
  const order = { ...creaOrdine(nuovoCodiceOrdine(), ""), daWhatsapp: true, inseritoDaMe: true };
  state.orders.unshift(order);
  saveBusinessData();
  state.giornoDashboard = order.date || "";
  navigate("dashboard");
  showToast(`Ordine di ${order.name} salvato in dashboard.`, 4500);
  registraPostoInserito(order);
}

// il posto e le verdure di un ordine inserito da me: la stessa conferma del sito, ma senza l'ordine
// (in copia va con la dashboard). Anche nelle fasce piene: l'ordine c'e' gia'.
async function registraPostoInserito(order) {
  if (!postiAttivi()) return;
  const { ordine, ...posto } = corpoConferma(order);
  try {
    const esito = await chiediAlFoglio(posto, 15000);
    if (!esito?.ok) throw new Error(esito?.errore || "risposta");
  } catch (_) {
    showToast(`Ordine di ${order.name} salvato, ma il posto nella fascia non si è registrato: controlla la rete.`, 6000);
  }
  caricaPrenotazioni();
}

// l'ordine com'e' nel riepilogo: lo usano l'invio su WhatsApp del cliente e l'ordine inserito da me
function creaOrdine(orderId, origine) {
  const cassette = cassetteOrdine().map(cassetta => ({ box: nomeScatola(cassetta.box), items: getOrderItems(cassetta.selectionOrder) }));
  const order = {
    id: orderId,
    time: state.selectedTime.split("–")[0],
    name: state.orderData.fullName,
    area: state.orderData.area,
    address: state.orderData.address,
    box: cassette.map(cassetta => cassetta.box).join(" + "),
    cassette,
    total: total(),
    source: origine,
    status: "Confermato"
  };
  order.time = state.selectedTime.slice(0, 5);
  order.date = state.orderData.date;
  order.deliveryWindow = state.orderData.time;
  order.phone = state.orderData.phone;
  order.items = cassette.flatMap(cassetta => cassetta.items);
  order.conserve = conserveOrdinate();
  order.regali = state.regali.map(r => ({ ...r, conserve: { ...r.conserve } }));
  order.olio = state.olio;
  order.notes = state.orderData.notes || "";
  order.loyaltyCredited = false;
  order.aggiornato = Date.now();
  return order;
}

// "HO CAPITO, APRI WHATSAPP": qui nasce l'ordine e si apre WhatsApp (nello stesso tocco, se no il telefono lo blocca)
function inviaOrdine() {
  chiudiPopupInvia();
  const origine = $('input[name="discovery"]:checked')?.value || "";
  // codice unico: e' quello che ha tenuto il posto nella fascia (o uno nuovo se il posto non si e' potuto tenere)
  const orderId = state.idOrdine || nuovoCodiceOrdine();
  const order = creaOrdine(orderId, origine);
  const { cassette } = order;
  state.orders.unshift(order);
  try { localStorage.setItem("radici-demo-order", JSON.stringify(order)); } catch (_) {}
  saveBusinessData();
  const whatsappUrl = buildWhatsAppUrl(order);
  // v74: prima avviso il Foglio e poi apro WhatsApp (dopo, sul telefono, l'avviso a volte non partiva)
  traccia("ordine", cassette.map(cassetta => cassetta.box).join(" + "), "", Math.round(order.total * 100) / 100);
  inviaStatistiche();
  confermaPosto(order);
  segnaDaRiconfermare(order);
  window.open(whatsappUrl, "_blank", "noopener");
  state.idOrdine = "";

  $$(".order-step").forEach(el => el.classList.remove("active"));
  $("#orderSuccess").classList.add("active");
  // il riepilogo era lungo: torno su, cosi' tornando da WhatsApp si vede subito la domanda
  window.scrollTo({ top: Math.max(0, $("#builderView").offsetTop), behavior: "smooth" });
  // l'ordine mi arriva solo se il cliente preme INVIA su WhatsApp: la pagina glielo chiede finche' non risponde
  const [dalle, alle] = state.selectedTime.split("–");
  state.ordineInviato = { id: orderId, nome: order.name.split(" ")[0], giorno: formatDate(state.orderData.date).toLowerCase(), dalle: dalle || "", alle: alle || "", risposto: false, order };
  $("#successTitolo").innerHTML = "HAI PREMUTO <em>INVIA</em><br>SU WHATSAPP?";
  $("#successDomanda").hidden = false;
  $("#successDomanda").classList.remove("richiamo");
  $("#successCopy").innerHTML = `
    <p class="success-invia-box">Su WhatsApp trovi già scritto il tuo ordine <strong>#${orderId}</strong>. <strong>Mi arriva solo se premi il tasto verde INVIA</strong> in basso a destra.</p>
    <p class="success-nota">Non l'hai premuto o WhatsApp non si è aperto? Tocca <strong>NO, RIAPRI WHATSAPP</strong> e invialo.</p>`;
  $("#successWhatsapp").href = whatsappUrl;
  showToast("Ultimo passo: su WhatsApp premi il tasto verde INVIA.", 6000);
  svuotaCarrello();
  if (state.regali.length) svuotaRegali();
}

// il cliente risponde "si', l'ho inviato": grazie e riepilogo della consegna
function ordineInviatoSi() {
  const inviato = state.ordineInviato;
  if (!inviato) return;
  inviato.risposto = true;
  traccia("inviato", inviato.id);
  inviaStatistiche();
  // v74: in dashboard l'ordine diventa "INVIATO, DICE IL CLIENTE"
  if (inviato.order) {
    segnaDaRiconfermare(inviato.order, true);
    ripetiConferma();
  }
  $("#successDomanda").hidden = true;
  $("#successTitolo").innerHTML = `GRAZIE<br><em>${escapeHtml(inviato.nome.toUpperCase())}!</em>`;
  $("#successCopy").innerHTML = `
    <p class="success-saluto">Il tuo ordine #${escapeHtml(inviato.id)} è partito.</p>
    <p>Appena lo ricevo ti rispondo su WhatsApp con la conferma. La cassetta te la porto io <strong>${escapeHtml(inviato.giorno)}</strong>, tra le <strong>${escapeHtml(inviato.dalle)}</strong> e le <strong>${escapeHtml(inviato.alle)}</strong>.</p>`;
}

function formatDate(value) {
  if (!value) return "Data da definire";
  return new Date(`${value}T12:00:00`).toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long" }).toUpperCase();
}

function escapeHtml(value = "") {
  return value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
}

// Il 28/10/2026 il sito apre davvero (la prima volta era ripartito da zero il 14/10): fino ad allora erano
// tutte prove. Su ogni dispositivo, una volta sola, cancello ordini, clienti e carrello salvati. Dalla copia
// nel Foglio Google non riprendo niente di piu' vecchio di INIZIO_DATI_VERI: li' gli ordini di prova restano
// finche' non si svuotano a mano le schede, e senza questo filtro la copia li rimetterebbe in dashboard.
const DATI_VERSIONE_KEY = "sole-terra-acqua-dati-versione";
const DATI_VERSIONE = "2026-10-28";
const INIZIO_DATI_VERI = Date.parse("2026-10-28T10:27:00+01:00");
function ripartiDaZero() {
  try {
    if (localStorage.getItem(DATI_VERSIONE_KEY) === DATI_VERSIONE) return;
    [ORDERS_STORAGE_KEY, CUSTOMERS_STORAGE_KEY, "radici-demo-order", CARRELLO_KEY].forEach(chiave => localStorage.removeItem(chiave));
    localStorage.setItem(DATI_VERSIONE_KEY, DATI_VERSIONE);
  } catch (_) {}
}

// l'informativa privacy promette che i dati di chi non ordina da 24 mesi si cancellano da soli
const MESI_DATI_CLIENTI = 24;
function pulisciDatiVecchi() {
  const limite = new Date();
  limite.setMonth(limite.getMonth() - MESI_DATI_CLIENTI);
  const dataLimite = limite.toISOString().slice(0, 10);
  const ultimo = {};
  state.orders.forEach(order => {
    const chiave = customerKeyFromOrder(order);
    const data = String(order.date || "");
    if (!ultimo[chiave] || data > ultimo[chiave]) ultimo[chiave] = data;
  });
  const prima = state.orders.length + Object.keys(state.customers).length;
  state.orders = state.orders.filter(order => {
    const data = ultimo[customerKeyFromOrder(order)];
    return !data || data >= dataLimite;
  });
  Object.keys(state.customers).forEach(chiave => {
    const data = ultimo[chiave] || String(state.customers[chiave].lastDelivery || "");
    if (data && data < dataLimite) delete state.customers[chiave];
  });
  return prima - state.orders.length - Object.keys(state.customers).length;
}

function loadLocalOrder() {
  ripartiDaZero();
  try {
    const savedOrders = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY));
    if (Array.isArray(savedOrders) && savedOrders.length) state.orders = savedOrders;
    const savedCustomers = JSON.parse(localStorage.getItem(CUSTOMERS_STORAGE_KEY));
    if (savedCustomers && typeof savedCustomers === "object") state.customers = savedCustomers;
    const saved = JSON.parse(localStorage.getItem("radici-demo-order"));
    if (saved && !state.orders.some(order => order.id === saved.id)) state.orders.unshift(saved);
    if (saved?.date && saved.date < new Date(Date.now() - MESI_DATI_CLIENTI * 30.5 * 86400000).toISOString().slice(0, 10)) localStorage.removeItem("radici-demo-order");
    pulisciDatiVecchi();
    seedMissingOrderData();
    rebuildCustomersFromOrders();
    saveBusinessData();
  } catch (_) {}
}

// applica giorni e verdure letti da settimana.json (o dall'ultima copia salvata sul telefono)
function applicaSettimana(dati) {
  if (!dati || typeof dati !== "object") return false;
  if (Array.isArray(dati.giorni)) {
    state.deliveryDays = [...new Set(dati.giorni.filter(giorno => /^\d{4}-\d{2}-\d{2}$/.test(giorno)))].sort();
  }
  // senza il campo (settimane pubblicate prima della versione 51) vale il venerdi', non l'ultimo ricordato
  state.giornoFisso = Number.isInteger(dati.giornoFisso) && dati.giornoFisso >= -1 && dati.giornoFisso <= 6 ? dati.giornoFisso : GIORNO_FISSO_INIZIALE;
  state.giornoFisso2 = Number.isInteger(dati.giornoFisso2) && dati.giornoFisso2 >= -1 && dati.giornoFisso2 <= 6 ? dati.giornoFisso2 : -1;
  state.saltati = Array.isArray(dati.saltati) ? dati.saltati.filter(giorno => /^\d{4}-\d{2}-\d{2}$/.test(giorno)) : [];
  if (Array.isArray(dati.prodotti)) {
    dati.prodotti.forEach(voce => {
      const product = PRODUCTS.find(item => item.id === voce?.id);
      if (!product) return;
      if (typeof voce.nome === "string" && voce.nome.trim()) product.name = voce.nome.trim();
      // v90: il cappuccio tondo si chiama "verde"; le settimane gia' pubblicate hanno ancora il nome di prima
      if (product.id === "cavolo-cappuccio" && product.name === "Cavolo cappuccio") product.name = "Cavolo cappuccio verde";
      if (typeof voce.peso === "string" && voce.peso.trim()) product.weight = voce.peso.trim();
      if (typeof voce.disponibile === "boolean") product.enabled = voce.disponibile;
      product.unoSolo = voce.unoSolo === true;
      // massimo della settimana in porzioni (una porzione = il suo "peso"); senza numero = senza limite
      product.massimo = Number.isInteger(voce.massimo) && voce.massimo >= 0 ? voce.massimo : null;
      // solo foto caricate dalla dashboard nella cartella del sito
      product.customImage = /^assets\/prodotti\/[a-z0-9-]+\.(jpg|webp|png)$/.test(voce.foto || "") ? voce.foto : "";
    });
  }
  if (Array.isArray(dati.conserve)) {
    dati.conserve.forEach(voce => {
      const conserva = CONSERVE.find(item => item.id === voce?.id);
      if (!conserva) return;
      const prezzo = Number(voce.prezzo);
      conserva.prezzo = Number.isFinite(prezzo) && prezzo > 0 ? Math.round(prezzo * 100) / 100 : 0;
      if (typeof voce.disponibile === "boolean") conserva.disponibile = voce.disponibile;
    });
  }
  if (dati.olio && typeof dati.olio === "object") {
    const prezzo = Number(dati.olio.prezzoLitro);
    if (Number.isFinite(prezzo)) OLIO.prezzoLitro = prezzo > 0 ? Math.round(prezzo * 100) / 100 : 0;
    if (typeof dati.olio.disponibile === "boolean") OLIO.disponibile = dati.olio.disponibile;
  }
  if (!olioInVendita()) state.olio = 0;
  const vendibili = new Set(conserveInVendita().map(conserva => conserva.id));
  Object.keys(state.conserve).forEach(id => { if (!vendibili.has(id)) delete state.conserve[id]; });
  state.settimanaPubblicata = typeof dati.aggiornato === "string" ? dati.aggiornato : "";
  // dalle cassette tolgo le verdure che questa settimana non ci sono
  const attive = new Set(PRODUCTS.filter(product => product.enabled !== false).map(product => product.id));
  cassetteOrdine().forEach(cassetta => { cassetta.selectionOrder = cassetta.selectionOrder.filter(id => attive.has(id)); });
  togliDoppieUnaSola(cassetteOrdine());
  caricaCassetta(state.cassette[state.attiva]);
  return true;
}

function loadAdminSettings() {
  try { state.settimanaArrivata = applicaSettimana(JSON.parse(localStorage.getItem(SETTIMANA_COPIA_KEY))); } catch (_) {}
}

// Il sito e' una pagina sola: chi lo tiene aperto non si ricarica mai e resta sulla versione
// vecchia. Controllo il numero online e, se e' piu' nuovo, ricarico (mai durante consegna e
// conferma; il carrello e' salvato).
let ultimoControlloVersione = 0;
async function controllaVersione() {
  if (Date.now() - ultimoControlloVersione < 60000) return;
  ultimoControlloVersione = Date.now();
  try {
    const testo = await (await fetch(`sw.js?v=${Date.now()}`, { cache: "no-store" })).text();
    const online = Number((testo.match(/sole-terra-acqua-v(\d+)/) || [])[1]);
    if (!online || online <= VERSIONE_SITO) return;
    if (state.view === "builder" && state.step >= 3) return;   // riprovo alla prossima occasione
    ultimoControlloVersione = 0;
    location.reload();
  } catch (_) {}
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) controllaVersione(); });

let ultimoControlloSettimana = 0;
function ricontrollaSettimana() {
  if (Date.now() - ultimoControlloSettimana < 20000) return;
  aggiornaSettimanaDalSito();
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) ricontrollaSettimana(); });

async function aggiornaSettimanaDalSito() {
  ultimoControlloSettimana = Date.now();
  try {
    const risposta = await fetch(`${SETTIMANA_FILE}?v=${Date.now()}`, { cache: "no-store" });
    if (!risposta.ok) throw new Error(risposta.status);
    const testo = await risposta.text();
    let copia = null;
    try { copia = localStorage.getItem(SETTIMANA_COPIA_KEY); } catch (_) {}
    if (testo === copia) return;
    if (!applicaSettimana(JSON.parse(testo))) return;
    try { localStorage.setItem(SETTIMANA_COPIA_KEY, testo); } catch (_) {}
    renderProducts();
    renderConserve();
    renderConserveCarrello();
    renderOlio();
    setupDatesAndTimes();
    updateSummary();
    renderWeekEditor();
  } catch (_) {
    // senza rete e senza copia salvata: da qui in poi conta quello che c'e'
  } finally {
    if (!state.settimanaArrivata) {
      state.settimanaArrivata = true;
      aggiornaOrdiniAperti();
    }
  }
}

// riepilogo di quello che e' pubblicato, con il pulsante MODIFICA
function renderRiepilogoSettimana() {
  const box = $("#settimanaRiepilogo");
  if (!box) return;
  const giorni = giorniPrenotabili();
  const verdure = PRODUCTS.filter(product => product.enabled !== false);
  const conserve = conserveInVendita();
  box.innerHTML = `
    <div class="riepilogo-testa ${giorni.length ? "aperta" : "chiusa"}">
      <small>${giorni.length ? "ORDINI APERTI PER" : "ORDINI CHIUSI"}</small>
      <strong>${giorni.length ? giorni.map(giorno => formatDate(giorno)).join(" · ") : prossimaRiapertura() ? `Fino a ${prossimaRiapertura().alle}, poi si apre ${prossimaRiapertura().consegna}` : "Nessuna consegna in calendario: premi MODIFICA"}</strong>
    </div>
    <div class="riepilogo-blocco">
      <small>CONSEGNE</small>
      <p><span>${giorniFissi().length ? `Ogni ${giorniFissi().map(giorno => NOMI_GIORNI[giorno]).join(" e ")}` : "Nessun giorno fisso"}</span>${state.saltati.filter(giorno => giorno > oggiLocale()).map(giorno => `<span>Salto <em>${formatDate(giorno).toLowerCase()}</em></span>`).join("")}${state.deliveryDays.filter(giorno => giorno > oggiLocale()).map(giorno => `<span>In più <em>${formatDate(giorno).toLowerCase()}</em></span>`).join("")}</p>
    </div>
    <div class="riepilogo-blocco">
      <small>VERDURE DISPONIBILI · ${verdure.length}</small>
      <p>${verdure.map(product => `<span>${escapeHtml(product.name)} <em>${escapeHtml(product.weight)}${product.unoSolo ? " · una sola" : ""}${product.massimo === null || product.massimo === undefined ? "" : ` · max ${product.massimo}${state.verdurePrese[product.id] ? ` (prese ${state.verdurePrese[product.id]})` : ""}`}</em></span>`).join("") || "<span>Nessuna</span>"}</p>
    </div>
    <div class="riepilogo-blocco">
      <small>CONSERVE IN VENDITA · ${conserve.length}</small>
      <p>${conserve.map(conserva => `<span>${conserva.nome} <em>${money(conserva.prezzo)}</em></span>`).join("") || "<span>Nessuna</span>"}</p>
    </div>
    <div class="riepilogo-blocco">
      <small>OLIO · LATTA ${OLIO.litri} L</small>
      <p>${olioDaProporre() ? `<span>${money(OLIO.prezzoLitro)} al litro <em>${money(prezzoLatta())} la latta · lo propongo nella conferma</em></span>` : "<span>Non lo propongo</span>"}</p>
    </div>
  `;
}

function renderGiorniEditor(giorni) {
  $("#deliveryDaysEditor").innerHTML = giorni.length ? giorni.map((day, index) => `
    <div class="delivery-day-row">
      <span>${index + 1}</span>
      <input type="date" value="${day}" min="${oggiLocale()}" data-delivery-day="${index}" aria-label="Giorno di consegna ${index + 1}">
      <button type="button" data-remove-delivery-day="${index}" aria-label="Rimuovi giorno ${index + 1}">×</button>
    </div>
  `).join("") : `<p class="editor-note">Nessun giorno in più.</p>`;
}

// le prossime 6 date del giorno fisso, ognuna con la sua spunta: senza spunta quella data la salto
// le prossime date dei giorni fissi (6, o 8 con due giorni a settimana), ognuna con la sua spunta
function renderGiorniFissi(fissi, saltati) {
  const box = $("#prossimiFissi");
  const attivi = [...new Set(fissi)].filter(giorno => giorno >= 0);
  if (!attivi.length) {
    box.innerHTML = `<p class="editor-note">Nessun giorno fisso: i clienti possono ordinare solo per i giorni in più qui sotto.</p>`;
    return;
  }
  const date = attivi.flatMap(fisso => {
    const elenco = [];
    let giorno = oggiLocale();
    for (let volte = 0; volte < 6; volte++) elenco.push(giorno = giornoSettimanaDopo(giorno, fisso));
    return elenco;
  }).sort().slice(0, attivi.length > 1 ? 8 : 6);
  box.innerHTML = date.map(data => `
    <label class="fisso-riga">
      <input type="checkbox" data-giorno-fisso="${data}" ${saltati.includes(data) ? "" : "checked"}>
      <span>${formatDate(data)}</span>
      <b aria-hidden="true"></b>
    </label>`).join("");
}

function saltatiNellEditor() {
  // v97: l'elenco parte da domani: se avevo saltato oggi resta saltato, se no ripubblicando in quel giorno
  // il sito si credeva in giorno di consegna e chiudeva gli ordini fino alle 13 (successo il 16/12)
  const oggi = state.saltati.filter(giorno => giorno === oggiLocale());
  return [...oggi, ...$$("[data-giorno-fisso]").filter(input => !input.checked).map(input => input.dataset.giornoFisso)];
}

// i giorni come sono scritti adesso nell'editor (anche se non ancora pubblicati)
function giorniNellEditor() {
  return $$("[data-delivery-day]").map(input => input.value).filter(Boolean);
}

function contaVerdureAccese() {
  const tutte = $$("[data-admin-enabled]");
  const accese = tutte.filter(input => input.checked).length;
  const conta = $("#verdureAccese");
  if (conta) conta.textContent = `${accese} accese su ${tutte.length}`;
}

// campo MAX della dashboard: vuoto = senza limite (∞), altrimenti un numero intero di porzioni
function leggiMassimo(id) {
  const valore = String($(`[data-admin-massimo="${id}"]`)?.value ?? "").trim();
  if (valore === "") return null;
  const numero = Math.floor(Number(valore));
  return Number.isFinite(numero) && numero >= 0 ? Math.min(999, numero) : null;
}

function aggiornaCampoMassimo(id) {
  const scatola = $(`[data-admin-massimo="${id}"]`)?.closest(".massimo-scelta");
  if (!scatola) return;
  const massimo = leggiMassimo(id);
  const peso = $(`[data-admin-weight="${id}"]`)?.value.trim() || "";
  scatola.classList.toggle("infinito", massimo === null);
  $(`[data-admin-unita="${id}"]`).textContent = massimo === null ? "senza limite" : `porzioni da ${peso}`;
}

function renderWeekEditor({ forza = false } = {}) {
  if (!$("#weeklyProductsEditor")) return;
  const inModifica = Boolean(state.modificaSettimana);
  $("#settimanaEditor").hidden = !inModifica;
  $("#settimanaRiepilogo").hidden = inModifica;
  $("#modificaSettimana").hidden = inModifica;
  $$("[data-salva-settimana], [data-annulla-modifica]").forEach(el => { el.hidden = !inModifica; });
  renderRiepilogoSettimana();
  aggiornaStatoPubblicazione();
  // in MODIFICA l'editor non si ridisegna da solo: le modifiche non salvate restano
  if (!inModifica || (state.editorAperto && !forza)) return;
  state.editorAperto = true;

  renderGiorniEditor(state.deliveryDays.filter(giorno => giorno >= oggiLocale()));
  $("#giornoFisso").value = String(state.giornoFisso >= 0 ? state.giornoFisso : -1);
  $("#giornoFisso2").value = String(state.giornoFisso2 >= 0 && state.giornoFisso2 !== state.giornoFisso ? state.giornoFisso2 : -1);
  renderGiorniFissi([state.giornoFisso, state.giornoFisso2], state.saltati);

  $("#weeklyProductsEditor").innerHTML = PRODUCTS.map(product => `
    <div class="admin-product-row" data-admin-product="${product.id}">
      <div class="admin-product-thumb-wrap">
        <div class="admin-product-thumb" style="${productVisualStyle(product)}" role="img" aria-label="${escapeHtml(product.name)}"></div>
        <label class="admin-photo-label" title="Sostituisci foto">
          +
          <input type="file" accept="image/*" data-admin-photo="${product.id}">
        </label>
      </div>
      <input type="text" value="${escapeHtml(product.name)}" data-admin-name="${product.id}" aria-label="Nome ${escapeHtml(product.name)}">
      <input type="text" value="${escapeHtml(product.weight)}" data-admin-weight="${product.id}" aria-label="Peso ${escapeHtml(product.name)}">
      <div class="massimo-scelta ${product.massimo === null || product.massimo === undefined ? "infinito" : ""}" title="Quante porzioni posso vendere questa settimana, a tutti i clienti insieme">
        <button type="button" data-admin-infinito="${product.id}" aria-label="Senza limite">∞</button>
        <input type="number" min="0" max="999" step="1" inputmode="numeric" placeholder="MAX" value="${product.massimo ?? ""}" data-admin-massimo="${product.id}" aria-label="Massimo di ${escapeHtml(product.name)} questa settimana">
        <small data-admin-unita="${product.id}">${product.massimo === null || product.massimo === undefined ? "senza limite" : `porzioni da ${escapeHtml(product.weight)}`}</small>
      </div>
      <label class="una-sola-scelta" title="Il cliente ne può mettere una sola nel carrello">
        <input type="checkbox" data-admin-unosolo="${product.id}" ${product.unoSolo ? "checked" : ""}>
        <span>UNA SOLA</span>
      </label>
      <label class="availability-toggle" title="Disponibile questa settimana">
        <input type="checkbox" data-admin-enabled="${product.id}" ${product.enabled !== false ? "checked" : ""}>
        <span></span>
      </label>
    </div>
  `).join("");

  $("#conserveVenditaEditor").innerHTML = CONSERVE.map(conserva => `
    <div class="admin-conserva-row">
      <img src="${conserva.foto}" alt="">
      <span>${conserva.nome}<small>${conserva.peso}</small></span>
      <label class="prezzo-campo">
        <input type="number" min="0" step="0.10" inputmode="decimal" value="${conserva.prezzo ? conserva.prezzo.toFixed(2) : ""}" placeholder="0,00" data-conserva-prezzo="${conserva.id}" aria-label="Prezzo ${escapeHtml(conserva.nome)}">
        <b>€</b>
      </label>
      <label class="availability-toggle" title="In vendita">
        <input type="checkbox" data-conserva-vendita="${conserva.id}" ${conserva.disponibile !== false ? "checked" : ""}>
        <span></span>
      </label>
    </div>
  `).join("") + `
    <div class="admin-conserva-row admin-olio-row">
      <img src="${OLIO.foto}" alt="">
      <span>${OLIO.nome}<small>latta ${OLIO.litri} L · prezzo AL LITRO · solo nella conferma WhatsApp</small></span>
      <label class="prezzo-campo">
        <input type="number" min="0" step="0.10" inputmode="decimal" value="${OLIO.prezzoLitro ? OLIO.prezzoLitro.toFixed(2) : ""}" placeholder="0,00" data-olio-prezzo aria-label="Prezzo al litro dell'olio">
        <b>€/L</b>
      </label>
      <label class="availability-toggle" title="In vendita">
        <input type="checkbox" data-olio-vendita ${OLIO.disponibile !== false ? "checked" : ""}>
        <span></span>
      </label>
    </div>
  `;
  contaVerdureAccese();
}

function apriModificaSettimana() {
  state.modificaSettimana = true;
  state.editorAperto = false;
  renderWeekEditor();
  $(".week-manager").scrollIntoView({ behavior: "smooth", block: "start" });
}

function annullaModificaSettimana() {
  state.modificaSettimana = false;
  state.editorAperto = false;
  // torno a quello che e' pubblicato (anche le foto caricate e non pubblicate)
  loadAdminSettings();
  renderProducts();
  renderConserve();
  renderConserveCarrello();
  renderOlio();
  setupDatesAndTimes();
  updateSummary();
  renderWeekEditor();
  showToast("Modifiche annullate: resta la settimana pubblicata.");
}

function leggiChiave() {
  try { return localStorage.getItem(CHIAVE_GITHUB_KEY) || ""; } catch (_) { return ""; }
}

function aggiornaStatoPubblicazione() {
  const info = $("#pubblicaInfo");
  if (!info) return;
  const quando = state.settimanaPubblicata ? new Date(state.settimanaPubblicata) : null;
  const giorni = giorniPrenotabili();
  const ultima = quando && !isNaN(quando)
    ? `Ultima pubblicazione: ${quando.toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long" })} alle ${quando.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" })}.`
    : "Settimana non ancora pubblicata.";
  const stato = giorni.length
    ? `Ordini APERTI per ${giorni.map(giorno => new Date(`${giorno}T12:00:00`).toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long" })).join(", ")}.`
    : prossimaRiapertura()
      ? `Ordini CHIUSI fino a ${prossimaRiapertura().alle} (si ordina fino alle ${ORA_CHIUSURA_ORDINI}:00 del giorno prima e si riapre alle ${ORA_RIAPERTURA_ORDINI}:00 del giorno di consegna): poi si apre ${prossimaRiapertura().consegna}.`
      : "Ordini CHIUSI: nessuna consegna in calendario. Premi MODIFICA e scegli il giorno fisso o un giorno in più.";
  info.textContent = `${stato} ${ultima}`;
  const chiave = leggiChiave();
  $("#pubblicaChiave").hidden = Boolean(chiave);
  $("#cambiaChiave").hidden = !chiave;
}

function base64Utf8(testo) {
  const byte = new TextEncoder().encode(testo);
  let binario = "";
  for (let i = 0; i < byte.length; i += 0x8000) binario += String.fromCharCode(...byte.subarray(i, i + 0x8000));
  return btoa(binario);
}

function erroreGitHub(stato) {
  if (stato === 401) return Object.assign(new Error("La chiave non è valida o è scaduta: incollane una nuova."), { chiaveDaRifare: true });
  if (stato === 403 || stato === 404) return new Error("La chiave non ha il permesso di scrivere sul sito.");
  if (stato === 409 || stato === 422) return new Error("Il sito si stava già aggiornando: riprova tra qualche secondo.");
  return new Error(`Pubblicazione non riuscita (errore ${stato}).`);
}

// crea o sostituisce un file del sito su GitHub; Pages lo mette online in un paio di minuti
async function scriviSuGitHub(chiave, percorso, contenutoBase64, messaggio) {
  const indirizzo = `https://api.github.com/repos/${SITO_REPO}/contents/${percorso}`;
  const intestazioni = { Authorization: `Bearer ${chiave}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
  for (let tentativo = 1; ; tentativo++) {
    let sha;
    const esistente = await fetch(`${indirizzo}?ref=main&t=${Date.now()}`, { headers: intestazioni, cache: "no-store" });
    if (esistente.ok) sha = (await esistente.json()).sha;
    else if (esistente.status !== 404) throw erroreGitHub(esistente.status);
    const risposta = await fetch(indirizzo, {
      method: "PUT",
      headers: intestazioni,
      body: JSON.stringify({ message: messaggio, content: contenutoBase64, branch: "main", ...(sha ? { sha } : {}) })
    });
    if (risposta.ok) return;
    // 409/422: subito dopo un'altra pubblicazione GitHub puo' dare ancora la versione vecchia
    if ((risposta.status === 409 || risposta.status === 422) && tentativo < 4) {
      await new Promise(fatto => setTimeout(fatto, 1500 * tentativo));
      continue;
    }
    throw erroreGitHub(risposta.status);
  }
}

async function saveWeekSettings() {
  if (!state.modificaSettimana) return;
  // i giorni gia' passati non servono piu': non li ripubblico
  const deliveryDays = [...new Set(giorniNellEditor().filter(giorno => giorno >= oggiLocale()))].sort();
  const giornoFisso = Number($("#giornoFisso").value);
  const secondo = Number($("#giornoFisso2").value);
  const giornoFisso2 = secondo >= 0 && secondo !== giornoFisso ? secondo : -1;
  const saltati = giornoFisso >= 0 || giornoFisso2 >= 0 ? saltatiNellEditor() : [];
  if (giornoFisso < 0 && giornoFisso2 < 0 && !deliveryDays.length
    && !window.confirm("Senza giorno fisso e senza giorni in più i clienti non possono ordinare. Pubblico lo stesso?")) return;
  const campoChiave = $("#chiavePubblicazione");
  if (campoChiave.value.trim()) {
    try { localStorage.setItem(CHIAVE_GITHUB_KEY, campoChiave.value.trim()); } catch (_) {}
    campoChiave.value = "";
  }
  const chiave = leggiChiave();
  if (!chiave) {
    aggiornaStatoPubblicazione();
    campoChiave.classList.add("invalid");
    campoChiave.focus();
    showToast("Prima incolla la chiave di pubblicazione.");
    return;
  }

  const verdure = PRODUCTS.map(product => ({
    id: product.id,
    nome: $(`[data-admin-name="${product.id}"]`)?.value.trim() || product.name,
    peso: $(`[data-admin-weight="${product.id}"]`)?.value.trim() || product.weight,
    disponibile: Boolean($(`[data-admin-enabled="${product.id}"]`)?.checked),
    unoSolo: Boolean($(`[data-admin-unosolo="${product.id}"]`)?.checked),
    ...(leggiMassimo(product.id) === null ? {} : { massimo: leggiMassimo(product.id) })
  }));
  if (!verdure.some(voce => voce.disponibile)) {
    showToast("Accendi almeno una verdura disponibile.");
    return;
  }
  const conserveVendita = CONSERVE.map(conserva => {
    const prezzo = parseFloat(String($(`[data-conserva-prezzo="${conserva.id}"]`)?.value || "").replace(",", "."));
    return {
      id: conserva.id,
      prezzo: Number.isFinite(prezzo) && prezzo > 0 ? Math.round(prezzo * 100) / 100 : 0,
      disponibile: Boolean($(`[data-conserva-vendita="${conserva.id}"]`)?.checked)
    };
  });
  const prezzoOlio = parseFloat(String($("[data-olio-prezzo]")?.value || "").replace(",", "."));
  const olio = {
    prezzoLitro: Number.isFinite(prezzoOlio) && prezzoOlio > 0 ? Math.round(prezzoOlio * 100) / 100 : 0,
    disponibile: Boolean($("[data-olio-vendita]")?.checked)
  };

  const bottoni = $$("[data-salva-settimana]");
  const testi = bottoni.map(bottone => bottone.innerHTML);
  bottoni.forEach(bottone => { bottone.disabled = true; bottone.textContent = "PUBBLICO…"; });
  let riuscita = false;
  try {
    for (const product of PRODUCTS) {
      if (!product.customImage?.startsWith("data:")) continue;
      const percorso = `assets/prodotti/${product.id}-${Date.now()}.jpg`;
      await scriviSuGitHub(chiave, percorso, product.customImage.split(",")[1], `Foto: ${product.name}`);
      product.customImage = percorso;
    }
    const dati = {
      aggiornato: new Date().toISOString(),
      giorni: deliveryDays,
      giornoFisso,
      giornoFisso2,
      saltati,
      prodotti: verdure.map(voce => ({ ...voce, foto: PRODUCTS.find(product => product.id === voce.id).customImage || "" })),
      conserve: conserveVendita,
      olio
    };
    const testo = `${JSON.stringify(dati, null, 2)}\n`;
    await scriviSuGitHub(chiave, SETTIMANA_FILE, base64Utf8(testo), "Settimana aggiornata dalla dashboard");
    applicaSettimana(dati);
    try { localStorage.setItem(SETTIMANA_COPIA_KEY, testo); } catch (_) {}
    riuscita = true;
    showToast(`Pubblicata: ${verdure.filter(voce => voce.disponibile).length} verdure. Tra un paio di minuti la vedono tutti i clienti.`, 5000);
  } catch (errore) {
    if (errore.chiaveDaRifare) {
      try { localStorage.removeItem(CHIAVE_GITHUB_KEY); } catch (_) {}
    }
    showToast(errore instanceof TypeError ? "Niente connessione: riprova tra poco." : errore.message, 5000);
  } finally {
    bottoni.forEach((bottone, indice) => { bottone.disabled = false; bottone.innerHTML = testi[indice]; });
  }
  if (!riuscita) return;   // resto in MODIFICA con tutto quello che avevo scritto

  state.modificaSettimana = false;
  state.editorAperto = false;
  setupDatesAndTimes();
  renderProducts();
  renderConserve();
  renderConserveCarrello();
  renderOlio();
  updateSummary();
  renderWeekEditor();
}

function addDeliveryDay() {
  const giorni = giorniNellEditor();
  const lastDay = [...giorni].sort().pop();
  const next = lastDay && lastDay >= oggiLocale() ? new Date(`${lastDay}T12:00:00`) : new Date();
  next.setDate(next.getDate() + 1);
  const local = new Date(next.getTime() - next.getTimezoneOffset() * 60000);
  giorni.push(local.toISOString().slice(0, 10));
  renderGiorniEditor(giorni);
}

function removeDeliveryDay(index) {
  const giorni = $$("[data-delivery-day]").map(input => input.value);
  giorni.splice(index, 1);
  renderGiorniEditor(giorni.filter(Boolean));
}

function compressProductPhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const image = new Image();
      image.onerror = reject;
      image.onload = () => {
        const maxSide = 480;
        const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", .82));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function handleProductPhoto(input) {
  const file = input.files?.[0];
  const product = PRODUCTS.find(item => item.id === input.dataset.adminPhoto);
  if (!file || !product) return;
  try {
    product.customImage = await compressProductPhoto(file);
    const row = input.closest(".admin-product-row");
    const thumb = $(".admin-product-thumb", row);
    thumb.setAttribute("style", productVisualStyle(product));
    showToast(`Foto di ${product.name} aggiornata.`);
  } catch (_) {
    showToast("Non riesco a leggere questa immagine.");
  }
}

function renderDashboardLegacy(filter = "all") {
  const visible = state.orders.filter(order => {
    if (filter === "all") return true;
    if (filter === "Fuori zona") return order.area !== "Viterbo";
    return order.area === filter;
  });
  const upcoming = state.orders.filter(order => order.status !== "Consegnato").slice(0, 5);

  $("#nextDeliveries").innerHTML = upcoming.map((order, index) => `
    <div class="next-delivery">
      <strong>${order.time}</strong>
      <p><strong>${escapeHtml(order.name.toUpperCase())}</strong><small>${escapeHtml(order.address)} · ${escapeHtml(order.area)}</small></p>
      <span>${index + 1}</span>
    </div>
  `).join("");

  $("#ordersTable").innerHTML = `
    <div class="order-row header"><span>ORA</span><span>CLIENTE</span><span>INDIRIZZO</span><span>LOCALITÀ</span><span>CASSETTA</span><span>STATO</span></div>
    ${visible.map(order => `
      <div class="order-row">
        <span>${order.time}</span>
        <span class="order-customer"><strong>${escapeHtml(order.name)}</strong><small>#${order.id} · ${escapeHtml(order.source)}</small></span>
        <span>${escapeHtml(order.address)}</span>
        <span class="area-pill">${escapeHtml(order.area.toUpperCase())}</span>
        <span>${escapeHtml(nomeCassette(order))} · ${money(order.total)}</span>
        <span class="status-pill ${order.status === "Consegnato" ? "delivered" : ""}">${escapeHtml(order.status.toUpperCase())}</span>
      </div>
    `).join("")}
  `;

  const revenue = state.orders.reduce((sum, order) => sum + Number(order.total), 0) + 174;
  $("#statOrders").textContent = state.orders.length + 11;
  $("#statRevenue").textContent = money(revenue);
  $("#statExtra").textContent = state.orders.filter(order => order.area !== "Viterbo").length + 3;
  renderWeekEditor();
}

// ---------- recensioni (v79) ----------
// Il link nel messaggio "consegnato" (?recensione=CODICE) apre il riquadro delle stelle. Anonime: lo script salva
// solo un'impronta cifrata dell'ordine (una recensione per consegna), il giorno, le stelle e il commento.
// Sul sito compare solo la media delle stelle; il commento lo legge solo la dashboard.
const RECENSIONE_QUERY = "recensione";
const RECENSIONI_FATTE_KEY = "sole-terra-acqua-recensioni-fatte";
const VALUTAZIONI_KEY = "sole-terra-acqua-valutazioni";
const GIUDIZI = ["Tocca una stella", "Non mi è piaciuta", "Così così", "Buona", "Molto buona", "Ottima!"];
const recensione = { id: "", stelle: 0 };
// v80: link corto (?r=CODICE), anche nel messaggio dell'ordine che il cliente mi manda; ?recensione= dei
// messaggi gia' mandati vale ancora
const linkRecensione = order => `${window.location.origin}${window.location.pathname}?r=${encodeURIComponent(order.id)}`;
const stelleTesto = quante => "★".repeat(quante) + "☆".repeat(5 - quante);
const mediaTesto = media => media.toFixed(1).replace(".", ",");

function recensioniFatte() {
  try { return JSON.parse(localStorage.getItem(RECENSIONI_FATTE_KEY)) || {}; } catch (_) { return {}; }
}

function apriRecensioneDaLink() {
  const parametri = new URLSearchParams(window.location.search);
  const id = parametri.get("r") || parametri.get(RECENSIONE_QUERY) || "";
  if (!/^R[A-Z0-9]{4,10}$/.test(id)) return;
  recensione.id = id;
  scegliStelle(Number(recensioniFatte()[id]) || 0);
  $("#recensioneModulo").hidden = false;
  $("#recensioneGrazie").hidden = true;
  $("#popupRecensione").hidden = false;
  document.body.style.overflow = "hidden";
  traccia("pagina", "recensione");
}

function chiudiRecensione() {
  $("#popupRecensione").hidden = true;
  document.body.style.overflow = "";
  // ricaricando la pagina non si riapre
  history.replaceState(null, "", window.location.pathname);
}

function scegliStelle(stelle) {
  recensione.stelle = stelle;
  $$("[data-stelle]").forEach(bottone => {
    const numero = Number(bottone.dataset.stelle);
    bottone.classList.toggle("accesa", numero <= stelle);
    bottone.setAttribute("aria-checked", String(numero === stelle));
  });
  $("#recensioneGiudizio").textContent = GIUDIZI[stelle];
  $("#recensioneInvia").disabled = !stelle;
  $("#recensioneErrore").textContent = "";
}

async function inviaRecensione() {
  if (!recensione.id || !recensione.stelle) return;
  const bottone = $("#recensioneInvia");
  bottone.disabled = true;
  $("#recensioneErrore").textContent = "";
  try {
    if (!postiAttivi()) throw new Error("rete");
    const esito = await chiediAlFoglio({ azione: "recensione", id: recensione.id, stelle: recensione.stelle, commento: $("#recensioneCommento").value.trim().slice(0, 600) }, 20000);
    if (!esito?.ok) throw new Error(esito?.errore || "risposta");
  } catch (errore) {
    $("#recensioneErrore").textContent = String(errore?.message) === "ordine"
      ? "Non trovo questa consegna: scrivimi su WhatsApp e ti mando un link nuovo."
      : "Non sono riuscito a inviarla: controlla la connessione e riprova.";
    bottone.disabled = false;
    return;
  }
  try {
    localStorage.setItem(RECENSIONI_FATTE_KEY, JSON.stringify({ ...recensioniFatte(), [recensione.id]: recensione.stelle }));
  } catch (_) {}
  traccia("click", "Recensione inviata");
  $("#recensioneStelleFatte").textContent = stelleTesto(recensione.stelle);
  $("#recensioneModulo").hidden = true;
  $("#recensioneGrazie").hidden = false;
  caricaValutazioni(true);
}

// le stelle in home: media e numero, dall'ultima lettura salvata e poi dallo script (al massimo ogni 10 minuti)
function mostraValutazioni(dati) {
  const riquadro = $("#heroStelle");
  const numero = Number(dati?.numero) || 0;
  const media = Number(dati?.media) || 0;
  riquadro.hidden = !(numero > 0 && media >= 1 && media <= 5);
  if (riquadro.hidden) return;
  const quante = `${numero} ${numero === 1 ? "recensione" : "recensioni"}`;
  $("#heroStellePiene").style.width = `${media / 5 * 100}%`;
  $("#heroStelleMedia").textContent = mediaTesto(media);
  $("#heroStelleNumero").textContent = `· ${quante} dei clienti`;
  riquadro.setAttribute("aria-label", `${mediaTesto(media)} stelle su 5, ${quante} dei clienti`);
}

async function caricaValutazioni(forza = false, attesa = 0) {
  let salvate = null;
  try { salvate = JSON.parse(localStorage.getItem(VALUTAZIONI_KEY)); } catch (_) {}
  if (salvate) mostraValutazioni(salvate);
  if (!postiAttivi() || (!forza && Date.now() - (Number(salvate?.letto) || 0) < 10 * 60000)) return;
  // all'apertura aspetto un attimo: prima le foto e la pagina
  if (attesa) await new Promise(fatto => setTimeout(fatto, attesa));
  try {
    const dati = await chiediAlFoglio({ azione: "valutazioni" }, 15000);
    if (!dati?.ok) return;
    try { localStorage.setItem(VALUTAZIONI_KEY, JSON.stringify({ numero: dati.numero, media: dati.media, letto: Date.now() })); } catch (_) {}
    mostraValutazioni(dati);
  } catch (_) {}
}

// dashboard: tutte le recensioni con il commento (con la parola segreta), senza sapere chi le ha scritte
async function caricaRecensioni() {
  const elenco = $("#recensioniElenco");
  if (!elenco || !isDashboardUnlocked()) return;
  const parola = leggiDaMemoria(PAROLA_STATISTICHE_KEY);
  if (!indirizzoStatistiche()) {
    elenco.innerHTML = `<p class="stat-vuoto">Le recensioni arrivano dal Foglio Google, che non è ancora collegato al sito.</p>`;
    return;
  }
  if (!parola) {
    mostraAccessoRecensioni(true);
    return;
  }
  mostraAccessoRecensioni(false);
  if (!$("#recensioniElenco .recensione-voce")) elenco.innerHTML = `<p class="stat-vuoto">Carico le recensioni…</p>`;
  try {
    const dati = await chiediAlFoglio({ azione: "recensioni", parola }, 20000);
    if (!dati?.ok) throw new Error(dati?.errore || "risposta");
    renderRecensioni(Array.isArray(dati.recensioni) ? dati.recensioni : []);
  } catch (errore) {
    if (String(errore?.message) === "parola") {
      scriviInMemoria(PAROLA_STATISTICHE_KEY, null);
      mostraAccessoRecensioni(true, "La parola segreta non è giusta: riscrivila.");
      return;
    }
    elenco.innerHTML = `<p class="stat-vuoto">Non riesco a leggere le recensioni adesso (manca la rete o il Foglio Google non risponde): riprova con AGGIORNA.</p>`;
  }
}

// v86: la parola si scrive anche qui, nella casella delle recensioni (e' la stessa delle statistiche)
function scriviPulsanteTutte(intero) {
  $("#tutteRecensioni").textContent = intero && recensioniTotali > 2 ? "SOLO LE ULTIME 2" : `LEGGI TUTTE LE RECENSIONI (${recensioniTotali})`;
  $("#tutteRecensioni").setAttribute("aria-expanded", String(intero && recensioniTotali > 2));
}

// apro l'elenco intero e lo porto davanti (dal pulsante della casella e dal riquadro CLIENTI)
function apriTutteLeRecensioni() {
  $("#recensioniElenco").classList.remove("corto");
  scriviPulsanteTutte(true);
  const prima = $("#recensioniElenco .recensione-voce") || $("#recensioniPanel");
  prima.scrollIntoView({ behavior: "smooth", block: matchMedia("(max-width: 900px)").matches ? "start" : "nearest" });
}

function mostraAccessoRecensioni(mostra, errore = "") {
  $("#recensioniAccesso").hidden = !mostra;
  $("#recensioniParolaErrore").textContent = errore;
  $("#parolaRecensioni").classList.toggle("invalid", Boolean(errore));
  if (!mostra) return;
  $("#recensioniMedia").innerHTML = "";
  $("#recensioniNuove").hidden = true;
  $("#tutteRecensioni").hidden = true;
  $("#recensioniElenco").innerHTML = `<p class="stat-vuoto">Scrivi qui sopra la parola segreta (la stessa delle statistiche) e premi LEGGI.</p>`;
  $("#statRecensioni").textContent = "recensioni: serve la parola segreta";
}

function entraRecensioni() {
  const parola = $("#parolaRecensioni").value.trim();
  if (parola.length < 8) {
    mostraAccessoRecensioni(true, "La parola segreta ha almeno 8 caratteri.");
    return;
  }
  scriviInMemoria(PAROLA_STATISTICHE_KEY, parola);
  $("#parolaRecensioni").value = "";
  mostraAccessoRecensioni(false);
  // statistiche e recensioni insieme (le statistiche, se va bene, ricaricano anche le recensioni)
  caricaStatistiche({ forza: true });
  caricaRecensioni();
}

// NUOVE: quelle arrivate dopo l'ultima volta che ho avuto la casella davanti per qualche secondo
let recensioniTotali = 0;
let visteAllApertura = null;
const recensioniViste = () => {
  const salvate = leggiDaMemoria(RECENSIONI_VISTE_KEY);
  return salvate === "" ? 0 : Math.max(0, Number(salvate) || 0);
};
let guardaRecensioni = null;
function segnaRecensioniVisteQuandoLeGuardo() {
  if (guardaRecensioni || !("IntersectionObserver" in window)) return;
  let tempo = null;
  guardaRecensioni = new IntersectionObserver(voci => {
    const davanti = voci.some(voce => voce.isIntersecting);
    clearTimeout(tempo);
    if (davanti && recensioniTotali > recensioniViste()) tempo = setTimeout(() => scriviInMemoria(RECENSIONI_VISTE_KEY, String(recensioniTotali)), 2500);
  }, { threshold: .35 });
  guardaRecensioni.observe($("#recensioniPanel"));
}

function renderRecensioni(lista) {
  const valide = lista.filter(voce => Number.isInteger(voce?.stelle) && voce.stelle >= 1 && voce.stelle <= 5);
  const media = valide.length ? valide.reduce((somma, voce) => somma + voce.stelle, 0) / valide.length : 0;
  $("#statRecensioni").textContent = valide.length ? `recensioni: ${mediaTesto(media)} ★ su ${valide.length}` : "recensioni: ancora nessuna";
  $("#recensioniMedia").innerHTML = valide.length ? `
    <div class="recensioni-voto"><strong>${mediaTesto(media)}</strong><span>${stelleTesto(Math.round(media))}</span><small>${valide.length} ${valide.length === 1 ? "RECENSIONE" : "RECENSIONI"}</small></div>
    <div class="recensioni-barre">${[5, 4, 3, 2, 1].map(stelle => {
      const quante = valide.filter(voce => voce.stelle === stelle).length;
      return `<div><span>${stelle} ★</span><i><b style="width:${quante / valide.length * 100}%"></b></i><small>${quante}</small></div>`;
    }).join("")}</div>` : "";
  // v86: le piu' recenti sono le prime; NUOVE quelle oltre il numero gia' visto su questo dispositivo
  recensioniTotali = valide.length;
  // le NUOVE restano segnate per tutta la visita, anche dopo che le ho viste (si azzerano alla prossima apertura)
  if (visteAllApertura === null) visteAllApertura = recensioniViste();
  const viste = Math.min(visteAllApertura, valide.length);
  const nuove = valide.length - viste;
  $("#recensioniNuove").hidden = !nuove;
  $("#recensioniNuove").textContent = nuove === 1 ? "1 NUOVA" : `${nuove} NUOVE`;
  const elencoIntero = !$("#recensioniElenco").classList.contains("corto");
  // v87: il pulsante sta all'inizio della casella e c'e' appena arriva la prima recensione
  $("#tutteRecensioni").hidden = !valide.length;
  scriviPulsanteTutte(elencoIntero);
  segnaRecensioniVisteQuandoLeGuardo();
  $("#recensioniElenco").innerHTML = valide.length
    ? valide.map((voce, posto) => `
      <article class="recensione-voce${posto < nuove ? " nuova" : ""}">
        <div><span class="stars">${stelleTesto(voce.stelle)}${posto < nuove ? `<span class="recensione-nuova">NUOVA</span>` : ""}</span><small>${/^\d{4}-\d{2}-\d{2}$/.test(voce.giorno || "") ? escapeHtml(formatDate(voce.giorno)) : ""}</small></div>
        ${voce.commento ? `<p>${escapeHtml(String(voce.commento))}</p>` : `<p class="senza-commento">Solo le stelle, senza commento.</p>`}
      </article>`).join("")
    : `<p class="stat-vuoto">Ancora nessuna recensione. Quando premi CONSEGNATO + AVVISA, nel messaggio al cliente c'è il link per lasciarla.</p>`;
}

function buildCustomerNotificationUrl(order, customer) {
  const phone = normalizePhone(order.phone);
  if (!phone) return "";
  const availableRewards = Math.max(0, (customer.rewardsEarned || 0) - (customer.rewardsUsed || 0));
  const missingPoints = POINTS_FOR_REWARD - ((customer.points || 0) % POINTS_FOR_REWARD);
  const nome = String(order.name || "").split(" ")[0];
  const righe = [`Ciao ${nome}, il tuo ordine ${order.id} risulta consegnato. Grazie da Sole Terra Acqua!`, ""];
  if (availableRewards > 0) {
    const conserve = availablePreserves();
    righe.push(`Hai raggiunto ${customer.points || POINTS_FOR_REWARD} ordini: hai diritto a una CONSERVA IN OMAGGIO.`);
    if (conserve.length) {
      righe.push("", "Puoi scegliere tra:");
      conserve.forEach(item => righe.push(`- ${item.name}`));
      righe.push("", "Rispondi con quella che preferisci e te la porto alla prossima consegna.");
    } else {
      righe.push("", "Rispondi a questo messaggio e dimmi quale conserva preferisci.");
    }
  } else {
    const fatti = (customer.points || 0) % POINTS_FOR_REWARD;
    const quante = missingPoints === 1 ? "ancora un ordine" : `ancora ${missingPoints} ordini`;
    righe.push(`Sei a ${fatti} ${fatti === 1 ? "ordine" : "ordini"} su ${POINTS_FOR_REWARD}: ${quante} e ricevi una conserva in omaggio.`);
  }
  // v79: il link per la recensione anonima
  righe.push("", `⭐ ${comeEra(order)} Lasciami un voto da 1 a 5 stelle: è anonimo, bastano 10 secondi e mi aiuta a migliorare.`, linkRecensione(order));
  righe.push("", "A presto!");
  return `https://wa.me/${phone}?text=${encodeURIComponent(righe.join("\n"))}`;
}

// conferma al cliente dopo che ho registrato l'ordine: giorno, fascia e totale, e la proposta dell'olio
// (che dal sito non si compra piu'). Il messaggio lo invio io da WhatsApp.
// v88: la riga della conserva in omaggio nella conferma: i punti contati dagli ordini, come nel programma fedelta'
function puntiOmaggio(order) {
  const chiave = customerKeyFromOrder(order);
  const punti = state.orders.filter(item => ordineDaPunto(item) && customerKeyFromOrder(item) === chiave).length
    + (ordineDaPunto(order) && !state.orders.includes(order) ? 1 : 0);
  return testoOmaggio(punti, Number(state.customers[chiave]?.rewardsUsed) || 0);
}

function testoOmaggio(punti, usati) {
  if (!punti) return "";
  const daScegliere = Math.floor(punti / POINTS_FOR_REWARD) - usati;
  if (daScegliere > 0) return `🎁 *Con questo sei a ${punti} ordini: hai diritto a una conserva in omaggio! Dimmi quale preferisci e te la porto.*`;
  const fatti = punti % POINTS_FOR_REWARD;
  const mancano = POINTS_FOR_REWARD - fatti;
  return `🎁 *Sei a ${fatti} ${fatti === 1 ? "ordine" : "ordini"} su ${POINTS_FOR_REWARD}: ${mancano === 1 ? "ancora 1 ordine" : `ancora ${mancano} ordini`} e la prossima conserva è in omaggio!*`;
}

function buildConfirmationUrl(order) {
  const phone = normalizePhone(order.phone);
  if (!phone) return "";
  const nome = String(order.name || "").split(" ")[0];
  const [dalle, alle] = String(order.deliveryWindow || "").split("–");
  const righe = [
    `Ciao ${nome}, ho ricevuto il tuo ordine #${order.id} ✅`,
    order.date ? `📅 Te lo porto ${formatDate(order.date).toLowerCase()}${dalle && alle ? `, tra le ${dalle} e le ${alle}` : ""}.` : "📅 Ti scrivo io per il giorno di consegna.",
    ...(senzaCassetta(order) && conserveDellOrdine(order).length ? [`🫙 Conserve: ${testoConserve(order)}.`] : []),
    ...(senzaCassetta(order) && Number(order.olio) > 0 ? [`🫒 Olio: ${latte(order.olio)}.`] : []),
    ...(uovaDellOrdine(order) ? [`🥚 Uova: ${uovaDellOrdine(order)}${order.uova.prezzo ? ` (${money(order.uova.prezzo)})` : ""}.`] : []),
    ...regaliDellOrdine(order).map(riga => `${riga}.`),   // v97: i pacchi li posso aver composti io, li rileggo al cliente
    `💶 Totale ${money(order.total)}${order.area === "Viterbo" ? " (consegna gratuita)" : ` (consegna ${money(2.5)} inclusa)`}.`
  ];
  // v88: in grassetto a che punto e' con la conserva in omaggio (ogni ordine con la cassetta vale un punto, questo compreso)
  const omaggio = puntiOmaggio(order);
  if (omaggio) righe.push("", omaggio);
  // la proposta dell'olio in grassetto (v66): in mezzo al messaggio passava inosservata. Prezzo = quello della dashboard
  if (olioDaProporre() && !order.olio) {
    const euro = valore => money(valore).replace(",00", "");
    righe.push("", `🫒 *Ho anche l'olio nuovo: latta da ${OLIO.litri} litri a ${euro(prezzoLatta())} (${euro(OLIO.prezzoLitro)} al litro).*`,
      `Se lo vuoi rispondimi *SÌ OLIO* e te lo porto insieme ${insiemeA(order)}.`);
  }
  righe.push("", "A presto!", "Alessio");
  return `https://wa.me/${phone}?text=${encodeURIComponent(righe.join("\n"))}`;
}

function inviaConfermaCliente(orderId) {
  const order = state.orders.find(item => item.id === orderId);
  if (!order) return;
  const url = buildConfirmationUrl(order);
  if (!url) {
    showToast("Questo ordine non ha un numero di telefono valido.");
    return;
  }
  order.confermaInviata = true;
  order.aggiornato = Date.now();
  saveBusinessData();
  renderDashboard(state.orderFilter);
  window.open(url, "_blank", "noopener");
  showToast("Su WhatsApp trovi la conferma già scritta: premi INVIA.");
}

function markOrderDelivered(orderId) {
  const order = state.orders.find(item => item.id === orderId);
  if (!order) return;
  const alreadyDelivered = order.status === "Consegnato" && order.loyaltyCredited;
  order.status = "Consegnato";
  order.deliveredAt = new Date().toISOString();
  const customer = upsertCustomerFromOrder(order);
  order.loyaltyCredited = true;
  order.aggiornato = customer.aggiornato = Date.now();
  saveBusinessData();
  renderDashboard(state.orderFilter);
  const notificationUrl = buildCustomerNotificationUrl(order, customer);
  if (notificationUrl) window.open(notificationUrl, "_blank", "noopener");
  showToast(alreadyDelivered ? "Ordine già consegnato: riapro l'avviso cliente." : "Ordine consegnato.");
}

function useCustomerReward(customerId) {
  const customer = state.customers[customerId];
  if (!customer) return;
  const available = Math.max(0, (customer.rewardsEarned || 0) - (customer.rewardsUsed || 0));
  if (!available) {
    showToast("Questo cliente non ha omaggi disponibili.");
    return;
  }
  const selettore = $(`[data-reward-choice="${customerId}"]`);
  const scelta = selettore && selettore.value ? selettore.value : "";
  customer.rewardsUsed = (customer.rewardsUsed || 0) + 1;
  customer.lastReward = scelta;
  customer.lastRewardDate = new Date().toISOString().slice(0, 10);
  customer.aggiornato = Date.now();
  saveBusinessData();
  renderDashboard(state.orderFilter);
  showToast(scelta ? `Omaggio segnato: ${scelta}.` : "Omaggio segnato come consegnato.");
}

// v83: cerco un cliente per nome (senza badare a maiuscole e accenti, in qualsiasi ordine) o per cellulare (con o senza +39)
const senzaAccenti = valore => String(valore || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// ---------- v88: rubrica dei clienti (solo in dashboard, negli ordini che inserisco io) ----------
// Dai miei ordini (anche quelli arrivati dalla copia nel Foglio): per ogni cliente il nome dell'ultimo ordine, il suo
// telefono e la via che usa di solito (quella scritta piu' volte; a pari merito la piu' recente) con la sua localita'.
const nomeUguale = valore => senzaAccenti(valore).replace(/\s+/g, " ").trim();
function rubricaClienti() {
  const clienti = new Map();
  [...state.orders]
    .filter(order => String(order.name || "").trim() && normalizePhone(order.phone))
    .sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")) || (Number(a.aggiornato) || 0) - (Number(b.aggiornato) || 0))
    .forEach(order => {
      const chiave = customerKeyFromOrder(order);
      const voce = clienti.get(chiave) || { chiave, ordini: 0, vie: new Map() };
      voce.ordini++;
      voce.nome = String(order.name).trim();
      voce.telefono = String(order.phone).trim();
      const via = String(order.address || "").trim();
      if (via) {
        const chiaveVia = nomeUguale(via);
        const prima = voce.vie.get(chiaveVia);
        voce.vie.set(chiaveVia, { via, localita: order.area || prima?.localita || "", volte: (prima?.volte || 0) + 1, ultima: voce.ordini });
      }
      clienti.set(chiave, voce);
    });
  return [...clienti.values()].map(({ vie, ...voce }) => {
    const solita = [...vie.values()].sort((a, b) => b.volte - a.volte || b.ultima - a.ultima)[0];
    return { ...voce, indirizzo: solita?.via || "", localita: solita?.localita || "" };
  });
}

function clientiPerNome(testo) {
  if (senzaAccenti(testo).replace(/[^a-z]/g, "").length < 2) return [];
  return rubricaClienti().filter(voce => clienteCercato(testo, voce.nome, voce.telefono))
    .sort((a, b) => b.ordini - a.ordini || a.nome.localeCompare(b.nome, "it")).slice(0, 5);
}

// sotto il campo del nome: i clienti che corrispondono; se il nome scritto e' proprio quello di un cliente, telefono,
// via e localita' si mettono da soli (solo nei campi vuoti o messi da qui, mai sopra quello che ho scritto io)
function attivaRubrica(campo, { attiva, campi, localita, scegliLocalita }) {
  if (!campo) return;
  const lista = document.createElement("div");
  lista.className = "rubrica";
  lista.hidden = true;
  lista.setAttribute("role", "listbox");
  const fatto = document.createElement("p");
  fatto.className = "rubrica-fatto";
  fatto.hidden = true;
  fatto.setAttribute("aria-live", "polite");
  campo.insertAdjacentElement("afterend", fatto);
  campo.insertAdjacentElement("afterend", lista);
  let trovati = [];
  let messi = {};   // quello che ho messo io dalla rubrica: lo posso cambiare se cambia il cliente
  let ultima = null;   // l'ultimo cliente trovato, per USA QUESTI DATI
  fatto.addEventListener("click", event => {
    if (!event.target.closest(".rubrica-usa") || !ultima) return;
    riempi(ultima, false);
  });
  const riempi = (voce, soloVuoti) => {
    const { telefono, indirizzo } = campi();
    const metti = (input, valore, chiave) => {
      if (!input || !valore) return false;
      const libero = !input.value.trim() || input.value === messi[chiave];
      if (soloVuoti && !libero) return false;
      input.value = valore;
      input.classList.remove("invalid");
      messi[chiave] = valore;
      return true;
    };
    const fatti = [metti(telefono, voce.telefono, "telefono"), metti(indirizzo, voce.indirizzo, "indirizzo")];
    if (voce.localita && (!soloVuoti || !localita() || localita() === messi.localita || fatti[1])) {
      scegliLocalita(voce.localita);
      messi.localita = voce.localita;
    }
    fatto.hidden = false;
    // se telefono o via li avevo scritti io diversi, non li tocco: c'e' il pulsante per usare quelli del cliente
    const diverso = (telefono && voce.telefono && telefono.value.trim() !== voce.telefono) || (indirizzo && voce.indirizzo && indirizzo.value.trim() !== voce.indirizzo);
    ultima = voce;
    fatto.innerHTML = `✓ Cliente trovato: ${escapeHtml(customerDisplayPhone(voce.telefono))}${voce.indirizzo ? ` · ${escapeHtml(voce.indirizzo)}${voce.localita ? `, ${escapeHtml(voce.localita)}` : ""}` : ""}${diverso ? ` <button type="button" class="rubrica-usa">USA QUESTI DATI</button>` : ""}`;
  };
  const aggiorna = () => {
    fatto.hidden = true;
    if (!attiva()) { lista.hidden = true; return; }
    trovati = clientiPerNome(campo.value);
    const uguali = trovati.filter(voce => nomeUguale(voce.nome) === nomeUguale(campo.value));
    if (uguali.length === 1) riempi(uguali[0], true);
    const altri = uguali.length === 1 ? trovati.filter(voce => voce !== uguali[0]) : trovati;
    lista.innerHTML = altri.length ? `<p class="rubrica-testa">${uguali.length === 1 ? "ALTRI CLIENTI CON QUESTO NOME" : "CLIENTI GIÀ SERVITI · TOCCA PER COMPLETARE"}</p>` + altri.map(voce => `
      <button type="button" role="option" data-rubrica="${escapeHtml(voce.chiave)}">
        <strong>${escapeHtml(voce.nome)}</strong>
        <small>${escapeHtml(customerDisplayPhone(voce.telefono))}${voce.indirizzo ? ` · ${escapeHtml(voce.indirizzo)}${voce.localita ? `, ${escapeHtml(voce.localita)}` : ""}` : ""} · ${voce.ordini} ${voce.ordini === 1 ? "ordine" : "ordini"}</small>
      </button>`).join("") : "";
    lista.hidden = !altri.length;
  };
  campo.addEventListener("input", aggiorna);
  campo.addEventListener("focus", aggiorna);
  campo.addEventListener("blur", () => setTimeout(() => { lista.hidden = true; }, 150));
  // tenendo il dito sul suggerimento il campo non perde il fuoco (la lista non sparisce prima del tocco)
  lista.addEventListener("pointerdown", event => event.preventDefault());
  lista.addEventListener("click", event => {
    const voce = trovati.find(item => item.chiave === event.target.closest("[data-rubrica]")?.dataset.rubrica);
    if (!voce) return;
    campo.value = voce.nome;
    campo.classList.remove("invalid");
    riempi(voce, false);
    lista.hidden = true;
  });
}
function clienteCercato(cercato, nome, telefono) {
  const parole = senzaAccenti(cercato).split(/\s+/).filter(Boolean);
  if (!parole.length) return true;
  if (/[a-z]/.test(parole.join(""))) return parole.every(parola => senzaAccenti(nome).includes(parola));
  const cifre = String(cercato).replace(/\D/g, "").replace(/^(00)?39(?=\d{3})/, "");
  return Boolean(cifre) && normalizePhone(telefono).includes(cifre);
}

function renderCustomers() {
  const cercato = $("#cercaCliente")?.value.trim() || "";
  const customers = Object.values(state.customers)
    .filter(customer => (customer.phone || customer.name) && clienteCercato(cercato, customer.name, customer.phone))
    .sort((a, b) => ((b.rewardsEarned || 0) - (b.rewardsUsed || 0)) - ((a.rewardsEarned || 0) - (a.rewardsUsed || 0)) || (b.points || 0) - (a.points || 0));
  const table = $("#customersTable");
  if (!table) return;
  if (!customers.length) {
    table.innerHTML = `<div class="empty-table-note">${cercato ? `Nessun cliente trovato per “${escapeHtml(cercato)}”.` : "Ancora nessun cliente. Ogni ordine che entra nelle consegne vale un punto."}</div>`;
    return;
  }
  const conserve = availablePreserves();
  const opzioniConserve = conserve.length
    ? conserve.map(item => `<option value="${escapeHtml(item.name)}">${escapeHtml(item.name)}</option>`).join("")
    : `<option value="">Nessuna conserva disponibile</option>`;

  table.innerHTML = `
    <div class="customer-row header"><span>CLIENTE</span><span>TELEFONO</span><span>VERSO L’OMAGGIO</span><span>ORDINI</span><span>OMAGGIO</span></div>
    ${customers.map(customer => {
      const availableRewards = Math.max(0, (customer.rewardsEarned || 0) - (customer.rewardsUsed || 0));
      return `
        <div class="customer-row">
          <span class="customer-name"><strong>${escapeHtml(customer.name || "Cliente")}</strong><small>Ultimo ordine ${escapeHtml(customer.lastOrderId || "—")}</small>${customer.lastReward ? `<small class="last-gift">Omaggio dato: ${escapeHtml(customer.lastReward)}</small>` : ""}</span>
          <span>${escapeHtml(customerDisplayPhone(customer.phone))}</span>
          <span class="points-pill ${availableRewards ? "reward-ready" : ""}">${availableRewards ? "OMAGGIO PRONTO" : `${(customer.points || 0) % POINTS_FOR_REWARD} / ${POINTS_FOR_REWARD}`}</span>
          <span>${(customer.orders || 0) === 1 ? "1 ordine" : `${customer.orders || 0} ordini`}</span>
          <span>${availableRewards ? `
            <span class="reward-cell">
              <select class="reward-choice" data-reward-choice="${escapeHtml(customer.id)}" aria-label="Conserva scelta da ${escapeHtml(customer.name || "cliente")}">${opzioniConserve}</select>
              <button class="reward-action" data-use-reward="${escapeHtml(customer.id)}">SEGNA OMAGGIO</button>
            </span>` : rewardStatus(customer)}</span>
        </div>
      `;
    }).join("")}
  `;
}

function renderPreservesEditor() {
  const editor = $("#preservesEditor");
  if (!editor) return;
  editor.innerHTML = state.preserves.map((item, index) => `
    <div class="preserve-row">
      <input type="text" value="${escapeHtml(item.name)}" data-preserve-name="${index}" placeholder="Nome della conserva" aria-label="Nome conserva ${index + 1}">
      <label class="availability-toggle" title="Proponila come omaggio">
        <input type="checkbox" data-preserve-enabled="${index}" ${item.enabled !== false ? "checked" : ""}>
        <span></span>
      </label>
      <button type="button" data-remove-preserve="${index}" aria-label="Rimuovi ${escapeHtml(item.name || "conserva")}">×</button>
    </div>
  `).join("");

  const disponibili = availablePreserves().length;
  const nota = $("#preservesCount");
  if (nota) {
    nota.textContent = disponibili === 0
      ? "Nessuna conserva attiva: il cliente non vedrebbe nessuna scelta."
      : disponibili === 1
        ? "1 conserva proposta al cliente."
        : `${disponibili} conserve proposte al cliente.`;
    nota.classList.toggle("warning", disponibili === 0);
  }
}

function addPreserve() {
  state.preserves.push({ id: `c${Date.now()}`, name: "", enabled: true });
  renderPreservesEditor();
  const ultimo = $$("[data-preserve-name]").pop();
  if (ultimo) ultimo.focus();
}

function removePreserve(index) {
  state.preserves.splice(index, 1);
  savePreserves();
  renderPreservesEditor();
  renderCustomers();
}

function savePreservesSettings() {
  state.preserves = state.preserves
    .map((item, index) => ({
      id: item.id,
      name: (($(`[data-preserve-name="${index}"]`) || {}).value || "").trim(),
      enabled: Boolean(($(`[data-preserve-enabled="${index}"]`) || {}).checked)
    }))
    .filter(item => item.name);
  savePreserves();
  renderPreservesEditor();
  renderCustomers();
  showToast(availablePreserves().length
    ? "Elenco conserve aggiornato."
    : "Salvato, ma nessuna conserva e' attiva: attivane almeno una.");
}

// v74: il sito non vede dentro WhatsApp. "ARRIVATO SU WHATSAPP" = l'ho registrato dal link del suo messaggio;
// "INVIATO, DICE IL CLIENTE" = sul sito ha risposto SI' a "hai premuto INVIA?"; altrimenti lo controllo io
function verificaOrdine(order) {
  if (order.daWhatsapp) return ["ok", "✓ ARRIVATO SU WHATSAPP"];
  if (order.registratoDaMe) return ["ok", "✓ REGISTRATO DA TE"];
  if (order.inviatoDalCliente) return ["ok", "✓ INVIATO, DICE IL CLIENTE"];
  if (order.dalSito) return ["controlla", "CONTROLLA SU WHATSAPP"];
  return null;
}

// v80: tra gli ordini (numeri, giornate, giro, liste) entra solo l'ordine arrivato su WhatsApp: col link
// "Registra l'ordine" del suo messaggio, inserito da me o registrato da me dall'avviso. Quello solo confermato
// sul sito resta nella copia e tiene il posto, ma lo vedo a parte, in alto: "NON ANCORA ARRIVATI SU WHATSAPP".
// Quelli gia' lavorati (conferma mandata o consegnati) restano dove sono.
const ordineArrivato = order => !order.dalSito || Boolean(order.daWhatsapp || order.registratoDaMe || order.confermaInviata || order.status === "Consegnato");
const ordiniArrivati = () => state.orders.filter(ordineArrivato);

function renderInAttesa() {
  const box = $("#inAttesaWhatsapp");
  if (!box) return;
  const oggi = oggiLocale();
  const attesa = state.orders
    .filter(order => !ordineArrivato(order) && String(order.date || "") >= oggi)
    .sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")) || inizioFascia(a).localeCompare(inizioFascia(b)));
  box.hidden = !attesa.length;
  box.innerHTML = attesa.length ? `
    <p class="eyebrow">${attesa.length === 1 ? "1 ORDINE CONFERMATO SUL SITO" : `${attesa.length} ORDINI CONFERMATI SUL SITO`} · NON ANCORA ARRIVATI SU WHATSAPP</p>
    <p class="attesa-spiega">Non sono tra gli ordini: entrano quando tocchi il link "Registra l'ordine" nel messaggio WhatsApp del cliente. Se il messaggio non c'è, il cliente non ha premuto INVIA: scrivigli tu e, quando ti risponde, tocca REGISTRA. Il posto nella fascia intanto resta suo.</p>
    ${attesa.map(order => `
      <div class="attesa-voce">
        <p data-modifica-ordine="${escapeHtml(order.id)}"><strong>${escapeHtml(order.name)}</strong><small>#${escapeHtml(order.id)} · ${escapeHtml(giornoCorto(order.date).toLowerCase())}, ${escapeHtml(order.deliveryWindow || order.time || "")} · ${escapeHtml(order.area || "")} · ${escapeHtml(order.box || "")} · ${money(order.total)} · ${escapeHtml(customerDisplayPhone(order.phone))}</small>${order.inviatoDalCliente ? `<small class="attesa-detto">Sul sito dice di aver premuto INVIA: cerca il suo nome su WhatsApp, anche tra le chat archiviate.</small>` : ""}</p>
        <div class="attesa-azioni">
          <button type="button" class="conferma-action" data-scrivi-attesa="${escapeHtml(order.id)}">SCRIVI AL CLIENTE</button>
          <button type="button" class="delivery-action" data-registra-attesa="${escapeHtml(order.id)}">REGISTRA L'ORDINE</button>
          <button type="button" class="elimina-action" data-elimina-ordine="${escapeHtml(order.id)}">ELIMINA</button>
        </div>
      </div>`).join("")}` : "";
}

// il messaggio lo invio io da WhatsApp
function scriviAlClienteInAttesa(id) {
  const order = state.orders.find(item => item.id === id);
  const phone = normalizePhone(order?.phone);
  if (!phone) return showToast("Questo ordine non ha un numero di telefono valido.");
  const nome = String(order.name || "").split(" ")[0];
  const testo = `Ciao ${nome}, ho visto il tuo ordine #${order.id} dal sito per ${formatDate(order.date).toLowerCase()}, ma il messaggio su WhatsApp non mi è arrivato. Me lo confermi? Così te lo preparo.\nAlessio`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(testo)}`, "_blank", "noopener");
}

function registraInAttesa(id) {
  const order = state.orders.find(item => item.id === id);
  if (!order) return;
  order.registratoDaMe = true;
  order.aggiornato = Date.now();
  saveBusinessData();
  state.giornoDashboard = order.date || "";
  renderDashboard(state.orderFilter);
  caricaPrenotazioni();
  showToast(`Ordine di ${order.name} registrato: ora è tra gli ordini.`, 4500);
}

// v74: ELIMINA accanto a ogni ordine. Con la copia nel Foglio attiva lo tolgo prima li' (se no la prossima copia
// lo rimetterebbe in dashboard), poi da qui; il suo posto nella fascia si libera
async function eliminaOrdine(id) {
  const order = state.orders.find(item => item.id === id);
  if (!order) return;
  if (!window.confirm(`Elimino l'ordine di ${order.name} (#${order.id}, ${formatDate(order.date).toLowerCase()})?\nIl suo posto nella fascia si libera. Non si può annullare.`)) return;
  const parola = leggiDaMemoria(PAROLA_STATISTICHE_KEY);
  if (indirizzoStatistiche() && parola) {
    try {
      const esito = await chiediAlFoglio({ azione: "elimina", parola, id }, 20000);
      if (!esito?.ok) throw new Error(esito?.errore || "risposta");
    } catch (errore) {
      showToast(String(errore?.message) === "parola"
        ? "Non eliminato: la parola segreta non è giusta (riscrivila nel riquadro STATISTICHE)."
        : "Non riesco a eliminarlo adesso (rete o Foglio Google): riprova tra poco.", 5000);
      return;
    }
  }
  state.orders = state.orders.filter(item => item.id !== id);
  // l'ordine fatto da questo telefono resta anche qui: al prossimo avvio lo rimetterei in elenco
  try { if (JSON.parse(localStorage.getItem("radici-demo-order"))?.id === id) localStorage.removeItem("radici-demo-order"); } catch (_) {}
  saveBusinessData({ copia: false });
  renderDashboard(state.orderFilter);
  caricaPrenotazioni();
  showToast(`Ordine di ${order.name} eliminato.`);
}

// v78: la dashboard divide le giornate (prima sommava gli ordini di venerdi' scorso a quelli nuovi).
// Senza scelta vale la piu' vicina tra il primo giorno da oggi in poi con ordini da consegnare e il prossimo
// giorno prenotabile; "tutte" = il totale
const giornoCorto = giorno => new Date(`${giorno}T12:00:00`).toLocaleDateString("it-IT", { weekday: "short", day: "numeric", month: "short" }).replace(/\./g, "").toUpperCase();

function giornataAutomatica() {
  const oggi = oggiLocale();
  return [
    ordiniArrivati().filter(order => order.status !== "Consegnato" && String(order.date || "") >= oggi).map(order => order.date).sort()[0],
    giorniPrenotabili()[0] || state.deliveryDays.find(giorno => giorno >= oggi)
  ].filter(Boolean).sort()[0] || "";
}

// le giornate da scegliere: quelle da oggi in poi e le ultime 3 passate con ordini
function giornateDashboard(automatica) {
  const oggi = oggiLocale();
  const date = [...new Set([...ordiniArrivati().map(order => order.date), automatica].filter(giorno => /^\d{4}-\d{2}-\d{2}$/.test(giorno || "")))].sort();
  return [...date.filter(giorno => giorno < oggi).slice(-3), ...date.filter(giorno => giorno >= oggi)];
}

function renderDashboard(filter = state.orderFilter || "all") {
  state.orderFilter = filter;
  ricalcolaFedelta();
  const automatica = giornataAutomatica();
  const giornate = giornateDashboard(automatica);
  if (state.giornoDashboard !== "tutte" && !giornate.includes(state.giornoDashboard)) state.giornoDashboard = "";
  const giorno = state.giornoDashboard || automatica;
  const tutte = giorno === "tutte" || !giorno;
  const arrivati = ordiniArrivati();
  const dellaGiornata = tutte ? arrivati : arrivati.filter(order => order.date === giorno);
  // cercando un cliente guardo in tutte le giornate, non solo in quella aperta
  const cercato = $("#cercaOrdine")?.value.trim() || "";
  const visible = (cercato ? arrivati : dellaGiornata).filter(order => {
    if (!clienteCercato(cercato, order.name, order.phone)) return false;
    if (filter === "all") return true;
    if (filter === "Fuori zona") return order.area !== "Viterbo";
    return order.area === filter;
  });
  const daConsegnare = dellaGiornata.filter(order => order.status !== "Consegnato");
  const upcoming = [...daConsegnare]
    .sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")) || inizioFascia(a).localeCompare(inizioFascia(b)))
    .slice(0, 5);

  $("#giornateDashboard").innerHTML = giornate.length ? [
    ...giornate.map(data => `<button type="button" class="${data === giorno ? "active" : ""}${data < oggiLocale() ? " passata" : ""}" data-giornata="${data}" aria-pressed="${data === giorno}">${giornoCorto(data)} <b>${arrivati.filter(order => order.date === data).length}</b></button>`),
    `<button type="button" class="${tutte ? "active" : ""}" data-giornata="tutte" aria-pressed="${tutte}">TOTALE <b>${arrivati.length}</b></button>`
  ].join("") : "";
  renderInAttesa();

  $("#nextDeliveries").innerHTML = upcoming.map((order, index) => `
    <div class="next-delivery">
      <strong>${escapeHtml(order.time || "—")}</strong>
      <p><strong>${escapeHtml(order.name.toUpperCase())}</strong><small>${escapeHtml(order.address)} · ${escapeHtml(order.area)}</small></p>
      <span>${index + 1}</span>
    </div>
  `).join("");

  $("#ordersTable").innerHTML = `
    <div class="order-row header"><span>ORA</span><span>CLIENTE</span><span>INDIRIZZO</span><span>LOCALITÀ</span><span>CASSETTA</span><span>STATO</span><span>AZIONE</span></div>
    ${visible.map(order => {
      const delivered = order.status === "Consegnato";
      const customer = state.customers[customerKeyFromOrder(order)];
      const points = customer?.points || 0;
      const verifica = verificaOrdine(order);
      return `
        <div class="order-row" data-modifica-ordine="${escapeHtml(order.id)}">
          <span>${escapeHtml(order.time || "—")}</span>
          <span class="order-customer"><strong>${escapeHtml(order.name)}</strong><small>${cercato ? `${escapeHtml(giornoCorto(order.date))} · ` : ""}#${order.id} · ${escapeHtml(customerDisplayPhone(order.phone))} · ${points} ${points === 1 ? "punto" : "punti"}</small></span>
          <span>${escapeHtml(order.address)}</span>
          <span class="area-pill">${escapeHtml(order.area.toUpperCase())}</span>
          <span>${escapeHtml(nomeCassette(order))} · ${money(order.total)}${senzaCassetta(order) && conserveDellOrdine(order).length ? `<small class="uova-nota">🫙 ${escapeHtml(testoConserve(order))}</small>` : ""}${senzaCassetta(order) && Number(order.olio) > 0 ? `<small class="uova-nota">🫒 ${latte(order.olio)}</small>` : ""}${uovaDellOrdine(order) ? `<small class="uova-nota">🥚 ${testoUova(uovaDellOrdine(order))}</small>` : ""}${regaliDellOrdine(order).length ? `<small class="uova-nota">🎁 ${regaliDellOrdine(order).length} ${regaliDellOrdine(order).length === 1 ? "pacco regalo" : "pacchi regalo"}</small>` : ""}</span>
          <span class="stato-cella"><span class="status-pill ${delivered ? "delivered" : ""}">${escapeHtml(order.status.toUpperCase())}</span>${verifica ? `<small class="verifica ${verifica[0]}">${verifica[1]}</small>` : ""}</span>
          <div class="order-azioni">
            <button class="conferma-action ${order.confermaInviata ? "done" : ""}" data-conferma-ordine="${escapeHtml(order.id)}">${order.confermaInviata ? "RIMANDA CONFERMA" : olioDaProporre() && !order.olio ? "CONFERMA + OLIO" : "CONFERMA AL CLIENTE"}</button>
            <button class="delivery-action ${delivered ? "done" : ""}" data-deliver-order="${escapeHtml(order.id)}">${delivered ? "RIAVVISA CLIENTE" : "CONSEGNATO + AVVISA"}</button>
            <button class="uova-action ${uovaDellOrdine(order) ? "con-uova" : ""}" data-uova-ordine="${escapeHtml(order.id)}">🥚 ${uovaDellOrdine(order) ? testoUova(uovaDellOrdine(order)).toUpperCase() : "AGGIUNGI UOVA"}</button>
            <button class="modifica-action" data-modifica-ordine="${escapeHtml(order.id)}">✏️ MODIFICA ORDINE</button>
            <button class="elimina-action" data-elimina-ordine="${escapeHtml(order.id)}">ELIMINA</button>
          </div>
        </div>
      `;
    }).join("")}
  `;

  const posti = (FASCE_ORARIE.length + FASCIA_ZONE_VICINE.length) * MAX_ORDINI_FASCIA;
  const consegnati = dellaGiornata.length - daConsegnare.length;
  $("#dashboardDate").textContent = state.giornoDashboard === "tutte" ? "TUTTE LE GIORNATE" : tutte ? "NESSUNA IN CALENDARIO" : formatDate(giorno);
  $("#statOrdersTitolo").textContent = tutte ? "ORDINI IN TOTALE" : "ORDINI DELLA GIORNATA";
  $("#statOrders").textContent = dellaGiornata.length;
  $("#statOrdersNota").textContent = tutte ? "di tutte le giornate" : `su ${posti} posti per giornata${consegnati ? ` · ${consegnati} consegnati` : ""}`;
  $("#statRevenueTitolo").textContent = tutte ? "INCASSO TOTALE" : giorno < oggiLocale() ? "INCASSO" : "INCASSO PREVISTO";
  const incasso = incassoNetto(dellaGiornata);
  $("#statRevenue").textContent = money(incasso.totale);
  $("#statRevenueNota").textContent = (tutte ? "da tutti gli ordini" : `dagli ordini di ${giornoCorto(giorno).toLowerCase()}`)
    + (incasso.uova ? ` · uova al netto: ${money(incasso.nettoUova)}` : "");
  $("#statExtra").textContent = dellaGiornata.filter(order => order.area !== "Viterbo").length;
  $("#statClienti").textContent = Object.keys(state.customers).length;
  $("#ordiniEyebrow").textContent = cercato ? "RICERCA IN TUTTE LE GIORNATE" : tutte ? "TUTTI GLI ORDINI" : `ORDINI DI ${formatDate(giorno)}`;
  if (!daConsegnare.length) {
    $("#nextDeliveries").innerHTML = `<p class="dashboard-vuoto">Nessuna consegna in programma.</p>`;
  }
  if (!visible.length) {
    $("#ordersTable").innerHTML = cercato ? `<div class="empty-table-note">Nessun ordine trovato per “${escapeHtml(cercato)}”.</div>` : arrivati.length && !tutte
      ? `<div class="empty-table-note">Nessun ordine per ${formatDate(giorno).toLowerCase()}${filter !== "all" ? " in questa zona" : ""}. Gli altri li trovi toccando le altre giornate, sopra i numeri.</div>`
      : `<div class="empty-table-note">Ancora nessun ordine. Un ordine entra qui quando tocchi il link "Registra l'ordine" nel messaggio WhatsApp del cliente.</div>`;
  }
  const viterbo = daConsegnare.filter(order => order.area === "Viterbo");
  const vicine = daConsegnare.filter(order => order.area !== "Viterbo");
  const localitaVicine = [...new Set(vicine.map(order => order.area))];
  $("#routeSummary").innerHTML = `
    <div><span class="route-color sage"></span><p><strong>GIRO VITERBO · 14:30–19:00</strong><small>${viterbo.length ? "Consegna gratuita in città" : "Nessun ordine a Viterbo"}</small></p><b>${viterbo.length} ${viterbo.length === 1 ? "ORDINE" : "ORDINI"}</b></div>
    <div><span class="route-color peach"></span><p><strong>GIRO ZONE VICINE · 19:00–20:40</strong><small>${localitaVicine.length ? localitaVicine.join(" → ") : "Nessun ordine fuori Viterbo"}</small></p><b>${vicine.length} ${vicine.length === 1 ? "ORDINE" : "ORDINI"}</b></div>
  `;
  renderCustomers();
  renderWeekEditor();
  renderPreservesEditor();
  aggiornaListe();
  avviaListeOrarie();
}

// ---------- Liste del giro: consegne (con i km) e raccolta, in anteprima e in PDF ----------
// v81: le uova non si vendono dal sito. Me le chiedono su WhatsApp e le aggiungo io all'ordine del cliente:
// order.uova = { quantita, prezzo }, dove prezzo e' quello di tutte le uova ed e' gia' dentro order.total
const PREZZO_UOVO_KEY = "sole-terra-acqua-prezzo-uovo";
const uovaDellOrdine = order => Math.max(0, Math.floor(Number(order?.uova?.quantita) || 0));
const testoUova = quante => `${quante} ${quante === 1 ? "uovo" : "uova"}`;
// v94: le uova le compro (7 € ogni 30) e le rivendo: nell'incasso della dashboard (giornata e TOTALE) delle uova conto
// solo il netto, cioe' quello che il cliente le paga meno quello che le ho pagate io. Il totale dell'ordine non cambia.
const COSTO_UOVA = { euro: 7, uova: 30 };
const costoUova = quante => quante * COSTO_UOVA.euro / COSTO_UOVA.uova;
const incassoNetto = ordini => {
  const uova = ordini.reduce((somma, order) => somma + uovaDellOrdine(order), 0);
  const pagate = ordini.reduce((somma, order) => somma + (uovaDellOrdine(order) ? Number(order.uova?.prezzo) || 0 : 0), 0);
  const tondo2 = valore => Math.round(valore * 100) / 100;
  return {
    totale: tondo2(ordini.reduce((somma, order) => somma + Number(order.total || 0), 0) - costoUova(uova)),
    uova,
    nettoUova: tondo2(pagate - costoUova(uova))
  };
};
const prezzoInCifre = valore => (Number(valore) || 0).toFixed(2).replace(".", ",");
const uovaInCorso = { id: "", prezzoToccato: false };

const prezzoScritto = (campo = "#uovaPrezzo") => {
  const valore = Number(String($(campo).value).trim().replace(",", "."));
  return Number.isFinite(valore) && valore > 0 ? Math.round(valore * 100) / 100 : 0;
};

function aggiornaPopupUova() {
  const order = state.orders.find(item => item.id === uovaInCorso.id);
  if (!order) return;
  const quante = Math.max(0, Math.floor(Number($("#uovaQuantita").value) || 0));
  const alUovo = Number(leggiDaMemoria(PREZZO_UOVO_KEY)) || 0;
  if (!uovaInCorso.prezzoToccato && alUovo) $("#uovaPrezzo").value = quante ? prezzoInCifre(quante * alUovo) : "";
  const senzaUova = Number(order.total || 0) - (Number(order.uova?.prezzo) || 0);
  $("#uovaTotale").textContent = `Totale dell'ordine: ${money(senzaUova + (quante ? prezzoScritto() : 0))}`;
}

function apriUova(orderId) {
  const order = state.orders.find(item => item.id === orderId);
  if (!order) return;
  const quante = uovaDellOrdine(order);
  uovaInCorso.id = orderId;
  uovaInCorso.prezzoToccato = Boolean(quante);
  $("#popupUovaNome").textContent = order.name;
  $("#uovaQuantita").value = quante || "";
  $("#uovaPrezzo").value = quante && order.uova.prezzo ? prezzoInCifre(order.uova.prezzo) : "";
  $("#uovaTogli").hidden = !quante;
  aggiornaPopupUova();
  $("#popupUova").hidden = false;
  $("#uovaQuantita").focus();
}

function chiudiUova() {
  uovaInCorso.id = "";
  $("#popupUova").hidden = true;
}

function salvaUova(quante) {
  const order = state.orders.find(item => item.id === uovaInCorso.id);
  if (!order) return chiudiUova();
  const prezzo = quante ? prezzoScritto() : 0;
  order.total = Math.round((Number(order.total || 0) - (Number(order.uova?.prezzo) || 0) + prezzo) * 100) / 100;
  if (quante) order.uova = { quantita: quante, prezzo };
  else delete order.uova;
  if (quante && prezzo) scriviInMemoria(PREZZO_UOVO_KEY, String(prezzo / quante));
  order.aggiornato = Date.now();
  saveBusinessData();
  chiudiUova();
  renderDashboard(state.orderFilter);
  showToast(quante ? `${testoUova(quante)} per ${order.name}: ${order.confermaInviata ? "se vuoi avvisare il cliente tocca RIMANDA CONFERMA." : "le trovi nelle liste del giro."}` : `Uova tolte dall'ordine di ${order.name}.`, 5000);
}

// v82: dalla dashboard cambio tutto dell'ordine: tocco la riga e si apre la scheda. Le voci stanno nella bozza
// finche' non salvo; il totale si sposta solo della differenza, cosi' i prezzi di allora restano com'erano
const modifica = { id: "", cassette: [], conserve: [], regali: [], regaliRotti: 0, olio: 0, totaleToccato: false, prezzoUovaToccato: false, nuovo: null, tipoNuovo: "", soloUova: false };
const tondo = valore => Math.round(valore * 100) / 100;
const chiaveScatola = nome => Object.keys(BOXES).find(chiave => BOXES[chiave].label === String(nome).toUpperCase()) || "media";
const ordineInModifica = () => (modifica.nuovo?.id === modifica.id ? modifica.nuovo : state.orders.find(item => item.id === modifica.id));
// v91: ordini senza cassetta (order.soloUova, nato con le sole uova): solo conserve, solo uova, o piu' cose insieme
const senzaCassetta = order => Boolean(order.soloUova) && !cassetteDellOrdine(order).length;
const testoConserve = order => conserveDellOrdine(order).map(item => `${item.quantita > 1 ? `${item.quantita}× ` : ""}${item.nome}`).join(", ");
const coseSenzaCassetta = order => [conserveDellOrdine(order).length && "conserve", regaliDellOrdine(order).length && "pacchi regalo", Number(order.olio) > 0 && "olio", uovaDellOrdine(order) && "uova"].filter(Boolean);
function nomeCassette(order) {
  if (!senzaCassetta(order)) return order.box;
  const cose = coseSenzaCassetta(order);
  if (!cose.length) return "Senza cassetta";
  if (cose.length === 1) return `Solo ${cose[0]}`;
  const testo = `${cose.slice(0, -1).join(", ")} e ${cose[cose.length - 1]}`;
  return testo.charAt(0).toUpperCase() + testo.slice(1);
}
// nei messaggi al cliente: "insieme alle conserve", "Com'erano le conserve?"
const soloDi = order => (senzaCassetta(order) ? coseSenzaCassetta(order).join("+") || "altro" : "cassetta");
const insiemeA = order => ({ cassetta: "alla cassetta", conserve: "alle conserve", "pacchi regalo": "ai pacchi regalo", olio: "all'olio", uova: "alle uova" }[soloDi(order)] || "al resto");
const comeEra = order => ({ cassetta: "Com'era la cassetta?", conserve: "Com'erano le conserve?", "pacchi regalo": "Com'erano i pacchi regalo?", olio: "Com'era l'olio?", uova: "Com'erano le uova?" }[soloDi(order)] || "Com'era il tuo ordine?");
const fasceDiConsegna = () => [...FASCE_ORARIE, ...FASCIA_ZONE_VICINE].map(([dalle, alle]) => `${dalle}–${alle}`);
const orarioScelto = () => ($("#modFascia").value === "altro" ? [$("#modDalle").value, $("#modAlle").value] : $("#modFascia").value.split("–"));

function costoVoci({ cassette, conserve, regali, olio, area, uova }) {
  const scatole = cassette.reduce((somma, cassetta) => {
    const scatola = BOXES[chiaveScatola(cassetta.box)];
    const pezzi = cassetta.items.reduce((quanti, item) => quanti + (Number(item.quantity) || 0), 0);
    return somma + scatola.price + Math.max(0, pezzi - scatola.included) * 2;
  }, 0);
  const vasetti = conserve.reduce((somma, item) => somma + item.quantita * (CONSERVE.find(conserva => conserva.id === item.id)?.prezzo || 0), 0);
  const pacchi = regali.reduce((somma, r) => somma + prezzoRegalo(r), 0);
  return scatole + vasetti + pacchi + olio * prezzoLatta() + (LOCALITA.find(localita => localita.nome === area)?.costo || 0) + uova;
}

const vociDellOrdine = order => ({ cassette: cassetteDellOrdine(order), conserve: conserveDellOrdine(order), regali: pacchiDaCambiare(order).pacchi, olio: Number(order.olio) || 0, area: order.area, uova: Number(order.uova?.prezzo) || 0 });

function uovaDellaBozza() {
  const quantita = Math.max(0, Math.floor(Number($("#modUova").value) || 0));
  return { quantita, prezzo: quantita ? prezzoScritto("#modUovaPrezzo") : 0 };
}

const totaleCalcolato = order => Math.max(0, tondo(Number(order.total || 0) - costoVoci(vociDellOrdine(order))
  + costoVoci({ cassette: modifica.cassette, conserve: modifica.conserve, regali: modifica.regali, olio: modifica.olio, area: $("#modLocalita").value, uova: uovaDellaBozza().prezzo })));

function aggiornaTotaleModifica() {
  const order = ordineInModifica();
  if (!order) return;
  const calcolato = totaleCalcolato(order);
  if (!modifica.totaleToccato) $("#modTotale").value = prezzoInCifre(calcolato);
  $("#modTotaleNota").textContent = modifica.totaleToccato
    ? `Scritto da te. Con queste voci sarebbe ${money(calcolato)}.`
    : "Si aggiorna da solo con le voci dell'ordine. Se vuoi puoi scriverlo tu.";
  $("#modRicalcola").hidden = !modifica.totaleToccato;
}

const passoModifica = (testo, quante, chiave) => `
  <div class="mod-voce">
    <span>${escapeHtml(testo)}</span>
    <div class="mod-passo">
      <button type="button" data-mod-passo="${escapeHtml(chiave)}" data-delta="-1" aria-label="Uno in meno">−</button>
      <b>${quante}</b>
      <button type="button" data-mod-passo="${escapeHtml(chiave)}" data-delta="1" aria-label="Uno in più">+</button>
    </div>
  </div>`;

function disegnaVociModifica() {
  const verdure = [...PRODUCTS].sort((a, b) => a.name.localeCompare(b.name, "it"));
  $("#modCassette").innerHTML = modifica.cassette.map((cassetta, indice) => {
    const presenti = new Set(cassetta.items.map(item => item.id));
    return `
      <div class="mod-cassetta">
        <div class="mod-cassetta-testa">
          <label>${modifica.cassette.length > 1 ? `${indice + 1}ª CASSETTA` : "CASSETTA"}
            <select data-mod-misura="${indice}">${Object.keys(BOXES).map(chiave => `<option value="${nomeScatola(chiave)}" ${chiaveScatola(cassetta.box) === chiave ? "selected" : ""}>${nomeScatola(chiave)} · ${money(BOXES[chiave].price)} · ${BOXES[chiave].included} prodotti</option>`).join("")}</select>
          </label>
          <button type="button" class="elimina-action" data-mod-togli-cassetta="${indice}">TOGLI</button>${/* v88: anche l'ultima: resta un ordine senza cassetta */ ""}
        </div>
        ${cassetta.items.map(item => passoModifica(item.name, item.quantity, `v:${indice}:${item.id}`)).join("") || `<p class="mod-vuoto">Nessuna verdura segnata in questa cassetta.</p>`}
        <label>AGGIUNGI UNA VERDURA
          <select data-mod-nuova-verdura="${indice}"><option value="">Scegli…</option>${verdure.filter(product => !presenti.has(product.id)).map(product => `<option value="${escapeHtml(product.id)}">${escapeHtml(product.name)}</option>`).join("")}</select>
        </label>
      </div>`;
  }).join("") || `<p class="mod-vuoto">Nessuna cassetta in questo ordine. Se il cliente la vuole, aggiungila qui sotto.</p>`;
  const altre = modifica.conserve.filter(item => !CONSERVE.some(conserva => conserva.id === item.id));
  $("#modConserve").innerHTML = [...CONSERVE, ...altre]
    .map(conserva => passoModifica(conserva.nome, modifica.conserve.find(item => item.id === conserva.id)?.quantita || 0, `c:${conserva.id}`)).join("");
  disegnaPacchiModifica();
  $("#modOlio").innerHTML = passoModifica(`Latte d'olio da ${OLIO.litri} L`, modifica.olio, "olio");
  aggiornaTotaleModifica();
}

// v97: i pacchi regalo chiesti su WhatsApp li compongo io: da 2 a 5 conserve (anche uguali) e la pasta. Il prezzo
// viene dal numero di conserve, come sul sito
function disegnaPacchiModifica() {
  const euro = valore => money(valore).replace(",00", "");
  const massimo = Math.max(...REGALO_TAGLI);
  $("#modRegaliPrezzi").textContent = `${REGALO_TAGLI.map(quante => `${quante} conserve ${euro(PREZZI_REGALO[quante])}`).join(", ")}. Con la pasta ${euro(PREZZO_PASTA_REGALO)} in più.`;
  $("#modRegaliRotti").hidden = !modifica.regaliRotti;
  $("#modRegali").innerHTML = modifica.regali.map((r, indice) => {
    const pezzi = pezziRegalo(r);
    const completo = Boolean(PREZZI_REGALO[pezzi]);
    return `
      <div class="mod-cassetta mod-pacco">
        <div class="mod-pacco-testa">
          <p><strong>🎁 PACCO${modifica.regali.length > 1 ? ` ${indice + 1}` : ""}</strong><small class="${completo ? "" : "manca"}">${completo
            ? `${pezzi} conserve${r.pasta ? " + pasta" : ""} · ${money(prezzoRegalo(r))}`
            : pezzi ? "Aggiungi almeno un'altra conserva" : `Scegli da ${REGALO_TAGLI[0]} a ${massimo} conserve`}</small></p>
          <button type="button" class="elimina-action" data-mod-togli-pacco="${indice}" aria-label="Togli il pacco ${indice + 1}">TOGLI</button>
        </div>
        ${vasettiRegalo(r).map(([id, quante]) => passoModifica(conservaDaId(id)?.nome || id, quante, `r:${indice}:${id}`)).join("")}
        ${pezzi < massimo ? `<label>AGGIUNGI UNA CONSERVA
          <select data-mod-nuova-conserva="${indice}"><option value="">Scegli…</option>${CONSERVE.map(conserva => `<option value="${escapeHtml(conserva.id)}">${escapeHtml(conserva.nome)}</option>`).join("")}</select>
        </label>` : `<p class="mod-vuoto">Il pacco è pieno: al massimo ${massimo} conserve.</p>`}
        <label>PASTA NEL PACCO
          <select data-mod-pasta="${indice}"><option value="">Senza pasta</option>${PASTE_REGALO.map(pasta => `<option value="${pasta.id}" ${pasta.id === r.pasta ? "selected" : ""}>${escapeHtml(pasta.nome)} · + ${money(PREZZO_PASTA_REGALO)}</option>`).join("")}</select>
        </label>
        ${completo ? `<button type="button" class="conferma-action" data-mod-pacco-uguale="${indice}">+ UN ALTRO PACCO UGUALE</button>` : ""}
      </div>`;
  }).join("") || `<p class="mod-vuoto">Nessun pacco regalo in questo ordine.</p>`;
}

function aggiungiAlPacco(pacco, id, delta) {
  if (!pacco) return;
  if (delta > 0 && pezziRegalo(pacco) >= Math.max(...REGALO_TAGLI)) {
    showToast(`Un pacco ha al massimo ${Math.max(...REGALO_TAGLI)} conserve: per metterne altre aggiungi un altro pacco.`, 4500);
    return;
  }
  pacco.conserve[id] = (pacco.conserve[id] || 0) + delta;
  if (!(pacco.conserve[id] > 0)) delete pacco.conserve[id];
  pacco.quante = pezziRegalo(pacco);
}

function cambiaVoceModifica(chiave, delta) {
  const [tipo, primo, secondo] = chiave.split(":");
  if (tipo === "r") aggiungiAlPacco(modifica.regali[Number(primo)], secondo, delta);
  if (tipo === "olio") modifica.olio = Math.max(0, modifica.olio + delta);
  if (tipo === "c") {
    const conserva = CONSERVE.find(item => item.id === primo);
    let voce = modifica.conserve.find(item => item.id === primo);
    if (!voce && delta > 0) modifica.conserve.push(voce = { id: primo, nome: conserva?.nome || primo, peso: conserva?.peso, prezzo: conserva?.prezzo, quantita: 0 });
    if (voce) voce.quantita += delta;
    modifica.conserve = modifica.conserve.filter(item => item.quantita > 0);
  }
  if (tipo === "v") {
    const cassetta = modifica.cassette[Number(primo)];
    const voce = cassetta?.items.find(item => String(item.id) === secondo);
    if (voce) voce.quantity += delta;
    if (cassetta) cassetta.items = cassetta.items.filter(item => item.quantity > 0);
  }
  disegnaVociModifica();
}

function apriModificaOrdine(orderId) {
  const order = modifica.nuovo?.id === orderId ? modifica.nuovo : state.orders.find(item => item.id === orderId);
  if (!order) return;
  if (order !== modifica.nuovo) modifica.nuovo = null;
  const regali = pacchiDaCambiare(order);
  if (modifica.nuovo && modifica.tipoNuovo === "regali") regali.pacchi.push({ quante: 0, conserve: {}, pasta: "" });   // il primo e' gia' pronto da riempire
  Object.assign(modifica, {
    regali: regali.pacchi,
    regaliRotti: regali.rotte,
    id: orderId,
    soloUova: Boolean(order.soloUova),
    cassette: cassetteDellOrdine(order).map(cassetta => ({ ...cassetta, items: cassetta.items.map(item => ({ ...item })) })),
    conserve: conserveDellOrdine(order).map(item => ({ ...(Array.isArray(order.conserve) ? order.conserve.find(voce => voce.id === item.id) : null), ...item })),
    olio: Number(order.olio) || 0,
    totaleToccato: false,
    prezzoUovaToccato: uovaDellOrdine(order) > 0
  });
  const opzioni = (valori, scelto) => [...new Set([...valori, scelto])].filter(valore => valore !== undefined)
    .map(valore => `<option value="${escapeHtml(valore)}" ${valore === scelto ? "selected" : ""}>${escapeHtml(valore) || "Non detto"}</option>`).join("");
  const orario = String(order.deliveryWindow || order.time || "");
  const fasce = fasceDiConsegna();
  const [dalle = "", alle = ""] = orario.split("–");
  $("#modificaCodice").textContent = modifica.nuovo ? `NUOVO ORDINE #${order.id}` : `ORDINE #${order.id}`;
  $("#modificaTitolo").innerHTML = modifica.nuovo ? `ORDINE <em id="modificaNome">${{ conserve: "DI SOLE CONSERVE", olio: "DI SOLO OLIO", regali: "DI PACCHI REGALO" }[modifica.tipoNuovo] || "DI SOLE UOVA"}</em>` : `MODIFICA <em id="modificaNome"></em>`;
  if (!modifica.nuovo) $("#modificaNome").textContent = order.name;
  ["uova", "conserve", "olio", "regali"].forEach(tipo => $("#modificaForm").classList.toggle(`solo-${tipo}`, Boolean(modifica.nuovo) && modifica.tipoNuovo === tipo));
  $("#modSalva").innerHTML = modifica.nuovo ? "SALVA L'ORDINE <span>→</span>" : "SALVA LE MODIFICHE <span>→</span>";
  $("#modNome").value = order.name || "";
  $("#modTelefono").value = order.phone || "";
  $("#modOrigine").innerHTML = opzioni(["", ...ORIGINI_CLIENTE], order.source || "");
  $("#modGiorno").value = order.date || "";
  $("#modFascia").innerHTML = `${fasce.map(fascia => `<option value="${fascia}">${fascia}</option>`).join("")}<option value="altro">Altro orario…</option>`;
  $("#modFascia").value = fasce.includes(orario) ? orario : "altro";
  $("#modDalle").value = dalle.trim();
  $("#modAlle").value = alle.trim();
  $("#modOrarioLibero").hidden = $("#modFascia").value !== "altro";
  $("#modLocalita").innerHTML = opzioni(LOCALITA.map(localita => localita.nome), order.area || "Viterbo");
  $("#modIndirizzo").value = order.address || "";
  $("#modNote").value = regali.note;
  $(".mod-gruppo-regali").hidden = !REGALI_IN_VENDITA && !modifica.regali.length && !modifica.regaliRotti;
  $("#modUova").value = uovaDellOrdine(order) || "";
  $("#modUovaPrezzo").value = uovaDellOrdine(order) && order.uova.prezzo ? prezzoInCifre(order.uova.prezzo) : "";
  $("#modStato").innerHTML = opzioni(["Confermato", "Consegnato"], order.status || "Confermato");
  disegnaVociModifica();
  $("#popupModifica").hidden = false;
  $("#modificaForm .mod-corpo").scrollTop = 0;
  document.body.style.overflow = "hidden";
  if (modifica.nuovo) $("#modNome").focus({ preventScroll: true });
}

// v88, v91 e v97: ORDINE DI SOLE UOVA, DI SOLE CONSERVE, DI SOLO OLIO o DI PACCHI REGALO: la scheda dell'ordine, vuota e senza cassette; entra negli
// ordini quando salvo. Se serve si possono mettere insieme conserve, olio, uova e anche una cassetta.
function apriNuovoOrdineSenzaCassetta(tipo) {
  if (!isDashboardUnlocked()) return;
  modifica.tipoNuovo = tipo;
  const oggi = oggiLocale();
  const giorno = state.giornoDashboard && state.giornoDashboard >= oggi ? state.giornoDashboard
    : giorniPrenotabiliDa(spostaGiorno(oggi, -1), false)[0] || oggi;
  const [dalle, alle] = FASCE_ORARIE[0];
  modifica.nuovo = {
    id: nuovoCodiceOrdine(), name: "", phone: "", source: "", area: "Viterbo", address: "", notes: "",
    date: giorno, time: dalle, deliveryWindow: `${dalle}–${alle}`,
    box: "", cassette: [], items: [], conserve: [], regali: [], olio: 0, total: 0, status: "Confermato",
    soloUova: true, daWhatsapp: true, inseritoDaMe: true
  };
  apriModificaOrdine(modifica.nuovo.id);
}

function chiudiModifica() {
  modifica.id = "";
  modifica.nuovo = null;
  $("#modificaForm .rubrica")?.setAttribute("hidden", "");
  $("#popupModifica").hidden = true;
  document.body.style.overflow = "";
}

// numero corretto: la scheda del cliente (omaggi gia' dati) va col numero nuovo
function spostaSchedaCliente(order, chiavePrima) {
  const chiave = customerKeyFromOrder(order);
  const scheda = state.customers[chiavePrima];
  if (chiave === chiavePrima || !scheda || state.customers[chiave]) return;
  if (state.orders.some(item => item !== order && customerKeyFromOrder(item) === chiavePrima)) return;
  state.customers[chiave] = { ...scheda, id: chiave, name: order.name, phone: order.phone, aggiornato: Date.now() };
  delete state.customers[chiavePrima];
}

// il posto nella fascia e le verdure contate dallo script: "tieni" sposta la prenotazione, "conferma" la fa restare
async function spostaPosto(order) {
  if (!postiAttivi() || order.status === "Consegnato" || !/^\d{2}:\d{2}–\d{2}:\d{2}$/.test(order.deliveryWindow)) return;
  const { ordine, ...posto } = corpoConferma(order);
  try {
    const esito = await chiediAlFoglio({ ...posto, azione: "tieni" }, 15000);
    if (esito?.pieno) {
      showToast(`Ordine salvato. La fascia ${order.deliveryWindow} sul sito è piena: il posto resta contato su quella di prima.`, 6000);
      return;
    }
    if (!esito?.ok) throw new Error(esito?.errore || "risposta");
    const confermato = await chiediAlFoglio(posto, 15000);
    if (!confermato?.ok) throw new Error(confermato?.errore || "risposta");
  } catch (_) {
    showToast("Ordine salvato, ma il posto nella fascia non si è aggiornato: controlla la rete.", 6000);
  }
  caricaPrenotazioni();
}

function salvaModifica() {
  const order = ordineInModifica();
  if (!order) return chiudiModifica();
  const nome = $("#modNome").value.trim();
  const giorno = $("#modGiorno").value;
  const [dalle = "", alle = ""] = orarioScelto();
  const totaleScritto = Number($("#modTotale").value.trim().replace(",", "."));
  const pienoOPasta = r => pezziRegalo(r) > 0 || Boolean(r.pasta);   // un pacco aggiunto e lasciato vuoto non conta
  const regali = modifica.regali.filter(pienoOPasta);
  const pacchettoCorto = modifica.regali.findIndex(r => pienoOPasta(r) && !PREZZI_REGALO[pezziRegalo(r)]);
  const errore = !nome ? ["#modNome", "Scrivi il nome del cliente."]
    : !/^\d{4}-\d{2}-\d{2}$/.test(giorno) ? ["#modGiorno", "Scegli il giorno di consegna."]
    : !dalle || (alle && alle <= dalle) ? ["#modDalle", "Controlla l'orario di consegna."]
    : modifica.totaleToccato && !(totaleScritto >= 0) ? ["#modTotale", "Scrivi il totale in cifre, per esempio 19,50."]
    : pacchettoCorto >= 0 ? [`[data-mod-nuova-conserva="${pacchettoCorto}"]`, `${modifica.regali.length > 1 ? `Il pacco regalo ${pacchettoCorto + 1}` : "Il pacco regalo"} va da ${REGALO_TAGLI[0]} a ${Math.max(...REGALO_TAGLI)} conserve: aggiungine ancora.`]
    : !modifica.cassette.length && !uovaDellaBozza().quantita && !modifica.conserve.length && !modifica.olio && !regali.length ? (modifica.nuovo && modifica.tipoNuovo === "regali"
      ? [$("[data-mod-nuova-conserva]") ? "[data-mod-nuova-conserva]" : "#modAggiungiPacco", `Scegli le conserve del pacco regalo (da ${REGALO_TAGLI[0]} a ${Math.max(...REGALO_TAGLI)}).`]
      : modifica.nuovo && modifica.tipoNuovo === "conserve"
      ? ['#modConserve [data-delta="1"]', "Aggiungi almeno una conserva (o una cassetta)."]
      : modifica.nuovo && modifica.tipoNuovo === "olio" ? ['#modOlio [data-delta="1"]', "Aggiungi almeno una latta d'olio (o una cassetta)."]
      : ["#modUova", "Scrivi quante uova (o aggiungi una cassetta)."])
    : null;
  if (errore) {
    showToast(errore[1], 4000);
    $(errore[0]).focus();
    return;
  }
  const totale = modifica.totaleToccato ? tondo(totaleScritto) : totaleCalcolato(order);
  const uova = uovaDellaBozza();
  const chiavePrima = customerKeyFromOrder(order);
  const statoPrima = order.status;
  const postoDi = voce => JSON.stringify(corpoConferma(voce)).replace(/"ordine":.*$/, "");
  const postoPrima = postoDi(order);
  const perIlCliente = [order.date, order.deliveryWindow, order.total].join();
  const cassette = modifica.cassette.map(({ box, items, senzaElenco }) => ({ box, items, ...(senzaElenco && !items.length ? { senzaElenco } : {}) }));
  const nuovo = order === modifica.nuovo;
  Object.assign(order, {
    name: nome,
    phone: $("#modTelefono").value.trim(),
    source: $("#modOrigine").value,
    date: giorno,
    time: dalle,
    deliveryWindow: alle ? `${dalle}–${alle}` : dalle,
    area: $("#modLocalita").value,
    address: $("#modIndirizzo").value.trim(),
    notes: $("#modNote").value.trim(),
    box: cassette.map(cassetta => cassetta.box).join(" + "),
    cassette,
    items: cassette.flatMap(cassetta => cassetta.items),
    conserve: modifica.conserve,
    regali: regali.map(r => ({ quante: pezziRegalo(r), conserve: { ...r.conserve }, pasta: r.pasta || "" })),
    olio: modifica.olio,
    status: $("#modStato").value,
    total: totale,
    aggiornato: Date.now()
  });
  if (uova.quantita) order.uova = uova;
  else delete order.uova;
  if (uova.quantita && uova.prezzo) scriviInMemoria(PREZZO_UOVO_KEY, String(uova.prezzo / uova.quantita));
  // v88: ordine senza cassetta (anche se le cassette le ho tolte io)
  if (!cassette.length) order.soloUova = true;
  else delete order.soloUova;
  if (nuovo) {
    order.registrato = Date.now();
    state.orders.unshift(order);
  }
  if (order.status !== statoPrima) {
    if (order.status === "Consegnato") order.deliveredAt = new Date().toISOString();
    else delete order.deliveredAt;
  }
  spostaSchedaCliente(order, chiavePrima);
  if (state.customers[customerKeyFromOrder(order)]) upsertCustomerFromOrder(order);
  saveBusinessData();
  chiudiModifica();
  state.giornoDashboard = order.date;
  renderDashboard(state.orderFilter);
  if (nuovo) {
    showToast(`Ordine di ${order.name} salvato${senzaCassetta(order) ? ` (${nomeCassette(order).toLowerCase()}, ${money(order.total)})` : ""}.`, 5000);
    registraPostoInserito(order);
    return;
  }
  showToast(order.confermaInviata && perIlCliente !== [order.date, order.deliveryWindow, order.total].join()
    ? `Ordine di ${order.name} aggiornato: per avvisare il cliente tocca RIMANDA CONFERMA.`
    : `Ordine di ${order.name} aggiornato.`, 5000);
  if (postoPrima !== postoDi(order)) spostaPosto(order);
}

// Non c'e' un server: le liste si rifanno sul telefono quando si apre la dashboard, quando si
// registra un ordine e ogni ora finche' la dashboard resta aperta.
const ORA_IN_MS = 60 * 60 * 1000;
const liste = { firma: "", alle: 0, consegne: null, raccolta: null, aperta: "", urlPdf: "", file: null, giro: 0 };
let moduloListe = null;
const caricaModuloListe = () => (moduloListe ||= import(`./liste.js?v=${VERSIONE_SITO}`));
const inizioFascia = order => String(order.deliveryWindow || order.time || "").slice(0, 5);
const kmTesto = km => km.toFixed(1).replace(".", ",");

// ordini ancora da consegnare, per giorno e per fascia oraria
function ordiniPerGiorno() {
  const oggi = oggiLocale();
  const ordini = state.orders
    .map((order, posizione) => ({ order, posizione }))
    .filter(({ order }) => ordineArrivato(order) && order.status !== "Consegnato" && String(order.date || "") >= oggi)
    .sort((a, b) => a.order.date.localeCompare(b.order.date)
      || inizioFascia(a.order).localeCompare(inizioFascia(b.order))
      || (a.order.registrato || 0) - (b.order.registrato || 0)
      || b.posizione - a.posizione)   // in state.orders i piu' recenti sono in cima
    .map(({ order }) => order);
  const gruppi = [];
  ordini.forEach(order => {
    if (gruppi.at(-1)?.data !== order.date) gruppi.push({ data: order.date, ordini: [] });
    gruppi.at(-1).ordini.push(order);
  });
  return gruppi;
}

function cassetteDellOrdine(order) {
  if (order.soloUova) return order.cassette || [];   // v88: ordine senza cassetta
  if (order.cassette?.length) return order.cassette;
  return String(order.box || "Media").split(" + ").map((box, indice) => ({
    box,
    items: indice === 0 && order.items?.length ? order.items : [],
    senzaElenco: !(indice === 0 && order.items?.length)
  }));
}

function conserveDellOrdine(order) {
  if (Array.isArray(order.conserve)) return order.conserve.map(item => ({ id: item.id, nome: item.nome, quantita: Number(item.quantita) || 0 }));
  // ordini registrati prima: le conserve sono solo nelle note ("Conserve: 2× Salsa; 1× Pesto · Olio: …")
  const testo = (String(order.notes || "").match(/Conserve: ([^·]+)/) || [])[1] || "";
  return testo.split(";").map(pezzo => pezzo.trim().match(/^(\d+)× (.+)$/)).filter(Boolean)
    .map(([, quantita, nome]) => ({ id: CONSERVE.find(conserva => conserva.nome === nome.trim())?.id || nome.trim(), nome: nome.trim(), quantita: Number(quantita) }));
}

// "500 g" preso 7 volte -> "7 × 500 g = 3,5 kg"; "1 mazzo" 3 volte -> "3 mazzi"
function quantitaRaccolta(peso, volte) {
  const parti = String(peso).trim().toLowerCase().match(/^(\d+(?:[.,]\d+)?)\s*(g|kg|pz|mazz[oi]|cesp[oi])$/);
  if (!parti) return `${volte} × ${peso}`;
  const valore = parseFloat(parti[1].replace(",", ".")) * volte;
  const numero = v => String(Math.round(v * 100) / 100).replace(".", ",");
  if (parti[2] === "g" || parti[2] === "kg") {
    const grammi = parti[2] === "kg" ? valore * 1000 : valore;
    const totale = grammi >= 1000 ? `${numero(grammi / 1000)} kg` : `${numero(grammi)} g`;
    return volte === 1 ? totale : `${volte} × ${peso} = ${totale}`;
  }
  if (parti[2] === "pz") return volte === 1 || parti[1] === "1" ? `${numero(valore)} pz` : `${volte} × ${peso} = ${numero(valore)} pz`;
  const singolare = parti[2].startsWith("mazz") ? "mazzo" : "cespo";
  return `${numero(valore)} ${valore === 1 ? singolare : `${singolare.slice(0, -1)}i`}`;
}

function aggiornataAlle(quando) {
  const giorno = new Date(quando).toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long" });
  const ora = new Date(quando).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });
  return `Aggiornata ${giorno} alle ${ora}`;
}

function documentoConsegne(gruppi, kmPerGiorno) {
  const blocchi = [];
  if (!gruppi.length) blocchi.push({ tipo: "vuoto", testo: "Nessun ordine da consegnare: gli ordini confermati dal sito compaiono qui da soli." });
  gruppi.forEach((gruppo, indiceGiorno) => {
    const km = kmPerGiorno?.[indiceGiorno];
    const conKm = km && km.metodo !== "offline" && gruppo.ordini.length > 1;
    const totale = conKm ? km.km.reduce((somma, valore) => somma + (valore || 0), 0) : 0;
    const quante = gruppo.ordini.length;
    blocchi.push({ tipo: "giorno", testo: formatDate(gruppo.data), destra: `${quante} ${quante === 1 ? "consegna" : "consegne"}${conKm ? ` · ${kmTesto(totale)} km` : ""}` });
    gruppo.ordini.forEach((order, indice) => {
      const conserve = conserveDellOrdine(order);
      let destra = "1ª tappa";
      if (indice > 0) {
        const tratto = km?.km[indice];
        destra = !km ? "km…" : tratto == null ? "km ?" : `${km.approssimate[indice] ? "~" : "+"} ${kmTesto(tratto)} km`;
      }
      blocchi.push({
        tipo: "fermata",
        numero: indice + 1,
        titolo: `${order.deliveryWindow || order.time || "—"} · ${order.name}`,
        destra,
        righe: [
          `Tel. ${customerDisplayPhone(order.phone)}`,
          `${order.address}, ${order.area}${km?.mancanti?.[indice] ? " (indirizzo non trovato sulla mappa)" : ""}`,
          ...cassetteDellOrdine(order).map(cassetta => `Cassetta ${cassetta.box.toLowerCase()}: ${cassetta.items.length
            ? cassetta.items.map(item => `${item.quantity > 1 ? `${item.quantity}× ` : ""}${item.name}`).join(", ")
            : "le verdure sono nel messaggio WhatsApp"}`),
          conserve.length ? `Conserve: ${conserve.map(item => `${item.quantita}× ${item.nome}`).join(", ")}` : "",
          order.olio ? `Olio: ${latte(order.olio)}` : "",
          uovaDellOrdine(order) ? `Uova: ${uovaDellOrdine(order)}${order.uova.prezzo ? ` (${money(order.uova.prezzo)})` : ""}` : "",
          ...regaliDellOrdine(order).map(riga => riga.replace(/^🎁 /, "")),
          noteSenzaRegali(order) && !/^(Conserve|Olio):/.test(noteSenzaRegali(order)) ? `Note: ${noteSenzaRegali(order)}` : "",
          `Totale ${money(order.total)} · ordine #${order.id}`
        ].filter(Boolean)
      });
    });
  });
  const metodi = new Set((kmPerGiorno || []).map(km => km.metodo));
  let nota = "I km tra una consegna e la successiva si stanno calcolando.";
  if (kmPerGiorno) {
    nota = metodi.has("offline")
      ? "Km non disponibili: per calcolarli serve internet. Riapri la lista quando sei connesso."
      : metodi.has("aria")
        ? "Km in linea d'aria: il servizio delle strade non ha risposto. ~ = indirizzo non trovato, conto dal centro della località."
        : "Km su strada tra una consegna e la successiva (mappe OpenStreetMap). ~ = indirizzo non trovato, conto dal centro della località.";
  }
  if (gruppi.length) blocchi.push({ tipo: "nota", testo: `In ordine di fascia oraria. ${nota}` });
  return { titolo: "LISTA CONSEGNE", sottotitolo: aggiornataAlle(liste.alle), piede: "Sole Terra Acqua · lista consegne", nome: "lista-consegne", blocchi };
}

function documentoRaccolta(gruppi) {
  const blocchi = [];
  if (!gruppi.length) blocchi.push({ tipo: "vuoto", testo: "Nessun ordine da consegnare: gli ordini confermati dal sito compaiono qui da soli." });
  gruppi.forEach(gruppo => {
    const cassette = gruppo.ordini.flatMap(cassetteDellOrdine);
    blocchi.push({ tipo: "giorno", testo: formatDate(gruppo.data), destra: `${gruppo.ordini.length} ${gruppo.ordini.length === 1 ? "ordine" : "ordini"} · ${cassette.length} ${cassette.length === 1 ? "cassetta" : "cassette"}` });

    blocchi.push({ tipo: "sezione", testo: "CASSETTE DA PREPARARE" });
    ["Piccola", "Media", "Grande"].forEach(box => {
      const quante = cassette.filter(cassetta => cassetta.box === box).length;
      if (quante) blocchi.push({ tipo: "voce", testo: `Cassetta ${box.toLowerCase()}`, destra: `${quante}` });
    });

    const verdure = new Map();
    cassette.forEach(cassetta => cassetta.items.forEach(item => verdure.set(item.id, (verdure.get(item.id) || 0) + item.quantity)));
    blocchi.push({ tipo: "sezione", testo: "VERDURE DA RACCOGLIERE" });
    [...verdure.entries()]
      .map(([id, volte]) => ({ product: PRODUCTS.find(item => item.id === id), volte }))
      .filter(voce => voce.product)
      .sort((a, b) => a.product.name.localeCompare(b.product.name, "it"))
      .forEach(({ product, volte }) => blocchi.push({ tipo: "voce", testo: product.name, destra: quantitaRaccolta(product.weight, volte) }));
    if (!verdure.size) blocchi.push({ tipo: "nota", testo: "Nessuna verdura con l'elenco registrato per questo giorno." });
    const senzaElenco = gruppo.ordini.filter(order => cassetteDellOrdine(order).some(cassetta => cassetta.senzaElenco));
    if (senzaElenco.length) {
      blocchi.push({ tipo: "nota", testo: `Da aggiungere a mano: ${senzaElenco.length === 1 ? "l'ordine" : "gli ordini"} ${senzaElenco.map(order => `#${order.id} (${order.name})`).join(", ")} ${senzaElenco.length === 1 ? "è stato registrato" : "sono stati registrati"} prima di questo aggiornamento: le verdure le trovi nel messaggio WhatsApp.` });
    }

    const conserve = new Map();
    gruppo.ordini.flatMap(conserveDellOrdine).forEach(item => {
      const voce = conserve.get(item.id) || { nome: item.nome, quantita: 0 };
      voce.quantita += item.quantita;
      conserve.set(item.id, voce);
    });
    if (conserve.size) {
      blocchi.push({ tipo: "sezione", testo: "CONSERVE" });
      conserve.forEach(voce => blocchi.push({ tipo: "voce", testo: voce.nome, destra: `${voce.quantita} ${voce.quantita === 1 ? "vasetto" : "vasetti"}` }));
    }

    // v95: i pacchi regalo da preparare, uno per riga col nome del cliente
    const conPacchi = gruppo.ordini.filter(order => regaliDellOrdine(order).length);
    if (conPacchi.length) {
      const pacchi = conPacchi.reduce((somma, order) => somma + regaliDellOrdine(order).length, 0);
      blocchi.push({ tipo: "sezione", testo: "PACCHI REGALO" });
      blocchi.push({ tipo: "voce", testo: "Pacchi da preparare", destra: `${pacchi}` });
      conPacchi.forEach(order => regaliDellOrdine(order).forEach(riga => blocchi.push({ tipo: "nota", testo: `${order.name}: ${riga.replace(/^🎁 /, "")}` })));
    }

    const olio = gruppo.ordini.reduce((somma, order) => somma + (Number(order.olio) || 0), 0);
    if (olio) {
      blocchi.push({ tipo: "sezione", testo: "OLIO" });
      blocchi.push({ tipo: "voce", testo: `Latte d'olio da ${OLIO.litri} L`, destra: `${olio} (${olio * OLIO.litri} litri)` });
    }

    const uova = gruppo.ordini.reduce((somma, order) => somma + uovaDellOrdine(order), 0);
    if (uova) {
      blocchi.push({ tipo: "sezione", testo: "UOVA" });
      blocchi.push({ tipo: "voce", testo: "Uova da portare", destra: testoUova(uova) });
    }
  });
  return { titolo: "LISTA RACCOLTA", sottotitolo: aggiornataAlle(liste.alle), piede: "Sole Terra Acqua · lista raccolta", nome: "lista-raccolta", blocchi };
}

function mostraStatoListe(testo) {
  const stato = $("#listeStato");
  if (stato) stato.textContent = testo;
}

async function aggiornaListe({ forza = false } = {}) {
  const gruppi = ordiniPerGiorno();
  const firma = JSON.stringify(gruppi.map(gruppo => [gruppo.data, gruppo.ordini.map(order => [order.id, order.address, order.area, order.deliveryWindow, order.status, order.aggiornato])]));
  if (!forza && firma === liste.firma && Date.now() - liste.alle < ORA_IN_MS) return;
  const giro = ++liste.giro;
  liste.firma = firma;
  liste.alle = Date.now();
  liste.raccolta = documentoRaccolta(gruppi);
  liste.consegne = documentoConsegne(gruppi, null);
  const ora = new Date(liste.alle).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });
  const daCalcolare = gruppi.some(gruppo => gruppo.ordini.length > 1);
  mostraStatoListe(`Aggiornate alle ${ora}${daCalcolare ? " · calcolo i km…" : ""}`);
  if (liste.aperta) mostraLista(liste.aperta);
  if (!daCalcolare) return;
  try {
    const modulo = await caricaModuloListe();
    const kmPerGiorno = [];
    for (const gruppo of gruppi) kmPerGiorno.push(await modulo.calcolaKm(gruppo.ordini.map(order => ({ indirizzo: order.address, zona: order.area }))));
    if (giro !== liste.giro) return;   // nel frattempo e' arrivato un ordine: ci pensa il giro nuovo
    liste.consegne = documentoConsegne(gruppi, kmPerGiorno);
    const offline = kmPerGiorno.some(km => km.metodo === "offline");
    mostraStatoListe(`Aggiornate alle ${ora}${offline ? " · km non disponibili senza internet" : " · km calcolati"}`);
    if (liste.aperta === "consegne") mostraLista("consegne");
  } catch (_) {
    if (giro === liste.giro) mostraStatoListe(`Aggiornate alle ${ora} · km non disponibili`);
  }
}

let listeOrarie = null;
function avviaListeOrarie() {
  if (listeOrarie) return;
  listeOrarie = setInterval(() => {
    if (state.view === "dashboard" && isDashboardUnlocked()) aggiornaListe({ forza: true });
  }, ORA_IN_MS);
}

// anteprima a tutto schermo con "Scarica PDF" (e "Condividi" dove il telefono lo permette)
async function mostraLista(quale) {
  if (!liste[quale]) await aggiornaListe({ forza: true });
  const documento = liste[quale];
  const modulo = await caricaModuloListe();
  liste.aperta = quale;
  $("#visoreTitolo").textContent = documento.titolo;
  $("#visoreFoglio").innerHTML = modulo.documentoHtml(documento);
  const quando = new Date(liste.alle);
  const nome = `${documento.nome}-${oggiLocale()}-${String(quando.getHours()).padStart(2, "0")}${String(quando.getMinutes()).padStart(2, "0")}.pdf`;
  liste.file = new File([modulo.creaPdf(documento)], nome, { type: "application/pdf" });
  if (liste.urlPdf) URL.revokeObjectURL(liste.urlPdf);
  liste.urlPdf = URL.createObjectURL(liste.file);
  $("#visoreScarica").href = liste.urlPdf;
  $("#visoreScarica").download = nome;
  $("#visoreCondividi").hidden = !(navigator.canShare && navigator.canShare({ files: [liste.file] }));
  if ($("#visoreLista").hidden) {
    $("#visoreLista").hidden = false;
    $("#visoreFoglio").scrollTop = 0;
    document.body.style.overflow = "hidden";
  }
}

function chiudiLista() {
  liste.aperta = "";
  $("#visoreLista").hidden = true;
  document.body.style.overflow = "";
}

function optimizeRoutes() {
  const button = $("#optimizeRoutes");
  button.disabled = true;
  button.innerHTML = "<span>✦</span> ANALIZZO GLI INDIRIZZI…";
  setTimeout(() => {
    state.optimized = true;
    state.orders.sort((a, b) => {
      const zoneOrder = ["Viterbo", "Quercia", "Bagnaia", "San Martino", "Vitorchiano", "Vetralla", "Tobia"];
      return zoneOrder.indexOf(a.area) - zoneOrder.indexOf(b.area) || a.time.localeCompare(b.time);
    });
    $("#routeLine").setAttribute("d", "M105 232C160 205 205 100 270 122S350 205 445 188 535 75 618 85");
    button.innerHTML = "<span>✓</span> PERCORSI OTTIMIZZATI";
    renderDashboard();
    showToast("Percorsi raggruppati per vicinanza e fascia oraria.");
    setTimeout(() => { button.disabled = false; }, 700);
  }, 1200);
}

// ---------- Statistiche anonime: visite e click dei clienti ----------
// Niente cookie e niente dati del cliente: ogni apertura del sito ha un codice a caso che vive solo
// in memoria (chiudendo la pagina sparisce) e serve a contare i percorsi, non a riconoscere le persone.
// Non contano i miei dispositivi (chi ha aperto la dashboard), le prove in locale e i robot.
const visitaStatistiche = Math.random().toString(36).slice(2, 10).padEnd(8, "0") + Date.now().toString(36).slice(-4);
const codaStatistiche = [];
const sezioniViste = new Set();
let eventiStatistiche = 0;
let invioStatistiche = 0;
let ultimaEtichettaContata = { elemento: null, quando: 0 };

function indirizzoStatistiche() {
  return STATISTICHE_URL;
}

// il sito vero, su GitHub Pages o domani su un dominio mio: mai le prove sul computer
function sitoPubblicato() {
  return location.protocol === "https:" && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
}

function devoContare() {
  if (!indirizzoStatistiche() || !sitoPubblicato() || navigator.webdriver || isOwnerRoute()) return false;
  try { return localStorage.getItem(NON_CONTARE_KEY) !== "1"; } catch (_) { return true; }
}

function traccia(tipo, cosa = "", dove = "", valore) {
  if (eventiStatistiche >= 400 || !devoContare()) return;
  eventiStatistiche++;
  codaStatistiche.push({ e: tipo, n: String(cosa).slice(0, 80), s: String(dove).slice(0, 60), x: valore, t: Date.now() });
  if (codaStatistiche.length >= 25) inviaStatistiche();
  else if (!invioStatistiche) invioStatistiche = setTimeout(inviaStatistiche, 10000);
}

// a pacchetti: ogni 10 secondi, o subito quando il cliente lascia la pagina (anche per andare su WhatsApp)
function inviaStatistiche() {
  clearTimeout(invioStatistiche);
  invioStatistiche = 0;
  if (!codaStatistiche.length || !indirizzoStatistiche()) return;
  const adesso = Date.now();
  const corpo = JSON.stringify({ eventi: codaStatistiche.splice(0).map(({ t, ...evento }) => ({ ...evento, v: visitaStatistiche, d: adesso - t })) });
  try { if (navigator.sendBeacon && navigator.sendBeacon(indirizzoStatistiche(), corpo)) return; } catch (_) {}
  fetch(indirizzoStatistiche(), { method: "POST", mode: "no-cors", keepalive: true, body: corpo }).catch(() => {});
}

// da dove arriva: ?da=whatsapp nei link che condivido, altrimenti app di Instagram/Facebook o sito di provenienza
const NOMI_PROVENIENZA = { whatsapp: "WhatsApp", wa: "WhatsApp", instagram: "Instagram", ig: "Instagram", facebook: "Facebook", fb: "Facebook", google: "Google", tiktok: "TikTok" };
function provenienzaVisita() {
  const parametri = new URLSearchParams(location.search);
  const dichiarata = (parametri.get("da") || parametri.get("utm_source") || "").trim().toLowerCase().slice(0, 30);
  if (dichiarata) return NOMI_PROVENIENZA[dichiarata] || dichiarata.charAt(0).toUpperCase() + dichiarata.slice(1);
  const agente = navigator.userAgent;
  if (/Instagram/i.test(agente)) return "Instagram";
  if (/FBAN|FBAV|FB_IAB/i.test(agente)) return "Facebook";
  let dominio = "";
  try { dominio = document.referrer ? new URL(document.referrer).hostname.replace(/^(www|l|lm|m)\./, "") : ""; } catch (_) {}
  if (!dominio || dominio === location.hostname) return "Diretto";
  if (/(^|\.)google\./.test(dominio)) return "Google";
  if (/instagram\./.test(dominio)) return "Instagram";
  if (/facebook\.|(^|\.)fb\./.test(dominio)) return "Facebook";
  if (/whatsapp\./.test(dominio)) return "WhatsApp";
  if (/bing\.|duckduckgo\.|yahoo\.|ecosia\./.test(dominio)) return "Altri motori di ricerca";
  return dominio.slice(0, 40);
}

function dispositivoVisita() {
  const agente = navigator.userAgent;
  if (/iPad|Tablet/i.test(agente) || (/Android/i.test(agente) && !/Mobile/i.test(agente)) || (/Macintosh/.test(agente) && navigator.maxTouchPoints > 1)) return "tablet";
  return /Mobi|iPhone|Android/i.test(agente) ? "telefono" : "computer";
}

// in quale parte del sito sta il pulsante: la prima che lo contiene, dalla piu' piccola alla piu' grande
const ZONE_CLICK = [
  ["#sideMenu", "Menu"], [".site-header", "Testata"], [".site-footer", "Fondo pagina"],
  ["#popupPrivacy", "Informativa privacy"], ["#popupCondizioni", "Condizioni di vendita"], ["#popupConserve", "Proposta conserve"], ["#popupInvia", "Prima di WhatsApp"], ["#popupChiusi", "Popup ordini chiusi"],["#aiutoWhatsapp", "Problemi? Scrivimi"],
  ["#mobileBasketBar", "Barra del carrello"], ["#basketSummary", "Riepilogo cassetta"], ["#orderSuccess", "Ordine pronto"],
  ["#ordiniChiusi", "Avviso ordini chiusi"], ["[data-step='1']", "Componi · dimensione"], ["[data-step='2']", "Componi · verdure"],
  ["[data-step='3']", "Componi · consegna"], ["[data-step='4']", "Componi · riepilogo"], [".hero", "Apertura"],
  [".trust-strip", "I miei valori"], ["#storia", "Chi sono"], [".weekly", "Verdure di stagione"], ["#conserve", "Conserve"],
  ["#olio", "Olio"], [".field-gallery", "Foto del campo"], [".home-cta", "Invito a comporre"], ["#contatti", "Contatti"],
  ["#builderView", "Componi la cassetta"], ["#homeView", "Home"]
];
const zonaDelClick = elemento => (ZONE_CLICK.find(([selettore]) => elemento.closest(selettore)) || [null, "Altro"])[1];

// il nome del pulsante come lo legge il cliente; i + e − di verdure, conserve e olio contano insieme
// (quale verdura si vede a parte, in "verdure piu' aggiunte") e i giorni di consegna pure (cambiano ogni settimana)
function etichettaClick(elemento, contatto) {
  if (contatto) return contatto;
  const raggruppati = [["[data-product-plus]", "+ verdura"], ["[data-product-minus]", "− verdura"], ["[data-conserva-piu], [data-popup-conserva]", "+ conserva"],
    ["[data-conserva-meno]", "− conserva"], ["[data-olio-piu]", "+ olio"], ["[data-olio-meno]", "− olio"], ["#dateChoices *", "Giorno di consegna"]];
  const gruppo = raggruppati.find(([selettore]) => elemento.matches(selettore));
  if (gruppo) return gruppo[1];
  if (elemento.matches(".box-option")) return `Cassetta ${BOXES[elemento.dataset.box]?.label || elemento.dataset.box}`;
  let testo = elemento.dataset.traccia || elemento.getAttribute("aria-label") || "";
  const pezzi = [];
  if (!testo) {
    // un pezzo di testo per volta, con lo spazio in mezzo ("VITERBO" + "CONSEGNA GRATUITA")
    const copia = elemento.cloneNode(true);
    copia.querySelectorAll("input, select, textarea, svg, img").forEach(nodo => nodo.remove());
    const giro = document.createTreeWalker(copia, NodeFilter.SHOW_TEXT);
    while (giro.nextNode()) if (giro.currentNode.nodeValue.trim()) pezzi.push(giro.currentNode.nodeValue.trim());
    testo = pezzi.join(" ").replace(/(\w)' (\w)/g, "$1'$2");
  }
  if (elemento.closest("#areaChoices") && pezzi[0]) testo = `Zona ${pezzi[0]}`;
  else if (elemento.closest("#timeGrid") && pezzi[0]) testo = `Fascia ${pezzi[0]}`;
  testo = testo.replace(/[→←↓↑✓✎✦×●✕+]/g, " ").replace(/\s+/g, " ").trim();
  return testo.slice(0, 60) || elemento.id || elemento.tagName.toLowerCase();
}

function registraClick(event) {
  if (state.view === "dashboard" || !devoContare()) return;
  // nei campi da compilare non guardo niente: li' ci sono i dati del cliente
  if (event.target.matches?.("input:not([type=checkbox]):not([type=radio]), select, textarea")) return;
  const elemento = event.target.closest?.("a, button, label, summary, [role='button']");
  if (!elemento || elemento.closest("#dashboardView, #visoreLista")) return;
  // la crocetta: il click sull'etichetta ne fa partire un secondo sulla casella, lo conto una volta
  if (elemento.tagName === "LABEL") {
    const adesso = performance.now();
    if (ultimaEtichettaContata.elemento === elemento && adesso - ultimaEtichettaContata.quando < 400) return;
    ultimaEtichettaContata = { elemento, quando: adesso };
  }
  const indirizzo = elemento.getAttribute("href") || "";
  const contatto = /^tel:/.test(indirizzo) ? "Telefono" : /^mailto:/.test(indirizzo) ? "Email"
    : /instagram\.com/.test(indirizzo) ? "Instagram"
    : /wa\.me|whatsapp\.com/.test(indirizzo) && !elemento.closest("#orderSuccess") ? "WhatsApp" : "";
  const dove = zonaDelClick(elemento);
  traccia("click", etichettaClick(elemento, contatto), dove);
  if (contatto) traccia("contatto", contatto, dove);
  const verdura = elemento.dataset.productPlus;
  const conserva = elemento.dataset.conservaPiu || elemento.dataset.popupConserva;
  if (verdura) traccia("verdura", PRODUCTS.find(prodotto => prodotto.id === verdura)?.name || verdura, dove);
  else if (conserva) traccia("conserva", CONSERVE.find(vasetto => vasetto.id === conserva)?.nome || conserva, dove);
  else if (elemento.matches("[data-olio-piu]")) traccia("olio", "Latta di olio", dove);
  else if (elemento.matches(".box-option")) traccia("cassetta", BOXES[elemento.dataset.box]?.label || elemento.dataset.box, dove);
}

// quali parti della home vengono guardate davvero: almeno un secondo al centro dello schermo
const SEZIONI_HOME = [[".trust-strip", "I miei valori"], ["#storia", "Chi sono"], [".weekly", "Verdure di stagione"], ["#conserve", "Conserve"],
  ["#olio", "Olio"], [".field-gallery", "Foto del campo"], [".home-cta", "Invito a comporre"], ["#contatti", "Contatti"]];
function osservaSezioni() {
  if (!("IntersectionObserver" in window)) return;
  const attese = new Map();
  const osservatore = new IntersectionObserver(voci => voci.forEach(voce => {
    const nome = voce.target.dataset.sezioneStatistiche;
    clearTimeout(attese.get(nome));
    if (!voce.isIntersecting || sezioniViste.has(nome)) return;
    attese.set(nome, setTimeout(() => {
      sezioniViste.add(nome);
      osservatore.unobserve(voce.target);
      traccia("sezione", nome, "Home");
    }, 1000));
  }), { rootMargin: "-35% 0px -35% 0px" });
  SEZIONI_HOME.forEach(([selettore, nome]) => {
    const sezione = $(selettore);
    if (!sezione) return;
    sezione.dataset.sezioneStatistiche = nome;
    osservatore.observe(sezione);
  });
}

function iniziaVisita() {
  if (!devoContare()) return;
  traccia("visita", provenienzaVisita(), `${dispositivoVisita()}${versioneLeggera() ? " (versione leggera)" : ""}`);
  traccia("pagina", state.view === "builder" ? "componi" : state.view);
  osservaSezioni();
}

function setupStatistiche() {
  document.addEventListener("click", registraClick, true);
  document.addEventListener("visibilitychange", () => { if (document.hidden) inviaStatistiche(); });
  window.addEventListener("pagehide", inviaStatistiche);
  iniziaVisita();
}

// ---------- Dashboard: il riquadro STATISTICHE ----------
let statisticheInCorso = false;
let statisticheLetteAlle = 0;
let ultimeStatistiche = null;

const leggiDaMemoria = chiave => { try { return localStorage.getItem(chiave) || ""; } catch (_) { return ""; } };
const scriviInMemoria = (chiave, valore) => { try { valore === null ? localStorage.removeItem(chiave) : localStorage.setItem(chiave, valore); } catch (_) {} };
const periodoStatistiche = () => [1, 7, 30, 90, 365].includes(Number(leggiDaMemoria(PERIODO_STATISTICHE_KEY))) ? Number(leggiDaMemoria(PERIODO_STATISTICHE_KEY)) : 7;
const numero = valore => new Intl.NumberFormat("it-IT").format(valore);
const percentuale = (parte, tutto) => tutto ? `${Math.round(parte / tutto * 100)}%` : "—";

function mostraAccessoStatistiche(mostra, errore = "") {
  $("#statisticheAccesso").hidden = !mostra;
  // v86: senza parola anche la casella delle recensioni la chiede
  if (mostra && isDashboardUnlocked() && indirizzoStatistiche()) mostraAccessoRecensioni(true, errore);
  $("#statisticheParolaErrore").textContent = errore;
  $("#parolaStatistiche").classList.toggle("invalid", Boolean(errore));
  $("#cambiaParolaStatistiche").hidden = mostra || !leggiDaMemoria(PAROLA_STATISTICHE_KEY);
  if (mostra) $("#statisticheCorpo").hidden = true;
}

function aggiornaPulsantiStatistiche() {
  const giorni = periodoStatistiche();
  $$("[data-periodo]").forEach(bottone => bottone.classList.toggle("active", Number(bottone.dataset.periodo) === giorni));
  $("#contaQuestoDispositivo").checked = leggiDaMemoria(NON_CONTARE_KEY) !== "1";
}

async function caricaStatistiche({ forza = false } = {}) {
  if (!isDashboardUnlocked() || statisticheInCorso) return;
  if (!forza && Date.now() - statisticheLetteAlle < 60000) return;
  aggiornaPulsantiStatistiche();
  const stato = $("#statisticheStato");
  if (!indirizzoStatistiche()) {
    mostraAccessoStatistiche(false);
    $("#statisticheCorpo").hidden = true;
    stato.textContent = "Statistiche non ancora collegate al sito: segui la GUIDA nella cartella SITO › statistiche del computer.";
    return;
  }
  const parola = leggiDaMemoria(PAROLA_STATISTICHE_KEY);
  if (!parola) {
    mostraAccessoStatistiche(true);
    stato.textContent = "";
    return;
  }
  mostraAccessoStatistiche(false);
  const giorni = periodoStatistiche();
  statisticheInCorso = true;
  stato.textContent = ultimeStatistiche ? "Aggiorno le statistiche…" : "Carico le statistiche…";
  try {
    const risposta = await fetch(indirizzoStatistiche(), { method: "POST", body: JSON.stringify({ parola, giorni }), cache: "no-store" });
    if (!risposta.ok) throw new Error(risposta.status);
    const dati = await risposta.json();
    if (dati.errore === "parola") {
      scriviInMemoria(PAROLA_STATISTICHE_KEY, null);
      mostraAccessoStatistiche(true, "Parola segreta non giusta: riscrivila.");
      stato.textContent = "";
      return;
    }
    if (dati.errore === "parola-da-impostare") {
      scriviInMemoria(PAROLA_STATISTICHE_KEY, null);
      mostraAccessoStatistiche(true, "Scegli una parola segreta di almeno 8 caratteri.");
      stato.textContent = "";
      return;
    }
    if (dati.errore) throw new Error(dati.errore);
    statisticheLetteAlle = Date.now();
    ultimeStatistiche = dati;
    renderStatistiche(dati);
    sincronizzaCopia();
    caricaPrenotazioni();
    caricaRecensioni();
    stato.textContent = `Aggiornate alle ${dati.aggiornato}: mentre la dashboard resta aperta si aggiornano da sole ogni 2 minuti.`;
  } catch (_) {
    stato.textContent = "Non riesco a leggere le statistiche (manca la rete o il Foglio Google non risponde): riprova con AGGIORNA.";
  } finally {
    statisticheInCorso = false;
  }
  // il periodo e' cambiato mentre leggevo: rileggo quello giusto
  if (periodoStatistiche() !== giorni) caricaStatistiche({ forza: true });
}

const NOMI_PASSI = {
  visite: "Entrano nel sito", componi: "Aprono «Componi la cassetta»", verdure: "Vedono le verdure", sceglie: "Mettono almeno una verdura",
  consegna: "Scelgono la consegna", riepilogo: "Arrivano al riepilogo", ordine: "Aprono WhatsApp con l'ordine", inviato: "Dicono di aver premuto INVIA"
};
const NOMI_EVENTI = {
  visita: "Nuova visita", pagina: "Apre", passo: "Va al passo", click: "Tocca", verdura: "Aggiunge", conserva: "Aggiunge", olio: "Aggiunge",
  cassetta: "Sceglie la cassetta", ordine: "Prepara l'ordine", inviato: "Dice di aver premuto INVIA", contatto: "Ti contatta con", sezione: "Guarda"
};
const NOMI_PAGINE = { home: "la home", componi: "Componi la cassetta" };
const NOMI_PROVENIENZE = { Diretto: "Link diretto (anche WhatsApp)" };

function dataDaNumero(giorno, opzioni) {
  const data = new Date(Date.UTC(Math.floor(giorno / 10000), Math.floor(giorno / 100) % 100 - 1, giorno % 100, 12));
  return data.toLocaleDateString("it-IT", { timeZone: "UTC", ...opzioni });
}

function confrontoPeriodo(adesso, prima, giorni) {
  const quando = giorni === 1 ? "ieri" : `i ${giorni} giorni prima`;
  if (!prima) return adesso ? `${quando}: nessuna` : "";
  const differenza = Math.round((adesso - prima) / prima * 100);
  return `${differenza > 0 ? "▲ +" : differenza < 0 ? "▼ " : "= "}${differenza}% rispetto a ${quando}`;
}

// colonne: per ora (oggi), per giorno (fino a 90 giorni) o per mese (12 mesi)
function colonneVisite(dati) {
  if (dati.giorni === 1) {
    return dati.ore.map((visite, ora) => ({ valore: visite, nome: `dalle ${ora}:00 alle ${ora + 1}:00`, asse: ora % 6 === 0 ? `${ora}:00` : "" }));
  }
  if (dati.giorni > 90) {
    const mesi = [];
    dati.perGiorno.forEach(giorno => {
      const mese = Math.floor(giorno.giorno / 100);
      if (!mesi.length || mesi[mesi.length - 1].mese !== mese) mesi.push({ mese, valore: 0, primo: giorno.giorno });
      mesi[mesi.length - 1].valore += giorno.visite;
    });
    return mesi.map(mese => ({ valore: mese.valore, nome: dataDaNumero(mese.primo, { month: "long", year: "numeric" }), asse: dataDaNumero(mese.primo, { month: "short" }) }));
  }
  const ogni = dati.giorni <= 7 ? 1 : dati.giorni <= 30 ? 5 : 15;
  return dati.perGiorno.map((giorno, indice) => ({
    valore: giorno.visite,
    nome: dataDaNumero(giorno.giorno, { weekday: "long", day: "numeric", month: "long" }),
    asse: (dati.perGiorno.length - 1 - indice) % ogni === 0 ? dataDaNumero(giorno.giorno, dati.giorni <= 7 ? { weekday: "short", day: "numeric" } : { day: "numeric", month: "short" }) : ""
  }));
}

function graficoColonne(colonne, unita) {
  const massimo = Math.max(...colonne.map(colonna => colonna.valore), 1);
  return `
    <div class="grafico-colonne" style="--quante:${colonne.length}">
      <p class="grafico-info" aria-live="polite">Tocca una colonna per vedere il numero.</p>
      <div class="grafico-area">
        <span class="grafico-massimo">${numero(massimo)}</span>
        ${colonne.map(colonna => `<button type="button" class="grafico-colonna" data-info="${escapeHtml(`${colonna.nome.charAt(0).toUpperCase()}${colonna.nome.slice(1)}: ${numero(colonna.valore)} ${colonna.valore === 1 ? unita[0] : unita[1]}`)}" aria-label="${escapeHtml(`${colonna.nome}: ${colonna.valore}`)}"><i style="height:${colonna.valore ? Math.max(2, colonna.valore / massimo * 100) : 0}%"></i></button>`).join("")}
      </div>
      <div class="grafico-asse">${colonne.map(colonna => `<span>${escapeHtml(colonna.asse)}</span>`).join("")}</div>
    </div>`;
}

function elencoBarre(voci, { vuoto = "Ancora niente in questo periodo.", nome = voce => voce.cosa, sotto = () => "", valore = voce => voce.volte, scrivi = voce => numero(valore(voce)), massimo } = {}) {
  if (!voci.length) return `<p class="stat-vuoto">${vuoto}</p>`;
  const piu = massimo || Math.max(...voci.map(valore), 1);
  return `<ol class="stat-elenco">${voci.map(voce => `
    <li>
      <span class="stat-nome">${escapeHtml(nome(voce))}${sotto(voce) ? `<small>${escapeHtml(sotto(voce))}</small>` : ""}</span>
      <b>${scrivi(voce)}</b>
      <i style="--larga:${valore(voce) / piu * 100}%"></i>
    </li>`).join("")}</ol>`;
}

function schedaStatistica(titolo, contenuto, classe = "") {
  return `<article class="stat-scheda ${classe}"><h3>${titolo}</h3>${contenuto}</article>`;
}

function renderStatistiche(dati) {
  const corpo = $("#statisticheCorpo");
  const visite = dati.visite;
  const percorso = dati.percorso.map(passo => ({ cosa: NOMI_PASSI[passo.passo] || passo.passo, volte: passo.visite }));
  const pulsanti = dati.pulsanti.slice(0, 12);
  const altriPulsanti = dati.pulsanti.slice(12);
  const conserveEOlio = [...dati.conserve, ...(dati.olio ? [{ cosa: "Olio · latta da 5 litri", volte: dati.olio }] : [])].sort((a, b) => b.volte - a.volte);
  const descriviEvento = evento => {
    const cosa = evento.tipo === "pagina" ? NOMI_PAGINE[evento.cosa] || evento.cosa : evento.tipo === "visita" ? `da ${NOMI_PROVENIENZE[evento.cosa] || evento.cosa}` : evento.cosa;
    return `${NOMI_EVENTI[evento.tipo] || evento.tipo} ${cosa}`.trim();
  };
  corpo.innerHTML = `
    <div class="stat-numeri">
      <article><span>VISITE</span><strong>${numero(visite)}</strong><small>${escapeHtml(confrontoPeriodo(visite, dati.prima.visite, dati.giorni))}</small></article>
      <article><span>CLICK</span><strong>${numero(dati.click)}</strong><small>${visite ? `${(dati.click / visite).toLocaleString("it-IT", { maximumFractionDigits: 1 })} per visita` : "—"}</small></article>
      <article><span>ORDINI PREPARATI</span><strong>${numero(dati.ordini)}</strong><small>${dati.ordini ? `${money(dati.valoreOrdini)} in tutto` : escapeHtml(confrontoPeriodo(0, dati.prima.ordini, dati.giorni)) || "nessuno per ora"}</small></article>
      <article class="mint"><span>DALLA VISITA ALL'ORDINE</span><strong>${percentuale(dati.ordini, visite)}</strong><small>delle visite prepara un ordine</small></article>
    </div>
    <div class="stat-griglia">
      ${schedaStatistica(dati.giorni === 1 ? "VISITE DI OGGI, ORA PER ORA" : dati.giorni > 90 ? "VISITE MESE PER MESE" : "VISITE GIORNO PER GIORNO", graficoColonne(colonneVisite(dati), ["visita", "visite"]), "larga")}
      ${schedaStatistica("DALLA VISITA ALL'ORDINE", elencoBarre(percorso, { massimo: Math.max(visite, 1), scrivi: voce => `${numero(voce.volte)} <small>${percentuale(voce.volte, visite)}</small>`, vuoto: "Ancora nessuna visita in questo periodo." }), "larga")}
      ${schedaStatistica("I PULSANTI PIÙ TOCCATI", elencoBarre(pulsanti, { sotto: voce => `${voce.dove} · ${voce.visite === 1 ? "1 visita" : `${numero(voce.visite)} visite`}` })
        + (altriPulsanti.length ? `<details class="stat-altri"><summary>VEDI ALTRI ${altriPulsanti.length}</summary>${elencoBarre(altriPulsanti, { sotto: voce => voce.dove, massimo: pulsanti[0].volte })}</details>` : ""), "larga")}
      ${schedaStatistica("VERDURE PIÙ AGGIUNTE", elencoBarre(dati.verdure.slice(0, 12)))}
      ${schedaStatistica("CONSERVE AGGIUNTE", elencoBarre(conserveEOlio))}
      ${schedaStatistica("CASSETTE SCELTE", elencoBarre(dati.cassette, { nome: voce => `Cassetta ${voce.cosa.toLowerCase()}` }))}
      ${schedaStatistica("DA DOVE ARRIVANO", elencoBarre(dati.provenienza, { nome: voce => NOMI_PROVENIENZE[voce.cosa] || voce.cosa }))}
      ${schedaStatistica("CON COSA NAVIGANO", elencoBarre(dati.dispositivi, { nome: voce => voce.cosa.charAt(0).toUpperCase() + voce.cosa.slice(1), massimo: Math.max(visite, 1), scrivi: voce => `${numero(voce.volte)} <small>${percentuale(voce.volte, visite)}</small>` }))}
      ${schedaStatistica("TI CONTATTANO CON", elencoBarre(dati.contatti, { vuoto: "Nessun tocco su telefono, WhatsApp, email o Instagram." }))}
      ${schedaStatistica("COSA GUARDANO IN HOME", elencoBarre(dati.sezioni, { valore: voce => voce.visite, massimo: Math.max(visite, 1), scrivi: voce => `${numero(voce.visite)} <small>${percentuale(voce.visite, visite)}</small>` }))}
      ${dati.giorni === 1 ? "" : schedaStatistica("A CHE ORA ARRIVANO", graficoColonne(dati.ore.map((visite, ora) => ({ valore: visite, nome: `dalle ${ora}:00 alle ${ora + 1}:00`, asse: ora % 6 === 0 ? `${ora}` : "" })), ["visita", "visite"]))}
      ${schedaStatistica("ULTIMI MOVIMENTI", dati.ultimi.length ? `<ol class="stat-ultimi">${dati.ultimi.map(evento => `
        <li><time>${escapeHtml(evento.quando)}</time><span>${escapeHtml(descriviEvento(evento))}${evento.dove && evento.tipo !== "pagina" && evento.tipo !== "passo" ? `<small>${escapeHtml(evento.dove)}</small>` : ""}</span></li>`).join("")}</ol>` : `<p class="stat-vuoto">Ancora nessun movimento.</p>`, "ultimi")}
    </div>`;
  corpo.hidden = false;
}

// ---------- Dashboard: copia di sicurezza di ordini e clienti nel Foglio Google ----------
// Ordini e clienti vivono nella memoria del browser: se il telefono si rompe o cambia, si perderebbero.
// Ogni modifica (e ogni apertura della dashboard) li unisce con la copia nel Foglio, che risponde con
// l'elenco completo: cosi' telefono e computer restano uguali e un telefono nuovo riparte da li'.
let copiaInCorso = false;
let copiaProgrammata = 0;
let copiaFattaAlle = 0;

function programmaCopia() {
  if (!isDashboardUnlocked()) return;
  clearTimeout(copiaProgrammata);
  copiaProgrammata = setTimeout(() => sincronizzaCopia({ forza: true }), 4000);
}

function scriviStatoCopia(testo, errore = false) {
  const stato = $("#copiaStato");
  if (!stato) return;
  stato.textContent = testo;
  stato.classList.toggle("errore", errore);
}

async function sincronizzaCopia({ forza = false } = {}) {
  if (!isDashboardUnlocked() || copiaInCorso) return;
  if (!indirizzoStatistiche()) return scriviStatoCopia("Copia di sicurezza non attiva: manca il collegamento al Foglio Google.", true);
  const parola = leggiDaMemoria(PAROLA_STATISTICHE_KEY);
  if (!parola) return scriviStatoCopia("Per la copia di sicurezza degli ordini scrivi la parola segreta nel riquadro STATISTICHE DEI CLICK.", true);
  if (!forza && Date.now() - copiaFattaAlle < 60000) return;
  copiaInCorso = true;
  scriviStatoCopia("Copio ordini e clienti nel Foglio Google…");
  try {
    const dati = await chiediAlFoglio({
      azione: "copia", parola,
      ordini: state.orders.map(order => ({ ...order, cliente: customerKeyFromOrder(order) })),
      clienti: state.customers
    }, 20000);
    if (dati?.errore) throw new Error(dati.errore);
    if (!Array.isArray(dati?.ordini)) throw new Error("risposta");
    // tengo l'ordine in cui li vedo; quelli arrivati dall'altro dispositivo vanno in cima, i piu' recenti prima
    const dalFoglio = new Map(dati.ordini.map(order => [order.id, order]));
    const miei = state.orders.filter(order => dalFoglio.has(order.id)).map(order => {
      const dalla = dalFoglio.get(order.id);
      dalFoglio.delete(order.id);
      return dalla;
    });
    const nuovi = [...dalFoglio.values()]
      .filter(order => (Number(order.aggiornato) || 0) >= INIZIO_DATI_VERI)   // le prove di prima restano fuori
      .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    state.orders = [...nuovi, ...miei];
    // v80: quelli solo confermati sul sito vanno nell'avviso in alto, non tra gli ordini
    const nuoviArrivati = nuovi.filter(ordineArrivato);
    const nuoviInAttesa = nuovi.filter(order => !ordineArrivato(order) && String(order.date || "") >= oggiLocale());
    if (nuoviArrivati.length) showToast(nuoviArrivati.length === 1 ? `Nuovo ordine: ${nuoviArrivati[0].name} (#${nuoviArrivati[0].id}).` : `${nuoviArrivati.length} ordini nuovi in dashboard.`, 5000);
    else if (nuoviInAttesa.length) showToast(`${nuoviInAttesa.length === 1 ? `${nuoviInAttesa[0].name} ha confermato` : `${nuoviInAttesa.length} clienti hanno confermato`} sul sito: il messaggio WhatsApp non è ancora arrivato (lo vedi in alto).`, 5000);
    if (dati.clienti && typeof dati.clienti === "object") {
      state.customers = Object.fromEntries(Object.entries(dati.clienti)
        .filter(([chiave, cliente]) => state.customers[chiave] || (Number(cliente?.aggiornato) || 0) >= INIZIO_DATI_VERI));
    }
    saveBusinessData({ copia: false });
    copiaFattaAlle = Date.now();
    renderDashboard(state.orderFilter);
    if (nuovi.length) caricaPrenotazioni();   // i posti "arrivato / non arrivato" vanno rifatti con gli ordini nuovi
    scriviStatoCopia(`Copia di sicurezza nel Foglio Google aggiornata alle ${dati.salvato?.slice(-5) || "adesso"} ✓ · ${state.orders.length} ordini, ${Object.keys(state.customers).length} clienti${dati.cancellati ? ` · ${dati.cancellati} dati oltre i 24 mesi cancellati` : ""}`);
  } catch (errore) {
    scriviStatoCopia(String(errore?.message) === "parola"
      ? "Copia non fatta: la parola segreta non è giusta (riscrivila nel riquadro STATISTICHE)."
      : "Copia non riuscita (rete o Foglio Google): riprovo alla prossima modifica.", true);
  } finally {
    copiaInCorso = false;
  }
}

// ---------- Dashboard: i posti presi nelle fasce dal sito ----------
async function caricaPrenotazioni() {
  const elenco = $("#postiElenco");
  if (!elenco || !isDashboardUnlocked()) return;
  const parola = leggiDaMemoria(PAROLA_STATISTICHE_KEY);
  if (!indirizzoStatistiche() || !parola) {
    elenco.innerHTML = `<p class="stat-vuoto">Per vedere i posti scrivi la parola segreta nel riquadro STATISTICHE DEI CLICK.</p>`;
    return;
  }
  try {
    const dati = await chiediAlFoglio({ azione: "prenotazioni", parola }, 15000);
    if (dati?.errore) throw new Error(dati.errore);
    const attive = (dati.prenotazioni || []).filter(posto => posto.stato !== "liberata" && !posto.scaduta)
      .sort((a, b) => (a.giorno + a.fascia).localeCompare(b.giorno + b.fascia));
    if (!attive.length) {
      elenco.innerHTML = `<p class="stat-vuoto">Nessun posto preso nelle prossime consegne.</p>`;
      return;
    }
    const conti = {};
    attive.forEach(posto => { conti[posto.giorno + posto.fascia] = (conti[posto.giorno + posto.fascia] || 0) + 1; });
    const arrivati = new Set(ordiniArrivati().map(order => order.id));
    elenco.innerHTML = attive.map(posto => {
      const arrivato = arrivati.has(posto.id);
      const stato = arrivato ? ["arrivato", "ORDINE ARRIVATO"] : posto.stato === "confermata" ? ["manca", "CONFERMATO, MA NON TI È ARRIVATO"] : ["attesa", "AL RIEPILOGO (POSTO TENUTO 20 MINUTI)"];
      return `
        <div class="posto-riga">
          <span class="posto-quando"><strong>${formatDate(posto.giorno)}</strong><small>${escapeHtml(posto.fascia)} · ${escapeHtml(posto.zona || "")} · ${conti[posto.giorno + posto.fascia]}/${dati.massimo || MAX_ORDINI_FASCIA} posti</small></span>
          <span class="posto-codice">#${escapeHtml(posto.id)}</span>
          <span class="posto-stato ${stato[0]}">${stato[1]}</span>
          ${arrivato ? "" : `<button type="button" class="pubblica-cambia" data-libera-posto="${escapeHtml(posto.id)}">LIBERA</button>`}
        </div>`;
    }).join("");
  } catch (_) {
    elenco.innerHTML = `<p class="stat-vuoto">Non riesco a leggere i posti (rete o Foglio Google): riprova con AGGIORNA.</p>`;
  }
}

async function liberaPrenotazione(id) {
  if (!window.confirm(`Libero il posto dell'ordine #${id}? Serve se l'ordine non ti è mai arrivato su WhatsApp.`)) return;
  try {
    const dati = await chiediAlFoglio({ azione: "libera", parola: leggiDaMemoria(PAROLA_STATISTICHE_KEY), id }, 15000);
    showToast(dati?.ok ? "Posto liberato." : "Non ho trovato quel posto.");
  } catch (_) {
    showToast("Non riesco a liberare il posto: riprova tra poco.");
  }
  caricaPrenotazioni();
}

function setupStatisticheDashboard() {
  $("#copiaAdesso").addEventListener("click", () => sincronizzaCopia({ forza: true }));
  $("#aggiornaPosti").addEventListener("click", caricaPrenotazioni);
  $("#postiElenco").addEventListener("click", event => {
    const bottone = event.target.closest("[data-libera-posto]");
    if (bottone) liberaPrenotazione(bottone.dataset.liberaPosto);
  });
  $$("[data-periodo]").forEach(bottone => bottone.addEventListener("click", () => {
    scriviInMemoria(PERIODO_STATISTICHE_KEY, bottone.dataset.periodo);
    aggiornaPulsantiStatistiche();
    caricaStatistiche({ forza: true });
  }));
  $("#aggiornaStatistiche").addEventListener("click", () => caricaStatistiche({ forza: true }));
  $("#entraStatistiche").addEventListener("click", () => {
    const parola = $("#parolaStatistiche").value.trim();
    if (parola.length < 8) {
      mostraAccessoStatistiche(true, "La parola segreta deve avere almeno 8 caratteri.");
      return;
    }
    scriviInMemoria(PAROLA_STATISTICHE_KEY, parola);
    $("#parolaStatistiche").value = "";
    caricaStatistiche({ forza: true });
  });
  $("#parolaStatistiche").addEventListener("keydown", event => { if (event.key === "Enter") $("#entraStatistiche").click(); });
  $("#cambiaParolaStatistiche").addEventListener("click", () => {
    scriviInMemoria(PAROLA_STATISTICHE_KEY, null);
    mostraAccessoStatistiche(true);
    $("#parolaStatistiche").focus();
  });
  $("#contaQuestoDispositivo").addEventListener("change", event => {
    scriviInMemoria(NON_CONTARE_KEY, event.target.checked ? "0" : "1");
    showToast(event.target.checked
      ? "Ora contano anche i tuoi click, ma solo fuori dalla dashboard (apri il sito senza ?a=1)."
      : "I click di questo dispositivo non contano più.", 4500);
  });
  // colonne del grafico: passandoci sopra o toccandole si legge il numero
  const mostraColonna = event => {
    const colonna = event.target.closest(".grafico-colonna");
    if (!colonna) return;
    const grafico = colonna.closest(".grafico-colonne");
    $$(".grafico-colonna.scelta", grafico).forEach(altra => altra.classList.remove("scelta"));
    colonna.classList.add("scelta");
    $(".grafico-info", grafico).textContent = colonna.dataset.info;
  };
  $("#statisticheCorpo").addEventListener("pointerover", mostraColonna);
  $("#statisticheCorpo").addEventListener("click", mostraColonna);
  setInterval(() => { if (state.view === "dashboard" && !document.hidden) caricaStatistiche({ forza: true }); }, 120000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && state.view === "dashboard") caricaStatistiche(); });
}

function setupEvents() {
  let fluttuaInCoda = false;
  window.addEventListener("scroll", () => {
    if (fluttuaInCoda) return;
    fluttuaInCoda = true;
    requestAnimationFrame(() => { fluttuaInCoda = false; aggiornaCassettaFluttuante(); aggiornaPostoAiuto(); });
  }, { passive: true });
  window.addEventListener("resize", aggiornaCassettaFluttuante);
  $("#menuButton").addEventListener("click", () => openMenu(true));
  $("#closeMenu").addEventListener("click", () => openMenu(false));
  $("#menuBackdrop").addEventListener("click", () => openMenu(false));
  $("#headerCart").addEventListener("click", () => {
    navigate("builder");
    goToStep(state.boxScelta ? 2 : 1);
  });

  $$("[data-view-link]").forEach(link => link.addEventListener("click", event => {
    event.preventDefault();
    navigate(link.dataset.viewLink);
  }));
  $$("[data-home-anchor]").forEach(link => link.addEventListener("click", event => {
    event.preventDefault();
    navigate("home", link.dataset.homeAnchor);
  }));
  $$("[data-start-builder]").forEach(button => button.addEventListener("click", () => {
    navigate("builder");
    goToStep(1);
  }));
  $$("[data-next-step]").forEach(button => button.addEventListener("click", () => {
    if (state.step === 1 && !state.boxScelta) return chiediSceltaCassetta();
    goToStep(state.step + 1);
  }));
  $$("[data-prev-step]").forEach(button => button.addEventListener("click", () => goToStep(state.step - 1)));
  $("#barraAvanti").addEventListener("click", premiBarraAvanti);
  // dashboard: ∞ svuota il massimo; scrivendo un numero o cambiando il peso si aggiorna la scritta sotto
  $("#weeklyProductsEditor")?.addEventListener("click", event => {
    const infinito = event.target.closest("[data-admin-infinito]");
    if (!infinito) return;
    const campo = $(`[data-admin-massimo="${infinito.dataset.adminInfinito}"]`);
    campo.value = "";
    aggiornaCampoMassimo(infinito.dataset.adminInfinito);
  });
  $("#weeklyProductsEditor")?.addEventListener("input", event => {
    const id = event.target.dataset.adminMassimo || event.target.dataset.adminWeight;
    if (id) aggiornaCampoMassimo(id);
  });
  $$("[data-step-jump]").forEach(button => button.addEventListener("click", () => {
    const target = Number(button.dataset.stepJump);
    if (target >= 2 && !state.boxScelta) chiediSceltaCassetta();
    else if (target <= state.step || target <= 2 || state.ordiniChiusi) goToStep(target);
    else showToast("Completa questo passaggio prima di continuare.");
  }));
  $$(".box-option").forEach(button => button.addEventListener("click", () => selectBox(button.dataset.box)));
  $$("[data-seconda]").forEach(button => button.addEventListener("click", () => aggiungiSecondaCassetta(button.dataset.seconda)));
  $$("[data-svuota-carrello]").forEach(button => button.addEventListener("click", chiediSvuotaCarrello));
  // alle 21:00, a mezzanotte e alle 13:00 i giorni prenotabili (o i testi degli ordini chiusi) cambiano
  // anche a pagina aperta
  setInterval(() => { if (`${oggiLocale()}|${giorniPrenotabili().join()}` !== state.firmaGiorni) setupDatesAndTimes(); }, 60000);
  $("#cassetteSchede").addEventListener("click", event => {
    if (event.target.closest("[data-togli-seconda]")) togliSecondaCassetta();
    const scheda = event.target.closest("[data-cassetta]");
    if (scheda) scegliCassetta(Number(scheda.dataset.cassetta));
  });
  $("#areaChoices").addEventListener("change", event => {
    if (event.target.name !== "area") return;
    const zona = LOCALITA.find(localita => localita.nome === event.target.value);
    state.area = zona ? zona.nome : "";
    state.deliveryFee = zona ? zona.costo : 0;
    setupDatesAndTimes();
    updateSummary();
  });
  // + e − delle conserve: valgono sia nella scheda in home sia in fondo ai prodotti
  document.addEventListener("click", event => {
    const piu = event.target.closest("[data-conserva-piu]");
    const meno = event.target.closest("[data-conserva-meno]");
    if (piu) changeConserva(piu.dataset.conservaPiu, 1);
    else if (meno) changeConserva(meno.dataset.conservaMeno, -1);
    else if (event.target.closest("[data-olio-piu]")) changeOlio(1);
    else if (event.target.closest("[data-olio-meno]")) changeOlio(-1);
    else if (event.target.closest("[data-vai-carrello]")) {
      navigate("builder");
      goToStep(quotaCount() ? 2 : 1);
    }
  });
  $("#toReview").addEventListener("click", async () => {
    const bottone = $("#toReview");
    if (bottone.disabled || !validateDelivery()) return;
    const testo = bottone.innerHTML;
    bottone.disabled = true;
    bottone.innerHTML = "CONTROLLO IL POSTO…";
    // inserendo io l'ordine niente posto tenuto: lo confermo direttamente quando salvo
    // v89: intanto chiedo a che punto e' con la conserva in omaggio (per il suo messaggio WhatsApp)
    chiediPuntiCliente();
    const esito = state.inserisco ? null : await tieniPosto();
    bottone.disabled = false;
    bottone.innerHTML = testo;
    if (esito?.pieno) {
      const fascia = state.orderData.time;
      disegnaFasce();
      updateSummary();
      showToast(`La fascia ${fascia} si è appena riempita: scegline un'altra.`, 5000);
      $("#timeGrid").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (esito?.esaurite) {
      const nomi = Object.entries(esito.esaurite).map(([id, restano]) => {
        const nome = PRODUCTS.find(product => product.id === id)?.name || id;
        return restano ? `${nome} (ne restano ${restano})` : `${nome} (finita)`;
      });
      goToStep(2);
      renderProducts();
      updateSummary();
      showToast(`Mentre sceglievi sono finite le ultime porzioni: ${nomi.join(", ")}. Togli quelle in più e riprova.`, 7000);
      return;
    }
    renderCheckout();
    goToStep(4);
  });
  $("#confirmOrder").addEventListener("click", confirmOrder);
  $("#optimizeRoutes").addEventListener("click", optimizeRoutes);
  $$("[data-lista]").forEach(bottone => bottone.addEventListener("click", () => mostraLista(bottone.dataset.lista)));
  $$("[data-chiudi-visore]").forEach(bottone => bottone.addEventListener("click", chiudiLista));
  $("#visoreCondividi").addEventListener("click", () => {
    if (liste.file) navigator.share({ files: [liste.file], title: liste.file.name }).catch(() => {});
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !$("#visoreLista").hidden) chiudiLista();
  });
  $("#ordersTable").addEventListener("click", event => {
    const button = event.target.closest("[data-deliver-order]");
    if (button) markOrderDelivered(button.dataset.deliverOrder);
    const conferma = event.target.closest("[data-conferma-ordine]");
    if (conferma) inviaConfermaCliente(conferma.dataset.confermaOrdine);
    const elimina = event.target.closest("[data-elimina-ordine]");
    if (elimina) eliminaOrdine(elimina.dataset.eliminaOrdine);
    const uova = event.target.closest("[data-uova-ordine]");
    if (uova) apriUova(uova.dataset.uovaOrdine);
    // tocco la riga (o il pulsante): gli altri pulsanti fanno solo il loro lavoro
    const scheda = event.target.closest("button[data-modifica-ordine]") || (!event.target.closest("button, a") && event.target.closest("[data-modifica-ordine]"));
    if (scheda) apriModificaOrdine(scheda.dataset.modificaOrdine);
  });
  $("#popupUova").addEventListener("click", event => {
    if (event.target === event.currentTarget || event.target.closest("[data-chiudi-uova]")) chiudiUova();
  });
  $("#uovaQuantita").addEventListener("input", aggiornaPopupUova);
  $("#uovaPrezzo").addEventListener("input", () => { uovaInCorso.prezzoToccato = true; aggiornaPopupUova(); });
  $("#uovaForm").addEventListener("submit", event => {
    event.preventDefault();
    const quante = Math.max(0, Math.floor(Number($("#uovaQuantita").value) || 0));
    if (!quante) {
      showToast("Scrivi quante uova vuole il cliente.");
      $("#uovaQuantita").focus();
      return;
    }
    salvaUova(quante);
  });
  $("#uovaTogli").addEventListener("click", () => salvaUova(0));
  $("#popupModifica").addEventListener("click", event => {
    const passo = event.target.closest("[data-mod-passo]");
    if (passo) cambiaVoceModifica(passo.dataset.modPasso, Number(passo.dataset.delta));
    const togli = event.target.closest("[data-mod-togli-cassetta]");
    if (togli) {
      modifica.cassette.splice(Number(togli.dataset.modTogliCassetta), 1);
      disegnaVociModifica();
    }
    if (event.target.closest("#modAggiungiCassetta")) {
      modifica.cassette.push({ box: "Media", items: [] });
      disegnaVociModifica();
    }
    // v97: pacchi regalo
    const togliPacco = event.target.closest("[data-mod-togli-pacco]");
    if (togliPacco) {
      modifica.regali.splice(Number(togliPacco.dataset.modTogliPacco), 1);
      disegnaVociModifica();
    }
    const uguale = event.target.closest("[data-mod-pacco-uguale]");
    if (uguale) {
      const indice = Number(uguale.dataset.modPaccoUguale);
      const pacco = modifica.regali[indice];
      modifica.regali.splice(indice + 1, 0, { ...pacco, conserve: { ...pacco.conserve } });
      disegnaVociModifica();
      showToast(`Aggiunto un altro pacco uguale: ora sono ${modifica.regali.length}.`);
    }
    if (event.target.closest("#modAggiungiPacco")) {
      modifica.regali.push({ quante: 0, conserve: {}, pasta: "" });
      disegnaVociModifica();
    }
    if (event.target.closest("#modRicalcola")) {
      modifica.totaleToccato = false;
      aggiornaTotaleModifica();
    }
    if (event.target.closest("[data-chiudi-modifica]")) chiudiModifica();
  });
  $("#popupModifica").addEventListener("change", event => {
    const misura = event.target.closest("[data-mod-misura]");
    if (misura) {
      modifica.cassette[Number(misura.dataset.modMisura)].box = misura.value;
      disegnaVociModifica();
    }
    const nuova = event.target.closest("[data-mod-nuova-verdura]");
    const product = nuova && PRODUCTS.find(item => item.id === nuova.value);
    if (product) {
      modifica.cassette[Number(nuova.dataset.modNuovaVerdura)].items.push({ id: product.id, name: product.name, weight: product.weight, emoji: product.emoji, quantity: 1 });
      disegnaVociModifica();
    }
    const conserva = event.target.closest("[data-mod-nuova-conserva]");
    if (conserva?.value) {
      aggiungiAlPacco(modifica.regali[Number(conserva.dataset.modNuovaConserva)], conserva.value, 1);
      disegnaVociModifica();
    }
    const pasta = event.target.closest("[data-mod-pasta]");
    if (pasta) {
      modifica.regali[Number(pasta.dataset.modPasta)].pasta = pasta.value;
      disegnaVociModifica();
    }
    if (event.target.id === "modFascia") $("#modOrarioLibero").hidden = event.target.value !== "altro";
    if (event.target.id === "modLocalita") aggiornaTotaleModifica();
  });
  $("#modUova").addEventListener("input", () => {
    const alUovo = Number(leggiDaMemoria(PREZZO_UOVO_KEY)) || 0;
    const quante = uovaDellaBozza().quantita;
    if (!modifica.prezzoUovaToccato && alUovo) $("#modUovaPrezzo").value = quante ? prezzoInCifre(quante * alUovo) : "";
    aggiornaTotaleModifica();
  });
  $("#modUovaPrezzo").addEventListener("input", () => {
    modifica.prezzoUovaToccato = true;
    aggiornaTotaleModifica();
  });
  $("#modTotale").addEventListener("input", () => {
    modifica.totaleToccato = Boolean($("#modTotale").value.trim());
    aggiornaTotaleModifica();
  });
  // Invio sulla tastiera del telefono non deve salvare a meta' scheda
  $("#modificaForm").addEventListener("keydown", event => {
    if (event.key === "Enter" && event.target.matches("input, select")) event.preventDefault();
  });
  $("#modificaForm").addEventListener("submit", event => {
    event.preventDefault();
    salvaModifica();
  });
  let attesaRicerca = null;
  $("#cercaOrdine").addEventListener("input", () => {
    clearTimeout(attesaRicerca);
    attesaRicerca = setTimeout(() => renderDashboard(state.orderFilter), 200);
  });
  $("#cercaCliente").addEventListener("input", renderCustomers);
  $("#inAttesaWhatsapp").addEventListener("click", event => {
    const voce = event.target.closest("[data-modifica-ordine]");
    if (voce) apriModificaOrdine(voce.dataset.modificaOrdine);
    const scrivi = event.target.closest("[data-scrivi-attesa]");
    if (scrivi) scriviAlClienteInAttesa(scrivi.dataset.scriviAttesa);
    const registra = event.target.closest("[data-registra-attesa]");
    if (registra) registraInAttesa(registra.dataset.registraAttesa);
    const elimina = event.target.closest("[data-elimina-ordine]");
    if (elimina) eliminaOrdine(elimina.dataset.eliminaOrdine);
  });
  $("#nuovoOrdineWhatsapp").addEventListener("click", entraInserimento);
  // v88: ordine di sole uova e rubrica dei clienti (nome -> telefono, via, localita')
  $("#nuovoOrdineUova").addEventListener("click", () => apriNuovoOrdineSenzaCassetta("uova"));
  $("#nuovoOrdineConserve").addEventListener("click", () => apriNuovoOrdineSenzaCassetta("conserve"));
  $("#nuovoOrdineOlio").addEventListener("click", () => apriNuovoOrdineSenzaCassetta("olio"));
  attivaRubrica($('#deliveryForm [name="fullName"]'), {
    attiva: () => state.inserisco && isDashboardUnlocked(),
    campi: () => ({ telefono: $('#deliveryForm [name="phone"]'), indirizzo: $('#deliveryForm [name="address"]') }),
    localita: () => state.area,
    scegliLocalita: nome => {
      const scelta = $$('#areaChoices input[name="area"]').find(input => input.value === nome);
      if (!scelta) return;
      scelta.checked = true;
      scelta.dispatchEvent(new Event("change", { bubbles: true }));
    }
  });
  attivaRubrica($("#modNome"), {
    attiva: () => Boolean(modifica.nuovo) && isDashboardUnlocked(),
    campi: () => ({ telefono: $("#modTelefono"), indirizzo: $("#modIndirizzo") }),
    localita: () => $("#modLocalita").value,
    scegliLocalita: nome => {
      if (![...$("#modLocalita").options].some(opzione => opzione.value === nome)) return;
      $("#modLocalita").value = nome;
      aggiornaTotaleModifica();
    }
  });
  $("#annullaInserisco").addEventListener("click", () => navigate("dashboard"));
  $("#customersTable").addEventListener("click", event => {
    const button = event.target.closest("[data-use-reward]");
    if (button) useCustomerReward(button.dataset.useReward);
  });
  $("#unlockDashboard").addEventListener("click", unlockDashboard);
  $("#lockDashboard").addEventListener("click", lockDashboard);
  $("#adminPinInput").addEventListener("keydown", event => {
    if (event.key === "Enter") unlockDashboard();
  });
  $("#adminPinInput").addEventListener("input", event => {
    event.target.classList.remove("invalid");
    $("#adminPinError").textContent = "";
  });
  $("#savePreserves").addEventListener("click", savePreservesSettings);
  $("#addPreserve").addEventListener("click", addPreserve);
  $("#preservesEditor").addEventListener("click", event => {
    const button = event.target.closest("[data-remove-preserve]");
    if (button) removePreserve(Number(button.dataset.removePreserve));
  });
  $("#popupConserveLista").addEventListener("click", event => {
    const bottone = event.target.closest("[data-popup-conserva]");
    if (!bottone || popupAppenaAperto()) return;
    changeConserva(bottone.dataset.popupConserva, 1);
    renderPopupConserve();
    renderCheckout();
  });
  $("#popupInviaApri").addEventListener("click", () => {
    if (popupAppenaAperto()) return;   // il tocco che l'ha aperto non deve anche chiuderlo
    inviaOrdine();
  });
  $("#popupInviaNo").addEventListener("click", () => {
    if (popupAppenaAperto()) return;
    chiudiPopupInvia();
  });
  $("#popupInvia").addEventListener("click", event => {
    if (event.target === event.currentTarget && !popupAppenaAperto()) chiudiPopupInvia();
  });
  $("#popupChiusi").addEventListener("click", event => {
    if (popupAppenaAperto()) return;
    if (event.target === event.currentTarget || event.target.closest("[data-chiudi-chiusi]")) chiudiPopupChiusi();
  });
  $("#successSi").addEventListener("click", ordineInviatoSi);
  // v74: l'avviso al Foglio rimasto indietro riparte quando il cliente torna sul sito (o lo riapre)
  document.addEventListener("visibilitychange", () => { if (!document.hidden) ripetiConferma(); });
  setTimeout(ripetiConferma, 3000);
  // tornando da WhatsApp senza aver risposto: la domanda si fa notare
  document.addEventListener("visibilitychange", () => {
    if (document.hidden || !state.ordineInviato || state.ordineInviato.risposto || !$("#orderSuccess").classList.contains("active")) return;
    const domanda = $("#successDomanda");
    domanda.classList.remove("richiamo");
    void domanda.offsetWidth;
    domanda.classList.add("richiamo");
    domanda.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  $("#popupConserveConferma").addEventListener("click", () => {
    if (popupAppenaAperto()) return;
    chiudiPopupConserve();
    confirmOrder();
  });
  $("#popupConserveNo").addEventListener("click", () => {
    if (popupAppenaAperto()) return;
    state.conserveProposte = true;   // ha detto no: non lo richiedo per questo ordine
    chiudiPopupConserve();
    confirmOrder();
  });
  // informativa privacy: il link sta dentro l'etichetta della crocetta e non deve spuntarla
  document.addEventListener("click", event => {
    if (event.target.closest("[data-apri-privacy]")) {
      event.preventDefault();
      apriPrivacy();
    } else if (event.target.closest("[data-chiudi-privacy]") || event.target.id === "popupPrivacy") {
      chiudiPrivacy();
    } else if (event.target.closest("[data-apri-condizioni]")) {
      event.preventDefault();
      apriCondizioni();
    } else if (event.target.closest("[data-chiudi-condizioni]") || event.target.id === "popupCondizioni") {
      chiudiCondizioni();
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !$("#popupPrivacy").hidden) chiudiPrivacy();
    if (event.key === "Escape" && !$("#popupCondizioni").hidden) chiudiCondizioni();
    if (event.key === "Escape") chiudiPopupChiusi();
  });
  $("#popupConserve").addEventListener("click", event => {
    if (event.target === event.currentTarget && !popupAppenaAperto()) chiudiPopupConserve();   // tocco fuori: torno al riepilogo
  });
  $("#conserveScelta").addEventListener("click", event => {
    const bottone = event.target.closest("[data-conserva]");
    if (!bottone || bottone.dataset.conserva === conservaScelta) return;
    conservaScelta = bottone.dataset.conserva;
    vistaConserva = "fronte";
    renderConserve();
    $(`[data-conserva="${conservaScelta}"]`)?.focus({ preventScroll: true });
  });
  // le tre foto del vasetto: cambio solo l'immagine grande, la scheda resta ferma
  $("#conservaScheda").addEventListener("click", event => {
    const bottone = event.target.closest("[data-vista]");
    if (!bottone) return;
    vistaConserva = bottone.dataset.vista;
    const conserva = CONSERVE.find(item => item.id === conservaScelta) || CONSERVE[0];
    const grande = $(".conserva-foto-grande");
    grande.src = fotoConserva(conserva, vistaConserva);
    grande.alt = testoFotoConserva(conserva, vistaConserva);
    $$("[data-vista]", $("#conservaScheda")).forEach(altro => altro.setAttribute("aria-pressed", String(altro === bottone)));
  });
  $$("[data-salva-settimana]").forEach(bottone => bottone.addEventListener("click", saveWeekSettings));
  $$("[data-annulla-modifica]").forEach(bottone => bottone.addEventListener("click", annullaModificaSettimana));
  $("#modificaSettimana").addEventListener("click", apriModificaSettimana);
  $("#weeklyProductsEditor").addEventListener("change", event => {
    if (event.target.matches("[data-admin-enabled]")) contaVerdureAccese();
  });
  $$("[data-tutte-verdure]").forEach(bottone => bottone.addEventListener("click", () => {
    $$("[data-admin-enabled]").forEach(input => { input.checked = bottone.dataset.tutteVerdure === "1"; });
    contaVerdureAccese();
  }));
  $("#chiavePubblicazione").addEventListener("input", event => event.target.classList.remove("invalid"));
  $("#cambiaChiave").addEventListener("click", () => {
    $("#pubblicaChiave").hidden = false;
    $("#chiavePubblicazione").focus();
  });
  $("#addDeliveryDay").addEventListener("click", addDeliveryDay);
  // cambiando un giorno fisso le date saltate di prima non valgono piu'
  ["#giornoFisso", "#giornoFisso2"].forEach(selettore => $(selettore).addEventListener("change", () => {
    renderGiorniFissi([Number($("#giornoFisso").value), Number($("#giornoFisso2").value)], []);
  }));
  $("#deliveryDaysEditor").addEventListener("click", event => {
    const button = event.target.closest("[data-remove-delivery-day]");
    if (button) removeDeliveryDay(Number(button.dataset.removeDeliveryDay));
  });
  $("#weeklyProductsEditor").addEventListener("change", event => {
    if (event.target.matches("[data-admin-photo]")) handleProductPhoto(event.target);
  });
  $$("[data-order-filter]").forEach(button => button.addEventListener("click", () => {
    $$("[data-order-filter]").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderDashboard(button.dataset.orderFilter);
  }));
  $("#popupRecensione").addEventListener("click", event => {
    const stella = event.target.closest("[data-stelle]");
    if (stella) scegliStelle(Number(stella.dataset.stelle));
    else if (event.target.closest("#recensioneInvia")) inviaRecensione();
    else if (event.target === event.currentTarget || event.target.closest("[data-chiudi-recensione]")) chiudiRecensione();
  });
  $("#aggiornaRecensioni").addEventListener("click", caricaRecensioni);
  // v86: parola dalla casella delle recensioni, TUTTE / SOLO LE ULTIME 2
  $("#entraRecensioni").addEventListener("click", entraRecensioni);
  $("#parolaRecensioni").addEventListener("keydown", event => { if (event.key === "Enter") entraRecensioni(); });
  $("#tutteRecensioni").addEventListener("click", () => {
    const elenco = $("#recensioniElenco");
    if (elenco.classList.contains("corto") || recensioniTotali <= 2) { apriTutteLeRecensioni(); return; }
    elenco.classList.add("corto");
    scriviPulsanteTutte(false);
    $("#recensioniPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  // dal riquadro CLIENTI in cima: con le recensioni gia' lette apro l'elenco intero, se no porto alla casella (parola)
  $("#statRecensioni").addEventListener("click", () => {
    if (recensioniTotali && $("#recensioniAccesso").hidden) apriTutteLeRecensioni();
    else {
      $("#recensioniPanel").scrollIntoView({ behavior: "smooth", block: "start" });
      if (!$("#recensioniAccesso").hidden) setTimeout(() => $("#parolaRecensioni").focus({ preventScroll: true }), 400);
    }
  });
  $("#giornateDashboard").addEventListener("click", event => {
    const bottone = event.target.closest("[data-giornata]");
    if (!bottone) return;
    state.giornoDashboard = bottone.dataset.giornata;
    renderDashboard(state.orderFilter);
  });
  $$("input, select, textarea", $("#deliveryForm")).forEach(field => field.addEventListener("input", () => field.classList.remove("invalid")));
  // "come mi hai conosciuto": toccando di nuovo la risposta scelta la si toglie (e' facoltativa)
  $$('input[name="discovery"]').forEach(input => {
    const etichetta = input.closest("label");
    etichetta.addEventListener("pointerdown", () => { input.dataset.eraScelta = input.checked ? "1" : ""; });
    etichetta.addEventListener("click", event => {
      if (input.dataset.eraScelta === "1") {
        event.preventDefault();
        input.checked = false;
        input.dataset.eraScelta = "";
      }
    });
  });
  $("#privacyCheck").addEventListener("change", event => {
    if (event.target.checked) $(".privacy-check").classList.remove("da-completare");
  });
  window.addEventListener("resize", () => {
    $("#mobileBasketBar").style.display = state.view === "builder" && window.innerWidth <= 980 ? "flex" : "";
    aggiornaPostoAiuto();
  });
  // "Problemi? Scrivimi": il messaggio dice gia' versione, pagina e telefono, cosi' capisco subito dove guardare
  $("#aiutoWhatsapp").addEventListener("click", event => {
    const pagina = state.view === "builder" ? `componi la cassetta, passo ${state.step}` : state.view === "dashboard" ? "area azienda" : "home";
    const telefono = /iPhone|iPad/.test(navigator.userAgent) ? "iPhone" : /Android/.test(navigator.userAgent) ? "Android" : "computer";
    const testo = `Ciao Alessio, ho un problema con il sito: \n\n(versione ${VERSIONE_SITO} · ${pagina} · ${telefono})`;
    event.currentTarget.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(testo)}`;
  });
}

// 3D leggero: le schede si inclinano verso il mouse; sul telefono verso il dito che preme.
function setupInclinazione3D() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || versioneLeggera()) return;
  const SCHEDE = ".weekly-products article, .product-card, .box-option";
  const conMouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const inclina = (scheda, evento, forza) => {
    const r = scheda.getBoundingClientRect();
    const x = Math.min(.5, Math.max(-.5, (evento.clientX - r.left) / r.width - .5));
    const y = Math.min(.5, Math.max(-.5, (evento.clientY - r.top) / r.height - .5));
    scheda.style.setProperty("--incl-x", `${(-y * forza).toFixed(2)}deg`);
    scheda.style.setProperty("--incl-y", `${(x * forza).toFixed(2)}deg`);
    scheda.style.setProperty("--luce-x", `${((x + .5) * 100).toFixed(1)}%`);
    scheda.style.setProperty("--luce-y", `${((y + .5) * 100).toFixed(1)}%`);
    scheda.classList.add("inclinata");
  };
  const raddrizza = scheda => scheda?.classList.remove("inclinata");
  if (conMouse) {
    let attuale = null;
    document.addEventListener("pointermove", evento => {
      const scheda = evento.target.closest?.(SCHEDE) || null;
      if (attuale && attuale !== scheda) raddrizza(attuale);
      attuale = scheda;
      if (scheda) inclina(scheda, evento, 9);
    }, { passive: true });
    document.addEventListener("mouseout", evento => { if (!evento.relatedTarget) { raddrizza(attuale); attuale = null; } });
  } else {
    document.addEventListener("pointerdown", evento => {
      const scheda = evento.target.closest?.(SCHEDE);
      if (scheda) inclina(scheda, evento, 6);
    }, { passive: true });
    ["pointerup", "pointercancel"].forEach(tipo => document.addEventListener(tipo, () => $$(".inclinata").forEach(raddrizza), { passive: true }));
  }
}

// 3D leggero: la galleria "Dal campo" diventa un anello di foto che si gira col dito o col mouse.
function setupGalleria3D() {
  const binario = $(".gallery-rail");
  if (!binario || matchMedia("(prefers-reduced-motion: reduce)").matches || versioneLeggera()) return;
  const foto = $$("figure", binario);
  const n = foto.length;
  if (n < 3) return;
  const anello = document.createElement("div");
  anello.className = "anello";
  foto.forEach(f => anello.appendChild(f));
  binario.appendChild(anello);
  binario.classList.add("anello-attivo");

  const passo = 360 / n;
  let angolo = 0, obiettivo = 0, velocita = 0, trascino = null, ultimoTocco = performance.now(), inVista = false, inCorsa = false;

  const frecce = [["prec", "‹", 1, "Foto precedente"], ["succ", "›", -1, "Foto successiva"]].map(([classe, segno, verso, etichetta]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `anello-freccia ${classe}`;
    b.textContent = segno;
    b.setAttribute("aria-label", etichetta);
    b.addEventListener("click", () => { obiettivo = Math.round(angolo / passo) * passo + verso * passo; velocita = 0; ultimoTocco = performance.now(); avvia(); });
    binario.appendChild(b);
    return b;
  });

  const disponi = () => {
    const larghezza = foto[0].offsetWidth || 260;
    const raggio = Math.round(larghezza / (2 * Math.tan(Math.PI / n)) * 1.16);
    binario.style.setProperty("--raggio", `${raggio}px`);
    foto.forEach((f, i) => f.style.setProperty("--angolo", `${i * passo}deg`));
    anello.style.transform = `translateZ(${-raggio}px) rotateY(${angolo}deg)`;
  };
  const disegna = () => {
    const raggio = parseFloat(binario.style.getPropertyValue("--raggio")) || 250;
    anello.style.transform = `translateZ(${-raggio}px) rotateY(${angolo}deg)`;
    foto.forEach((f, i) => {
      const a = (((i * passo + angolo) % 360) + 540) % 360 - 180;   // 0 = davanti
      const vicino = Math.cos(a * Math.PI / 180);
      f.style.opacity = vicino > 0 ? (0.35 + 0.65 * vicino).toFixed(3) : "0";
      f.classList.toggle("davanti", Math.abs(a) < passo / 2);
    });
  };
  const passoAnimazione = ora => {
    if (!trascino) {
      if (Math.abs(velocita) > .05) {
        angolo += velocita;
        velocita *= .93;
        obiettivo = Math.round(angolo / passo) * passo;
      } else {
        velocita = 0;
        if (ora - ultimoTocco > 4200) { obiettivo -= passo; ultimoTocco = ora; }   // gira da sola, una foto alla volta
        angolo += (obiettivo - angolo) * .085;
      }
    }
    disegna();
    if (inVista && !document.hidden) requestAnimationFrame(passoAnimazione);
    else inCorsa = false;
  };
  const avvia = () => { if (!inCorsa && inVista) { inCorsa = true; requestAnimationFrame(passoAnimazione); } };

  binario.addEventListener("pointerdown", evento => {
    if (evento.target.closest(".anello-freccia")) return;
    trascino = { x: evento.clientX, ultimo: evento.clientX, id: evento.pointerId, mosso: false };
    velocita = 0;
    ultimoTocco = performance.now();
  });
  binario.addEventListener("pointermove", evento => {
    if (!trascino || evento.pointerId !== trascino.id) return;
    const dx = evento.clientX - trascino.ultimo;
    if (!trascino.mosso && Math.abs(evento.clientX - trascino.x) > 6) {
      trascino.mosso = true;
      binario.classList.add("trascino");
      try { binario.setPointerCapture(evento.pointerId); } catch (_) {}
    }
    if (!trascino.mosso) return;
    trascino.ultimo = evento.clientX;
    angolo += dx * .32;
    velocita = dx * .32;
    ultimoTocco = performance.now();
  });
  const lascia = evento => {
    if (!trascino) return;
    if (!trascino.mosso) {   // un tocco su una foto laterale la porta davanti
      const toccata = evento.target.closest?.("figure");
      const i = foto.indexOf(toccata);
      if (i >= 0) {
        const a = (((i * passo + angolo) % 360) + 540) % 360 - 180;
        obiettivo = Math.round((angolo - a) / passo) * passo;
      }
    }
    trascino = null;
    binario.classList.remove("trascino");
    ultimoTocco = performance.now();
  };
  binario.addEventListener("pointerup", lascia);
  binario.addEventListener("pointercancel", lascia);

  new IntersectionObserver(voci => {
    inVista = voci.some(v => v.isIntersecting);
    if (inVista) avvia();
  }).observe(binario);
  document.addEventListener("visibilitychange", avvia);
  window.addEventListener("resize", () => { disponi(); disegna(); });
  requestAnimationFrame(() => { disponi(); disegna(); });
  frecce.forEach(b => b.hidden = false);
}

// Campo 3D in apertura: si carica a pagina pronta, solo se il telefono lo regge.
// Furgoncino: entra sfrecciando, frena un attimo nella parte con la foto e riparte.
// Una volta sola, quando si apre la home; mai sopra i titoli.
function setupFurgone() {
  const hero = $(".hero");
  const furgone = $("#furgone");
  if (!hero || !furgone) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || state.view !== "home" || versioneLeggera()) { furgone.remove(); return; }

  const misura = () => {
    const larghezza = hero.clientWidth;
    const riquadro = $(".hero-proof", hero);
    const testi = $(".hero-content", hero);
    let w;
    let top;
    if (larghezza <= 980) {
      // telefono: nello spazio libero tra il riquadro KM 0 (in alto) e i testi (in basso)
      const sopra = riquadro.offsetTop + riquadro.offsetHeight + 14;
      const sotto = testi.offsetTop - 10;
      // schermi bassi (iPhone SE, Android piccoli): se tra KM 0 e i titoli non c'e' posto, il furgoncino non passa
      if (sotto - sopra < 70) return false;
      w = Math.max(130, Math.min(210, larghezza * 0.52, (sotto - sopra) * 330 / 175));
      const h = w * 175 / 330;
      top = sopra + Math.max(0, (sotto - sopra - h) / 2);
    } else {
      // computer: nella meta' con la foto, sopra il riquadro KM 0
      w = Math.min(330, Math.max(250, larghezza * 0.22));
      top = riquadro.offsetTop - w * 175 / 330 - 16;
    }
    const sosta = larghezza <= 980 ? (larghezza - w) / 2 : Math.max(24, larghezza * 0.24 - w / 2);
    furgone.style.setProperty("--furgone-w", `${Math.round(w)}px`);
    furgone.style.setProperty("--fuori-sx", `${Math.round(-w * 1.5)}px`);
    furgone.style.setProperty("--sosta", `${Math.round(sosta)}px`);
    furgone.style.setProperty("--fuori-dx", `${Math.round(larghezza + 40)}px`);
    furgone.style.top = `${Math.round(top)}px`;
  };

  let partito = false;
  const parti = () => {
    if (partito) return;
    partito = true;
    if (state.view !== "home" || hero.getBoundingClientRect().bottom < 120) { furgone.remove(); return; }
    if (misura() === false) { furgone.remove(); return; }
    furgone.classList.add("in-viaggio");
    furgone.addEventListener("animationend", event => { if (event.target === furgone) furgone.remove(); });
  };
  const quandoVisibile = () => {
    if (!document.hidden) { setTimeout(parti, 700); return; }
    document.addEventListener("visibilitychange", function attendi() {
      if (document.hidden) return;
      document.removeEventListener("visibilitychange", attendi);
      setTimeout(parti, 700);
    });
  };
  const foto = $("picture img", hero) || $("img", hero);
  if (foto && !foto.complete) {
    foto.addEventListener("load", quandoVisibile, { once: true });
    foto.addEventListener("error", quandoVisibile, { once: true });
  } else {
    quandoVisibile();
  }
}

function setupCampo3D() {
  const hero = $(".hero");
  if (!hero || matchMedia("(prefers-reduced-motion: reduce)").matches || versioneLeggera()) return;
  if (navigator.connection?.saveData) return;
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) return;
  const parti = () => import(`./campo3d.js?v=${VERSIONE_SITO}`).then(m => m.avviaCampo3D(hero)).catch(() => {});
  misuraFluidita().then(fluido => {
    if (!fluido || versioneLeggera()) return;
    if ("requestIdleCallback" in window) requestIdleCallback(parti, { timeout: 1500 });
    else setTimeout(parti, 700);
  });
}

// per due secondi conto i fotogrammi: sotto i 20 al secondo, o con piu' blocchi lunghi, il telefono fa fatica
function misuraFluidita() {
  if (sceltaLeggero() || versioneLeggera()) return Promise.resolve(!versioneLeggera());
  return new Promise(fatto => {
    let fotogrammi = 0;
    let lunghi = 0;
    let prima = 0;
    const inizio = performance.now();
    const conta = ora => {
      if (prima && ora - prima > 120) lunghi++;
      prima = ora;
      fotogrammi++;
      if (ora - inizio < 2000) return requestAnimationFrame(conta);
      const alSecondo = fotogrammi / ((ora - inizio) / 1000);
      const lento = alSecondo < 20 || lunghi >= 4;
      if (lento && !versioneLeggera()) passaAlLeggero();
      fatto(!lento);
    };
    // aspetto che la pagina sia caricata, se no misuro il caricamento e non il telefono
    const via = () => setTimeout(() => requestAnimationFrame(conta), 400);
    if (document.readyState === "complete") via();
    else window.addEventListener("load", via, { once: true });
  });
}

// passaggio al leggero senza ricaricare: tolgo quello che si puo' togliere al volo
function passaAlLeggero() {
  document.documentElement.classList.add("leggero");
  try { sessionStorage.setItem(LEGGERO_KEY, "auto"); } catch (_) {}
  $("#furgone")?.remove();
  aggiornaPulsanteVersione();
}

function aggiornaPulsanteVersione() {
  const bottone = $("#cambiaVersione");
  if (bottone) bottone.textContent = versioneLeggera() ? "PASSA ALLA VERSIONE COMPLETA" : "VERSIONE LEGGERA (TELEFONI LENTI)";
}

function setupReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  $$(".reveal").forEach(el => observer.observe(el));
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (!["http:", "https:"].includes(window.location.protocol)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).catch(() => {});
    // e' uscita una versione nuova: rispondo "ho capito" e mi ricarico appena il cliente
    // non sta compilando la consegna o confermando (altrimenti ci riprovo dopo)
    navigator.serviceWorker.addEventListener("message", event => {
      if (!event.data || event.data.tipo !== "nuova-versione") return;
      event.source?.postMessage({ tipo: "ho-capito" });
      ultimoControlloVersione = 0;
      controllaVersione();
    });
  });
}

function openInitialRoute() {
  const params = new URLSearchParams(window.location.search);
  if (params.get(OWNER_QUERY) === OWNER_VALUE || window.location.hash === "#dashboard") {
    navigate("dashboard");
  }
}

// ---------- Natale (v95): pacchi regalo composti dal cliente ----------
// 2, 3, 4 o 5 conserve a scelta (anche uguali) a prezzo fisso: 13, 18, 24 o 30 € (il pacco da 2 aggiunto il 09/12), la confezione e' in omaggio (08/12);
// in piu' una pasta a scelta a 7 €,
// confezionata insieme alle conserve. I pacchi finiti restano in state.regali (anche ricaricando la pagina):
// si ordinano da soli su WhatsApp oppure entrano nell'ordine della cassetta (riepilogo, messaggio e totale).
const REGALO_TAGLI = [2, 3, 4, 5];
const PREZZI_REGALO = { 2: 13, 3: 18, 4: 24, 5: 30 };
const PREZZO_PASTA_REGALO = 7;
const PASTE_REGALO = [
  { id: "paccheri-rigati", nome: "Paccheri rigati", info: "350 g" },
  { id: "paccheri-lisci", nome: "Paccheri lisci", info: "350 g" },
  { id: "torchietti", nome: "Torchietti", info: "350 g" },
  { id: "tagliolini", nome: "Tagliolini", info: "all'uovo · 250 g" },
  { id: "fettuccine", nome: "Fettuccine", info: "all'uovo · 250 g" },
  // i fili dell'anima sono di grani teneri antichi (non Senatore Cappelli) e uova
  { id: "fili-anima", nome: "Fili dell'anima", info: "all'uovo · 250 g" }
];
const REGALI_KEY = "sole-terra-acqua-regali";
// v98 (25/12): Natale finito, i pacchi regalo non si vendono piu'. Restano solo per leggere e cambiare gli ordini che li hanno;
// i pacchi rimasti nel carrello di un cliente si cancellano (se no entrerebbero nel totale e nel messaggio).
// Per il prossimo Natale: true, e rimettere in index.html la sezione #regali, il riquadro #regaloCarrello e #popupRegalo
const REGALI_IN_VENDITA = false;
// i pacchi li consegno dal 10 al 23 dicembre 2026 (giovedi' 10, venerdi' 18, mercoledi' 23), nei giorni delle cassette
const GIORNI_REGALI = { da: "2026-12-10", a: "2026-12-23" };
const giornoDeiRegali = giorno => Boolean(giorno) && giorno >= GIORNI_REGALI.da && giorno <= GIORNI_REGALI.a;
const giorniRegaliPrenotabili = () => giorniPrenotabili().filter(giornoDeiRegali);
// dopo le 21 del giorno prima dell'ultima consegna i pacchi non si ordinano piu'
const regaliChiusi = () => {
  const ultimo = spostaGiorno(GIORNI_REGALI.a, -1);
  return oggiLocale() > ultimo || (oggiLocale() === ultimo && new Date().getHours() >= 21);
};
const giornoEsteso = giorno => new Date(`${giorno}T12:00:00`).toLocaleDateString("it-IT", { weekday: "long", day: "numeric" });
// "giovedì 10, venerdì 18 e mercoledì 23 dicembre": solo i giorni che si possono ancora scegliere
function testoGiorniRegali() {
  const giorni = giorniRegaliPrenotabili().map(giornoEsteso);
  if (!giorni.length) return "fino al 23 dicembre";
  return `${giorni.length > 1 ? `${giorni.slice(0, -1).join(", ")} e ${giorni[giorni.length - 1]}` : giorni[0]} dicembre`;
}
// in dashboard i pacchi di un ordine: dai dati dell'ordine o, se e' arrivato dal foglio Google, dalle note
const regaliDellOrdine = order => (Array.isArray(order.regali) && order.regali.length
  ? righeRegali(order.regali)
  : String(order.notes || "").split(" · ").filter(pezzo => pezzo.startsWith("🎁")));
const noteSenzaRegali = order => String(order.notes || "").split(" · ").filter(pezzo => !pezzo.startsWith("🎁")).join(" · ");
const noteConRegali = order => [...righeRegali(order.regali || []), order.regali?.length ? noteSenzaRegali(order) : order.notes || ""].filter(Boolean).join(" · ").slice(0, 500);
// v97: la riga scritta nelle note (ordini arrivati dal foglio Google) torna un pacco che posso cambiare; null se non e'
// intera (le note arrivano al massimo di 500 caratteri). I nomi si cercano interi: in uno c'e' una virgola
function regaloDallaRiga(riga) {
  const parti = String(riga).replace(/\s+/g, " ").match(/^🎁 Pacco regalo(?: \d+)? da (\d+) conserve: (.+?)(?: \+ pasta (.+))? \([\d.,]+ ?€\)$/);
  if (!parti) return null;
  const conserve = {};
  let resto = parti[2];
  while (resto) {
    const quante = resto.match(/^(\d+)× /);
    if (quante) resto = resto.slice(quante[0].length);
    const conserva = CONSERVE.find(voce => resto === voce.nome || resto.startsWith(`${voce.nome}, `));
    if (!conserva) return null;
    conserve[conserva.id] = (conserve[conserva.id] || 0) + Number(quante?.[1] || 1);
    resto = resto.slice(conserva.nome.length).replace(/^, /, "");
  }
  const pasta = parti[3] ? PASTE_REGALO.find(voce => voce.nome === parti[3])?.id : "";
  const pacco = { quante: Number(parti[1]), conserve, pasta };
  return pasta !== undefined && pezziRegalo(pacco) === pacco.quante && PREZZI_REGALO[pacco.quante] ? pacco : null;
}
// i pacchi di un ordine da cambiare nella scheda, le note senza i pacchi e le righe che non si leggono per intero
function pacchiDaCambiare(order) {
  if (Array.isArray(order.regali) && order.regali.length) {
    return { pacchi: order.regali.map(r => ({ ...r, conserve: { ...r.conserve } })), note: noteSenzaRegali(order), rotte: 0 };
  }
  const righe = regaliDellOrdine(order);
  const letti = righe.map(regaloDallaRiga);
  const rotte = righe.filter((_, indice) => !letti[indice]).map(riga => riga.replace(/^🎁 ?/, ""));
  return { pacchi: letti.filter(Boolean), note: [...rotte, noteSenzaRegali(order)].filter(Boolean).join(" · "), rotte: rotte.length };
}
const regalo = { quante: 3, conserve: {}, pasta: "" };
state.regali = (() => {
  if (!REGALI_IN_VENDITA) {
    try { localStorage.removeItem(REGALI_KEY); } catch (_) {}
    return [];
  }
  try {
    const salvati = JSON.parse(localStorage.getItem(REGALI_KEY) || "[]");
    return Array.isArray(salvati) ? salvati.filter(r => REGALO_TAGLI.includes(r?.quante) && r.conserve)
      // una pasta che non c'e' piu' (o cambiata di nome) esce dal pacco salvato
      .map(r => (!r.pasta || PASTE_REGALO.some(pasta => pasta.id === r.pasta) ? r : { ...r, pasta: "" })) : [];
  } catch (_) { return []; }
})();
const salvaRegali = () => { try { localStorage.setItem(REGALI_KEY, JSON.stringify(state.regali)); } catch (_) {} };
function svuotaRegali() {
  state.regali = [];
  regalo.conserve = {};
  regalo.pasta = "";
  salvaRegali();
  renderRegalo();
}
const pezziRegalo = r => Object.values(r.conserve).reduce((somma, n) => somma + n, 0);
// il pacco ha il suo prezzo fisso (13, 18, 24 o 30 €), piu' la pasta se c'e'
const prezzoRegalo = r => (PREZZI_REGALO[r.quante] || 0) + (r.pasta ? PREZZO_PASTA_REGALO : 0);
const costoRegali = () => (state.regali || []).reduce((somma, r) => somma + prezzoRegalo(r), 0);
const conservaDaId = id => CONSERVE.find(conserva => conserva.id === id);
const nomePasta = id => PASTE_REGALO.find(pasta => pasta.id === id)?.nome || id;
const vasettiRegalo = r => Object.entries(r.conserve).filter(([, n]) => n > 0);
const testoRegalo = r => `${r.quante} conserve: ${vasettiRegalo(r).map(([id, n]) => `${n > 1 ? `${n}× ` : ""}${conservaDaId(id)?.nome || id}`).join(", ")}${r.pasta ? ` + pasta ${nomePasta(r.pasta)}` : ""}`;
const righeRegali = regali => regali.map((r, i) => `🎁 Pacco regalo${regali.length > 1 ? ` ${i + 1}` : ""} da ${testoRegalo(r)} (${money(prezzoRegalo(r))})`);

// il disegno del pacco: vasetti a piramide sul tronchetto, la pasta accanto, la confezione e il fiocco sopra
function disegnoPacco(r, piccolo = false) {
  const vasetti = vasettiRegalo(r).flatMap(([id, n]) => Array(n).fill(id));
  const posti = Array.from({ length: r.quante }, (_, i) => vasetti[i] || "");
  const sotto = r.quante <= 3 ? 2 : 3;   // 2 conserve: tutte e due sul tronchetto, la fila sopra resta vuota (nascosta)
  const file = [posti.slice(0, sotto), posti.slice(sotto)];
  const vasetto = id => id
    ? `<img src="${conservaDaId(id)?.foto || ""}" alt="">`
    : `<span class="vasetto-vuoto">?</span>`;
  return `
    <div class="pacco${piccolo ? " piccolo" : ""}${r.pasta ? " con-pasta" : ""}">
      <div class="pacco-dentro">
        <div class="pacco-vasetti">
          <div class="pacco-fila">${file[1].map(vasetto).join("")}</div>
          <div class="pacco-fila">${file[0].map(vasetto).join("")}</div>
          <div class="pacco-tronco"></div>
        </div>
        ${r.pasta ? `<img class="pacco-pasta" src="assets/natale/pasta-${r.pasta}.webp" alt="">` : ""}
      </div>
      <svg class="pacco-velo" viewBox="0 0 200 220" preserveAspectRatio="none" aria-hidden="true">
        <path d="M100 34 C70 40 22 70 14 130 C8 178 26 212 100 214 C174 212 192 178 186 130 C178 70 130 40 100 34 Z" fill="rgba(235,245,250,.22)" stroke="rgba(255,255,255,.75)" stroke-width="2"/>
        <path d="M100 34 C88 20 70 6 58 2 M100 34 C104 18 112 6 126 0 M100 34 C110 22 132 12 146 14" stroke="rgba(255,255,255,.8)" stroke-width="2" fill="none"/>
        <path d="M40 90 C34 120 34 160 46 190" stroke="rgba(255,255,255,.7)" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M160 80 C168 100 170 120 168 140" stroke="rgba(255,255,255,.5)" stroke-width="3" fill="none" stroke-linecap="round"/>
      </svg>
      <svg class="pacco-fiocco" viewBox="0 0 80 50" aria-hidden="true">
        <path d="M40 22 C22 4 4 10 10 26 C14 36 30 30 40 22 Z M40 22 C58 4 76 10 70 26 C66 36 50 30 40 22 Z" fill="#c0262d"/>
        <path d="M38 24 L26 48 M42 24 L56 46" stroke="#c0262d" stroke-width="6" stroke-linecap="round"/>
        <circle cx="40" cy="23" r="6" fill="#9e1c22"/>
      </svg>
    </div>`;
}

function renderRegalo() {
  if (!$("#regaloCompositore")) return;
  const inVendita = conserveInVendita();
  // una conserva che non e' piu' in vendita esce dal pacco in composizione
  Object.keys(regalo.conserve).forEach(id => { if (!inVendita.some(c => c.id === id)) delete regalo.conserve[id]; });
  const pezzi = pezziRegalo(regalo);
  const pieno = pezzi >= Math.max(...REGALO_TAGLI);
  $("#regaloAnteprima").innerHTML = disegnoPacco(regalo);
  $("#regaloRiassunto").innerHTML = `Pacco da <strong>${regalo.quante} conserve</strong>${regalo.pasta ? ` + <strong>${escapeHtml(nomePasta(regalo.pasta).toLowerCase())}</strong>` : ""}`;
  $("#regaloPrezzo").textContent = money(prezzoRegalo(regalo));
  $("#regaloTagli").innerHTML = REGALO_TAGLI.map(quante => `
    <button type="button" role="radio" aria-checked="${regalo.quante === quante}" class="${regalo.quante === quante ? "scelto" : ""}" data-regalo-taglio="${quante}">
      <strong>${quante}</strong><span>CONSERVE</span><small>${money(PREZZI_REGALO[quante])}</small>
    </button>`).join("");
  $("#regaloContatore").textContent = `${pezzi} di ${regalo.quante}`;
  $("#regaloContatore").className = pezzi === regalo.quante ? "fatto" : "";
  $("#regaloConserve").innerHTML = inVendita.map(conserva => {
    const n = regalo.conserve[conserva.id] || 0;
    return `
      <div class="regalo-conserva${n ? " presa" : ""}" style="--tinta:${conserva.tinta}">
        <img src="${conserva.foto}" alt="" loading="lazy">
        <p>${escapeHtml(conserva.nome)}<small>${escapeHtml(conserva.peso.split(" · ")[0])}</small></p>
        <div class="regalo-passi">
          <button type="button" data-regalo-meno="${conserva.id}" aria-label="Togli ${escapeHtml(conserva.nome)}" ${n ? "" : "disabled"}>−</button>
          <b aria-live="polite">${n}</b>
          <button type="button" data-regalo-piu="${conserva.id}" aria-label="Aggiungi ${escapeHtml(conserva.nome)}" ${pieno ? "disabled" : ""}>+</button>
        </div>
      </div>`;
  }).join("");
  $("#regaloPaste").innerHTML = `
    <button type="button" role="radio" aria-checked="${!regalo.pasta}" class="regalo-pasta senza${!regalo.pasta ? " scelta" : ""}" data-regalo-pasta=""><span class="regalo-pasta-no">✕</span><strong>Senza pasta</strong></button>
    ${PASTE_REGALO.map(pasta => `
      <button type="button" role="radio" aria-checked="${regalo.pasta === pasta.id}" class="regalo-pasta${regalo.pasta === pasta.id ? " scelta" : ""}" data-regalo-pasta="${pasta.id}">
        <img src="assets/natale/pasta-${pasta.id}.webp" alt="" loading="lazy"><strong>${escapeHtml(pasta.nome)}</strong><em>${escapeHtml(pasta.info)}</em><small>+ ${money(PREZZO_PASTA_REGALO)}</small>
      </button>`).join("")}`;
  const mancano = regalo.quante - pezzi;
  const bottone = $("#regaloAggiungi");
  bottone.disabled = mancano !== 0;
  bottone.innerHTML = mancano > 0
    ? `${mancano === 1 ? "MANCA 1 CONSERVA" : `MANCANO ${mancano} CONSERVE`} <span>↑</span>`
    : `AGGIUNGI QUESTO PACCO · ${money(prezzoRegalo(regalo))} <span>+</span>`;
  renderListaRegali();
}

function renderListaRegali() {
  renderRegaloCarrello();
  const lista = $("#regaloLista");
  if (!lista) return;
  lista.hidden = !state.regali.length;
  if (!state.regali.length) { lista.innerHTML = ""; return; }
  lista.innerHTML = `
    <h4>🎁 ${state.regali.length === 1 ? "IL TUO PACCO REGALO" : `I TUOI ${state.regali.length} PACCHI REGALO`}</h4>
    ${state.regali.map((r, i) => `
      <div class="regalo-fatto">
        ${disegnoPacco(r, true)}
        <p><strong>Pacco ${i + 1} · ${r.quante} conserve${r.pasta ? " + pasta" : ""}</strong><small>${escapeHtml(testoRegalo(r).replace(/^\d conserve: /, ""))}</small></p>
        <b>${money(prezzoRegalo(r))}</b>
        <button type="button" data-regalo-togli="${i}" aria-label="Togli il pacco ${i + 1}">×</button>
      </div>`).join("")}
    <div class="regalo-lista-totale"><span>TOTALE REGALI</span><strong>${money(costoRegali())}</strong></div>
    ${regaliChiusi()
      ? `<p class="regalo-nota">Gli ordini dei pacchi regalo di Natale sono chiusi. Grazie a tutti!</p>`
      : `<a class="primary-button regalo-whatsapp" id="regaloWhatsapp" href="${linkSoloRegali()}" target="_blank" rel="noopener">ORDINA I REGALI SU WHATSAPP <span>→</span></a>
    <button type="button" class="secondary-button regalo-con-cassetta" data-start-builder-regali>AGGIUNGILI ALLA MIA CASSETTA <span>→</span></button>
    <p class="regalo-nota">Li consegno ${escapeHtml(testoGiorniRegali())}, insieme alle cassette. Paghi alla consegna, come la cassetta.</p>`}`;
}

// v95: il riquadro dei pacchi regalo al passo 2, sotto le conserve, con i pacchi gia' aggiunti
function renderRegaloCarrello() {
  const blocco = $("#regaloCarrello");
  if (!blocco) return;
  blocco.hidden = (regaliChiusi() && !state.inserisco) || !conserveInVendita().length;
  $("#regaloCarrelloLista").innerHTML = state.regali.map((r, i) => `
    <div class="regalo-fatto">
      ${disegnoPacco(r, true)}
      <p><strong>Pacco ${i + 1} · ${r.quante} conserve${r.pasta ? " + pasta" : ""}</strong><small>${escapeHtml(testoRegalo(r).replace(/^\d conserve: /, ""))}</small></p>
      <b>${money(prezzoRegalo(r))}</b>
      <button type="button" data-regalo-togli="${i}" aria-label="Togli il pacco ${i + 1}">×</button>
    </div>`).join("");
  $("#regaloCarrelloApri").innerHTML = state.regali.length ? "COMPONI UN ALTRO PACCO <span>+</span>" : "COMPONI UN PACCO REGALO <span>+</span>";
}

// il compositore e' uno solo: per la finestra lo sposto dentro, alla chiusura torna nella sezione dei pacchi
function apriPopupRegalo() {
  const compositore = $("#regaloCompositore");
  if (!compositore) return;
  compositore.classList.add("visible");
  $("#popupRegaloCorpo").append(compositore);
  $("#popupRegalo").hidden = false;
  $("#popupRegaloCorpo").scrollTop = 0;
  document.body.style.overflow = "hidden";
  renderRegalo();
}

function chiudiPopupRegalo() {
  const popup = $("#popupRegalo");
  if (!popup || popup.hidden) return;
  const compositore = $("#regaloCompositore");
  if (compositore) $("#regali .regali-corpo")?.append(compositore);
  popup.hidden = true;
  document.body.style.overflow = "";
}

const popupRegaloAperto = () => Boolean($("#popupRegalo")) && !$("#popupRegalo").hidden;

function linkSoloRegali() {
  const righe = [
    "*🎁 PACCHI REGALO DI NATALE*",
    "",
    ...righeRegali(state.regali),
    "",
    `💶 *Totale ${money(costoRegali())}*`,
    "",
    `📅 Consegna: ${giorniRegaliPrenotabili().length > 1 ? `${testoGiorniRegali().replace(/ e (?=[^,]*$)/, " o ")} (scrivi quale)` : testoGiorniRegali()}`,
    "📍 Consegna a: (scrivi qui nome, indirizzo e località)"
  ];
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(righe.join("\n"))}`;
}

function setupRegali() {
  const sezione = $("#regali");
  if (!sezione) return;
  // la finestra col compositore (dal passo 2): × o tocco fuori per chiudere, Esc dal computer
  $("#regaloCarrelloApri")?.addEventListener("click", apriPopupRegalo);
  $("#popupRegaloChiudi")?.addEventListener("click", chiudiPopupRegalo);
  $("#popupRegalo")?.addEventListener("click", event => { if (event.target === event.currentTarget) chiudiPopupRegalo(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") chiudiPopupRegalo(); });
  const gestisci = event => {
    const taglio = event.target.closest("[data-regalo-taglio]");
    const piu = event.target.closest("[data-regalo-piu]");
    const meno = event.target.closest("[data-regalo-meno]");
    const pasta = event.target.closest("[data-regalo-pasta]");
    const togli = event.target.closest("[data-regalo-togli]");
    if (taglio) {
      const quante = Number(taglio.dataset.regaloTaglio);
      if (pezziRegalo(regalo) > quante) return showToast(`Hai già scelto ${pezziRegalo(regalo)} conserve: togline qualcuna per fare il pacco da ${quante}.`, 4000);
      regalo.quante = quante;
    } else if (piu) {
      const pezzi = pezziRegalo(regalo);
      if (pezzi >= Math.max(...REGALO_TAGLI)) return;
      regalo.conserve[piu.dataset.regaloPiu] = (regalo.conserve[piu.dataset.regaloPiu] || 0) + 1;
      // se aggiungo una conserva oltre il pacco scelto, passo al pacco piu' grande e lo dico
      if (pezzi + 1 > regalo.quante) {
        regalo.quante = pezzi + 1;
        showToast(`Pacco da ${regalo.quante} conserve.`);
      }
    } else if (meno) {
      const id = meno.dataset.regaloMeno;
      regalo.conserve[id] = Math.max(0, (regalo.conserve[id] || 0) - 1);
      if (!regalo.conserve[id]) delete regalo.conserve[id];
    } else if (pasta) {
      regalo.pasta = pasta.dataset.regaloPasta;
    } else if (event.target.closest("#regaloAggiungi")) {
      if (pezziRegalo(regalo) !== regalo.quante) return;
      state.regali.push({ quante: regalo.quante, conserve: { ...regalo.conserve }, pasta: regalo.pasta });
      salvaRegali();
      regalo.conserve = {}; regalo.pasta = "";
      renderRegalo();
      updateSummary();
      // dalla cassetta: chiudo la finestra e torno al riquadro del passo 2
      if (popupRegaloAperto()) {
        chiudiPopupRegalo();
        showToast("Pacco regalo aggiunto alla tua cassetta.");
        requestAnimationFrame(() => $("#regaloCarrello").scrollIntoView({ behavior: "smooth", block: "center" }));
        return;
      }
      showToast(`Pacco aggiunto: ${state.regali.length === 1 ? "lo trovi" : "li trovi"} qui sotto.`);
      requestAnimationFrame(() => $("#regaloLista").scrollIntoView({ behavior: "smooth", block: "nearest" }));
      return;
    } else if (togli) {
      state.regali.splice(Number(togli.dataset.regaloTogli), 1);
      salvaRegali();
    } else if (event.target.closest("[data-start-builder-regali]")) {
      // il giorno scelto deve essere uno di quelli dei pacchi
      if (!giornoDeiRegali(state.selectedDate)) { state.selectedDate = ""; setupDatesAndTimes(); }
      navigate("builder");
      // cassetta gia' composta: torno alle verdure, dove adesso c'e' anche il riquadro dei pacchi
      const giaComposta = prodottiTotali() > 0;
      goToStep(giaComposta ? 2 : 1);
      showToast(giaComposta ? "I pacchi regalo sono nella tua cassetta: continua con la consegna." : "Componi la cassetta: i pacchi regalo entrano nello stesso ordine.", 4500);
      return;
    } else return;
    renderRegalo();
    updateSummary();
  };
  sezione.addEventListener("click", gestisci);
  $("#popupRegalo")?.addEventListener("click", gestisci);
  $("#regaloCarrello")?.addEventListener("click", gestisci);
}

function init() {
  $("#versioneSito").textContent = `versione ${VERSIONE_SITO}${versioneLeggera() ? " · leggera" : ""}`;
  aggiornaPulsanteVersione();
  $("#cambiaVersione").addEventListener("click", () => {
    try { localStorage.setItem(LEGGERO_KEY, versioneLeggera() ? "0" : "1"); } catch (_) {}
    location.reload();
  });
  window.addEventListener("load", aggiornaPostoAiuto);
  setTimeout(controllaVersione, 4000);
  $("#ordiniChiusiWhatsapp").href = `https://wa.me/${WHATSAPP_NUMBER}`;
  loadLocalOrder();
  loadAdminSettings();
  loadPreserves();
  ripristinaCarrello();
  aggiornaSceltaScatole();
  renderConserve();
  renderConserveCarrello();
  renderOlio();
  renderProducts();
  setupDatesAndTimes();
  setupEvents();
  setupRegali();
  setupStatisticheDashboard();
  setupReveal();
  setupInclinazione3D();
  setupGalleria3D();
  setupCampo3D();
  setupFurgone();
  updateSummary();
  renderDashboard();
  if (!importOrderFromHash()) openInitialRoute();
  apriRecensioneDaLink();
  caricaValutazioni(false, 2500);
  showDashboardGate();
  setupStatistiche();
  registerServiceWorker();
  aggiornaSettimanaDalSito();
}

init();
