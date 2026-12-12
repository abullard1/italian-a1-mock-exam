import test from 'node:test';
import assert from 'node:assert/strict';

import {
  ALL_MAIN_OBJECTIVE_ITEMS,
  GAP_DRILL_ITEMS,
  ORAL_TASKS,
  SECTION_A_ITEMS,
  SECTION_B_ITEMS,
  SECTION_C_ITEMS,
  SECTION_D_ITEMS,
  UNIT7_ITEMS,
  WRITING_TASKS,
} from '../src/data/exam-content.ts';
import { ANSWER_KEY } from '../src/data/answer-key.ts';
import { countWords, normalizeTextAnswer } from '../src/engine/normalize.ts';
import {
  checkGapDrillItem,
  evaluateOralRubric,
  formatScore,
  gradeMainExam,
  gradeObjectiveItem,
  gradeUnit7,
  validateExamBankIntegrity,
} from '../src/engine/scoring.ts';
import { buildJsonReport, buildPlainTextReport } from '../src/engine/report.ts';
import { createInitialState } from '../src/engine/storage.ts';

function buildAllCorrectMainAnswers() {
  const answers = {};
  for (const item of ALL_MAIN_OBJECTIVE_ITEMS) {
    const key = ANSWER_KEY[item.id];
    answers[item.id] = item.type === 'fill' ? key.acceptedAnswers[0] : key.correctOptionId;
  }
  return answers;
}

test('Exam bank counts, uniqueness, and key reachability', () => {
  const integrity = validateExamBankIntegrity();
  assert.equal(integrity.ok, true, `Integrity errors: ${integrity.errors.join('; ')}`);
  assert.equal(SECTION_A_ITEMS.length, 16);
  assert.equal(SECTION_B_ITEMS.length, 15);
  assert.equal(SECTION_C_ITEMS.length, 30);
  assert.equal(SECTION_D_ITEMS.length, 10);
  assert.equal(ALL_MAIN_OBJECTIVE_ITEMS.length, 71);
  assert.equal(WRITING_TASKS.length, 2);
  assert.equal(UNIT7_ITEMS.length, 12);
  assert.equal(GAP_DRILL_ITEMS.length, 20);
  assert.equal(ORAL_TASKS.length, 5);
});

test('Exact objective and writing arithmetic', () => {
  const empty = createInitialState();
  const zeroRes = gradeMainExam(empty);
  assert.equal(zeroRes.objectivePoints, 0);
  assert.equal(zeroRes.provisionalTotal, 0);
  assert.equal(zeroRes.completeTotal, null);
  assert.equal(zeroRes.writing.E1.status, 'pending');
  assert.equal(zeroRes.writing.E1.isBlank, true);

  // A16 alone = 1/16 * 20 = 1.25 exactly
  const onlyA16 = createInitialState();
  onlyA16.answers.A16 = 'vero';
  const resA16 = gradeMainExam(onlyA16);
  assert.equal(resA16.sections.A.rawPoints, 1.25);
  assert.equal(resA16.objectivePoints, 1.25);
  assert.equal(formatScore(resA16.objectivePoints), '1.3');

  // One B item alone = 20/15 full precision
  const onlyB01 = createInitialState();
  onlyB01.answers.B01 = 'B';
  const resB01 = gradeMainExam(onlyB01);
  assert.equal(resB01.sections.B.rawPoints, 20 / 15);
  assert.equal(resB01.objectivePoints, 20 / 15);
  assert.equal(formatScore(resB01.objectivePoints), '1.3');

  // All correct objective = 80 exactly
  const allCorrect = createInitialState();
  allCorrect.answers = buildAllCorrectMainAnswers();
  const resObj = gradeMainExam(allCorrect);
  assert.equal(resObj.sections.A.rawPoints, 20);
  assert.equal(resObj.sections.B.rawPoints, 20);
  assert.equal(resObj.sections.C.rawPoints, 30);
  assert.equal(resObj.sections.D.rawPoints, 10);
  assert.equal(resObj.objectivePoints, 80);
  assert.equal(resObj.completeTotal, null); // writing still pending

  // All correct + writing 10+10 = 100 exactly
  allCorrect.writing.E1 = 'Due persone sono al bar all aperto e bevono caffe con un cornetto.';
  allCorrect.writing.E2 = 'Ciao Marco, vieni a mangiare una pizza sabato alle sette davanti alla stazione?';
  allCorrect.writingRubric.E1 = { completion: 4, grammar: 3, vocabulary: 2, coherence: 1, notes: 'Ottimo' };
  allCorrect.writingRubric.E2 = { completion: 4, grammar: 3, vocabulary: 2, coherence: 1, notes: 'Ottimo' };
  const resFull = gradeMainExam(allCorrect);
  assert.equal(resFull.completeTotal, 100);
  assert.equal(resFull.meetsReadinessTarget, true);

  // Zero-scored writing is explicitly distinguished from skipped/pending writing
  const zeroWriting = createInitialState();
  zeroWriting.answers = buildAllCorrectMainAnswers();
  zeroWriting.writingRubric.E1 = { completion: 0, grammar: 0, vocabulary: 0, coherence: 0, notes: '' };
  const resPartial = gradeMainExam(zeroWriting);
  assert.equal(resPartial.writing.E1.status, 'graded');
  assert.equal(resPartial.writing.E1.score, 0);
  assert.equal(resPartial.writing.E2.status, 'pending');
  assert.equal(resPartial.completeTotal, null);

  // Unit 7 and Oral scores never alter main score
  allCorrect.unit7.answers = { X01: 'è andata', X02: 'si sono alzati' };
  allCorrect.oral.rubric = { fulfillment: 4, intelligibility: 2, grammar: 2, vocabulary: 2, notes: '' };
  const resAfterBonus = gradeMainExam(allCorrect);
  assert.equal(resAfterBonus.completeTotal, 100);
  assert.equal(gradeUnit7(allCorrect.unit7.answers).correctCount, 2);
  assert.equal(evaluateOralRubric(allCorrect.oral.rubric).score, 10);
});

