import { WRITING_MODEL_ANSWERS } from '../data/answer-key.ts';
import { WRITING_TASKS } from '../data/exam-content.ts';
import type { ExamAttemptState } from '../types.ts';
import {
  evaluateOralRubric,
  formatPercent,
  formatScore,
  gradeMainExam,
  gradeUnit7,
} from './scoring.ts';

export interface ExportableAttemptReport {
  reportVersion: 1;
  exportedAt: string;
  examTitle: string;
  contextNote: string;
  attemptId: string;
  mode: ExamAttemptState['mode'];
  status: ExamAttemptState['status'];
  startedAt: string | null;
  submittedAt: string | null;
  submissionReason: ExamAttemptState['submissionReason'];
  scores: {
    objectiveTotal: number;
    objectiveDisplay: string;
    objectiveMax: 80;
    objectivePercentage: number;
    sections: {
      A: { correct: number; total: number; points: number; displayPoints: string; max: 20; percentage: number };
      B: { correct: number; total: number; points: number; displayPoints: string; max: 20; percentage: number };
      C: { correct: number; total: number; points: number; displayPoints: string; max: 30; percentage: number };
      D: { correct: number; total: number; points: number; displayPoints: string; max: 10; percentage: number };
    };
    writing: {
      status: 'pending' | 'partial' | 'graded';
      gradedPoints: number;
      maxPoints: 20;
      E1: { status: 'pending' | 'graded'; score: number | null; wordCount: number; isBlank: boolean; rubric: ExamAttemptState['writingRubric']['E1'] };
      E2: { status: 'pending' | 'graded'; score: number | null; wordCount: number; isBlank: boolean; rubric: ExamAttemptState['writingRubric']['E2'] };
    };
    provisionalTotal: number;
    provisionalDisplay: string;
    completeTotal: number | null;
    completeDisplay: string | null;
    readinessBenchmark: 80;
  };
  objectiveItems: Array<{
    id: string;
    section: string;
    group: string;
    prompt: string;
    candidateRaw: string;
    candidateDisplay: string;
    correctDisplay: string;
    isBlank: boolean;
    isCorrect: boolean;
    feedback: string;
    unitTags: string[];
  }>;
  errors: Array<{
    id: string;
    section: string;
    candidateDisplay: string;
    correctDisplay: string;
    isBlank: boolean;
    feedback: string;
    unitTags: string[];
  }>;
  writingResponses: {
    E1: { prompt: string; altTaskUsed: boolean; text: string; wordCount: number; modelAnswer: string };
    E2: { prompt: string; text: string; wordCount: number; modelAnswer: string };
  };
  unit7Diagnostic: {
    status: ExamAttemptState['unit7']['status'];
    score: number;
    maxPoints: 12;
    percentage: number;
    items: Array<{
      id: string;
      prompt: string;
      candidateDisplay: string;
      correctDisplay: string;
      isBlank: boolean;
      isCorrect: boolean;
      feedback: string;
      unitTags: string[];
    }>;
  } | null;
  oralPractice: {
    status: ExamAttemptState['oral']['status'];
    score: number | null;
    maxPoints: 10;
    notes: Record<string, string>;
    rubric: ExamAttemptState['oral']['rubric'];
  } | null;
}

