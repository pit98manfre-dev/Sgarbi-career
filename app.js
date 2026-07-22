const STORAGE_KEY = "sgarbiWednesdayApp_v1";

const SQUAD_ROLES = ["Cruciale", "Importante", "Turnover", "Sporadico", "Promessa"];
const PLAYER_STATUSES = [
  { value: "owned", label: "Mio" },
  { value: "loanIn", label: "In prestito a me" },
  { value: "loanOut", label: "Mio in prestito altrove" }
];
const PLAYER_GROUPS = ["Portieri", "Difensori", "Centrocampisti", "Attaccanti"];
const PLAYER_ROLES = ["POR", "DIF", "CEN", "ATT"];


const defaultRoster = [
  { id: "charles", name: "Pierce Charles", short: "Charles", role: "POR", group: "Portieri", status: "owned", squadRole: "Promessa" },
  { id: "cooper", name: "Murphy Cooper", short: "Cooper", role: "POR", group: "Portieri", status: "loanIn", squadRole: "Turnover" },
  { id: "stretch", name: "Logan Stretch", short: "Stretch", role: "POR", group: "Portieri", status: "owned", squadRole: "Promessa" },

  { id: "johnson", name: "Reec Johnson", short: "Johnson", role: "DIF", group: "Difensori", status: "owned", squadRole: "Promessa" },
  { id: "lowe", name: "Max Lowe", short: "Lowe", role: "DIF", group: "Difensori", status: "owned", squadRole: "Importante" },
  { id: "adaramola", name: "Tayo Adaramola", short: "Adaramola", role: "DIF", group: "Difensori", status: "loanIn", squadRole: "Turnover" },
  { id: "otegbayo", name: "Gabriel Otegbayo", short: "Otegbayo", role: "DIF", group: "Difensori", status: "loanOut", squadRole: "Promessa" },
  { id: "mcghee", name: "McGhee", short: "McGhee", role: "DIF", group: "Difensori", status: "loanOut", squadRole: "Promessa" },
  { id: "weaver", name: "Weaver", short: "Weaver", role: "DIF", group: "Difensori", status: "owned", squadRole: "Promessa" },
  { id: "emery", name: "Emery", short: "Emery", role: "DIF", group: "Difensori", status: "loanOut", squadRole: "Promessa" },
  { id: "palmer", name: "Liam Palmer", short: "Palmer", role: "DIF", group: "Difensori", status: "owned", squadRole: "Turnover" },
  { id: "iorfa", name: "Dominic Iorfa", short: "Iorfa", role: "DIF", group: "Difensori", status: "owned", squadRole: "Turnover" },
  { id: "hilgers", name: "Mees Hilgers", short: "Hilgers", role: "DIF", group: "Difensori", status: "owned", squadRole: "Importante" },
  { id: "dominguez", name: "Francisco Dominguez", short: "Dominguez", role: "DIF", group: "Difensori", status: "owned", squadRole: "Turnover" },
  { id: "haijan", name: "Bozorgmehr Haijan", short: "Haijan", role: "DIF", group: "Difensori", status: "owned", squadRole: "Sporadico" },
  { id: "siqueira", name: "Gui Siqueira", short: "Siqueira", role: "DIF", group: "Difensori", status: "owned", squadRole: "Promessa" },
  { id: "nurminnen", name: "Nurminnen", short: "Nurminnen", role: "DIF", group: "Difensori", status: "owned", squadRole: "Promessa" },

  { id: "nakamba", name: "Marvelous Nakamba", short: "Nakamba", role: "CEN", group: "Centrocampisti", status: "owned", squadRole: "Importante" },
  { id: "martinez", name: "Martinez", short: "Martinez", role: "CEN", group: "Centrocampisti", status: "owned", squadRole: "Turnover" },
  { id: "silcott", name: "Zain Silcott-Duberry", short: "Silcott-Duberry", role: "CEN", group: "Centrocampisti", status: "owned", squadRole: "Promessa" },
  { id: "onukwuli", name: "Favour Onukwuli", short: "Onukwuli", role: "CEN", group: "Centrocampisti", status: "owned", squadRole: "Promessa" },
  { id: "thornton", name: "Jarvis Thornton", short: "Thornton", role: "CEN", group: "Centrocampisti", status: "owned", squadRole: "Promessa" },
  { id: "ingelsson", name: "Svante Ingelsson", short: "Ingelsson", role: "CEN", group: "Centrocampisti", status: "owned", squadRole: "Importante" },
  { id: "shipston", name: "Rio Shipston", short: "Shipston", role: "CEN", group: "Centrocampisti", status: "owned", squadRole: "Promessa" },
  { id: "mora", name: "Mora", short: "Mora", role: "CEN", group: "Centrocampisti", status: "owned", squadRole: "Turnover" },
  { id: "heskey", name: "Jaden Heskey", short: "Heskey", role: "CEN", group: "Centrocampisti", status: "loanIn", squadRole: "Promessa" },
  { id: "kobacki", name: "Olaf Kobacki", short: "Kobacki", role: "CEN", group: "Centrocampisti", status: "owned", squadRole: "Turnover" },
  { id: "petrescu", name: "Petrescu", short: "Petrescu", role: "CEN", group: "Centrocampisti", status: "loanOut", squadRole: "Promessa" },
  { id: "ponce", name: "Ponce", short: "Ponce", role: "CEN", group: "Centrocampisti", status: "owned", squadRole: "Promessa" },

  { id: "ndala", name: "Joel Ndala", short: "Ndala", role: "ATT", group: "Attaccanti", status: "owned", squadRole: "Promessa" },
  { id: "besozzi", name: "Lucas Besozzi", short: "Besozzi", role: "ATT", group: "Attaccanti", status: "owned", squadRole: "Turnover" },
  { id: "murakami", name: "Murakami", short: "Murakami", role: "ATT", group: "Attaccanti", status: "loanOut", squadRole: "Promessa" },
  { id: "fernandes", name: "Bruno Fernandes", short: "Fernandes", role: "ATT", group: "Attaccanti", status: "owned", squadRole: "Promessa" },
  { id: "brown", name: "Brown", short: "Brown", role: "ATT", group: "Attaccanti", status: "loanOut", squadRole: "Promessa" },
  { id: "grainger", name: "Grainger", short: "Grainger", role: "ATT", group: "Attaccanti", status: "loanOut", squadRole: "Promessa" },
  { id: "seedorf", name: "Jelani Seedorf", short: "Seedorf", role: "ATT", group: "Attaccanti", status: "owned", squadRole: "Turnover" },
  { id: "vanpersie", name: "Van Persie", short: "Van Persie", role: "ATT", group: "Attaccanti", status: "owned", squadRole: "Promessa" },
  { id: "moses", name: "Moses", short: "Moses", role: "ATT", group: "Attaccanti", status: "loanOut", squadRole: "Promessa" },
  { id: "yates", name: "Yates", short: "Yates", role: "ATT", group: "Attaccanti", status: "loanIn", squadRole: "Turnover" },
  { id: "diaz", name: "Diaz", short: "Diaz", role: "ATT", group: "Attaccanti", status: "owned", squadRole: "Promessa" },
  { id: "mcneill", name: "Charlie McNeill", short: "McNeill", role: "ATT", group: "Attaccanti", status: "owned", squadRole: "Turnover" },
];

