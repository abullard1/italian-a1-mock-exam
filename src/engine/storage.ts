import type { ExamAttemptState, OralRubricScores, WritingRubricScores } from '../types.ts';

export const STORAGE_KEY = 'unipd_cla_a1_bianco_exam_v1';

export function emptyWritingRubric(): WritingRubricScores {
  return {
    completion: null,
    grammar: null,
    vocabulary: null,
    coherence: null,
    notes: '',
  };
}

export function emptyOralRubric(): OralRubricScores {
  return {
    fulfillment: null,
    intelligibility: null,
    grammar: null,
    vocabulary: null,
    notes: '',
  };
}

export function createInitialState(theme: 'light' | 'dark' = 'light'): ExamAttemptState {
  const id = `att_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  return {
    schemaVersion: 1,
    attemptId: id,
    mode: 'exam',
    status: 'not_started',
    startedAt: null,
    deadlineAt: null,
    submittedAt: null,
    submissionReason: null,
    activeView: 'setup',
    activeMainSection: 'A',
    answers: {},
    flagged: {},
    writing: {
      E1: '',
      E2: '',
      E1AltUsed: false,
    },
    writingRubric: {
      E1: emptyWritingRubric(),
      E2: emptyWritingRubric(),
    },
    audioPasses: {
      ascolto_1: { completedPasses: 0, hasStarted: false },
      ascolto_2: { completedPasses: 0, hasStarted: false },
      ascolto_3: { completedPasses: 0, hasStarted: false },
    },
    unit7: {
      status: 'not_started',
      startedAt: null,
      deadlineAt: null,
      submittedAt: null,
      answers: {},
    },
    drill: {
      answers: {},
      checked: {},
    },
    oral: {
      status: 'not_started',
      currentTaskIndex: 0,
      startedAt: null,
      deadlineAt: null,
      submittedAt: null,
      noMicMode: true,
      notes: {},
      rubric: emptyOralRubric(),
    },
    theme,
  };
}

export function loadAttemptState(): ExamAttemptState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<ExamAttemptState>;
    if (!parsed || parsed.schemaVersion !== 1) {
      return createInitialState();
    }
    const base = createInitialState(parsed.theme === 'dark' ? 'dark' : 'light');
    return {
      ...base,
      ...parsed,
      schemaVersion: 1,
      answers: { ...base.answers, ...(parsed.answers ?? {}) },
      flagged: { ...base.flagged, ...(parsed.flagged ?? {}) },
      writing: { ...base.writing, ...(parsed.writing ?? {}) },
      writingRubric: {
        E1: { ...emptyWritingRubric(), ...(parsed.writingRubric?.E1 ?? {}) },
        E2: { ...emptyWritingRubric(), ...(parsed.writingRubric?.E2 ?? {}) },
      },
      audioPasses: {
        ascolto_1: { completedPasses: parsed.audioPasses?.ascolto_1?.completedPasses ?? 0, hasStarted: Boolean(parsed.audioPasses?.ascolto_1?.hasStarted) },
        ascolto_2: { completedPasses: parsed.audioPasses?.ascolto_2?.completedPasses ?? 0, hasStarted: Boolean(parsed.audioPasses?.ascolto_2?.hasStarted) },
        ascolto_3: { completedPasses: parsed.audioPasses?.ascolto_3?.completedPasses ?? 0, hasStarted: Boolean(parsed.audioPasses?.ascolto_3?.hasStarted) },
      },
      unit7: {
        ...base.unit7,
        ...(parsed.unit7 ?? {}),
        answers: { ...(parsed.unit7?.answers ?? {}) },
      },
      drill: {
        answers: { ...(parsed.drill?.answers ?? {}) },
        checked: { ...(parsed.drill?.checked ?? {}) },
      },
      oral: {
        ...base.oral,
        ...(parsed.oral ?? {}),
        notes: { ...(parsed.oral?.notes ?? {}) },
        rubric: { ...emptyOralRubric(), ...(parsed.oral?.rubric ?? {}) },
      },
    };
  } catch {
    return createInitialState();
  }
}

export function saveAttemptState(state: ExamAttemptState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors without crashing exam state
  }
}

export function clearAttemptState(preserveTheme: 'light' | 'dark'): ExamAttemptState {
  const fresh = createInitialState(preserveTheme);
  saveAttemptState(fresh);
  return fresh;
}
