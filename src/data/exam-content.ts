import type {
  AudioGroupConfig,
  ChoiceOption,
  ClozeParagraph,
  GapDrillItem,
  MainSectionId,
  MatchNotice,
  NoticeBox,
  ObjectiveItem,
  OralTask,
  WritingRubricCriterion,
  WritingTask,
} from '../types.ts';

export const EXAM_DURATION_SECONDS = 100 * 60; // 100 minutes global timer
export const UNIT7_DURATION_SECONDS = 10 * 60; // 10 minutes recommended
export const ORAL_DURATION_SECONDS = 10 * 60;  // 5-10 minutes

export interface SectionMeta {
  id: MainSectionId;
  code: string;
  title: string;
  recommendedMinutes: number;
  maxPoints: number;
  itemCountLabel: string;
  instructions: string;
}

export const MAIN_SECTIONS: SectionMeta[] = [
  {
    id: 'A',
    code: 'Sezione A',
    title: 'Ascolto',
    recommendedMinutes: 20,
    maxPoints: 20,
    itemCountLabel: '16 quesiti',
    instructions:
      'Leggi le domande. Ascolta ogni registrazione due volte. Scegli la risposta corretta. Per le domande 11–16, ascolta le sei situazioni e rispondi.',
  },
  {
    id: 'B',
    code: 'Sezione B',
    title: 'Lettura',
    recommendedMinutes: 20,
    maxPoints: 20,
    itemCountLabel: '15 quesiti',
    instructions:
      'Leggi attentamente il testo, gli avvisi e gli annunci. Rispondi a tutte le domande scegliendo una sola opzione per ciascun quesito.',
  },
  {
    id: 'C',
    code: 'Sezione C',
    title: 'Grammatica',
    recommendedMinutes: 30,
    maxPoints: 30,
    itemCountLabel: '30 quesiti',
    instructions:
      'Completa gli esercizi scrivendo la forma corretta negli spazi o scegliendo l’opzione richiesta. Rispetta gli accenti e gli apostrofi.',
  },
  {
    id: 'D',
    code: 'Sezione D',
    title: 'Lessico e comunicazione',
    recommendedMinutes: 10,
    maxPoints: 10,
    itemCountLabel: '10 quesiti',
    instructions:
      'Scegli l’espressione più adatta alla situazione nei dialoghi e completa il testo utilizzando le parole del riquadro.',
  },
  {
    id: 'E',
    code: 'Sezione E',
    title: 'Scrittura',
    recommendedMinutes: 20,
    maxPoints: 20,
    itemCountLabel: '2 prove',
    instructions:
      'Svolgi entrambe le prove di produzione scritta rispettando le indicazioni. Il conteggio delle parole è puramente indicativo e non blocca la consegna.',
  },
];

export const AUDIO_GROUPS: AudioGroupConfig[] = [
  {
    id: 'ascolto_1',
    filename: 'ascolto_1.mp3',
    title: 'Traccia 1 — Due amici',
    subtitle: 'Domande A01–A05 · 30 s lettura · 2 ascolti (10 s pausa) · 20 s controllo',
    readSeconds: 30,
    pauseSeconds: 10,
    checkSeconds: 20,
    questionIds: ['A01', 'A02', 'A03', 'A04', 'A05'],
  },
  {
    id: 'ascolto_2',
    filename: 'ascolto_2.mp3',
    title: 'Traccia 2 — Alla stazione',
    subtitle: 'Domande A06–A10 · 30 s lettura · 2 ascolti (10 s pausa) · 20 s controllo',
    readSeconds: 30,
    pauseSeconds: 10,
    checkSeconds: 20,
    questionIds: ['A06', 'A07', 'A08', 'A09', 'A10'],
  },
  {
    id: 'ascolto_3',
    filename: 'ascolto_3.mp3',
    title: 'Traccia 3 — Situazioni quotidiane',
    subtitle: 'Domande A11–A16 · 45 s lettura · 2 ascolti (15 s pausa) · 30 s controllo',
    readSeconds: 45,
    pauseSeconds: 15,
    checkSeconds: 30,
    questionIds: ['A11', 'A12', 'A13', 'A14', 'A15', 'A16'],
  },
];

const BOOL_OPTIONS: ChoiceOption[] = [
  { id: 'vero', label: 'V', text: 'Vero' },
  { id: 'falso', label: 'F', text: 'Falso' },
];