export function buildJsonReport(state: ExamAttemptState): ExportableAttemptReport {
  const main = gradeMainExam(state);
  const unit7 = state.unit7.status === 'submitted' ? gradeUnit7(state.unit7.answers) : null;
  const oral = state.oral.status !== 'not_started' ? evaluateOralRubric(state.oral.rubric) : null;

  const writingStatus = main.writing.allGraded
    ? 'graded'
    : main.writing.anyGraded
      ? 'partial'
      : 'pending';

  return {
    reportVersion: 1,
    exportedAt: new Date().toISOString(),
    examTitle: 'UniPD CLA — Italiano A1 Bianco (Simulazione completa, Volentieri! A1)',
    contextNote:
      'Practice simulation aligned with Volentieri! A1 (Units 0-6 main exam, Unit 7 separate diagnostic). 80/100 is a practice readiness target, not an official pass mark.',
    attemptId: state.attemptId,
    mode: state.mode,
    status: state.status,
    startedAt: state.startedAt ? new Date(state.startedAt).toISOString() : null,
    submittedAt: state.submittedAt ? new Date(state.submittedAt).toISOString() : null,
    submissionReason: state.submissionReason,
    scores: {
      objectiveTotal: main.objectivePoints,
      objectiveDisplay: `${formatScore(main.objectivePoints)} / 80`,
      objectiveMax: 80,
      objectivePercentage: main.objectivePercentage,
      sections: {
        A: {
          correct: main.sections.A.correctCount,
          total: main.sections.A.totalItems,
          points: main.sections.A.rawPoints,
          displayPoints: `${formatScore(main.sections.A.rawPoints)} / 20`,
          max: 20,
          percentage: main.sections.A.percentage,
        },
        B: {
          correct: main.sections.B.correctCount,
          total: main.sections.B.totalItems,
          points: main.sections.B.rawPoints,
          displayPoints: `${formatScore(main.sections.B.rawPoints)} / 20`,
          max: 20,
          percentage: main.sections.B.percentage,
        },
        C: {
          correct: main.sections.C.correctCount,
          total: main.sections.C.totalItems,
          points: main.sections.C.rawPoints,
          displayPoints: `${formatScore(main.sections.C.rawPoints)} / 30`,
          max: 30,
          percentage: main.sections.C.percentage,
        },
        D: {
          correct: main.sections.D.correctCount,
          total: main.sections.D.totalItems,
          points: main.sections.D.rawPoints,
          displayPoints: `${formatScore(main.sections.D.rawPoints)} / 10`,
          max: 10,
          percentage: main.sections.D.percentage,
        },
      },
      writing: {
        status: writingStatus,
        gradedPoints: main.writing.gradedPoints,
        maxPoints: 20,
        E1: {
          status: main.writing.E1.status,
          score: main.writing.E1.score,
          wordCount: main.writing.E1.wordCount,
          isBlank: main.writing.E1.isBlank,
          rubric: state.writingRubric.E1,
        },
        E2: {
          status: main.writing.E2.status,
          score: main.writing.E2.score,
          wordCount: main.writing.E2.wordCount,
          isBlank: main.writing.E2.isBlank,
          rubric: state.writingRubric.E2,
        },
      },
      provisionalTotal: main.provisionalTotal,
      provisionalDisplay: `${formatScore(main.provisionalTotal)} / 100 (provisional)`,
      completeTotal: main.completeTotal,
      completeDisplay: main.completeTotal !== null ? `${formatScore(main.completeTotal)} / 100` : null,
      readinessBenchmark: 80,
    },
    objectiveItems: main.items,
    errors: main.items
      .filter((i) => !i.isCorrect)
      .map((i) => ({
        id: i.id,
        section: i.section,
        candidateDisplay: i.candidateDisplay,
        correctDisplay: i.correctDisplay,
        isBlank: i.isBlank,
        feedback: i.feedback,
        unitTags: i.unitTags,
      })),
    writingResponses: {
      E1: {
        prompt: state.writing.E1AltUsed ? (WRITING_TASKS[0].altTaskPrompt ?? WRITING_TASKS[0].instructions) : WRITING_TASKS[0].instructions,
        altTaskUsed: state.writing.E1AltUsed,
        text: state.writing.E1,
        wordCount: main.writing.E1.wordCount,
        modelAnswer: WRITING_MODEL_ANSWERS.E1,
      },
      E2: {
        prompt: WRITING_TASKS[1].instructions,
        text: state.writing.E2,
        wordCount: main.writing.E2.wordCount,
        modelAnswer: WRITING_MODEL_ANSWERS.E2,
      },
    },
    unit7Diagnostic: unit7
      ? {
          status: state.unit7.status,
          score: unit7.correctCount,
          maxPoints: 12,
          percentage: unit7.percentage,
          items: unit7.items.map((i) => ({
            id: i.id,
            prompt: i.prompt,
            candidateDisplay: i.candidateDisplay,
            correctDisplay: i.correctDisplay,
            isBlank: i.isBlank,
            isCorrect: i.isCorrect,
            feedback: i.feedback,
            unitTags: i.unitTags,
          })),
        }
      : null,
    oralPractice: oral
      ? {
          status: state.oral.status,
          score: oral.score,
          maxPoints: 10,
          notes: state.oral.notes,
          rubric: state.oral.rubric,
        }
      : null,
  };
}

