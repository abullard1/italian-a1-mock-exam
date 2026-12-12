import {
  ALL_MAIN_OBJECTIVE_ITEMS,
  SECTION_A_ITEMS,
  SECTION_B_ITEMS,
  SECTION_C_ITEMS,
  SECTION_D_ITEMS,
  UNIT7_ITEMS,
  WRITING_RUBRIC_CRITERIA,
  ORAL_RUBRIC_CRITERIA,
} from '../data/exam-content.ts';
import { ANSWER_KEY } from '../data/answer-key.ts';
import type {
  ExamAttemptState,
  GapDrillItem,
  ObjectiveItem,
  OralRubricScores,
  WritingRubricScores,
} from '../types.ts';
import { countWords, normalizeTextAnswer } from './normalize.ts';

export interface ItemGradeResult {
  id: string;
  section: ObjectiveItem['section'];
  group: string;
  prompt: string;
  candidateRaw: string;
  candidateDisplay: string;
  correctDisplay: string;
  isBlank: boolean;
  isCorrect: boolean;
  feedback: string;
  unitTags: string[];
}

export interface SectionScoreSummary {
  section: 'A' | 'B' | 'C' | 'D';
  correctCount: number;
  totalItems: number;
  answeredCount: number;
  unansweredCount: number;
  rawPoints: number; // Full floating-point precision
  maxPoints: number;
  percentage: number; // 0..100 full precision
}

export interface WritingTaskScoreSummary {
  id: 'E1' | 'E2';
  text: string;
  wordCount: number;
  isBlank: boolean;
  status: 'pending' | 'graded';
  score: number | null; // 0..10 integer when graded, null when pending
  maxPoints: 10;
  rubric: WritingRubricScores;
}

export interface MainExamScoreSummary {
  sections: {
    A: SectionScoreSummary;
    B: SectionScoreSummary;
    C: SectionScoreSummary;
    D: SectionScoreSummary;
  };
  items: ItemGradeResult[];
  objectivePoints: number; // Full precision / 80
  objectiveMax: 80;
  objectivePercentage: number;
  writing: {
    E1: WritingTaskScoreSummary;
    E2: WritingTaskScoreSummary;
    gradedPoints: number;
    maxPoints: 20;
    allGraded: boolean;
    anyGraded: boolean;
  };
  provisionalTotal: number; // objectivePoints + any graded writing points
  completeTotal: number | null; // non-null only when both E1 and E2 are graded
  completePercentage: number | null;
  readinessTarget: 80;
  meetsReadinessTarget: boolean | null; // null until writing graded, or check objective alone separately
}

export interface Unit7ScoreSummary {
  items: ItemGradeResult[];
  correctCount: number;
  totalItems: 12;
  answeredCount: number;
  unansweredCount: number;
  percentage: number;
}

export interface OralScoreSummary {
  status: 'pending' | 'graded';
  score: number | null;
  maxPoints: 10;
  rubric: OralRubricScores;
}