export const SECTION_A_ITEMS: ObjectiveItem[] = [
  {
    id: 'A01',
    section: 'A',
    group: 'ascolto_1',
    type: 'choice',
    prompt: 'Quando va Paolo al mercato?',
    options: [
      { id: 'A', label: 'A', text: 'Venerdì mattina' },
      { id: 'B', label: 'B', text: 'Sabato mattina' },
      { id: 'C', label: 'C', text: 'Domenica pomeriggio' },
    ],
  },
  {
    id: 'A02',
    section: 'A',
    group: 'ascolto_1',
    type: 'choice',
    prompt: 'Con chi va al mercato?',
    options: [
      { id: 'A', label: 'A', text: 'Con sua sorella' },
      { id: 'B', label: 'B', text: 'Con Marta' },
      { id: 'C', label: 'C', text: 'Con sua madre' },
    ],
  },
  {
    id: 'A03',
    section: 'A',
    group: 'ascolto_1',
    type: 'choice',
    prompt: 'Quanti pomodori devono comprare?',
    options: [
      { id: 'A', label: 'A', text: 'Un chilo' },
      { id: 'B', label: 'B', text: 'Due chili' },
      { id: 'C', label: 'C', text: 'Mezzo chilo' },
    ],
  },
  {
    id: 'A04',
    section: 'A',
    group: 'ascolto_1',
    type: 'choice',
    prompt: 'A che ora mangiano la pizza?',
    options: [
      { id: 'A', label: 'A', text: 'Alle dodici e mezza' },
      { id: 'B', label: 'B', text: 'Alle undici' },
      { id: 'C', label: 'C', text: 'Alle tre' },
    ],
  },
  {
    id: 'A05',
    section: 'A',
    group: 'ascolto_1',
    type: 'choice',
    prompt: 'Che cosa deve fare la sorella nel pomeriggio?',
    options: [
      { id: 'A', label: 'A', text: 'Andare al cinema' },
      { id: 'B', label: 'B', text: 'Studiare' },
      { id: 'C', label: 'C', text: 'Lavorare' },
    ],
  },
  {
    id: 'A06',
    section: 'A',
    group: 'ascolto_2',
    type: 'choice',
    prompt: 'Dove vuole andare il cliente?',
    options: [
      { id: 'A', label: 'A', text: 'A Padova' },
      { id: 'B', label: 'B', text: 'A Venezia' },
      { id: 'C', label: 'C', text: 'A Bologna' },
    ],
  },
  {
    id: 'A07',
    section: 'A',
    group: 'ascolto_2',
    type: 'choice',
    prompt: 'Che tipo di biglietto compra?',
    options: [
      { id: 'A', label: 'A', text: 'Solo andata' },
      { id: 'B', label: 'B', text: 'Solo ritorno' },
      { id: 'C', label: 'C', text: 'Andata e ritorno' },
    ],
  },
  {
    id: 'A08',
    section: 'A',
    group: 'ascolto_2',
    type: 'choice',
    prompt: 'A che ora parte il treno?',
    options: [
      { id: 'A', label: 'A', text: '10:20' },
      { id: 'B', label: 'B', text: '10:40' },
      { id: 'C', label: 'C', text: '11:00' },
    ],
  },
  {
    id: 'A09',
    section: 'A',
    group: 'ascolto_2',
    type: 'choice',
    prompt: 'Da quale binario parte il treno?',
    options: [
      { id: 'A', label: 'A', text: 'Binario 2' },
      { id: 'B', label: 'B', text: 'Binario 4' },
      { id: 'C', label: 'C', text: 'Binario 8' },
    ],
  },
  {
    id: 'A10',
    section: 'A',
    group: 'ascolto_2',
    type: 'choice',
    prompt: 'Quanto costa il biglietto?',
    options: [
      { id: 'A', label: 'A', text: '10 euro' },
      { id: 'B', label: 'B', text: '20 euro' },
      { id: 'C', label: 'C', text: '12 euro' },
    ],
  },
  {
    id: 'A11',
    section: 'A',
    group: 'ascolto_3',
    type: 'choice',
    prompt: "Situazione 1: dov'è la biblioteca?",
    options: [
      { id: 'A', label: 'A', text: 'Vicino alla mensa' },
      { id: 'B', label: 'B', text: 'Dentro la stazione' },
      { id: 'C', label: 'C', text: 'Di fronte al cinema' },
    ],
  },
  {
    id: 'A12',
    section: 'A',
    group: 'ascolto_3',
    type: 'choice',
    prompt: 'Situazione 2: quanto costano insieme il cappuccino e il cornetto?',
    options: [
      { id: 'A', label: 'A', text: '1,50 €' },
      { id: 'B', label: 'B', text: '2,50 €' },
      { id: 'C', label: 'C', text: '3,00 €' },
    ],
  },
  {
    id: 'A13',
    section: 'A',
    group: 'ascolto_3',
    type: 'choice',
    prompt: "Situazione 3: perché l'uomo non va al cinema?",
    options: [
      { id: 'A', label: 'A', text: 'Deve lavorare' },
      { id: 'B', label: 'B', text: 'Non gli piace il cinema' },
      { id: 'C', label: 'C', text: 'Deve studiare' },
    ],
  },
  {
    id: 'A14',
    section: 'A',
    group: 'ascolto_3',
    type: 'boolean',
    prompt: 'Situazione 4: oggi la lezione è alle quattordici.',
    options: BOOL_OPTIONS,
  },
  {
    id: 'A15',
    section: 'A',
    group: 'ascolto_3',
    type: 'boolean',
    prompt: 'Situazione 5: oggi Luca ha mal di schiena.',
    options: BOOL_OPTIONS,
  },
  {
    id: 'A16',
    section: 'A',
    group: 'ascolto_3',
    type: 'boolean',
    prompt: 'Situazione 6: la ragazza cerca una camera da gennaio.',
    options: BOOL_OPTIONS,
  },
];

export const B1_PASSAGE = {
  title: 'La vita di Elena',
  instructions: 'Leggi il testo e scegli la risposta corretta.',
  text: "Mi chiamo Elena, ho ventidue anni e sono spagnola. Studio economia all'università di Padova e abito qui da tre mesi. Vivo in un appartamento vicino all'università con una studentessa italiana. Normalmente vado a lezione in bicicletta. Il martedì ho lezione dalle nove alle dodici. Nel tempo libero mi piace cucinare e uscire con gli amici. Sabato ho visitato Venezia e ho fatto molte foto. Domenica non sono uscita: brutto tempo e mal di testa!",
};