export function buildPlainTextReport(state: ExamAttemptState): string {
  const report = buildJsonReport(state);
  const lines: string[] = [];

  lines.push('====================================================================');
  lines.push('ITALIAN A1 BIANCO — PRACTICE EXAM ATTEMPT REPORT (UniPD CLA)');
  lines.push('====================================================================');
  lines.push(`Attempt ID:   ${report.attemptId}`);
  lines.push(`Mode:         ${report.mode}`);
  lines.push(`Started:      ${report.startedAt ?? 'n/a'}`);
  lines.push(`Submitted:    ${report.submittedAt ?? 'n/a'} (${report.submissionReason ?? 'n/a'})`);
  lines.push(`Exported:     ${report.exportedAt}`);
  lines.push('');
  lines.push('--- SCORE SUMMARY ---');
  lines.push(`Section A (Ascolto):                 ${report.scores.sections.A.displayPoints} (${report.scores.sections.A.correct}/${report.scores.sections.A.total}, ${formatPercent(report.scores.sections.A.percentage)})`);
  lines.push(`Section B (Lettura):                 ${report.scores.sections.B.displayPoints} (${report.scores.sections.B.correct}/${report.scores.sections.B.total}, ${formatPercent(report.scores.sections.B.percentage)})`);
  lines.push(`Section C (Grammatica):              ${report.scores.sections.C.displayPoints} (${report.scores.sections.C.correct}/${report.scores.sections.C.total}, ${formatPercent(report.scores.sections.C.percentage)})`);
  lines.push(`Section D (Lessico e comunicazione): ${report.scores.sections.D.displayPoints} (${report.scores.sections.D.correct}/${report.scores.sections.D.total}, ${formatPercent(report.scores.sections.D.percentage)})`);
  lines.push(`Objective Subtotal (A-D):            ${report.scores.objectiveDisplay} (${formatPercent(report.scores.objectivePercentage)})`);
  lines.push(
    `Section E (Scrittura):               E1=${report.scores.writing.E1.score !== null ? `${report.scores.writing.E1.score}/10` : 'pending'}${report.scores.writing.E1.isBlank ? ' [blank]' : ''}, ` +
      `E2=${report.scores.writing.E2.score !== null ? `${report.scores.writing.E2.score}/10` : 'pending'}${report.scores.writing.E2.isBlank ? ' [blank]' : ''}`,
  );
  if (report.scores.completeDisplay) {
    lines.push(`COMPLETE TOTAL:                      ${report.scores.completeDisplay} (Diagnostic readiness benchmark: 80/100)`);
  } else {
    lines.push(`PROVISIONAL TOTAL (writing pending): ${report.scores.provisionalDisplay} (Objective only: ${report.scores.objectiveDisplay})`);
  }
  lines.push('');

  lines.push('--- ERRORS & UNANSWERED ITEMS (OBJECTIVE A-D) ---');
  if (report.errors.length === 0) {
    lines.push('None — all 71 objective items answered correctly.');
  } else {
    for (const err of report.errors) {
      const tag = err.isBlank ? 'UNANSWERED' : 'INCORRECT';
      lines.push(
        `[${err.id}] (${tag}) Your answer: "${err.candidateDisplay}" | Correct: "${err.correctDisplay}" | ${err.feedback} [${err.unitTags.join(', ')}]`,
      );
    }
  }
  lines.push('');

  lines.push('--- ALL OBJECTIVE ANSWERS (A01-D10) ---');
  for (const item of report.objectiveItems) {
    const mark = item.isCorrect ? 'OK' : item.isBlank ? 'BLANK' : 'WRONG';
    lines.push(
      `[${item.id}] ${mark} | Candidate: "${item.candidateDisplay}" | Key: "${item.correctDisplay}" | ${item.feedback} (${item.unitTags.join(', ')})`,
    );
  }
  lines.push('');

  lines.push('--- SECTION E: WRITING RESPONSES (FOR GRADING) ---');
  lines.push('');
  lines.push(`E1 (${report.writingResponses.E1.wordCount} words${report.writingResponses.E1.altTaskUsed ? ', accessible alternate task' : ''}):`);
  lines.push(`Prompt: ${report.writingResponses.E1.prompt}`);
  lines.push('Candidate text:');
  lines.push(report.writingResponses.E1.text.trim() || '(no response written)');
  lines.push(`Rubric: completion=${report.scores.writing.E1.rubric.completion ?? '-'}/4, grammar=${report.scores.writing.E1.rubric.grammar ?? '-'}/3, vocabulary=${report.scores.writing.E1.rubric.vocabulary ?? '-'}/2, coherence=${report.scores.writing.E1.rubric.coherence ?? '-'}/1 | Total=${report.scores.writing.E1.score ?? 'pending'}/10`);
  if (report.scores.writing.E1.rubric.notes.trim()) {
    lines.push(`Grader notes: ${report.scores.writing.E1.rubric.notes.trim()}`);
  }
  lines.push(`Reference example (not the only valid response): ${report.writingResponses.E1.modelAnswer}`);
  lines.push('');

  lines.push(`E2 (${report.writingResponses.E2.wordCount} words):`);
  lines.push(`Prompt: ${report.writingResponses.E2.prompt}`);
  lines.push('Candidate text:');
  lines.push(report.writingResponses.E2.text.trim() || '(no response written)');
  lines.push(`Rubric: completion=${report.scores.writing.E2.rubric.completion ?? '-'}/4, grammar=${report.scores.writing.E2.rubric.grammar ?? '-'}/3, vocabulary=${report.scores.writing.E2.rubric.vocabulary ?? '-'}/2, coherence=${report.scores.writing.E2.rubric.coherence ?? '-'}/1 | Total=${report.scores.writing.E2.score ?? 'pending'}/10`);
  if (report.scores.writing.E2.rubric.notes.trim()) {
    lines.push(`Grader notes: ${report.scores.writing.E2.rubric.notes.trim()}`);
  }
  lines.push(`Reference example (not the only valid response): ${report.writingResponses.E2.modelAnswer}`);
  lines.push('');

  if (report.unit7Diagnostic) {
    lines.push('--- SEPARATE UNIT 7 DIAGNOSTIC (DOES NOT AFFECT MAIN SCORE) ---');
    lines.push(`Score: ${report.unit7Diagnostic.score} / 12 (${formatPercent(report.unit7Diagnostic.percentage)})`);
    for (const item of report.unit7Diagnostic.items) {
      const mark = item.isCorrect ? 'OK' : item.isBlank ? 'BLANK' : 'WRONG';
      lines.push(`[${item.id}] ${mark} | Candidate: "${item.candidateDisplay}" | Key: "${item.correctDisplay}" | ${item.feedback}`);
    }
    lines.push('');
  }

  if (report.oralPractice) {
    lines.push('--- SEPARATE OPTIONAL ORAL PRACTICE (DOES NOT AFFECT MAIN SCORE) ---');
    lines.push(`Score: ${report.oralPractice.score !== null ? `${report.oralPractice.score} / 10` : 'pending'}`);
    for (const [taskId, note] of Object.entries(report.oralPractice.notes)) {
      if (note.trim()) lines.push(`[${taskId}] Notes: ${note.trim()}`);
    }
    lines.push('');
  }

  return lines.join('\n');
}