const defaultMatchday = [
  "charles", "palmer", "iorfa", "hilgers", "lowe", "nakamba", "ingelsson", "kobacki", "besozzi", "mcneill", "yates",
  "cooper", "adaramola", "dominguez", "martinez", "shipston", "silcott", "ndala", "seedorf", "vanpersie", "stretch",
  "johnson", "weaver", "haijan", "siqueira", "thornton", "onukwuli", "fernandes"
];

const prematchEvents = [
  {
    title: "SGARBI PROCESSO DEL LUNEDÌ",
    type: "Serie negativa",
    severity: "Grave",
    description: "Dopo una prestazione indecente, Sgarbi convoca una conferenza interna e fa volare parole pesanti.",
    effect: "Cambia almeno 5 titolari rispetto all'ultima partita. I giocatori estratti non possono partire titolari.",
    draws: [{ label: "Giocatori puniti", source: "matchday", count: 2 }],
    negativeOnly: true
  },
  {
    title: "PORTA MALEDETTA",
    type: "Serio",
    severity: "Media",
    description: "Lo staff segnala che la gerarchia dei portieri è diventata troppo comoda.",
    effect: "Il portiere estratto deve partire titolare nella prossima partita.",
    draws: [{ label: "Portiere scelto", source: "goalkeepersActive", count: 1 }]
  },
  {
    title: "CHARLES HERE WE GO",
    type: "Comico",
    severity: "Media",
    description: "Un account fake di mercato annuncia Charles già venduto. Lui ci crede abbastanza da saltare il meeting pre-gara.",
    effect: "Pierce Charles non può essere convocato nella prossima partita.",
    draws: []
  },
  {
    title: "COOPER CLAUSOLA PRESTITO",
    type: "Societario",
    severity: "Media",
    description: "Il club proprietario di Murphy Cooper pretende minutaggio per il suo portiere.",
    effect: "Murphy Cooper deve partire titolare entro le prossime 2 partite. Se non lo fai, resta fuori dai convocati per 2 gare.",
    draws: []
  },
  {
    title: "STRETCH NOTTE DA EROE",
    type: "Comico",
    severity: "Media",
    description: "Logan Stretch salva il magazziniere da una porta bloccata e viene acclamato come leader morale del club.",
    effect: "Logan Stretch deve giocare la prossima partita di coppa; se non c'è coppa entro 3 gare, deve andare almeno in panchina una volta.",
    draws: []
  },
  {
    title: "RIGORI DELLA VERGOGNA",
    type: "Comico",
    severity: "Media",
    description: "Sgarbi decide che i rigoristi bravi sono una borghesia da abbattere.",
    effect: "Il prossimo rigore deve essere tirato dal giocatore di movimento con il valore RIG più basso tra gli 11 in campo.",
    draws: []
  },
  {
    title: "DIFESA IN TRIBUNALE",
    type: "Serio",
    severity: "Grave",
    description: "Sgarbi accusa pubblicamente un difensore di aver 'difeso come un citofono'. Il giocatore deve tutelarsi legalmente.",
    effect: "Il difensore estratto non può essere convocato nella prossima partita.",
    draws: [{ label: "Difensore coinvolto", source: "defendersActive", count: 1 }]
  },
  {
    title: "HILGERS O NIENTE",
    type: "Serio",
    severity: "Media",
    description: "Mees Hilgers chiede responsabilità immediate da leader della difesa.",
    effect: "Hilgers deve essere titolare per 2 partite consecutive oppure va abbassato di uno step nel ruolo squadra.",
    draws: []
  },
  {
    title: "PALMER SENATORE STANCO",
    type: "Serio",
    severity: "Media",
    description: "Liam Palmer chiede chiarezza sul suo futuro: giocatore simbolo o esubero?",
    effect: "Entro 2 partite devi rinnovargli il contratto, alzargli il ruolo squadra oppure metterlo in lista trasferimenti.",
    draws: []
  },
  {
    title: "IORFA PUNITO DAL VAR",
    type: "Comico",
    severity: "Media",
    description: "Dominic Iorfa entra nel dibattito VAR e dice che 'tanto non lo capisce nessuno'. Sgarbi la prende malissimo.",
    effect: "Iorfa parte dalla panchina nella prossima gara.",
    draws: []
  },
  {
    title: "TERZINI ALL'ASSALTO",
    type: "Tattico",
    severity: "Media",
    description: "Sgarbi vuole rivedere la fascia come ai tempi del calcio romantico.",
    effect: "Nella prossima partita devi usare un modulo con due terzini o esterni bassi titolari. Almeno uno tra Lowe, Adaramola, Johnson, Palmer o Siqueira deve partire titolare.",
    draws: []
  },
  {
    title: "ADARAMOLA PRESTITO SCOMODO",
    type: "Societario",
    severity: "Media",
    description: "Tayo Adaramola, in prestito, riceve richiesta di minutaggio dal suo entourage.",
    effect: "Adaramola deve giocare almeno 60 minuti nella prossima o in quella successiva.",
    draws: []
  },
  {
    title: "LOWE VUOLE SALIRE",
    type: "Serio",
    severity: "Leggera",
    description: "Max Lowe chiede di essere usato più alto, perché 'la linea laterale la conosco tutta'.",
    effect: "Max Lowe deve giocare nella posizione più offensiva possibile tra quelle disponibili nel suo ruolo per 1 partita; se non lo fai, resta fuori una gara.",
    draws: []
  },
  {
    title: "SANGUE FREDDO NAKAMBA",
    type: "Tattico",
    severity: "Media",
    description: "Sgarbi vuole 'cemento a centrocampo, non zucchero filato'.",
    effect: "Marvelous Nakamba deve partire titolare nella prossima partita e il modulo deve includere almeno 2 centrocampisti centrali.",
    draws: []
  },
  {
    title: "MARTINEZ ULTIMATUM",
    type: "Serio",
    severity: "Media",
    description: "Martinez chiede spazio e un ruolo più chiaro nella rotazione.",
    effect: "Martinez deve partire titolare entro 2 partite oppure devi abbassare il suo ruolo squadra a Sporadico.",
    draws: []
  },
  {
    title: "SHIPSTON LAVAGNA MALEDETTA",
    type: "Comico",
    severity: "Media",
    description: "Rio Shipston corregge uno schema di Sgarbi davanti a tutti.",
    effect: "Shipston deve giocare titolare la prossima partita oppure non può essere convocato per 2 gare.",
    draws: []
  },
  {
    title: "FUSIRE LEGGE SPECIALE",
    type: "Societario",
    severity: "Media",
    description: "La dirigenza vuole vedere se Sean Fusire può essere utile nel progetto.",
    effect: "Sean Fusire deve giocare almeno 45 minuti in una delle prossime 2 partite.",
    draws: []
  },
  {
    title: "KOBACKI PROCESSATO",
    type: "Serio",
    severity: "Grave",
    description: "Olaf Kobacki viene accusato dallo staff di essere troppo intermittente.",
    effect: "Se Kobacki non fa gol o assist nella prossima presenza da titolare, mettilo in lista trasferimenti.",
    draws: []
  },
  {
    title: "BESOZZI DRAMA",
    type: "Comico",
    severity: "Media",
    description: "Lucas Besozzi dice che Sgarbi non capisce il calcio creativo.",
    effect: "Besozzi deve partire titolare nella prossima partita; se non incide con gol o assist, panchina nella successiva.",
    draws: []
  },
  {
    title: "ATTACCO FANTASMA",
    type: "Serie negativa",
    severity: "Grave",
    description: "Tre partite senza segnare trasformano Sgarbi in un vulcano.",
    effect: "Prossima partita con almeno 2 attaccanti centrali tra Fernandes, Seedorf, Van Persie, Yates, Diaz, McNeill o Besozzi.",
    negativeOnly: true,
    draws: []
  },
  {
    title: "BRUNO FERNANDES QUELLO GIUSTO",
    type: "Comico",
    severity: "Media",
    description: "Bruno Fernandes è stufo delle battute sul nome e chiede una serata da protagonista.",
    effect: "Bruno Fernandes deve partire titolare. Se segna, rinnovo con aumento; se non segna, panchina per 2 partite.",
    draws: []
  },
  {
    title: "SEEDORF DI COGNOME",
    type: "Comico",
    severity: "Media",
    description: "Jelani Seedorf dice che con quel cognome non può fare panchina in eterno.",
    effect: "Seedorf deve essere titolare nella prossima partita importante o nella prossima partita di coppa.",
    draws: []
  },
  {
    title: "VAN PERSIE EREDITA' PESANTE",
    type: "Serio",
    severity: "Media",
    description: "Van Persie viene spinto dai media locali come nuovo uomo immagine offensivo.",
    effect: "Van Persie deve giocare titolare entro 2 gare. Se segna, aumenta il suo ruolo squadra di uno step.",
    draws: []
  },
  {
    title: "MCNEILL SENTENZA",
    type: "Serio",
    severity: "Media",
    description: "Charlie McNeill chiede un contratto più pesante perché si sente l'attaccante del futuro.",
    effect: "Se McNeill segna nella prossima partita, rinnovagli il contratto; se non segna, salta la partita successiva.",
    draws: []
  },
  {
    title: "YATES PRESTITO AVVELENATO",
    type: "Societario",
    severity: "Media",
    description: "Il club proprietario di Yates chiede più minutaggio o minaccia di richiamarlo mediaticamente.",
    effect: "Yates deve giocare almeno 60 minuti entro le prossime 2 partite.",
    draws: []
  },
  {
    title: "NDALA NON TRATTABILE",
    type: "Serio",
    severity: "Media",
    description: "Sgarbi decide che Joel Ndala deve diventare un titolare vero, non un soprammobile tecnico.",
    effect: "Ndala deve essere titolare nelle prossime 2 partite consecutive.",
    draws: []
  },
  {
    title: "TRE CAPRE A RIPOSO",
    type: "Serie negativa",
    severity: "Grave",
    description: "Dopo un primo tempo imbarazzante, Sgarbi urla che tre giocatori devono sparire dalla distinta.",
    effect: "I 3 giocatori estratti non possono essere convocati nella prossima partita.",
    draws: [{ label: "Giocatori esclusi", source: "matchday", count: 3 }],
    negativeOnly: true
  },
  {
    title: "NUMERO 7 IMPAZZITO",
    type: "Comico",
    severity: "Media",
    description: "Il numero 7 chiede un rinnovo folle perché si sente il volto della rinascita.",
    effect: "Se il numero 7 segna nella prossima partita, rinnovo con aumento. Se non segna, lista trasferimenti.",
    draws: []
  },
  {
    title: "CAPITANO A SORTE",
    type: "Comico",
    severity: "Leggera",
    description: "Sgarbi perde la pazienza con i leader e decide che la fascia la assegna il destino.",
    effect: "Estrai un giocatore tra gli 11 titolari: sarà capitano nella prossima partita.",
    draws: [{ label: "Capitano casuale", source: "starters", count: 1 }]
  },
  {
    title: "DIFESA A PROCESSO",
    type: "Serie negativa",
    severity: "Grave",
    description: "Dopo troppi gol subiti, la difesa viene messa sotto processo tecnico.",
    effect: "Estrai 2 difensori: non possono partire titolari nella prossima partita.",
    draws: [{ label: "Difensori bocciati", source: "defendersActive", count: 2 }],
    negativeOnly: true
  },
  {
    title: "MODULO DELLA PAURA",
    type: "Tattico",
    severity: "Media",
    description: "Sgarbi decide che prima di tutto bisogna sopravvivere.",
    effect: "Prossima partita obbligatoria con difesa a 5 o con almeno 5 giocatori difensivi titolari.",
    draws: []
  },
  {
    title: "ZEMAN SENZA FRENI",
    type: "Comico",
    severity: "Grave",
    description: "Sgarbi guarda una vecchia intervista di Zeman e si convince che difendere sia sopravvalutato.",
    effect: "Prossima partita con almeno 3 attaccanti o 2 punte + 2 esterni offensivi.",
    draws: []
  },
  {
    title: "CAMBIO RUOLO SPERIMENTALE",
    type: "Tattico",
    severity: "Media",
    description: "Un giocatore chiede di provare una nuova posizione tattica per rilanciarsi.",
    effect: "Il giocatore estratto deve cambiare posizione tattica per 1 partita, scegliendo una posizione compatibile o semi-compatibile nel gioco.",
    draws: [{ label: "Giocatore da rilanciare", source: "matchday", count: 1 }]
  },
  {
    title: "PANIC BUTTON",
    type: "Serie negativa",
    severity: "Grave",
    description: "La dirigenza chiama Sgarbi e chiede una reazione immediata.",
    effect: "Prossima partita: cambia modulo, cambia capitano e cambia almeno 4 titolari.",
    negativeOnly: true,
    draws: []
  },
  {
    title: "INFERMERIA NARRATIVA",
    type: "Serio",
    severity: "Media",
    description: "Un giocatore accusa un problema muscolare non registrato dal gioco, ma deciso dallo staff narrativo.",
    effect: "Il giocatore estratto salta le prossime 2 partite.",
    draws: [{ label: "Giocatore indisponibile", source: "matchday", count: 1 }]
  },
  {
    title: "RINNOVO O ADDIO",
    type: "Serio",
    severity: "Grave",
    description: "Un giocatore alza la voce sul contratto e pretende garanzie immediate.",
    effect: "Il giocatore estratto chiede rinnovo con stipendio aumentato. Se non rinnovi entro 7 giorni di gioco, mettilo in vendita.",
    draws: [{ label: "Giocatore in trattativa", source: "ownedActive", count: 1 }]
  },
  {
    title: "PANCHINA PUNITIVA",
    type: "Serie negativa",
    severity: "Media",
    description: "Sgarbi decide che qualcuno deve pagare, ma non sa ancora chi.",
    effect: "Il giocatore estratto deve partire dalla panchina nelle prossime 2 partite.",
    draws: [{ label: "Giocatore punito", source: "starters", count: 1 }],
    negativeOnly: true
  },
  {
    title: "TITOLARI IN SCIOPERO TATTICO",
    type: "Serie negativa",
    severity: "Grave",
    description: "Non è una rivolta vera: è Sgarbi che decide che i titolari non meritano la maglia.",
    effect: "Nella prossima partita puoi schierare massimo 6 giocatori che erano titolari nell'ultima gara.",
    negativeOnly: true,
    draws: []
  },
  {
    title: "IL PRESTITO VALE DOPPIO",
    type: "Societario",
    severity: "Media",
    description: "La società vuole capire se i prestiti in entrata meritano spazio reale.",
    effect: "Uno tra Cooper, Adaramola, Heskey o Yates deve essere titolare nella prossima partita.",
    draws: [{ label: "Prestito da valorizzare", source: "loanIn", count: 1 }]
  },
  {
    title: "PROGETTO 2000",
    type: "Societario",
    severity: "Media",
    description: "Sgarbi annuncia che serve una squadra più giovane e meno lenta.",
    effect: "Prossima partita: almeno 4 under 23 titolari dalla rosa attiva.",
    draws: []
  }
];