export const B2_NOTICES: NoticeBox[] = [
  {
    id: 'notice-mario',
    heading: 'FRUTTA E VERDURA DA MARIO',
    lines: [
      'Lunedì–sabato: 08:00–13:00 / 16:00–19:30',
      'Domenica: chiuso',
      'Mele: €2,00/kg · Pere: €3,00/kg · Pomodori: €2,50/kg',
    ],
  },
  {
    id: 'notice-luca',
    heading: 'MESSAGGIO DA LUCA',
    lines: [
      "Ciao Giulia! Martedì ci vediamo alle sei e mezza di sera davanti alla biblioteca? Studiamo un po' e poi andiamo a mangiare una pizza. Porta il tuo libro d'italiano, per favore. A presto!",
    ],
  },
  {
    id: 'notice-biblioteca',
    heading: 'BIBLIOTECA UNIVERSITARIA',
    lines: [
      'Lunedì–venerdì: 09:00–20:00. Sabato: 09:00–13:00. Domenica: chiuso. Per entrare è necessaria la tessera dello studente. Non è possibile mangiare in sala lettura.',
    ],
  },
];

export const B3_INSTRUCTIONS =
  "Abbina ogni persona all'annuncio più adatto. Usa ogni lettera al massimo una volta. Ci sono due annunci in più.";

export const B3_NOTICES: MatchNotice[] = [
  { id: 'A', text: 'Palestra Centro: aperta tutti i giorni dalle 7 alle 22. Corsi di sport per studenti.' },
  { id: 'B', text: "Affittasi camera singola vicino all'università. Disponibile da febbraio. 390 euro al mese." },
  { id: 'C', text: 'Cinema Europa: film italiano con sottotitoli, venerdì alle 21. Biglietti studenti: 5 euro.' },
  { id: 'D', text: 'Mercato in Piazza: frutta e verdura fresca, ogni mattina dalle 8 alle 13.' },
  { id: 'E', text: 'Corso di cucina: impariamo a preparare la pasta. Sabato dalle 15 alle 18.' },
  { id: 'F', text: 'Farmacia San Marco: aperta anche la domenica. Medicinali e prodotti per la salute.' },
  { id: 'G', text: 'Libreria Centrale: libri nuovi e usati. Lunedì–sabato, 9–19.' },
];

const B3_OPTIONS: ChoiceOption[] = B3_NOTICES.map((n) => ({
  id: n.id,
  label: n.id,
  text: `${n.id} — ${n.text}`,
}));

export const SECTION_B_ITEMS: ObjectiveItem[] = [
  {
    id: 'B01',
    section: 'B',
    group: 'B1',
    type: 'choice',
    prompt: 'Da quanto tempo Elena abita a Padova?',
    options: [
      { id: 'A', label: 'A', text: 'Da due settimane' },
      { id: 'B', label: 'B', text: 'Da tre mesi' },
      { id: 'C', label: 'C', text: 'Da un anno' },
    ],
  },
  {
    id: 'B02',
    section: 'B',
    group: 'B1',
    type: 'choice',
    prompt: 'Con chi abita Elena?',
    options: [
      { id: 'A', label: 'A', text: 'Con due amiche spagnole' },
      { id: 'B', label: 'B', text: 'Con sua sorella' },
      { id: 'C', label: 'C', text: 'Con una studentessa italiana' },
    ],
  },
  {
    id: 'B03',
    section: 'B',
    group: 'B1',
    type: 'choice',
    prompt: 'Come va normalmente a lezione?',
    options: [
      { id: 'A', label: 'A', text: 'A piedi' },
      { id: 'B', label: 'B', text: 'In autobus' },
      { id: 'C', label: 'C', text: 'In bicicletta' },
    ],
  },
  {
    id: 'B04',
    section: 'B',
    group: 'B1',
    type: 'choice',
    prompt: 'A che ora finisce la lezione del martedì?',
    options: [
      { id: 'A', label: 'A', text: 'Alle dodici' },
      { id: 'B', label: 'B', text: 'Alle nove' },
      { id: 'C', label: 'C', text: 'Alle due' },
    ],
  },
  {
    id: 'B05',
    section: 'B',
    group: 'B1',
    type: 'choice',
    prompt: 'Che cosa ha fatto sabato?',
    options: [
      { id: 'A', label: 'A', text: 'Ha studiato a casa' },
      { id: 'B', label: 'B', text: 'Ha visitato Venezia' },
      { id: 'C', label: 'C', text: 'Ha lavorato' },
    ],
  },
  {
    id: 'B06',
    section: 'B',
    group: 'B2',
    type: 'boolean',
    prompt: 'Il negozio di Mario è aperto la domenica mattina.',
    options: BOOL_OPTIONS,
  },
  {
    id: 'B07',
    section: 'B',
    group: 'B2',
    type: 'boolean',
    prompt: 'Mezzo chilo di mele costa un euro.',
    options: BOOL_OPTIONS,
  },
  {
    id: 'B08',
    section: 'B',
    group: 'B2',
    type: 'boolean',
    prompt: 'Luca propone un incontro alle 18:30.',
    options: BOOL_OPTIONS,
  },
  {
    id: 'B09',
    section: 'B',
    group: 'B2',
    type: 'boolean',
    prompt: "Giulia deve portare il suo libro d'italiano.",
    options: BOOL_OPTIONS,
  },
  {
    id: 'B10',
    section: 'B',
    group: 'B2',
    type: 'boolean',
    prompt: 'Il sabato la biblioteca è aperta fino alle venti.',
    options: BOOL_OPTIONS,
  },
  {
    id: 'B11',
    section: 'B',
    group: 'B3',
    type: 'match',
    prompt: 'Sara cerca una stanza per vivere a Padova da febbraio.',
    options: B3_OPTIONS,
  },
  {
    id: 'B12',
    section: 'B',
    group: 'B3',
    type: 'match',
    prompt: 'Marco vuole vedere un film in italiano venerdì sera.',
    options: B3_OPTIONS,
  },
  {
    id: 'B13',
    section: 'B',
    group: 'B3',
    type: 'match',
    prompt: 'Anna vuole comprare delle verdure fresche questa mattina.',
    options: B3_OPTIONS,
  },
  {
    id: 'B14',
    section: 'B',
    group: 'B3',
    type: 'match',
    prompt: 'Davide vuole imparare a fare la pasta.',
    options: B3_OPTIONS,
  },
  {
    id: 'B15',
    section: 'B',
    group: 'B3',
    type: 'match',
    prompt: 'Giulia ha mal di gola e cerca una farmacia aperta di domenica.',
    options: B3_OPTIONS,
  },
];

