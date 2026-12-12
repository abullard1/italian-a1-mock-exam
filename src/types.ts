export type MainSectionId = 'A' | 'B' | 'C' | 'D' | 'E';
export type ViewId = 'setup' | MainSectionId | 'results' | 'unit7' | 'drill' | 'oral';
export type ExamMode = 'exam' | 'study';
export type ItemType = 'choice' | 'boolean' | 'match' | 'fill';
export type AudioTrackId = 'ascolto_1' | 'ascolto_2' | 'ascolto_3';

export interface ChoiceOption {
  id: string;
  label: string;
  text: string;
}

export interface AudioGroupConfig {
  id: AudioTrackId;
  filename: string;
  title: string;
  subtitle: string;
  readSeconds: number;
  pauseSeconds: number;
  checkSeconds: number;
  questionIds: string[];
}

export interface NoticeBox {
  id: string;
  heading: string;
  lines: string[];
}

export interface MatchNotice {
  id: string;
  text: string;
}

export interface ObjectiveItem {
  id: string;
  section: 'A' | 'B' | 'C' | 'D' | 'X';
  group: string;
  type: ItemType;
  prompt: string;
  cue?: string;
  options?: ChoiceOption[];
  ariaContext?: string;
}

export interface ClozeSegment {
  text?: string;
  itemId?: string;
  cue?: string;
}

export interface ClozeParagraph {
  groupId: string;
  title: string;
  instructions: string;
  lines: ClozeSegment[][];
}

export interface WritingRubricCriterion {
  id: 'completion' | 'grammar' | 'vocabulary' | 'coherence';
  label: string;
  maxPoints: number;
  description: string;
}

export interface WritingTask {
  id: 'E1' | 'E2';
  title: string;
  instructions: string;
  minWords: number;
  maxWords: number;
  hasImage: boolean;
  altTaskPrompt?: string;
}

export interface AnswerKeyEntry {
  id: string;
  correctOptionId?: string;
  acceptedAnswers?: string[];
  displayAnswer: string;
  feedback: string;
  unitTags: string[];
}

export interface GapDrillItem {
  id: string;
  promptBefore: string;
  promptAfter: string;
  cue?: string;
  acceptedAnswers: string[];
  displayAnswer: string;
}

export interface OralTask {
  id: 'O1' | 'O2' | 'O3' | 'O4' | 'O5';
  title: string;
  durationHint: string;
  prompt: string;
  hasImage?: boolean;
  partnerCue?: string;
}

export interface TranscriptLine {
  situation?: number;
  speaker: string;
  text: string;
}

export interface AudioTranscript {
  id: AudioTrackId;
  title: string;
  lines: TranscriptLine[];
}

export interface WritingRubricScores {
  completion: number | null;
  grammar: number | null;
  vocabulary: number | null;
  coherence: number | null;
  notes: string;
}

export interface OralRubricScores {
  fulfillment: number | null;
  intelligibility: number | null;
  grammar: number | null;
  vocabulary: number | null;
  notes: string;
}

export interface AudioPassState {
  completedPasses: number;
  hasStarted: boolean;
}

export interface ExamAttemptState {
  schemaVersion: 1;
  attemptId: string;
  mode: ExamMode;
  status: 'not_started' | 'in_progress' | 'submitted';
  startedAt: number | null;
  deadlineAt: number | null;
  submittedAt: number | null;
  submissionReason: 'manual' | 'timeout' | null;
  activeView: ViewId;
  activeMainSection: MainSectionId;
  answers: Record<string, string>;
  flagged: Record<string, boolean>;
  writing: {
    E1: string;
    E2: string;
    E1AltUsed: boolean;
  };
  writingRubric: {
    E1: WritingRubricScores;
    E2: WritingRubricScores;
  };
  audioPasses: Record<AudioTrackId, AudioPassState>;
  unit7: {
    status: 'not_started' | 'in_progress' | 'submitted';
    startedAt: number | null;
    deadlineAt: number | null;
    submittedAt: number | null;
    answers: Record<string, string>;
  };
  drill: {
    answers: Record<string, string>;
    checked: Record<string, boolean>;
  };
  oral: {
    status: 'not_started' | 'in_progress' | 'submitted';
    currentTaskIndex: number;
    startedAt: number | null;
    deadlineAt: number | null;
    submittedAt: number | null;
    noMicMode: boolean;
    notes: Record<string, string>;
    rubric: OralRubricScores;
  };
  theme: 'light' | 'dark';
}