const marketEvents = [
  {
    title: "BLOCCO IN ENTRATA",
    type: "Societario",
    severity: "Grave",
    description: "La dirigenza congela le entrate per mettere ordine nei conti.",
    effect: "Per questa sessione di mercato non puoi acquistare giocatori a titolo definitivo. Sono ammessi solo prestiti o svincolati."
  },
  {
    title: "BLOCCO IN USCITA",
    type: "Societario",
    severity: "Media",
    description: "Sgarbi blocca le uscite perché dice che 'anche i bidoni possono diventare anfore'.",
    effect: "Per questa sessione non puoi vendere giocatori di proprietà, tranne se arriva un'offerta superiore al valore di mercato."
  },
  {
    title: "SACRIFICIO DI BILANCIO",
    type: "Cattivo",
    severity: "Grave",
    description: "La società ordina una cessione pesante per fare cassa.",
    effect: "Metti in vendita il giocatore di proprietà estratto.",
    draws: [{ label: "Giocatore da sacrificare", source: "ownedActive", count: 1 }]
  },
  {
    title: "PRESTITO DA RISCATTARE NEL CUORE",
    type: "Societario",
    severity: "Media",
    description: "Un giocatore in prestito convince la società a dargli più importanza.",
    effect: "Il prestito estratto deve giocare almeno 3 partite nella prima metà della sessione successiva. Se possibile, valuta il riscatto o un nuovo prestito.",
    draws: [{ label: "Prestito coinvolto", source: "loanIn", count: 1 }]
  },
  {
    title: "RITORNO ALLA BASE",
    type: "Mercato",
    severity: "Media",
    description: "Sgarbi vuole controllare da vicino un giocatore di proprietà mandato in prestito altrove.",
    effect: "Segna nel registro il giocatore estratto come 'da valutare al rientro'. Appena torna disponibile, deve fare almeno 3 presenze prima di essere ceduto.",
    draws: [{ label: "Giocatore in prestito altrove", source: "loanOut", count: 1 }]
  },
  {
    title: "SVINCOLATO OBBLIGATORIO",
    type: "Comico",
    severity: "Media",
    description: "Il direttore sportivo arriva con una lista scritta su un tovagliolo.",
    effect: "Ingaggia uno svincolato con overall massimo 68 e fagli fare almeno 2 presenze prima di venderlo o svincolarlo."
  },
  {
    title: "SCOUTING SCOZIA",
    type: "Societario",
    severity: "Leggera",
    description: "Sgarbi vuole trovare 'un nuovo leader ruvido'.",
    effect: "Manda un osservatore in Scozia o Regno Unito a cercare un centrocampista centrale under 23."
  },
  {
    title: "MISSIONE SUD AMERICA",
    type: "Mercato",
    severity: "Leggera",
    description: "La dirigenza pretende talento e fantasia a basso costo.",
    effect: "Manda un osservatore in Sud America a cercare un attaccante o esterno offensivo under 21."
  },
  {
    title: "TAGLIO VETERANI",
    type: "Cattivo",
    severity: "Grave",
    description: "La nuova linea societaria taglia anzianità e stipendi pesanti.",
    effect: "Metti in vendita un giocatore over 30 di proprietà dalla rosa attiva."
  },
  {
    title: "PROGETTO DIFESA",
    type: "Societario",
    severity: "Media",
    description: "La squadra ha bisogno di un difensore giovane da costruire.",
    effect: "Compra o presta un difensore under 23. Se non trovi nessuno, promuovi un giovane difensore o richiama mentalmente un prestito futuro."
  },
  {
    title: "RINNOVO TOSSICO",
    type: "Cattivo",
    severity: "Grave",
    description: "Un giocatore pretende stipendio quasi raddoppiato e ruolo squadra superiore.",
    effect: "Il giocatore estratto chiede aumento e +1 ruolo squadra. Se non accetti, lista trasferimenti immediata.",
    draws: [{ label: "Giocatore in rivolta contrattuale", source: "ownedActive", count: 1 }]
  },
  {
    title: "SGARBI SCEGLIE A CASO",
    type: "Comico",
    severity: "Media",
    description: "Sgarbi indica una posizione sulla lavagna senza guardare.",
    effect: "Estrai una posizione: devi comprare o prendere in prestito un giocatore di quel reparto.",
    customDraw: "position"
  },
  {
    title: "VENDETE IL SUPERFLUO",
    type: "Societario",
    severity: "Media",
    description: "La rosa è considerata troppo larga.",
    effect: "Metti in vendita 2 giocatori di proprietà non titolari o non presenti nella distinta 1-28.",
    draws: [{ label: "Possibili esuberi", source: "ownedNotMatchday", count: 2 }]
  },
  {
    title: "CLAUSOLA GIOVANI",
    type: "Societario",
    severity: "Media",
    description: "La proprietà vuole valorizzare il vivaio e i prospetti.",
    effect: "Promuovi o tieni in prima squadra un giovane. Deve fare almeno 3 presenze prima della prossima sessione."
  },
  {
    title: "ATTACCANTE DISPERATO",
    type: "Mercato",
    severity: "Media",
    description: "Sgarbi vuole una punta anche se non serve davvero.",
    effect: "Acquista o prendi in prestito un attaccante con overall massimo 70. Deve fare almeno 4 presenze."
  },
  {
    title: "NO PRESTITI, NO PARTY",
    type: "Societario",
    severity: "Media",
    description: "La dirigenza vuole limitare la dipendenza dai prestiti.",
    effect: "In questa sessione non puoi prendere più di 1 giocatore in prestito."
  },
  {
    title: "IL RITORNO DEI FIGLI",
    type: "Mercato",
    severity: "Media",
    description: "Sgarbi guarda i prestiti fuori e dice che qualcuno merita giustizia.",
    effect: "Il giocatore di proprietà in prestito altrove estratto non potrà essere ceduto nella prima sessione utile dopo il rientro.",
    draws: [{ label: "Prestito protetto", source: "loanOut", count: 1 }]
  },
  {
    title: "INGAGGIO TROPPO ALTO",
    type: "Cattivo",
    severity: "Grave",
    description: "La contabilità trova un contratto troppo pesante per il livello del giocatore.",
    effect: "Estrai un giocatore attivo di proprietà: abbassa il suo ruolo squadra di uno step oppure mettilo in vendita.",
    draws: [{ label: "Contratto nel mirino", source: "ownedActive", count: 1 }]
  },
  {
    title: "SCOUTING NORDICO",
    type: "Mercato",
    severity: "Leggera",
    description: "La società vuole un giocatore freddo, ordinato e possibilmente economico.",
    effect: "Manda un osservatore in Scandinavia a cercare un centrocampista o difensore."
  },
  {
    title: "DOPPIO BIDONE",
    type: "Comico",
    severity: "Grave",
    description: "Il DS confonde due schede scouting con nomi simili.",
    effect: "Compra il più scarso tra due giocatori dello stesso ruolo che stavi valutando. Deve fare 3 presenze prima di poter essere ceduto."
  },
  {
    title: "PROMESSA O BUGIA",
    type: "Societario",
    severity: "Media",
    description: "Un giovane vuole smettere di essere solo una promessa sulla carta.",
    effect: "Il giovane estratto deve passare a ruolo squadra superiore o essere mandato in prestito.",
    draws: [{ label: "Giovane coinvolto", source: "youngOwned", count: 1 }]
  },
  {
    title: "ROTTAMAZIONE FASCIA",
    type: "Cattivo",
    severity: "Media",
    description: "Il club vuole liberare spazio sulle fasce.",
    effect: "Metti in vendita o in prestito un esterno/terzino di proprietà estratto.",
    draws: [{ label: "Laterale sacrificato", source: "widePlayersOwned", count: 1 }]
  },
  {
    title: "COLPO DA COPERTINA",
    type: "Societario",
    severity: "Media",
    description: "Lo sponsor pretende un nome spendibile sui social.",
    effect: "Acquista un giocatore con cognome noto, nazionalità particolare o overall almeno 72. Deve essere presentato come colpo mediatico."
  },
  {
    title: "MERCATO CHIRURGICO",
    type: "Mercato",
    severity: "Media",
    description: "La società autorizza una sola entrata.",
    effect: "Puoi fare un solo acquisto/prestito in entrata in tutta la sessione. Deve essere nel reparto estratto.",
    customDraw: "position"
  },
  {
    title: "CESSIONE A SORPRESA",
    type: "Cattivo",
    severity: "Grave",
    description: "Arriva un'offerta improvvisa e la dirigenza la considera irrinunciabile.",
    effect: "Il giocatore estratto va messo in vendita. Se arriva un'offerta pari o superiore al suo valore, devi accettarla.",
    draws: [{ label: "Giocatore esposto", source: "ownedActive", count: 1 }]
  }
];