export const C2_PARAGRAPH: ClozeParagraph = {
  groupId: 'C2',
  title: "C2 — Una giornata all'università",
  instructions: 'Completa il testo con il presente indicativo dei verbi tra parentesi.',
  lines: [
    [
      { text: 'Mi chiamo Matteo e ' },
      { itemId: 'C07', cue: '(essere)' },
      { text: ' uno studente. Io ' },
      { itemId: 'C08', cue: '(avere)' },
      { text: " vent'anni. Ogni mattina " },
      { itemId: 'C09', cue: '(svegliarsi)' },
      { text: ' alle sette. Dopo colazione, io e Luca ' },
      { itemId: 'C10', cue: '(andare)' },
      { text: " all'università. Noi " },
      { itemId: 'C11', cue: '(studiare)' },
      { text: ' italiano. La nostra amica Sara ' },
      { itemId: 'C12', cue: '(finire)' },
      { text: ' le lezioni alle quattro. La sera i miei amici ' },
      { itemId: 'C13', cue: '(uscire)' },
      { text: ' spesso.' },
    ],
  ],
};

export const C4_PARAGRAPH: ClozeParagraph = {
  groupId: 'C4',
  title: 'C4 — Al mercato',
  instructions: 'Completa il dialogo con gli articoli, i possessivi o la forma corretta dei verbi.',
  lines: [
    [{ text: 'A: Ti ' }, { itemId: 'C19', cue: '(piacere)' }, { text: ' gli spaghetti?' }],
    [{ text: 'B: Sì, e mi ' }, { itemId: 'C20', cue: '(piacere)' }, { text: ' anche cucinare.' }],
    [{ text: 'A: Compriamo ' }, { itemId: 'C21', cue: '(articolo partitivo)' }, { text: ' spinaci?' }],
    [
      { text: 'B: Sì! E dobbiamo comprare la torta per la festa di Marco. È il ' },
      { itemId: 'C22', cue: '(possessivo di lui)' },
      { text: ' compleanno.' },
    ],
    [{ text: 'A: ' }, { itemId: 'C23', cue: '(Quanto / Quanta / Quanti / Quante)' }, { text: ' mele prendiamo?' }],
    [{ text: 'B: Sei. Le mele costano poco e sono molto ' }, { itemId: 'C24', cue: '(buono)' }, { text: '.' }],
  ],
};