export function formatScore(value: number): string {
  // Round displayed totals to one decimal max; omit .0 for exact integers
  const rounded = Math.round((value + Number.EPSILON) * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

export function formatPercent(value: number): string {
  const rounded = Math.round((value + Number.EPSILON) * 10) / 10;
  return `${Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1)}%`;
}

export function gradeObjectiveItem(item: ObjectiveItem, candidateRaw: string | undefined): ItemGradeResult {
  const key = ANSWER_KEY[item.id];
  if (!key) {
    throw new Error(`Missing answer key entry for item ${item.id}`);
  }
  const raw = typeof candidateRaw === 'string' ? candidateRaw : '';
  const isBlank = raw.trim().length === 0;

  let isCorrect = false;
  let candidateDisplay = '(senza risposta)';

  if (item.type === 'fill') {
    if (!isBlank) {
      candidateDisplay = raw.trim();
      const normCandidate = normalizeTextAnswer(raw);
      const accepted = (key.acceptedAnswers ?? []).map((a) => normalizeTextAnswer(a));
      isCorrect = accepted.includes(normCandidate);
    }
  } else {
    // choice, boolean, match use stable option IDs
    if (!isBlank) {
      const opt = item.options?.find((o) => o.id === raw);
      candidateDisplay = opt
        ? item.type === 'choice'
          ? `${opt.label} — ${opt.text}`
          : opt.text
        : raw;
      isCorrect = raw === key.correctOptionId;
    }
  }

  return {
    id: item.id,
    section: item.section,
    group: item.group,
    prompt: item.prompt,
    candidateRaw: raw,
    candidateDisplay,
    correctDisplay: key.displayAnswer,
    isBlank,
    isCorrect,
    feedback: key.feedback,
    unitTags: key.unitTags,
  };
}

export function evaluateWritingRubric(
  id: 'E1' | 'E2',
  text: string,
  rubric: WritingRubricScores,
): WritingTaskScoreSummary {
  const wordCount = countWords(text);
  const isBlank = wordCount === 0;
  const criteria = WRITING_RUBRIC_CRITERIA[id];
  const allSet = criteria.every((c) => {
    const val = rubric[c.id];
    return typeof val === 'number' && Number.isInteger(val) && val >= 0 && val <= c.maxPoints;
  });

  const score = allSet
    ? criteria.reduce((sum, c) => sum + (rubric[c.id] as number), 0)
    : null;

  return {
    id,
    text,
    wordCount,
    isBlank,
    status: allSet ? 'graded' : 'pending',
    score,
    maxPoints: 10,
    rubric,
  };
}

function summarizeSection(
  section: 'A' | 'B' | 'C' | 'D',
  items: ObjectiveItem[],
  answers: Record<string, string>,
  maxPoints: number,
): { summary: SectionScoreSummary; results: ItemGradeResult[] } {
  const results = items.map((item) => gradeObjectiveItem(item, answers[item.id]));
  const correctCount = results.filter((r) => r.isCorrect).length;
  const unansweredCount = results.filter((r) => r.isBlank).length;
  const answeredCount = items.length - unansweredCount;
  // Exact full-precision weighting: A = correct/16 * 20, B = correct/15 * 20, C = correct, D = correct
  const rawPoints = (correctCount / items.length) * maxPoints;
  const percentage = (correctCount / items.length) * 100;

  return {
    results,
    summary: {
      section,
      correctCount,
      totalItems: items.length,
      answeredCount,
      unansweredCount,
      rawPoints,
      maxPoints,
      percentage,
    },
  };
}

export function gradeMainExam(state: Pick<ExamAttemptState, 'answers' | 'writing' | 'writingRubric'>): MainExamScoreSummary {
  const resA = summarizeSection('A', SECTION_A_ITEMS, state.answers, 20);
  const resB = summarizeSection('B', SECTION_B_ITEMS, state.answers, 20);
  const resC = summarizeSection('C', SECTION_C_ITEMS, state.answers, 30);
  const resD = summarizeSection('D', SECTION_D_ITEMS, state.answers, 10);

  const objectivePoints =
    resA.summary.rawPoints +
    resB.summary.rawPoints +
    resC.summary.rawPoints +
    resD.summary.rawPoints;

  const objectivePercentage = (objectivePoints / 80) * 100;

  const w1 = evaluateWritingRubric('E1', state.writing.E1, state.writingRubric.E1);
  const w2 = evaluateWritingRubric('E2', state.writing.E2, state.writingRubric.E2);

  const gradedPoints = (w1.score ?? 0) + (w2.score ?? 0);
  const allGraded = w1.status === 'graded' && w2.status === 'graded';
  const anyGraded = w1.status === 'graded' || w2.status === 'graded';
  const provisionalTotal = objectivePoints + gradedPoints;
  const completeTotal = allGraded ? objectivePoints + gradedPoints : null;
  const completePercentage = completeTotal !== null ? (completeTotal / 100) * 100 : null;

  return {
    sections: {
      A: resA.summary,
      B: resB.summary,
      C: resC.summary,
      D: resD.summary,
    },
    items: [...resA.results, ...resB.results, ...resC.results, ...resD.results],
    objectivePoints,
    objectiveMax: 80,
    objectivePercentage,
    writing: {
      E1: w1,
      E2: w2,
      gradedPoints,
      maxPoints: 20,
      allGraded,
      anyGraded,
    },
    provisionalTotal,
    completeTotal,
    completePercentage,
    readinessTarget: 80,
    meetsReadinessTarget: completeTotal !== null ? completeTotal >= 80 : null,
  };
}

export function gradeUnit7(answers: Record<string, string>): Unit7ScoreSummary {
  const items = UNIT7_ITEMS.map((item) => gradeObjectiveItem(item, answers[item.id]));
  const correctCount = items.filter((r) => r.isCorrect).length;
  const unansweredCount = items.filter((r) => r.isBlank).length;
  return {
    items,
    correctCount,
    totalItems: 12,
    answeredCount: UNIT7_ITEMS.length - unansweredCount,
    unansweredCount,
    percentage: (correctCount / UNIT7_ITEMS.length) * 100,
  };
}

export function evaluateOralRubric(rubric: OralRubricScores): OralScoreSummary {
  const allSet = ORAL_RUBRIC_CRITERIA.every((c) => {
    const val = rubric[c.id];
    return typeof val === 'number' && Number.isInteger(val) && val >= 0 && val <= c.maxPoints;
  });
  const score = allSet
    ? ORAL_RUBRIC_CRITERIA.reduce((sum, c) => sum + (rubric[c.id] as number), 0)
    : null;
  return {
    status: allSet ? 'graded' : 'pending',
    score,
    maxPoints: 10,
    rubric,
  };
}

export function checkGapDrillItem(item: GapDrillItem, rawAnswer: string): boolean {
  const norm = normalizeTextAnswer(rawAnswer);
  if (!norm) return false;
  return item.acceptedAnswers.some((a) => normalizeTextAnswer(a) === norm);
}

/**
 * Sanity check helper used by unit tests to ensure bank integrity.
 */
export function validateExamBankIntegrity(): {
  ok: boolean;
  errors: string[];
  counts: { A: number; B: number; C: number; D: number; mainTotal: number; unit7: number };
} {
  const errors: string[] = [];
  const seen = new Set<string>();
  const all = [...ALL_MAIN_OBJECTIVE_ITEMS, ...UNIT7_ITEMS];

  for (const item of all) {
    if (seen.has(item.id)) {
      errors.push(`Duplicate item ID: ${item.id}`);
    }
    seen.add(item.id);

    const key = ANSWER_KEY[item.id];
    if (!key) {
      errors.push(`Missing answer key for ${item.id}`);
      continue;
    }
    if (item.type === 'fill') {
      if (!key.acceptedAnswers || key.acceptedAnswers.length === 0) {
        errors.push(`Fill item ${item.id} has no acceptedAnswers`);
      }
    } else {
      if (!item.options || item.options.length === 0) {
        errors.push(`Selection item ${item.id} has no options`);
      } else if (!item.options.some((o) => o.id === key.correctOptionId)) {
        errors.push(`Selection item ${item.id} key "${key.correctOptionId}" not found in options`);
      }
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    counts: {
      A: SECTION_A_ITEMS.length,
      B: SECTION_B_ITEMS.length,
      C: SECTION_C_ITEMS.length,
      D: SECTION_D_ITEMS.length,
      mainTotal: ALL_MAIN_OBJECTIVE_ITEMS.length,
      unit7: UNIT7_ITEMS.length,
    },
  };
}