let state = loadState();
let lastRenderedEvents = [];

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      return {
        roster: parsed.roster || defaultRoster,
        matchday: parsed.matchday || defaultMatchday,
        log: parsed.log || [],
        settings: { noEventChance: 45, negativeMode: false, ...(parsed.settings || {}) }
      };
    } catch (e) {
      console.warn("Backup locale non leggibile", e);
    }
  }
  return { roster: structuredClone(defaultRoster), matchday: [...defaultMatchday], log: [], settings: { noEventChance: 45, negativeMode: false } };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function byId(id) { return state.roster.find(p => p.id === id); }
function activePlayers() { return state.roster.filter(p => p.status !== "loanOut"); }
function ownedActive() { return state.roster.filter(p => p.status === "owned"); }
function loanIn() { return state.roster.filter(p => p.status === "loanIn"); }
function loanOut() { return state.roster.filter(p => p.status === "loanOut"); }
function matchdayPlayers() { return state.matchday.map(byId).filter(Boolean); }
function starters() { return state.matchday.slice(0, 11).map(byId).filter(Boolean); }
function byGroup(group) { return activePlayers().filter(p => p.group === group); }
function youngOwned() { return ownedActive().filter(p => ["Promessa", "Sporadico"].includes(p.squadRole)); }
function ownedNotMatchday() { return ownedActive().filter(p => !state.matchday.includes(p.id)); }
function widePlayersOwned() { return ownedActive().filter(p => p.group === "Difensori" || ["kobacki", "silcott", "ndala", "besozzi", "diaz"].includes(p.id)); }