export const SECTION_C_ITEMS: ObjectiveItem[] = [
  // C1 — Articoli e accordo (6)
  { id: 'C01', section: 'C', group: 'C1', type: 'fill', prompt: 'Articolo determinativo: ___ studente' },
  { id: 'C02', section: 'C', group: 'C1', type: 'fill', prompt: 'Articolo determinativo: ___ amiche' },
  { id: 'C03', section: 'C', group: 'C1', type: 'fill', prompt: 'Articolo indeterminativo: ___ zaino' },
  { id: 'C04', section: 'C', group: 'C1', type: 'fill', prompt: 'Articolo indeterminativo: ___ università' },
  { id: 'C05', section: 'C', group: 'C1', type: 'fill', prompt: 'Scrivi al plurale: la città italiana' },
  { id: 'C06', section: 'C', group: 'C1', type: 'fill', prompt: 'Scrivi al plurale: il ragazzo francese' },
  // C2 — Una giornata all'università (7)
  { id: 'C07', section: 'C', group: 'C2', type: 'fill', prompt: 'Mi chiamo Matteo e ___ (essere) uno studente.', ariaContext: 'C07: Mi chiamo Matteo e [essere] uno studente' },
  { id: 'C08', section: 'C', group: 'C2', type: 'fill', prompt: "Io ___ (avere) vent'anni.", ariaContext: "C08: Io [avere] vent'anni" },
  { id: 'C09', section: 'C', group: 'C2', type: 'fill', prompt: 'Ogni mattina ___ (svegliarsi) alle sette.', ariaContext: 'C09: Ogni mattina [svegliarsi] alle sette' },
  { id: 'C10', section: 'C', group: 'C2', type: 'fill', prompt: "Dopo colazione, io e Luca ___ (andare) all'università.", ariaContext: "C10: io e Luca [andare] all'università" },
  { id: 'C11', section: 'C', group: 'C2', type: 'fill', prompt: 'Noi ___ (studiare) italiano.', ariaContext: 'C11: Noi [studiare] italiano' },
  { id: 'C12', section: 'C', group: 'C2', type: 'fill', prompt: 'La nostra amica Sara ___ (finire) le lezioni alle quattro.', ariaContext: 'C12: La nostra amica Sara [finire] le lezioni' },
  { id: 'C13', section: 'C', group: 'C2', type: 'fill', prompt: 'La sera i miei amici ___ (uscire) spesso.', ariaContext: 'C13: i miei amici [uscire] spesso' },
  // C3 — Programmi e preposizioni (5)
  { id: 'C14', section: 'C', group: 'C3', type: 'fill', prompt: 'Ragazzi, ___ (volere, voi) venire con noi?' },
  { id: 'C15', section: 'C', group: 'C3', type: 'fill', prompt: 'Mi dispiace, non ___ (potere, io) uscire.' },
  { id: 'C16', section: 'C', group: 'C3', type: 'fill', prompt: 'Tu ___ (venire) al cinema stasera?' },
  { id: 'C17', section: 'C', group: 'C3', type: 'fill', prompt: 'La lezione comincia ___ nove.' },
  { id: 'C18', section: 'C', group: 'C3', type: 'fill', prompt: 'Domani andiamo ___ supermercato. (preposizione a + articolo)' },
  // C4 — Al mercato (6)
  { id: 'C19', section: 'C', group: 'C4', type: 'fill', prompt: 'Ti ___ (piacere) gli spaghetti?', ariaContext: 'C19: Ti [piacere] gli spaghetti?' },
  { id: 'C20', section: 'C', group: 'C4', type: 'fill', prompt: 'Sì, e mi ___ (piacere) anche cucinare.', ariaContext: 'C20: mi [piacere] anche cucinare' },
  { id: 'C21', section: 'C', group: 'C4', type: 'fill', prompt: 'Compriamo ___ (articolo partitivo) spinaci?', ariaContext: 'C21: Compriamo [articolo partitivo] spinaci?' },
  { id: 'C22', section: 'C', group: 'C4', type: 'fill', prompt: 'È il ___ (possessivo di lui) compleanno.', ariaContext: 'C22: È il [possessivo di lui] compleanno' },
  { id: 'C23', section: 'C', group: 'C4', type: 'fill', prompt: '___ (Quanto / Quanta / Quanti / Quante) mele prendiamo?', ariaContext: 'C23: [Quanto/Quanta/Quanti/Quante] mele prendiamo?' },
  { id: 'C24', section: 'C', group: 'C4', type: 'fill', prompt: 'Le mele costano poco e sono molto ___ (buono).', ariaContext: 'C24: sono molto [buono]' },
  // C5 — La città, il ristorante e la salute (3)
  {
    id: 'C25',
    section: 'C',
    group: 'C5',
    type: 'choice',
    prompt: 'In questa piazza ___ due bar.',
    options: [
      { id: 'ce', label: 'A', text: "c'è" },
      { id: 'ci_sono', label: 'B', text: 'ci sono' },
      { id: 'e', label: 'C', text: 'è' },
    ],
  },
  {
    id: 'C26',
    section: 'C',
    group: 'C5',
    type: 'choice',
    prompt: 'Prendo il caffè e ___ bevo senza zucchero.',
    options: [
      { id: 'lo', label: 'A', text: 'lo' },
      { id: 'la', label: 'B', text: 'la' },
      { id: 'le', label: 'C', text: 'le' },
    ],
  },
  {
    id: 'C27',
    section: 'C',
    group: 'C5',
    type: 'fill',
    prompt: 'Hai mal di gola? Non ___ (fumare, imperativo negativo tu)!',
  },
  // C6 — Ieri e oggi (3)
  { id: 'C28', section: 'C', group: 'C6', type: 'fill', prompt: 'Ieri noi ___ (mangiare, passato prossimo) al ristorante.' },
  { id: 'C29', section: 'C', group: 'C6', type: 'fill', prompt: 'Ieri Sara ___ (fare, passato prossimo) una torta.' },
  { id: 'C30', section: 'C', group: 'C6', type: 'fill', prompt: 'In questo momento Marco ___ (leggere, stare + gerundio) un libro.' },
];

export const D2_WORD_BANK = [
  'panetteria',
  'ombrello',
  'dentista',
  'bicicletta',
  'nonno',
  'farmacia',
  'stazione',
];

const D2_OPTIONS: ChoiceOption[] = D2_WORD_BANK.map((w) => ({
  id: w,
  label: w,
  text: w,
}));