test('Text normalization rules: apostrophes, whitespace, punctuation, case, strict accents', () => {
  // Curly apostrophes & whitespace around apostrophe
  assert.equal(normalizeTextAnswer('un’'), "un'");
  assert.equal(normalizeTextAnswer("  un ' "), "un'");
  assert.equal(normalizeTextAnswer('dell’ '), "dell'");
  assert.equal(normalizeTextAnswer('UN’'), "un'");

  // Trailing punctuation stripped, trailing apostrophe preserved
  assert.equal(normalizeTextAnswer('le città italiane.'), 'le città italiane');
  assert.equal(normalizeTextAnswer('fumare!'), 'fumare');
  assert.equal(normalizeTextAnswer("un'"), "un'");

  // Unicode NFD -> NFC equivalence for accented chars
  assert.equal(normalizeTextAnswer('le citta\u0300 italiane'), 'le città italiane');

  // Strict accent and spelling preservation
  assert.notEqual(normalizeTextAnswer('e andata'), normalizeTextAnswer('è andata'));
  assert.notEqual(normalizeTextAnswer('e'), normalizeTextAnswer('è'));
  assert.notEqual(normalizeTextAnswer('si'), normalizeTextAnswer('sì'));
  assert.notEqual(normalizeTextAnswer('a'), normalizeTextAnswer('ha'));

  // Item-level grading verification
  const c04 = SECTION_C_ITEMS.find((i) => i.id === 'C04');
  assert.equal(gradeObjectiveItem(c04, 'un’').isCorrect, true);
  assert.equal(gradeObjectiveItem(c04, "un '").isCorrect, true);
  assert.equal(gradeObjectiveItem(c04, 'una').isCorrect, false);

  const c05 = SECTION_C_ITEMS.find((i) => i.id === 'C05');
  assert.equal(gradeObjectiveItem(c05, '  Le   Città Italiane. ').isCorrect, true);
  assert.equal(gradeObjectiveItem(c05, 'le citta italiane').isCorrect, false);

  const x01 = UNIT7_ITEMS.find((i) => i.id === 'X01');
  assert.equal(gradeObjectiveItem(x01, 'è andata').isCorrect, true);
  assert.equal(gradeObjectiveItem(x01, 'È andata.').isCorrect, true);
  assert.equal(gradeObjectiveItem(x01, 'e andata').isCorrect, false);

  const g08 = GAP_DRILL_ITEMS.find((i) => i.id === 'G08');
  assert.equal(checkGapDrillItem(g08, 'è'), true);
  assert.equal(checkGapDrillItem(g08, 'e'), false);

  const g15 = GAP_DRILL_ITEMS.find((i) => i.id === 'G15');
  assert.equal(checkGapDrillItem(g15, 'dell’'), true);
  assert.equal(checkGapDrillItem(g15, "dell '"), true);

  // Word counter treats contractions as one word
  assert.equal(countWords("All'università d'italiano ci sono due persone."), 6);
  assert.equal(countWords('   '), 0);
});

test('Report export JSON and TXT include all required fields', () => {
  const state = createInitialState();
  state.status = 'submitted';
  state.startedAt = Date.now() - 60000;
  state.submittedAt = Date.now();
  state.submissionReason = 'manual';
  state.answers = buildAllCorrectMainAnswers();
  state.answers.C01 = 'il'; // intentional error
  state.answers.A01 = '';   // intentional blank
  state.writing.E1 = 'Due studenti sono al bar. La ragazza legge un libro e il ragazzo usa il telefono. Sul tavolo ci sono due tazze e un cornetto.';
  state.writing.E2 = 'Ciao Marco! Vuoi mangiare una pizza sabato alle 19 davanti alla stazione?';

  const json = buildJsonReport(state);
  assert.equal(json.objectiveItems.length, 71);
  assert.equal(json.errors.length, 2);
  assert.ok(json.errors.some((e) => e.id === 'C01' && !e.isBlank));
  assert.ok(json.errors.some((e) => e.id === 'A01' && e.isBlank));
  assert.equal(json.writingResponses.E1.text, state.writing.E1);
  assert.equal(json.writingResponses.E2.text, state.writing.E2);

  const txt = buildPlainTextReport(state);
  assert.match(txt, /\[C01\] \(INCORRECT\)/);
  assert.match(txt, /\[A01\] \(UNANSWERED\)/);
  assert.match(txt, /Due studenti sono al bar/);
  assert.match(txt, /Ciao Marco! Vuoi mangiare una pizza/);
});