function sourcePool(source) {
  switch (source) {
    case "matchday": return matchdayPlayers();
    case "starters": return starters();
    case "goalkeepersActive": return byGroup("Portieri");
    case "defendersActive": return byGroup("Difensori");
    case "midfieldersActive": return byGroup("Centrocampisti");
    case "attackersActive": return byGroup("Attaccanti");
    case "ownedActive": return ownedActive();
    case "loanIn": return loanIn();
    case "loanOut": return loanOut();
    case "youngOwned": return youngOwned();
    case "ownedNotMatchday": return ownedNotMatchday();
    case "widePlayersOwned": return widePlayersOwned();
    default: return activePlayers();
  }
}

function sample(arr, count = 1) {
  const pool = [...arr];
  const picked = [];
  while (pool.length && picked.length < count) {
    const idx = Math.floor(Math.random() * pool.length);
    picked.push(pool.splice(idx, 1)[0]);
  }
  return picked;
}

function randomPosition() {
  return sample(["Portiere", "Difensore centrale", "Terzino", "Centrocampista centrale", "Esterno", "Attaccante"], 1)[0];
}

function resolveDraws(event) {
  const draws = [];
  if (event.draws) {
    for (const draw of event.draws) {
      const picked = sample(sourcePool(draw.source), draw.count || 1);
      draws.push({ label: draw.label, players: picked });
    }
  }
  if (event.customDraw === "position") {
    draws.push({ label: "Reparto estratto", text: randomPosition() });
  }
  return draws;
}