export const D2_PARAGRAPH: ClozeParagraph = {
  groupId: 'D2',
  title: 'D2 — Completa il testo con le parole del riquadro',
  instructions: 'Usa ogni parola al massimo una volta. Ci sono due parole in più.',
  lines: [
    [
      { text: "Oggi piove, quindi prendo l'" },
      { itemId: 'D06' },
      { text: '. Prima vado in ' },
      { itemId: 'D07' },
      { text: ' a comprare il pane. Poi vado dal ' },
      { itemId: 'D08' },
      { text: ' perché ho mal di denti. Nel pomeriggio visito il padre di mia madre, cioè mio ' },
      { itemId: 'D09' },
      { text: ". Domani, se c'è il sole, vado all'università in " },
      { itemId: 'D10' },
      { text: '.' },
    ],
  ],
};

export const SECTION_D_ITEMS: ObjectiveItem[] = [
  {
    id: 'D01',
    section: 'D',
    group: 'D1',
    type: 'choice',
    prompt: '«Buongiorno, come sta?» — «___»',
    options: [
      { id: 'A', label: 'A', text: 'Molto bene, grazie. E Lei?' },
      { id: 'B', label: 'B', text: "Ho vent'anni." },
      { id: 'C', label: 'C', text: 'Sono le nove.' },
    ],
  },
  {
    id: 'D02',
    section: 'D',
    group: 'D1',
    type: 'choice',
    prompt: "«Scusi, dov'è la stazione?» — «___»",
    options: [
      { id: 'A', label: 'A', text: 'Costa cinque euro.' },
      { id: 'B', label: 'B', text: 'Vada dritto, poi giri a destra.' },
      { id: 'C', label: 'C', text: "Una bottiglia d'acqua." },
    ],
  },
  {
    id: 'D03',
    section: 'D',
    group: 'D1',
    type: 'choice',
    prompt: '«Vuoi venire a cena con noi?» — «___»',
    options: [
      { id: 'A', label: 'A', text: 'Sono tedesco.' },
      { id: 'B', label: 'B', text: 'Due chili, grazie.' },
      { id: 'C', label: 'C', text: 'Volentieri! A che ora?' },
    ],
  },
  {
    id: 'D04',
    section: 'D',
    group: 'D1',
    type: 'choice',
    prompt: '«Abbiamo finito di mangiare.» — «___»',
    options: [
      { id: 'A', label: 'A', text: 'Il conto, per favore.' },
      { id: 'B', label: 'B', text: 'Un biglietto, per favore.' },
      { id: 'C', label: 'C', text: "Dov'è la fermata?" },
    ],
  },
  {
    id: 'D05',
    section: 'D',
    group: 'D1',
    type: 'choice',
    prompt: '«È il mio compleanno!» — «___»',
    options: [
      { id: 'A', label: 'A', text: 'Buon viaggio!' },
      { id: 'B', label: 'B', text: 'Tanti auguri!' },
      { id: 'C', label: 'C', text: 'Buon appetito!' },
    ],
  },
  { id: 'D06', section: 'D', group: 'D2', type: 'match', prompt: "Oggi piove, quindi prendo l'___.", options: D2_OPTIONS, ariaContext: "D06: prendo l'[parola]" },
  { id: 'D07', section: 'D', group: 'D2', type: 'match', prompt: 'Prima vado in ___ a comprare il pane.', options: D2_OPTIONS, ariaContext: 'D07: vado in [parola] a comprare il pane' },
  { id: 'D08', section: 'D', group: 'D2', type: 'match', prompt: 'Poi vado dal ___ perché ho mal di denti.', options: D2_OPTIONS, ariaContext: 'D08: vado dal [parola] perché ho mal di denti' },
  { id: 'D09', section: 'D', group: 'D2', type: 'match', prompt: 'Nel pomeriggio visito il padre di mia madre, cioè mio ___.', options: D2_OPTIONS, ariaContext: 'D09: cioè mio [parola]' },
  { id: 'D10', section: 'D', group: 'D2', type: 'match', prompt: "Domani, se c'è il sole, vado all'università in ___.", options: D2_OPTIONS, ariaContext: "D10: vado all'università in [parola]" },
];

export const ALL_MAIN_OBJECTIVE_ITEMS: ObjectiveItem[] = [
  ...SECTION_A_ITEMS,
  ...SECTION_B_ITEMS,
  ...SECTION_C_ITEMS,
  ...SECTION_D_ITEMS,
];

export const WRITING_TASKS: WritingTask[] = [
  {
    id: 'E1',
    title: "E1 — Descrivi l'immagine (20–40 parole)",
    instructions:
      "Guarda l'immagine e descrivi la situazione. Scrivi dove sono le persone, che cosa fanno e che cosa c'è sul tavolo. Scrivi 20–40 parole.",
    minWords: 20,
    maxWords: 40,
    hasImage: true,
    altTaskPrompt:
      'Alternativa accessibile (senza immagine): immagina due amici o studenti seduti al tavolo di un bar all’aperto. Scrivi dove sono, che cosa fa ciascuna persona (per esempio leggere, usare il telefono, parlare) e che cosa ordinano o hanno sul tavolo. Scrivi 20–40 parole.',
  },
  {
    id: 'E2',
    title: 'E2 — Un messaggio a un amico (15–30 parole)',
    instructions:
      "Scrivi un messaggio a un amico italiano. Invitalo a mangiare una pizza, indica il giorno, l'ora e il luogo dell'incontro. Scrivi 15–30 parole.",
    minWords: 15,
    maxWords: 30,
    hasImage: false,
  },
];