function drawPrematch() {
  const noChance = Number(state.settings.noEventChance || 0);
  const negative = state.settings.negativeMode;
  if (!negative && Math.random() * 100 < noChance) {
    const result = document.getElementById("prematchResult");
    result.classList.remove("empty");
    result.innerHTML = `<div class="event-card"><div class="event-head"><span class="pill muted">Prepartita</span></div><h3>NESSUN IMPREVISTO</h3><p class="description">La giornata fila liscia. Sgarbi non urla, nessuno sparisce, nessun contratto esplode.</p><div class="effect">Procedi normalmente con la prossima partita.</div><button class="save-event ghost">Salva nel registro</button></div>`;
    const eventObj = { title: "NESSUN IMPREVISTO", type: "Prepartita", severity: "—", description: "La giornata fila liscia.", effect: "Procedi normalmente con la prossima partita.", draws: [] };
    result.querySelector("button").addEventListener("click", () => addLogFromEvent(eventObj, []));
    return;
  }
  let pool = prematchEvents.filter(e => negative || !e.negativeOnly);
  if (negative) {
    pool = [...pool, ...prematchEvents.filter(e => e.negativeOnly), ...prematchEvents.filter(e => e.negativeOnly)];
  }
  const event = sample(pool, 1)[0];
  const draws = resolveDraws(event);
  renderEvents("prematchResult", [{ event, draws }]);
}

function drawMarket() {
  const picked = sample(marketEvents, 2).map(event => ({ event, draws: resolveDraws(event) }));
  renderEvents("marketResult", picked);
}

function renderEvents(containerId, items) {
  const container = document.getElementById(containerId);
  container.classList.remove("empty");
  container.innerHTML = "";
  const tpl = document.getElementById("eventTemplate");
  items.forEach(({ event, draws }) => {
    const node = tpl.content.cloneNode(true);
    node.querySelector(".type").textContent = event.type;
    node.querySelector(".severity").textContent = event.severity;
    node.querySelector("h3").textContent = event.title;
    node.querySelector(".description").textContent = event.description;
    const drawsDiv = node.querySelector(".draws");
    if (!draws.length) {
      drawsDiv.remove();
    } else {
      draws.forEach(d => {
        const el = document.createElement("div");
        el.className = "draw-item";
        if (d.players) {
          const labels = d.players.map(p => {
            const slot = state.matchday.indexOf(p.id);
            const slotText = slot >= 0 ? `#${slot + 1} ` : "";
            return `${slotText}${p.name}`;
          });
          el.innerHTML = `<strong>${d.label}:</strong> ${labels.join(", ") || "nessun giocatore eleggibile"}`;
        } else {
          el.innerHTML = `<strong>${d.label}:</strong> ${d.text}`;
        }
        drawsDiv.appendChild(el);
      });
    }
    node.querySelector(".effect").textContent = event.effect;
    node.querySelector(".save-event").addEventListener("click", () => addLogFromEvent(event, draws));
    container.appendChild(node);
  });
}