export const WRITING_RUBRIC_CRITERIA: Record<'E1' | 'E2', WritingRubricCriterion[]> = {
  E1: [
    {
      id: 'completion',
      label: 'Task completion (E1)',
      maxPoints: 4,
      description: 'Setting (1 pt), people & actions (up to 2 pts), table contents (1 pt).',
    },
    {
      id: 'grammar',
      label: 'Grammar',
      maxPoints: 3,
      description: '3 = mostly accurate A1 forms; 2 = several errors but clear; 1 = frequent errors affecting meaning; 0 = no interpretable Italian.',
    },
    {
      id: 'vocabulary',
      label: 'Vocabulary',
      maxPoints: 2,
      description: '2 = suitable and understandable; 1 = limited or some wrong choices; 0 = cannot convey relevant information.',
    },
    {
      id: 'coherence',
      label: 'Coherence and orthography',
      maxPoints: 1,
      description: '1 = understandable sequence, reasonable spelling and length; 0 = substantially incomplete/disorganized or unintelligible.',
    },
  ],
  E2: [
    {
      id: 'completion',
      label: 'Task completion (E2)',
      maxPoints: 4,
      description: 'Invitation (1 pt), day (1 pt), time (1 pt), meeting place (1 pt).',
    },
    {
      id: 'grammar',
      label: 'Grammar',
      maxPoints: 3,
      description: '3 = mostly accurate A1 forms; 2 = several errors but clear; 1 = frequent errors affecting meaning; 0 = no interpretable Italian.',
    },
    {
      id: 'vocabulary',
      label: 'Vocabulary',
      maxPoints: 2,
      description: '2 = suitable and understandable; 1 = limited or some wrong choices; 0 = cannot convey relevant information.',
    },
    {
      id: 'coherence',
      label: 'Coherence and orthography',
      maxPoints: 1,
      description: '1 = understandable sequence, reasonable spelling and length; 0 = substantially incomplete/disorganized or unintelligible.',
    },
  ],
};

export const UNIT7_ITEMS: ObjectiveItem[] = [
  { id: 'X01', section: 'X', group: 'U7', type: 'fill', prompt: 'Ieri Anna ___ (andare, passato prossimo) a Verona.' },
  { id: 'X02', section: 'X', group: 'U7', type: 'fill', prompt: 'Marco e Luca ___ (alzarsi, passato prossimo) presto.' },
  { id: 'X03', section: 'X', group: 'U7', type: 'fill', prompt: 'Noi non ___ (vedere, passato prossimo) il film.' },
  { id: 'X04', section: 'X', group: 'U7', type: 'fill', prompt: 'Possessivo di io: Queste sono le ___ chiavi.' },
  { id: 'X05', section: 'X', group: 'U7', type: 'fill', prompt: 'Possessivo di tu: Dove sono i ___ libri?' },
  { id: 'X06', section: 'X', group: 'U7', type: 'fill', prompt: 'Possessivo di noi: Questa è la ___ casa.' },
  { id: 'X07', section: 'X', group: 'U7', type: 'fill', prompt: 'Possessivo di voi: Dove sono le ___ borse?' },
  { id: 'X08', section: 'X', group: 'U7', type: 'fill', prompt: 'Possessivo di loro: Questi sono i ___ biglietti.' },
  {
    id: 'X09',
    section: 'X',
    group: 'U7',
    type: 'choice',
    prompt: 'Compro le mele e ___ mangio.',
    options: [
      { id: 'li', label: 'A', text: 'li' },
      { id: 'la', label: 'B', text: 'la' },
      { id: 'le', label: 'C', text: 'le' },
    ],
  },
  {
    id: 'X10',
    section: 'X',
    group: 'U7',
    type: 'choice',
    prompt: 'Non sono ___ stato in Sicilia.',
    options: [
      { id: 'gia', label: 'A', text: 'già' },
      { id: 'mai', label: 'B', text: 'mai' },
      { id: 'sempre', label: 'C', text: 'sempre' },
    ],
  },
  {
    id: 'X11',
    section: 'X',
    group: 'U7',
    type: 'choice',
    prompt: 'In quale stanza dormi?',
    options: [
      { id: 'cucina', label: 'A', text: 'in cucina' },
      { id: 'camera', label: 'B', text: 'in camera da letto' },
      { id: 'bagno', label: 'C', text: 'in bagno' },
    ],
  },
  {
    id: 'X12',
    section: 'X',
    group: 'U7',
    type: 'choice',
    prompt: 'Ho comprato due libri. ___ leggo domani.',
    options: [
      { id: 'Li', label: 'A', text: 'Li' },
      { id: 'Le', label: 'B', text: 'Le' },
      { id: 'Lo', label: 'C', text: 'Lo' },
    ],
  },
];

export const GAP_DRILL_ITEMS: GapDrillItem[] = [
  { id: 'G01', promptBefore: 'Voi ', promptAfter: " (prendere) l'autobus ogni giorno.", acceptedAnswers: ['prendete'], displayAnswer: 'prendete' },
  { id: 'G02', promptBefore: 'Loro ', promptAfter: ' (dormire) otto ore.', acceptedAnswers: ['dormono'], displayAnswer: 'dormono' },
  { id: 'G03', promptBefore: 'Voi ', promptAfter: ' (fare) sport?', acceptedAnswers: ['fate'], displayAnswer: 'fate' },
  { id: 'G04', promptBefore: 'Io ', promptAfter: ' (dovere) studiare.', acceptedAnswers: ['devo'], displayAnswer: 'devo' },
  { id: 'G05', promptBefore: 'Vado a Roma ', promptAfter: ' treno.', acceptedAnswers: ['in'], displayAnswer: 'in' },
  { id: 'G06', promptBefore: '', promptAfter: ' libro qui è mio. (questo/quello)', acceptedAnswers: ['questo'], displayAnswer: 'Questo' },
  { id: 'G07', promptBefore: 'Guarda ', promptAfter: ' zaino laggiù! (questo/quello, accordo)', acceptedAnswers: ['quello'], displayAnswer: 'quello' },
  { id: 'G08', promptBefore: 'La stazione ', promptAfter: " vicino al centro. (è/c'è)", acceptedAnswers: ['è'], displayAnswer: 'è' },
  { id: 'G09', promptBefore: 'La pasta è molto ', promptAfter: '. (buono/bene, accordo)', acceptedAnswers: ['buona'], displayAnswer: 'buona' },
  { id: 'G10', promptBefore: 'Parli italiano molto ', promptAfter: '. (buono/bene)', acceptedAnswers: ['bene'], displayAnswer: 'bene' },
  { id: 'G11', promptBefore: 'Marco, ', promptAfter: ' (bere, imperativo tu) molta acqua!', acceptedAnswers: ['bevi'], displayAnswer: 'bevi' },
  { id: 'G12', promptBefore: 'Ragazzi, ', promptAfter: ' (girare, imperativo voi) a destra!', acceptedAnswers: ['girate'], displayAnswer: 'girate' },
  { id: 'G13', promptBefore: '', promptAfter: ' (andare, imperativo noi) al cinema!', acceptedAnswers: ['andiamo'], displayAnswer: 'andiamo' },
  { id: 'G14', promptBefore: 'È il libro ', promptAfter: ' studente. (di + articolo)', acceptedAnswers: ['dello'], displayAnswer: 'dello' },
  { id: 'G15', promptBefore: 'Vorrei ', promptAfter: ' acqua. (articolo partitivo)', acceptedAnswers: ["dell'"], displayAnswer: "dell'" },
  { id: 'G16', promptBefore: 'Lavoro qui ', promptAfter: ' due mesi.', acceptedAnswers: ['da'], displayAnswer: 'da' },
  { id: 'G17', promptBefore: "Quanto fa caldo! Oggi c'è ", promptAfter: '. (il sole/la neve)', acceptedAnswers: ['il sole'], displayAnswer: 'il sole' },
  { id: 'G18', promptBefore: 'Sono le otto meno un quarto. (scrivi HH:MM) ', promptAfter: '', acceptedAnswers: ['07:45'], displayAnswer: '07:45' },
  { id: 'G19', promptBefore: 'Il padre di mio padre è mio ', promptAfter: '.', acceptedAnswers: ['nonno'], displayAnswer: 'nonno' },
  { id: 'G20', promptBefore: 'Vai spesso in palestra? — Sì, ci vado ', promptAfter: ' giorno. (ogni/mai)', acceptedAnswers: ['ogni'], displayAnswer: 'ogni' },
];

export const ORAL_TASKS: OralTask[] = [
  {
    id: 'O1',
    title: 'Prova O1 — Presentazione personale',
    durationHint: '1–2 min',
    prompt: 'Come ti chiami? Di dove sei? Quanti anni hai? Che cosa studi? Dove abiti?',
  },
  {
    id: 'O2',
    title: 'Prova O2 — Routine e tempo libero',
    durationHint: '1–2 min',
    prompt: 'A che ora ti svegli? Che cosa fai normalmente la mattina? Che cosa ti piace fare nel tempo libero?',
  },
  {
    id: 'O3',
    title: "Prova O3 — Descrizione dell'immagine",
    durationHint: '1–2 min',
    prompt: "Descrivi l'immagine. Dove sono le persone? Che cosa fanno?",
    hasImage: true,
  },
  {
    id: 'O4',
    title: 'Prova O4 — Gioco di ruolo al bar',
    durationHint: '1–2 min',
    prompt: 'Sei al bar. Ordina da mangiare e da bere, chiedi il prezzo e saluta.',
    partnerCue: 'Certo. Altro? Sono quattro euro.',
  },
  {
    id: 'O5',
    title: 'Prova O5 — Passato recente e invito',
    durationHint: '1–2 min',
    prompt: 'Che cosa hai fatto ieri? Invita un amico a fare qualcosa domani. Proponi un orario e un luogo.',
  },
];

export const ORAL_RUBRIC_CRITERIA = [
  { id: 'fulfillment' as const, label: 'Task fulfillment', maxPoints: 4, description: 'Addresses all parts of the prompts clearly at A1 level.' },
  { id: 'intelligibility' as const, label: 'Intelligibility & pronunciation', maxPoints: 2, description: 'Comprehensible pronunciation, stress and pacing (requires human/partner evaluation).' },
  { id: 'grammar' as const, label: 'Grammar', maxPoints: 2, description: 'Appropriate control of core A1 structures (presente, passato prossimo, agreement).' },
  { id: 'vocabulary' as const, label: 'Vocabulary', maxPoints: 2, description: 'Adequate everyday A1 vocabulary for introductions, routine, café and invitations.' },
];