function addLogFromEvent(event, draws) {
  const drawText = draws && draws.length
    ? " | Estrazioni: " + draws.map(d => d.players ? `${d.label}: ${d.players.map(p => p.name).join(", ")}` : `${d.label}: ${d.text}`).join("; ")
    : "";
  state.log.unshift({
    id: crypto.randomUUID(),
    date: new Date().toISOString(),
    type: event.type,
    player: event.title,
    detail: `${event.description} — Effetto: ${event.effect}${drawText}`
  });
  saveState();
  renderLog();
  alert("Salvato nel registro.");
}

function renderMatchdayMini() {
  const box = document.getElementById("matchdayMini");
  box.innerHTML = "";
  state.matchday.forEach((id, idx) => {
    const p = byId(id);
    const div = document.createElement("div");
    div.className = "mini-slot";
    div.innerHTML = `<span class="slot-num">${idx + 1}</span><span>${p ? p.short : "—"}</span>`;
    box.appendChild(div);
  });
}

function statusBadge(p) {
  if (p.status === "loanIn") return `<span class="badge loan-in">in prestito a me</span>`;
  if (p.status === "loanOut") return `<span class="badge loan-out">mio in prestito altrove</span>`;
  return `<span class="badge owned">mio</span>`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function makeIdFromName(name) {
  const base = String(name || "player")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "player";
  let id = base;
  let counter = 2;
  while (byId(id)) {
    id = `${base}-${counter++}`;
  }
  return id;
}

function addRosterLog(type, playerName, detail) {
  state.log.unshift({
    id: crypto.randomUUID(),
    date: new Date().toISOString(),
    type,
    player: playerName,
    detail
  });
}

function optionList(values, selected) {
  return values.map(v => {
    const value = typeof v === "string" ? v : v.value;
    const label = typeof v === "string" ? v : v.label;
    return `<option value="${escapeHtml(value)}" ${value === selected ? "selected" : ""}>${escapeHtml(label)}</option>`;
  }).join("");
}

function normalizeMatchdayLength() {
  state.matchday = state.matchday.filter(id => id === "" || byId(id));
  while (state.matchday.length < 28) state.matchday.push("");
  state.matchday = state.matchday.slice(0, 28);
}

function renderRoster() {
  const box = document.getElementById("rosterTable");
  box.innerHTML = "";
  PLAYER_GROUPS.forEach(group => {
    const players = state.roster.filter(p => p.group === group);
    const wrap = document.createElement("div");
    wrap.className = "roster-group";
    wrap.innerHTML = `<h3>${group} <span class="player-meta">(${players.length})</span></h3>`;

    players.forEach(p => {
      const row = document.createElement("div");
      row.className = "player-row editable";
      row.dataset.id = p.id;
      row.innerHTML = `
        <label class="compact-label">Nome
          <input class="edit-name" value="${escapeHtml(p.name)}" />
        </label>
        <label class="compact-label">Breve
          <input class="edit-short" value="${escapeHtml(p.short)}" />
        </label>
        <label class="compact-label">Reparto
          <select class="edit-group">${optionList(PLAYER_GROUPS, p.group)}</select>
        </label>
        <label class="compact-label">Posizione
          <select class="edit-role">${optionList(PLAYER_ROLES, p.role)}</select>
        </label>
        <label class="compact-label">Stato
          <select class="edit-status">${optionList(PLAYER_STATUSES, p.status)}</select>
        </label>
        <label class="compact-label">Ruolo squadra
          <select class="edit-squad-role">${optionList(SQUAD_ROLES, p.squadRole)}</select>
        </label>
        <div class="player-actions">
          <button class="ghost small save-player" type="button">Salva</button>
          <button class="ghost small danger-button remove-player" type="button">Rimuovi</button>
        </div>
      `;

      row.querySelector(".save-player").addEventListener("click", () => savePlayerEdit(p.id));
      row.querySelector(".remove-player").addEventListener("click", () => removePlayer(p.id));
      wrap.appendChild(row);
    });

    box.appendChild(wrap);
  });
}

function savePlayerEdit(id) {
  const p = byId(id);
  const row = document.querySelector(`.player-row[data-id="${CSS.escape(id)}"]`);
  if (!p || !row) return;

  const before = { ...p };
  const nextName = row.querySelector(".edit-name").value.trim();
  const nextShort = row.querySelector(".edit-short").value.trim();
  if (!nextName) return alert("Il nome del giocatore non può essere vuoto.");

  p.name = nextName;
  p.short = nextShort || nextName.split(/\s+/).at(-1);
  p.group = row.querySelector(".edit-group").value;
  p.role = row.querySelector(".edit-role").value;
  p.status = row.querySelector(".edit-status").value;
  p.squadRole = row.querySelector(".edit-squad-role").value;

  if (p.status === "loanOut") {
    state.matchday = state.matchday.map(slotId => slotId === p.id ? "" : slotId);
    normalizeMatchdayLength();
  }

  const changes = [];
  if (before.name !== p.name) changes.push(`nome: ${before.name} → ${p.name}`);
  if (before.short !== p.short) changes.push(`nome breve: ${before.short} → ${p.short}`);
  if (before.group !== p.group) changes.push(`reparto: ${before.group} → ${p.group}`);
  if (before.role !== p.role) changes.push(`posizione: ${before.role} → ${p.role}`);
  if (before.status !== p.status) changes.push(`stato: ${statusLabel(before.status)} → ${statusLabel(p.status)}`);
  if (before.squadRole !== p.squadRole) changes.push(`ruolo squadra: ${before.squadRole} → ${p.squadRole}`);

  if (changes.length) {
    addRosterLog("Modifica rosa", p.name, changes.join("; "));
  }

  saveState();
  initRender();
}

function statusLabel(status) {
  return PLAYER_STATUSES.find(s => s.value === status)?.label || status;
}

function removePlayer(id) {
  const p = byId(id);
  if (!p) return;
  if (!confirm(`Rimuovere ${p.name} dalla rosa? Verrà tolto anche dalla distinta 1–28.`)) return;
  state.roster = state.roster.filter(player => player.id !== id);
  state.matchday = state.matchday.map(slotId => slotId === id ? "" : slotId);
  normalizeMatchdayLength();
  addRosterLog("Rimozione rosa", p.name, "Giocatore rimosso dalla rosa e dalla distinta, se presente.");
  saveState();
  initRender();
}

function addPlayer(e) {
  e.preventDefault();
  const name = document.getElementById("newPlayerName").value.trim();
  if (!name) return alert("Inserisci il nome del giocatore.");
  const short = document.getElementById("newPlayerShort").value.trim() || name.split(/\s+/).at(-1);
  const player = {
    id: makeIdFromName(name),
    name,
    short,
    group: document.getElementById("newPlayerGroup").value,
    role: document.getElementById("newPlayerRole").value,
    status: document.getElementById("newPlayerStatus").value,
    squadRole: document.getElementById("newPlayerSquadRole").value
  };

  state.roster.push(player);
  if (document.getElementById("newPlayerAddToMatchday").checked && player.status !== "loanOut") {
    const emptyIndex = state.matchday.findIndex(id => !id);
    if (emptyIndex >= 0) state.matchday[emptyIndex] = player.id;
  }
  normalizeMatchdayLength();
  addRosterLog("Aggiunta rosa", player.name, `Aggiunto come ${player.group} · ${player.role} · ${statusLabel(player.status)} · ruolo squadra ${player.squadRole}.`);
  saveState();
  e.target.reset();
  document.getElementById("newPlayerAddToMatchday").checked = true;
  initRender();
}

function renderMatchdayEditor() {
  const box = document.getElementById("matchdayEditor");
  box.innerHTML = "";
  for (let i = 0; i < 28; i++) {
    const row = document.createElement("div");
    row.className = "slot-row";
    const select = document.createElement("select");
    select.dataset.index = i;
    const empty = document.createElement("option");
    empty.value = "";
    empty.textContent = "— vuoto —";
    select.appendChild(empty);
    activePlayers().forEach(p => {
      const option = document.createElement("option");
      option.value = p.id;
      option.textContent = `${p.short} · ${p.role}${p.status === "loanIn" ? " · prestito" : ""}`;
      if (state.matchday[i] === p.id) option.selected = true;
      select.appendChild(option);
    });
    row.innerHTML = `<strong class="slot-num">${i + 1}</strong>`;
    row.appendChild(select);
    box.appendChild(row);
  }
}

function saveMatchday() {
  const selects = [...document.querySelectorAll("#matchdayEditor select")];
  state.matchday = selects.map(s => s.value).filter(Boolean);
  while (state.matchday.length < 28) state.matchday.push("");
  saveState();
  renderMatchdayMini();
  alert("Distinta salvata.");
}

function renderLog() {
  const box = document.getElementById("logList");
  if (!state.log.length) {
    box.className = "log-list empty";
    box.textContent = "Nessuna voce nel registro.";
    return;
  }
  box.className = "log-list";
  box.innerHTML = "";
  state.log.forEach(item => {
    const div = document.createElement("div");
    div.className = "log-entry";
    div.innerHTML = `
      <div class="log-top"><strong>${item.type}</strong><span>${new Date(item.date).toLocaleString("it-IT")}</span></div>
      <div><strong>${item.player || "—"}</strong></div>
      <div class="log-detail">${item.detail}</div>
    `;
    box.appendChild(div);
  });
}

function addManualLog(e) {
  e.preventDefault();
  const type = document.getElementById("manualType").value;
  const player = document.getElementById("manualPlayer").value.trim();
  const detail = document.getElementById("manualDetail").value.trim();
  if (!detail) return alert("Scrivi un dettaglio per la voce di registro.");
  state.log.unshift({ id: crypto.randomUUID(), date: new Date().toISOString(), type, player, detail });
  saveState();
  e.target.reset();
  renderLog();
}

function exportCsv() {
  const rows = [["Data", "Tipo", "Giocatore/Soggetto", "Dettaglio"], ...state.log.map(l => [new Date(l.date).toLocaleString("it-IT"), l.type, l.player, l.detail])];
  const csv = rows.map(r => r.map(v => `"${String(v || "").replaceAll('"', '""')}"`).join(",")).join("\n");
  downloadFile(csv, "registro_sgarbi_wednesday.csv", "text/csv;charset=utf-8");
}

function exportJson() {
  downloadFile(JSON.stringify(state, null, 2), "backup_sgarbi_wednesday.json", "application/json");
}

function downloadFile(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function importJson(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      state = imported;
      saveState();
      initRender();
      alert("Backup importato.");
    } catch {
      alert("File JSON non valido.");
    }
  };
  reader.readAsText(file);
}

function initRender() {
  document.getElementById("noEventChance").value = state.settings.noEventChance;
  document.getElementById("noEventLabel").textContent = `${state.settings.noEventChance}%`;
  document.getElementById("negativeMode").checked = state.settings.negativeMode;
  renderMatchdayMini();
  renderRoster();
  renderMatchdayEditor();
  renderLog();
}

function setupTabs() {
  document.querySelectorAll(".tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });
}

function setupListeners() {
  document.getElementById("drawPrematch").addEventListener("click", drawPrematch);
  document.getElementById("drawMarket").addEventListener("click", drawMarket);
  document.getElementById("saveMatchday").addEventListener("click", saveMatchday);
  document.getElementById("manualLogForm").addEventListener("submit", addManualLog);
  document.getElementById("addPlayerForm").addEventListener("submit", addPlayer);
  document.getElementById("exportCsv").addEventListener("click", exportCsv);
  document.getElementById("exportJson").addEventListener("click", exportJson);
  document.getElementById("importJson").addEventListener("change", e => e.target.files[0] && importJson(e.target.files[0]));
  document.getElementById("clearLog").addEventListener("click", () => {
    if (confirm("Vuoi davvero svuotare il registro?")) {
      state.log = [];
      saveState();
      renderLog();
    }
  });
  document.getElementById("resetRoster").addEventListener("click", () => {
    if (confirm("Ripristinare rosa e distinta di default?")) {
      state.roster = structuredClone(defaultRoster);
      state.matchday = [...defaultMatchday];
      saveState();
      initRender();
    }
  });
  document.getElementById("noEventChance").addEventListener("input", e => {
    state.settings.noEventChance = Number(e.target.value);
    document.getElementById("noEventLabel").textContent = `${e.target.value}%`;
    saveState();
  });
  document.getElementById("negativeMode").addEventListener("change", e => {
    state.settings.negativeMode = e.target.checked;
    saveState();
  });
}

setupTabs();
setupListeners();
initRender();
