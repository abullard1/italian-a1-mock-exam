import {
  ALL_MAIN_OBJECTIVE_ITEMS,
  AUDIO_GROUPS,
  B1_PASSAGE,
  B2_NOTICES,
  B3_INSTRUCTIONS,
  B3_NOTICES,
  C2_PARAGRAPH,
  C4_PARAGRAPH,
  D2_PARAGRAPH,
  D2_WORD_BANK,
  EXAM_DURATION_SECONDS,
  GAP_DRILL_ITEMS,
  MAIN_SECTIONS,
  ORAL_DURATION_SECONDS,
  ORAL_RUBRIC_CRITERIA,
  ORAL_TASKS,
  SECTION_A_ITEMS,
  SECTION_B_ITEMS,
  SECTION_C_ITEMS,
  SECTION_D_ITEMS,
  UNIT7_DURATION_SECONDS,
  UNIT7_ITEMS,
  WRITING_RUBRIC_CRITERIA,
  WRITING_TASKS,
} from '../data/exam-content.ts';
import { AUDIO_TRANSCRIPTS, WRITING_MODEL_ANSWERS } from '../data/answer-key.ts';
import { CAFE_SCENE_SVG } from '../data/cafe-scene.svg.ts';
import { ListeningAudioController } from '../engine/audio-controller.ts';
import { countWords } from '../engine/normalize.ts';
import { buildJsonReport, buildPlainTextReport } from '../engine/report.ts';
import {
  checkGapDrillItem,
  evaluateOralRubric,
  formatPercent,
  formatScore,
  gradeMainExam,
  gradeUnit7,
} from '../engine/scoring.ts';
import { clearAttemptState, loadAttemptState, saveAttemptState } from '../engine/storage.ts';
import type {
  AudioTrackId,
  ClozeParagraph,
  ExamAttemptState,
  MainSectionId,
  ObjectiveItem,
  ViewId,
} from '../types.ts';
import { icons } from './icons.ts';

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatShortTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const s = Math.floor(seconds);
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

type ModalKind = null | 'submit_confirm' | 'reset_confirm';
type ReviewFilter = 'all' | 'errors' | 'flagged' | 'A' | 'B' | 'C' | 'D';

export class ExamApp {
  private root: HTMLElement;
  private state: ExamAttemptState;
  private audio: ListeningAudioController;
  private modal: ModalKind = null;
  private reviewFilter: ReviewFilter = 'all';
  private timerHandle: number | null = null;
  private copyToast = '';
  private llmStatus: Record<'E1' | 'E2', string> = { E1: '', E2: '' };
  private llmEndpoint = 'http://127.0.0.1:11434/v1/chat/completions';
  private llmModel = 'qwen2.5:7b-instruct';

  // Oral local recording state (never persisted to network)
  private mediaRecorder: MediaRecorder | null = null;
  private recordingTaskId: string | null = null;
  private recordedChunks: Blob[] = [];
  private oralRecordings: Record<string, string> = {};
  private oralError = '';

  constructor(root: HTMLElement) {
    this.root = root;
    this.state = loadAttemptState();
    this.applyTheme();

    const initialPasses: Record<AudioTrackId, number> = {
      ascolto_1: this.state.audioPasses.ascolto_1.completedPasses,
      ascolto_2: this.state.audioPasses.ascolto_2.completedPasses,
      ascolto_3: this.state.audioPasses.ascolto_3.completedPasses,
    };

    this.audio = new ListeningAudioController(
      initialPasses,
      this.state.mode,
      () => this.onAudioStateChanged(),
      (trackId, passes) => {
        this.state.audioPasses[trackId] = { completedPasses: passes, hasStarted: true };
        saveAttemptState(this.state);
      },
    );

    // Expose read-only audio controller reference for browser acceptance testing
    (window as unknown as Record<string, unknown>).__EXAM_AUDIO__ = this.audio;

    // Check if an in-progress exam already expired while the tab was closed
    if (
      this.state.status === 'in_progress' &&
      this.state.mode === 'exam' &&
      this.state.deadlineAt !== null &&
      Date.now() >= this.state.deadlineAt
    ) {
      this.submitMainExam('timeout');
    }

    this.startTickLoop();
    this.bindGlobalEvents();
    this.render();
  }

  private applyTheme(): void {
    document.documentElement.dataset.theme = this.state.theme;
  }

  private persist(): void {
    saveAttemptState(this.state);
  }

  private startTickLoop(): void {
    if (this.timerHandle !== null) window.clearInterval(this.timerHandle);
    this.timerHandle = window.setInterval(() => {
      const now = Date.now();
      // Main exam deadline check
      if (
        this.state.status === 'in_progress' &&
        this.state.mode === 'exam' &&
        this.state.deadlineAt !== null
      ) {
        const left = Math.ceil((this.state.deadlineAt - now) / 1000);
        if (left <= 0) {
          this.submitMainExam('timeout');
          return;
        }
        const el = this.root.querySelector<HTMLElement>('[data-global-timer]');
        if (el) {
          el.textContent = formatClock(left);
          el.closest('.status-chip')?.classList.toggle('timer-urgent', left <= 600);
        }
      }

      // Unit 7 optional timer
      if (this.state.unit7.status === 'in_progress' && this.state.unit7.deadlineAt !== null) {
        const left = Math.max(0, Math.ceil((this.state.unit7.deadlineAt - now) / 1000));
        const el = this.root.querySelector<HTMLElement>('[data-unit7-timer]');
        if (el) el.textContent = formatClock(left);
      }

      // Oral optional timer
      if (this.state.oral.status === 'in_progress' && this.state.oral.deadlineAt !== null) {
        const left = Math.max(0, Math.ceil((this.state.oral.deadlineAt - now) / 1000));
        const el = this.root.querySelector<HTMLElement>('[data-oral-timer]');
        if (el) el.textContent = formatClock(left);
      }
    }, 250);
  }

  private onAudioStateChanged(): void {
    if (this.state.activeView === 'setup') {
      const healthEl = this.root.querySelector<HTMLElement>('[data-audio-health-container]');
      if (healthEl) {
        healthEl.innerHTML = this.renderAudioHealthMarkup();
      }
      const ready = this.audio.allAudioReady();
      const startBtn = this.root.querySelector<HTMLButtonElement>('[data-action="start-exam"]');
      if (startBtn && this.state.mode === 'exam') {
        startBtn.disabled = !ready;
      }
      const warnEl = this.root.querySelector<HTMLElement>('[data-audio-warning]');
      if (warnEl) {
        warnEl.hidden = ready || this.state.mode !== 'exam';
      }
      return;
    }

    if (this.state.activeView === 'A') {
      for (const group of AUDIO_GROUPS) {
        const panel = this.root.querySelector<HTMLElement>(`[data-audio-panel="${group.id}"]`);
        if (panel) {
          panel.innerHTML = this.renderAudioPanelInner(group.id);
        }
      }
    }
  }

  private getAnsweredCount(section?: MainSectionId): number {
    if (!section) {
      return ALL_MAIN_OBJECTIVE_ITEMS.filter((i) => (this.state.answers[i.id] ?? '').trim().length > 0).length;
    }
    if (section === 'E') {
      return (this.state.writing.E1.trim().length > 0 ? 1 : 0) + (this.state.writing.E2.trim().length > 0 ? 1 : 0);
    }
    const items = this.getItemsForSection(section);
    return items.filter((i) => (this.state.answers[i.id] ?? '').trim().length > 0).length;
  }

  private getItemsForSection(section: MainSectionId): ObjectiveItem[] {
    switch (section) {
      case 'A':
        return SECTION_A_ITEMS;
      case 'B':
        return SECTION_B_ITEMS;
      case 'C':
        return SECTION_C_ITEMS;
      case 'D':
        return SECTION_D_ITEMS;
      case 'E':
        return [];
    }
  }

  private getFlaggedCount(): number {
    return Object.values(this.state.flagged).filter(Boolean).length;
  }

  private isMainReadOnly(): boolean {
    return this.state.status === 'submitted';
  }

  private startExam(): void {
    if (this.state.mode === 'exam' && !this.audio.allAudioReady()) return;
    const now = Date.now();
    this.state.status = 'in_progress';
    this.state.startedAt = now;
    this.state.deadlineAt = this.state.mode === 'exam' ? now + EXAM_DURATION_SECONDS * 1000 : null;
    this.state.activeView = 'A';
    this.state.activeMainSection = 'A';
    this.audio.setMode(this.state.mode, {
      ascolto_1: this.state.audioPasses.ascolto_1.completedPasses,
      ascolto_2: this.state.audioPasses.ascolto_2.completedPasses,
      ascolto_3: this.state.audioPasses.ascolto_3.completedPasses,
    });
    this.persist();
    this.render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  private submitMainExam(reason: 'manual' | 'timeout'): void {
    if (this.state.status === 'submitted') return;
    this.audio.stopAll();
    this.state.status = 'submitted';
    this.state.submittedAt = Date.now();
    this.state.submissionReason = reason;
    this.state.activeView = 'results';
    this.modal = null;
    this.persist();
    this.render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  private resetExam(): void {
    this.audio.stopAll();
    this.stopOralRecording();
    this.state = clearAttemptState(this.state.theme);
    this.modal = null;
    this.reviewFilter = 'all';
    this.audio.setMode('exam', { ascolto_1: 0, ascolto_2: 0, ascolto_3: 0 });
    this.render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  private setView(view: ViewId): void {
    if (view === 'results' && this.state.status !== 'submitted') return;
    if ((view === 'A' || view === 'B' || view === 'C' || view === 'D' || view === 'E') && this.state.status === 'not_started') {
      return;
    }
    if (view !== 'A') {
      this.audio.stopAll();
    }
    this.state.activeView = view;
    if (view === 'A' || view === 'B' || view === 'C' || view === 'D' || view === 'E') {
      this.state.activeMainSection = view;
    }
    this.persist();
    this.render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  private updateHeaderAndRailCounts(): void {
    const totalAnswered = this.getAnsweredCount();
    const prog = this.root.querySelector<HTMLElement>('[data-progress-label]');
    if (prog) {
      prog.textContent = `${totalAnswered} / 71`;
    }
    const railTotal = this.root.querySelector<HTMLElement>('[data-rail-total-count]');
    if (railTotal) {
      railTotal.textContent = `${totalAnswered} / 71`;
    }
    const railSec = this.root.querySelector<HTMLElement>('[data-rail-section-count]');
    if (railSec) {
      const secId = railSec.dataset.railSectionCount as MainSectionId;
      const secTotal = secId === 'E' ? 2 : this.getItemsForSection(secId).length;
      railSec.textContent = `${this.getAnsweredCount(secId)}/${secTotal}`;
    }
    const railFlag = this.root.querySelector<HTMLElement>('[data-rail-flag-count]');
    if (railFlag) {
      railFlag.textContent = String(this.getFlaggedCount());
    }
    for (const sec of MAIN_SECTIONS) {
      const tabBadge = this.root.querySelector<HTMLElement>(`[data-tab-count="${sec.id}"]`);
      if (tabBadge) {
        const total = sec.id === 'E' ? 2 : this.getItemsForSection(sec.id).length;
        tabBadge.textContent = `${this.getAnsweredCount(sec.id)}/${total}`;
      }
    }
  }

  private updateNavPill(itemId: string): void {
    const pill = this.root.querySelector<HTMLElement>(`[data-nav-item="${itemId}"]`);
    if (!pill) return;
    const answered = (this.state.answers[itemId] ?? '').trim().length > 0;
    const flagged = Boolean(this.state.flagged[itemId]);
    pill.classList.toggle('is-answered', answered);
    pill.classList.toggle('is-flagged', flagged);
  }

  private updateDuplicateHintsAndUsedChips(group: 'B3' | 'D2'): void {
    const items = group === 'B3'
      ? SECTION_B_ITEMS.filter((i) => i.group === 'B3')
      : SECTION_D_ITEMS.filter((i) => i.group === 'D2');

    const counts: Record<string, number> = {};
    for (const it of items) {
      const v = this.state.answers[it.id] ?? '';
      if (v) counts[v] = (counts[v] ?? 0) + 1;
    }

    for (const it of items) {
      const v = this.state.answers[it.id] ?? '';
      const hintEl = this.root.querySelector<HTMLElement>(`[data-dup-hint="${it.id}"]`);
      if (hintEl) {
        hintEl.textContent = v && counts[v] > 1 ? 'Opzione selezionata più di una volta — puoi cambiarla o azzerarla.' : '';
      }
    }

    if (group === 'B3') {
      for (const notice of B3_NOTICES) {
        const row = this.root.querySelector<HTMLElement>(`[data-b3-notice="${notice.id}"]`);
        if (row) row.classList.toggle('is-used', (counts[notice.id] ?? 0) > 0);
      }
    } else {
      for (const word of D2_WORD_BANK) {
        const chip = this.root.querySelector<HTMLElement>(`[data-d2-chip="${word}"]`);
        if (chip) chip.classList.toggle('is-used', (counts[word] ?? 0) > 0);
      }
    }
  }

  private bindGlobalEvents(): void {
    // Keyboard escape closes confirmation modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal !== null) {
        this.modal = null;
        this.render();
      }
    });

    this.root.addEventListener('click', (e) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-action]');
      if (!target) return;
      const action = target.dataset.action;

      switch (action) {
        case 'toggle-theme':
          this.state.theme = this.state.theme === 'light' ? 'dark' : 'light';
          this.applyTheme();
          this.persist();
          this.render();
          break;

        case 'select-mode': {
          const mode = target.dataset.mode as 'exam' | 'study';
          if (this.state.status === 'not_started' && (mode === 'exam' || mode === 'study')) {
            this.state.mode = mode;
            this.audio.setMode(mode, { ascolto_1: 0, ascolto_2: 0, ascolto_3: 0 });
            this.persist();
            this.render();
          }
          break;
        }

        case 'start-exam':
          this.startExam();
          break;

        case 'resume-exam':
          this.setView(this.state.status === 'submitted' ? 'results' : this.state.activeMainSection);
          break;

        case 'nav-view': {
          const view = target.dataset.view as ViewId;
          if (view) this.setView(view);
          break;
        }

        case 'jump-item': {
          const id = target.dataset.navItem;
          if (!id) break;
          const node = document.getElementById(`item-${id}`);
          if (node) {
            node.scrollIntoView({ behavior: 'smooth', block: 'center' });
            const focusable = node.querySelector<HTMLElement>('input, select, textarea, button');
            focusable?.focus({ preventScroll: true });
          }
          break;
        }

        case 'toggle-flag': {
          if (this.isMainReadOnly()) break;
          const id = target.dataset.itemId;
          if (!id) break;
          const next = !this.state.flagged[id];
          this.state.flagged[id] = next;
          this.persist();
          target.setAttribute('aria-pressed', String(next));
          target.innerHTML = `${icons.flag(next)} <span>${next ? 'Contrassegnata' : 'Rivedi'}</span>`;
          target.closest('.question-block')?.classList.toggle('is-flagged', next);
          this.updateNavPill(id);
          this.updateHeaderAndRailCounts();
          break;
        }

        case 'audio-start': {
          const track = target.dataset.track as AudioTrackId;
          const skip = target.dataset.skipReading === 'true';
          if (track) this.audio.startExamProtocol(track, skip);
          break;
        }

        case 'audio-skip-phase': {
          const track = target.dataset.track as AudioTrackId;
          if (track) this.audio.skipCurrentCountdown(track);
          break;
        }

        case 'audio-retry': {
          const track = target.dataset.track as AudioTrackId;
          if (track) void this.audio.retryPlayback(track);
          break;
        }

        case 'audio-study-toggle': {
          const track = target.dataset.track as AudioTrackId;
          if (track) this.audio.pauseStudyPlayback(track);
          break;
        }

        case 'toggle-e1-alt': {
          if (this.isMainReadOnly()) break;
          this.state.writing.E1AltUsed = !this.state.writing.E1AltUsed;
          this.persist();
          this.render();
          break;
        }

        case 'open-submit-modal':
          if (this.state.status === 'in_progress') {
            this.modal = 'submit_confirm';
            this.render();
          }
          break;

        case 'confirm-submit':
          this.submitMainExam('manual');
          break;

        case 'open-reset-modal':
          this.modal = 'reset_confirm';
          this.render();
          break;

        case 'confirm-reset':
          this.resetExam();
          break;

        case 'close-modal':
          this.modal = null;
          this.render();
          break;

        case 'set-review-filter': {
          const filter = target.dataset.filter as ReviewFilter;
          if (filter) {
            this.reviewFilter = filter;
            this.render();
          }
          break;
        }

        case 'mark-writing-zero': {
          const taskId = target.dataset.taskId as 'E1' | 'E2';
          if (taskId === 'E1' || taskId === 'E2') {
            this.state.writingRubric[taskId] = {
              completion: 0,
              grammar: 0,
              vocabulary: 0,
              coherence: 0,
              notes: this.state.writingRubric[taskId].notes || 'Nessun testo consegnato (0 punti).',
            };
            this.persist();
            this.render();
          }
          break;
        }

        case 'export-json':
          this.downloadFile(
            `italian-a1-attempt-${this.state.attemptId}.json`,
            JSON.stringify(buildJsonReport(this.state), null, 2),
            'application/json;charset=utf-8',
          );
          break;

        case 'export-txt':
          this.downloadFile(
            `italian-a1-report-${this.state.attemptId}.txt`,
            buildPlainTextReport(this.state),
            'text/plain;charset=utf-8',
          );
          break;

        case 'copy-txt': {
          const text = buildPlainTextReport(this.state);
          void navigator.clipboard?.writeText(text).then(() => {
            this.copyToast = 'Report copiato negli appunti.';
            this.render();
            window.setTimeout(() => {
              this.copyToast = '';
              this.render();
            }, 3000);
          });
          break;
        }

        case 'llm-grade-writing': {
          const taskId = target.dataset.taskId as 'E1' | 'E2';
          if (taskId === 'E1' || taskId === 'E2') {
            void this.runLocalLlmGrader(taskId);
          }
          break;
        }

        // Unit 7
        case 'start-unit7':
          this.state.unit7.status = 'in_progress';
          this.state.unit7.startedAt = Date.now();
          this.state.unit7.deadlineAt = Date.now() + UNIT7_DURATION_SECONDS * 1000;
          this.persist();
          this.render();
          break;

        case 'submit-unit7':
          this.state.unit7.status = 'submitted';
          this.state.unit7.submittedAt = Date.now();
          this.persist();
          this.render();
          break;

        case 'reset-unit7':
          this.state.unit7 = {
            status: 'in_progress',
            startedAt: Date.now(),
            deadlineAt: Date.now() + UNIT7_DURATION_SECONDS * 1000,
            submittedAt: null,
            answers: {},
          };
          this.persist();
          this.render();
          break;

        // Gap drill
        case 'check-drill-item': {
          const id = target.dataset.drillId;
          if (id) {
            this.state.drill.checked[id] = true;
            this.persist();
            this.render();
          }
          break;
        }

        case 'check-drill-all':
          for (const item of GAP_DRILL_ITEMS) {
            this.state.drill.checked[item.id] = true;
          }
          this.persist();
          this.render();
          break;

        case 'reset-drill':
          this.state.drill = { answers: {}, checked: {} };
          this.persist();
          this.render();
          break;

        // Oral exam
        case 'start-oral':
          this.state.oral.status = 'in_progress';
          this.state.oral.startedAt = Date.now();
          this.state.oral.deadlineAt = Date.now() + ORAL_DURATION_SECONDS * 1000;
          this.state.oral.currentTaskIndex = 0;
          this.persist();
          this.render();
          break;

        case 'oral-toggle-nomic':
          this.stopOralRecording();
          this.state.oral.noMicMode = !this.state.oral.noMicMode;
          this.oralError = '';
          this.persist();
          this.render();
          break;

        case 'oral-prev':
          this.stopOralRecording();
          this.state.oral.currentTaskIndex = Math.max(0, this.state.oral.currentTaskIndex - 1);
          this.persist();
          this.render();
          break;

        case 'oral-next':
          this.stopOralRecording();
          this.state.oral.currentTaskIndex = Math.min(ORAL_TASKS.length - 1, this.state.oral.currentTaskIndex + 1);
          this.persist();
          this.render();
          break;

        case 'oral-record-toggle': {
          const taskId = target.dataset.oralTaskId;
          if (!taskId) break;
          if (this.recordingTaskId === taskId) {
            this.stopOralRecording();
          } else {
            void this.startOralRecording(taskId);
          }
          break;
        }

        case 'finish-oral':
          this.stopOralRecording();
          this.state.oral.status = 'submitted';
          this.state.oral.submittedAt = Date.now();
          this.persist();
          this.render();
          break;

        case 'reset-oral':
          this.stopOralRecording();
          this.state.oral = {
            status: 'in_progress',
            currentTaskIndex: 0,
            startedAt: Date.now(),
            deadlineAt: Date.now() + ORAL_DURATION_SECONDS * 1000,
            submittedAt: null,
            noMicMode: this.state.oral.noMicMode,
            notes: {},
            rubric: { fulfillment: null, intelligibility: null, grammar: null, vocabulary: null, notes: '' },
          };
          this.persist();
          this.render();
          break;
      }
    });

    this.root.addEventListener('input', (e) => {
      const el = e.target as HTMLElement;

      if (el instanceof HTMLInputElement && el.dataset.fillItem) {
        if (this.isMainReadOnly()) return;
        const id = el.dataset.fillItem;
        this.state.answers[id] = el.value;
        this.persist();
        this.updateNavPill(id);
        this.updateHeaderAndRailCounts();
        return;
      }

      if (el instanceof HTMLTextAreaElement && el.dataset.writingTask) {
        if (this.isMainReadOnly()) return;
        const taskId = el.dataset.writingTask as 'E1' | 'E2';
        this.state.writing[taskId] = el.value;
        this.persist();
        const words = countWords(el.value);
        const counter = this.root.querySelector<HTMLElement>(`[data-word-count="${taskId}"]`);
        if (counter) counter.textContent = `${words} ${words === 1 ? 'parola' : 'parole'}`;
        this.updateHeaderAndRailCounts();
        return;
      }

      if (el instanceof HTMLInputElement && el.dataset.audioSeek) {
        const track = el.dataset.audioSeek as AudioTrackId;
        this.audio.seekStudyPlayback(track, Number(el.value));
        return;
      }

      if (el instanceof HTMLInputElement && el.dataset.unit7Fill) {
        if (this.state.unit7.status === 'submitted') return;
        this.state.unit7.answers[el.dataset.unit7Fill] = el.value;
        this.persist();
        return;
      }

      if (el instanceof HTMLInputElement && el.dataset.drillInput) {
        this.state.drill.answers[el.dataset.drillInput] = el.value;
        this.persist();
        return;
      }

      if (el instanceof HTMLTextAreaElement && el.dataset.rubricNotes) {
        const taskId = el.dataset.rubricNotes as 'E1' | 'E2';
        this.state.writingRubric[taskId].notes = el.value;
        this.persist();
        return;
      }

      if (el instanceof HTMLTextAreaElement && el.dataset.oralNote) {
        this.state.oral.notes[el.dataset.oralNote] = el.value;
        this.persist();
        return;
      }

      if (el instanceof HTMLTextAreaElement && el.dataset.oralRubricNotes !== undefined) {
        this.state.oral.rubric.notes = el.value;
        this.persist();
        return;
      }

      if (el instanceof HTMLInputElement && el.dataset.llmField === 'endpoint') {
        this.llmEndpoint = el.value;
        return;
      }

      if (el instanceof HTMLInputElement && el.dataset.llmField === 'model') {
        this.llmModel = el.value;
        return;
      }
    });

    this.root.addEventListener('change', (e) => {
      const el = e.target as HTMLElement;

      if (el instanceof HTMLInputElement && el.type === 'file' && el.dataset.importAudio) {
        const track = el.dataset.importAudio as AudioTrackId;
        const file = el.files?.[0];
        if (file) {
          void this.audio.importLocalFile(track, file);
        }
        return;
      }

      if (el instanceof HTMLInputElement && el.type === 'radio' && el.dataset.choiceItem) {
        if (this.isMainReadOnly()) return;
        const id = el.dataset.choiceItem;
        this.state.answers[id] = el.value;
        this.persist();
        this.updateNavPill(id);
        this.updateHeaderAndRailCounts();
        return;
      }

      if (el instanceof HTMLSelectElement && el.dataset.matchItem) {
        if (this.isMainReadOnly()) return;
        const id = el.dataset.matchItem;
        this.state.answers[id] = el.value;
        this.persist();
        this.updateNavPill(id);
        this.updateHeaderAndRailCounts();
        const grp = el.dataset.matchGroup as 'B3' | 'D2' | undefined;
        if (grp) this.updateDuplicateHintsAndUsedChips(grp);
        return;
      }

      if (el instanceof HTMLInputElement && el.type === 'radio' && el.dataset.unit7Choice) {
        if (this.state.unit7.status === 'submitted') return;
        this.state.unit7.answers[el.dataset.unit7Choice] = el.value;
        this.persist();
        return;
      }

      if (el instanceof HTMLSelectElement && el.dataset.rubricTask && el.dataset.rubricCrit) {
        const taskId = el.dataset.rubricTask as 'E1' | 'E2';
        const crit = el.dataset.rubricCrit as 'completion' | 'grammar' | 'vocabulary' | 'coherence';
        this.state.writingRubric[taskId][crit] = el.value === '' ? null : Number(el.value);
        this.persist();
        this.render();
        return;
      }

      if (el instanceof HTMLSelectElement && el.dataset.oralRubricCrit) {
        const crit = el.dataset.oralRubricCrit as 'fulfillment' | 'intelligibility' | 'grammar' | 'vocabulary';
        this.state.oral.rubric[crit] = el.value === '' ? null : Number(el.value);
        this.persist();
        this.render();
        return;
      }
    });
  }

  private downloadFile(filename: string, content: string, mime: string): void {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  private async runLocalLlmGrader(taskId: 'E1' | 'E2'): Promise<void> {
    const text = this.state.writing[taskId].trim();
    if (!text) {
      this.llmStatus[taskId] = 'Testo vuoto: puoi assegnare 0 direttamente con la rubrica manuale.';
      this.render();
      return;
    }
    this.llmStatus[taskId] = 'Valutazione locale in corso...';
    this.render();

    const task = WRITING_TASKS.find((t) => t.id === taskId)!;
    const prompt = [
      'Grade this Italian A1 writing task strictly according to the rubric.',
      `Task: ${task.title} — ${task.instructions}`,
      `Candidate response: """${text}"""`,
      'Return ONLY valid JSON with integer keys: {"completion":0..4,"grammar":0..3,"vocabulary":0..2,"coherence":0..1,"justification":"short note explaining each criterion"}.',
      'Do not require matching any single sample answer; minor errors are compatible with A1 communication. Do not penalize proper names or personal facts.',
    ].join('\n');

    try {
      const res = await fetch(this.llmEndpoint.trim(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: this.llmModel.trim(),
          temperature: 0.1,
          messages: [{ role: 'user', content: prompt }],
        }),
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
      const raw = data.choices?.[0]?.message?.content ?? '';
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error('Risposta non in formato JSON.');
      const parsed = JSON.parse(jsonMatch[0]) as {
        completion: number;
        grammar: number;
        vocabulary: number;
        coherence: number;
        justification?: string;
      };
      this.state.writingRubric[taskId] = {
        completion: Math.max(0, Math.min(4, Math.round(parsed.completion))),
        grammar: Math.max(0, Math.min(3, Math.round(parsed.grammar))),
        vocabulary: Math.max(0, Math.min(2, Math.round(parsed.vocabulary))),
        coherence: Math.max(0, Math.min(1, Math.round(parsed.coherence))),
        notes: parsed.justification ?? '',
      };
      this.llmStatus[taskId] = 'Rubrica compilata dal modello locale. Puoi modificare manualmente ogni criterio.';
      this.persist();
    } catch (err) {
      this.llmStatus[taskId] = `Valutazione locale non disponibile (${err instanceof Error ? err.message : 'errore di rete'}). Usa la rubrica manuale qui sopra.`;
    }
    this.render();
  }

  private async startOralRecording(taskId: string): Promise<void> {
    this.oralError = '';
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      this.oralError = 'Registrazione microfono non supportata in questo browser. Usa la modalità senza microfono.';
      this.render();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.recordedChunks = [];
      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) this.recordedChunks.push(ev.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(this.recordedChunks, { type: recorder.mimeType || 'audio/webm' });
        if (this.oralRecordings[taskId]) URL.revokeObjectURL(this.oralRecordings[taskId]);
        this.oralRecordings[taskId] = URL.createObjectURL(blob);
        this.recordingTaskId = null;
        this.mediaRecorder = null;
        this.render();
      };
      this.mediaRecorder = recorder;
      this.recordingTaskId = taskId;
      recorder.start();
      this.render();
    } catch {
      this.oralError = 'Permesso microfono negato o non disponibile. Puoi continuare in modalità senza microfono.';
      this.state.oral.noMicMode = true;
      this.persist();
      this.render();
    }
  }

  private stopOralRecording(): void {
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      this.mediaRecorder.stop();
    }
  }

  // ==================== RENDERING ====================

  private render(): void {
    const view = this.state.activeView;
    const showSectionTabs = this.state.status !== 'not_started';

    this.root.innerHTML = `
      ${this.renderHeader()}
      ${showSectionTabs ? this.renderSectionTabs() : ''}
      <main id="main-content" class="app-main" tabindex="-1">
        ${
          view === 'setup'
            ? this.renderSetup()
            : view === 'results'
              ? this.renderResults()
              : view === 'unit7'
                ? this.renderUnit7()
                : view === 'drill'
                  ? this.renderDrill()
                  : view === 'oral'
                    ? this.renderOral()
                    : this.renderMainSection(view)
        }
      </main>
      ${this.renderModal()}
    `;
  }

  private renderHeader(): string {
    const isRunning = this.state.status === 'in_progress';
    const isSubmitted = this.state.status === 'submitted';
    const remainingSec =
      isRunning && this.state.mode === 'exam' && this.state.deadlineAt !== null
        ? Math.max(0, Math.ceil((this.state.deadlineAt - Date.now()) / 1000))
        : EXAM_DURATION_SECONDS;

    return `
      <header class="app-header">
        <div class="header-inner">
          <div class="brand">
            <h1 class="brand-title">Italiano A1 Bianco — Esame di simulazione</h1>
            <span class="brand-sub">UniPD CLA · Volentieri! A1</span>
          </div>
          <div class="header-controls">
            ${
              this.state.status !== 'not_started'
                ? `<span class="status-chip ${this.state.mode === 'exam' ? 'mode-exam' : 'mode-study'}">${
                    this.state.mode === 'exam' ? 'Modalità esame' : 'Modalità studio'
                  }</span>`
                : ''
            }
            ${
              isRunning && this.state.mode === 'exam'
                ? `<span class="status-chip ${remainingSec <= 600 ? 'timer-urgent' : ''}" aria-live="off" title="Tempo rimanente">
                    ${icons.clock()}
                    <span data-global-timer>${formatClock(remainingSec)}</span>
                  </span>`
                : isRunning && this.state.mode === 'study'
                  ? `<span class="status-chip">${icons.clock()} <span>Senza limite di tempo</span></span>`
                  : ''
            }
            ${
              this.state.status !== 'not_started'
                ? `<span class="status-chip" title="Quesiti oggettivi compilati">
                    <span data-progress-label>${this.getAnsweredCount()} / 71</span>
                  </span>`
                : ''
            }
            ${
              isRunning
                ? `<button type="button" class="btn btn-primary btn-sm" data-action="open-submit-modal">Consegna esame</button>`
                : ''
            }
            ${
              isSubmitted
                ? `<button type="button" class="btn btn-sm" data-action="nav-view" data-view="results">Risultati e revisione</button>`
                : ''
            }
            ${
              this.state.status !== 'not_started'
                ? `<button type="button" class="btn btn-ghost btn-sm" data-action="open-reset-modal" title="Azzera tentativo">${icons.reset()}<span>Azzera</span></button>`
                : ''
            }
            <button type="button" class="btn btn-ghost btn-sm" data-action="toggle-theme" aria-label="Cambia tema chiaro o scuro">
              ${this.state.theme === 'light' ? icons.moon() : icons.sun()}
            </button>
          </div>
        </div>
      </header>
    `;
  }

  private renderSectionTabs(): string {
    const view = this.state.activeView;
    const isSubmitted = this.state.status === 'submitted';
    const allowExtras = isSubmitted || this.state.mode === 'study';

    return `
      <nav class="section-nav-bar" aria-label="Sezioni dell'esame">
        <div class="section-nav-inner" role="tablist">
          ${MAIN_SECTIONS.map((sec) => {
            const total = sec.id === 'E' ? 2 : this.getItemsForSection(sec.id).length;
            const answered = this.getAnsweredCount(sec.id);
            const active = view === sec.id;
            return `
              <button
                type="button"
                role="tab"
                class="sec-tab ${active ? 'active' : ''}"
                aria-selected="${active}"
                data-action="nav-view"
                data-view="${sec.id}"
              >
                <span>${sec.id} · ${sec.title}</span>
                <span class="sec-tab-count" data-tab-count="${sec.id}">${answered}/${total}</span>
              </button>
            `;
          }).join('')}
          ${
            isSubmitted
              ? `<button type="button" role="tab" class="sec-tab ${view === 'results' ? 'active' : ''}" aria-selected="${view === 'results'}" data-action="nav-view" data-view="results">
                  <span>Risultati</span>
                </button>`
              : ''
          }
          ${
            allowExtras
              ? `
                <button type="button" role="tab" class="sec-tab ${view === 'unit7' ? 'active' : ''}" aria-selected="${view === 'unit7'}" data-action="nav-view" data-view="unit7">
                  <span>Unità 7 (/12)</span>
                </button>
                <button type="button" role="tab" class="sec-tab ${view === 'drill' ? 'active' : ''}" aria-selected="${view === 'drill'}" data-action="nav-view" data-view="drill">
                  <span>Ripasso (20)</span>
                </button>
                <button type="button" role="tab" class="sec-tab ${view === 'oral' ? 'active' : ''}" aria-selected="${view === 'oral'}" data-action="nav-view" data-view="oral">
                  <span>Orale (/10)</span>
                </button>
              `
              : ''
          }
        </div>
      </nav>
    `;
  }

  private renderAudioHealthMarkup(): string {
    const items = this.audio.getHealth();
    return items
      .map((h) => {
        const group = AUDIO_GROUPS.find((g) => g.id === h.id)!;
        const badge =
          h.status === 'ready'
            ? `<span class="badge badge-ok">${icons.check()} Pronto · ${formatShortTime(h.duration ?? 0)}</span>`
            : h.status === 'checking'
              ? `<span class="badge badge-neutral">Verifica in corso...</span>`
              : `<span class="badge badge-err">${icons.alert()} Non disponibile</span>`;
        const srcTag =
          h.sourceKind === 'embedded'
            ? 'incorporato'
            : h.sourceKind === 'imported'
              ? 'importato'
              : 'locale';
        return `
          <div class="audio-health-row" data-health-track="${h.id}">
            <div class="audio-health-meta">
              ${icons.volume()}
              <strong>${esc(group.title)}</strong>
              <span class="badge badge-neutral">${esc(group.filename)} · ${srcTag}</span>
              ${badge}
            </div>
            <label class="btn btn-sm" aria-label="Sostituisci ${esc(group.filename)}">
              ${icons.upload()}
              <span>Sostituisci</span>
              <input type="file" accept="audio/mpeg,audio/mp3,audio/*" class="sr-only" data-import-audio="${h.id}" />
            </label>
          </div>
        `;
      })
      .join('');
  }

  private renderSetup(): string {
    const allReady = this.audio.allAudioReady();
    const hasInProgress = this.state.status === 'in_progress';
    const hasSubmitted = this.state.status === 'submitted';

    return `
      <div class="sheet sheet-narrow">
        <h1>Simulazione d'esame — Italiano A1 Bianco (UniPD CLA)</h1>
        <p class="lead">
          Simulazione completa di preparazione per la prova finale del corso Erasmus di Italiano A1 Bianco
          (Università di Padova, Centro Linguistico di Ateneo, docente Luigi Pescina, 16 dicembre 2026 ore 10:30,
          3 ECTS con valutazione idoneo/non idoneo; il requisito di frequenza del 70% non coincide con la soglia d'esame),
          allineata al manuale <em>Volentieri! Corso di lingua e cultura italiana, livello A1</em> (Loescher, ISBN 9788858335901).
          Poiché la struttura esatta della prova docente non è pubblicata nell'avviso del corso, questa è una simulazione
          completa allineata al libro di testo e non una replica ufficiale dell'esame.
        </p>

        <table class="data-table">
          <thead>
            <tr>
              <th>Sezione</th>
              <th class="num">Quesiti</th>
              <th class="num">Minuti consigliati</th>
              <th class="num">Punti</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>A — Ascolto</td><td class="num">16</td><td class="num">20</td><td class="num">20</td></tr>
            <tr><td>B — Lettura</td><td class="num">15</td><td class="num">20</td><td class="num">20</td></tr>
            <tr><td>C — Grammatica</td><td class="num">30</td><td class="num">30</td><td class="num">30</td></tr>
            <tr><td>D — Lessico e comunicazione</td><td class="num">10</td><td class="num">10</td><td class="num">10</td></tr>
            <tr><td>E — Scrittura</td><td class="num">2 prove</td><td class="num">20</td><td class="num">20</td></tr>
          </tbody>
          <tfoot>
            <tr>
              <td>Totale prova principale (Unità 0–6)</td>
              <td class="num">71 + 2</td>
              <td class="num">100</td>
              <td class="num">100</td>
            </tr>
          </tfoot>
        </table>

        <p class="lead" style="font-size: 0.9rem;">
          Timer globale unico di 100 minuti (puoi passare liberamente tra le sezioni; consegna automatica allo scadere).
          Soglia diagnostica di prontezza: <strong>80/100</strong> (parametro interno di preparazione, non soglia ufficiale).
          L'estensione su <strong>Unità 7 (/12)</strong>, il ripasso mirato e la <strong>prova orale (/10)</strong> sono separati e non modificano il punteggio principale.
        </p>

        <h2>Modalità di svolgimento</h2>
        <div class="mode-selector" role="group" aria-label="Seleziona modalità">
          <button
            type="button"
            class="mode-option"
            aria-pressed="${this.state.mode === 'exam'}"
            data-action="select-mode"
            data-mode="exam"
          >
            <span class="mode-option-title">Modalità esame (100 minuti)</span>
            <span class="mode-option-desc">
              Timer continuo non pausabile, massimo 2 ascolti completati per traccia, correttore ortografico disattivato,
              soluzioni e trascrizioni nascoste fino alla consegna.
            </span>
          </button>
          <button
            type="button"
            class="mode-option"
            aria-pressed="${this.state.mode === 'study'}"
            data-action="select-mode"
            data-mode="study"
          >
            <span class="mode-option-title">Modalità studio (senza timer)</span>
            <span class="mode-option-desc">
              Stessi quesiti senza limite di tempo, riascolto libero con barra di avanzamento,
              accesso immediato a diagnostica Unità 7, ripasso mirato e prova orale.
            </span>
          </button>
        </div>

        <h2>Verifica tracce audio (Sezione A)</h2>
        <p class="lead" style="font-size: 0.9rem; margin-bottom: 10px;">
          La modalità esame richiede che tutte e tre le tracce audio locali siano verificate prima dell'avvio.
          Puoi eventualmente importare file locali con i nomi esatti (<code>ascolto_1.mp3</code>, <code>ascolto_2.mp3</code>, <code>ascolto_3.mp3</code>).
        </p>
        <div class="audio-health-list" data-audio-health-container>
          ${this.renderAudioHealthMarkup()}
        </div>

        <div class="callout callout-warn" data-audio-warning ${allReady || this.state.mode !== 'exam' ? 'hidden' : ''}>
          <strong>Audio in attesa di verifica:</strong> attendi il caricamento oppure importa i file MP3 locali per abilitare la modalità esame.
        </div>

        <div class="btn-row" style="margin-top: 22px;">
          ${
            hasInProgress || hasSubmitted
              ? `<button type="button" class="btn btn-primary" data-action="resume-exam">
                  ${hasSubmitted ? 'Apri risultati e revisione' : 'Riprendi esame in corso'}
                </button>
                <button type="button" class="btn" data-action="open-reset-modal">Inizia un nuovo tentativo</button>`
              : `<button
                  type="button"
                  class="btn btn-primary"
                  data-action="start-exam"
                  ${this.state.mode === 'exam' && !allReady ? 'disabled' : ''}
                >
                  Inizia la simulazione
                </button>`
          }
          ${
            this.state.mode === 'study'
              ? `<button type="button" class="btn" data-action="nav-view" data-view="unit7">Apri diagnostica Unità 7 (/12)</button>
                 <button type="button" class="btn" data-action="nav-view" data-view="drill">Apri ripasso mirato (20)</button>
                 <button type="button" class="btn" data-action="nav-view" data-view="oral">Apri prova orale (/10)</button>`
              : ''
          }
        </div>
      </div>
    `;
  }

  private renderMainSection(section: MainSectionId): string {
    const meta = MAIN_SECTIONS.find((s) => s.id === section)!;
    const secIndex = MAIN_SECTIONS.findIndex((s) => s.id === section);
    const prevSec = secIndex > 0 ? MAIN_SECTIONS[secIndex - 1] : null;
    const nextSec = secIndex < MAIN_SECTIONS.length - 1 ? MAIN_SECTIONS[secIndex + 1] : null;
    const readOnly = this.isMainReadOnly();

    let body = '';
    if (section === 'A') body = this.renderSectionA();
    else if (section === 'B') body = this.renderSectionB();
    else if (section === 'C') body = this.renderSectionC();
    else if (section === 'D') body = this.renderSectionD();
    else body = this.renderSectionE();

    return `
      <div class="exam-grid">
        <section class="sheet" aria-labelledby="section-heading">
          ${
            readOnly
              ? `<div class="callout callout-ok">
                  <strong>Esame consegnato (sola lettura).</strong> Le risposte sono bloccate.
                  <button type="button" class="btn btn-sm" style="margin-left: 10px;" data-action="nav-view" data-view="results">Vai a risultati e correzioni</button>
                </div>`
              : ''
          }
          <h1 id="section-heading">${esc(meta.code)} — ${esc(meta.title)}</h1>
          <p class="lead" style="font-size: 0.9rem; margin-bottom: 10px;">
            ${esc(meta.itemCountLabel)} · Tempo consigliato: ${meta.recommendedMinutes} minuti · Valore: ${meta.maxPoints} punti
          </p>
          <div class="instructions-box">${esc(meta.instructions)}</div>

          ${body}

          <div class="section-footer">
            <div>
              ${
                prevSec
                  ? `<button type="button" class="btn" data-action="nav-view" data-view="${prevSec.id}">
                      ${icons.chevronLeft()} <span>${prevSec.id} · ${prevSec.title}</span>
                    </button>`
                  : ''
              }
            </div>
            <div class="btn-row">
              ${
                nextSec
                  ? `<button type="button" class="btn btn-primary" data-action="nav-view" data-view="${nextSec.id}">
                      <span>${nextSec.id} · ${nextSec.title}</span> ${icons.chevronRight()}
                    </button>`
                  : !readOnly
                    ? `<button type="button" class="btn btn-primary" data-action="open-submit-modal">Consegna esame</button>`
                    : `<button type="button" class="btn btn-primary" data-action="nav-view" data-view="results">Risultati e revisione</button>`
              }
            </div>
          </div>
        </section>
        ${this.renderNavRail(section)}
      </div>
    `;
  }

  private renderNavRail(section: MainSectionId): string {
    const items = this.getItemsForSection(section);
    const flaggedCount = this.getFlaggedCount();
    return `
      <aside class="nav-rail" aria-label="Navigazione quesiti">
        <div class="nav-rail-title">
          <span>Quesiti Sezione ${section}</span>
          <span class="tabular" style="font-size: 0.8rem; color: var(--ink-muted);" data-rail-section-count="${section}">
            ${section === 'E' ? `${this.getAnsweredCount('E')}/2` : `${this.getAnsweredCount(section)}/${items.length}`}
          </span>
        </div>
        ${
          section === 'E'
            ? `<div class="btn-row" style="margin-bottom: 14px;">
                <button type="button" class="btn btn-sm" data-action="jump-item" data-nav-item="E1">E1 · Immagine</button>
                <button type="button" class="btn btn-sm" data-action="jump-item" data-nav-item="E2">E2 · Messaggio</button>
              </div>`
            : `<div class="item-grid">
                ${items
                  .map((it) => {
                    const answered = (this.state.answers[it.id] ?? '').trim().length > 0;
                    const flagged = Boolean(this.state.flagged[it.id]);
                    return `<button
                      type="button"
                      class="nav-pill ${answered ? 'is-answered' : ''} ${flagged ? 'is-flagged' : ''}"
                      data-action="jump-item"
                      data-nav-item="${it.id}"
                      aria-label="Vai al quesito ${it.id}${answered ? ', compilato' : ', non compilato'}${flagged ? ', contrassegnato' : ''}"
                    >${it.id}</button>`;
                  })
                  .join('')}
              </div>`
        }
        <div class="rail-legend">
          <span><span class="legend-dot" style="background: var(--ok);"></span>Compilato</span>
          <span><span class="legend-dot" style="background: var(--warn);"></span>Da rivedere (<span data-rail-flag-count>${flaggedCount}</span>)</span>
        </div>
        <hr class="divider" style="margin: 12px 0;" />
        <div style="font-size: 0.84rem; color: var(--ink-muted); margin-bottom: 10px;">
          Avanzamento oggettivo totale: <strong class="tabular" data-rail-total-count>${this.getAnsweredCount()} / 71</strong>
        </div>
        ${
          this.state.status === 'in_progress'
            ? `<button type="button" class="btn btn-primary" style="width: 100%;" data-action="open-submit-modal">Consegna esame</button>`
            : `<button type="button" class="btn btn-primary" style="width: 100%;" data-action="nav-view" data-view="results">Vai ai risultati</button>`
        }
      </aside>
    `;
  }

  private renderAudioPanelInner(trackId: AudioTrackId): string {
    const group = AUDIO_GROUPS.find((g) => g.id === trackId)!;
    const rt = this.audio.getRuntime(trackId);
    const isStudy = this.state.mode === 'study';
    const locked = !isStudy && (rt.completedPasses >= 2 || this.isMainReadOnly());
    const pct = rt.duration > 0 ? Math.min(100, (rt.currentTime / rt.duration) * 100) : 0;

    let statusText = 'Pronta per l’avvio';
    if (rt.phase === 'reading') statusText = `Lettura domande: ${rt.phaseSecondsLeft} s`;
    else if (rt.phase === 'playing') statusText = `Riproduzione in corso (ascolto ${rt.completedPasses + 1}${isStudy ? '' : ' di 2'})`;
    else if (rt.phase === 'pause_between') statusText = `Pausa tra i due ascolti: ${rt.phaseSecondsLeft} s`;
    else if (rt.phase === 'checking') statusText = `Controllo risposte: ${rt.phaseSecondsLeft} s`;
    else if (rt.phase === 'completed') statusText = 'Due ascolti completati';
    else if (rt.phase === 'error') statusText = 'Errore di riproduzione';

    return `
      <div class="audio-panel-header">
        <div>
          <h3 class="audio-panel-title">${esc(group.title)}</h3>
          <p class="audio-panel-sub">${esc(group.subtitle)}</p>
        </div>
        <span class="badge ${rt.phase === 'error' ? 'badge-err' : rt.phase === 'completed' ? 'badge-ok' : 'badge-neutral'}">
          ${isStudy ? `Ascolti: ${rt.completedPasses} (studio)` : `Ascolti completati: ${rt.completedPasses} / 2`}
        </span>
      </div>

      ${
        rt.phase === 'error' && rt.errorMessage
          ? `<div class="callout callout-err" style="margin: 8px 0 12px;">${esc(rt.errorMessage)}</div>`
          : ''
      }

      ${
        isStudy
          ? `<input
              type="range"
              class="audio-scrubber"
              min="0"
              max="${rt.duration > 0 ? rt.duration.toFixed(1) : 100}"
              step="0.5"
              value="${rt.currentTime.toFixed(1)}"
              aria-label="Avanzamento ${esc(group.title)}"
              data-audio-seek="${trackId}"
            />`
          : `<div class="audio-progress-track" role="progressbar" aria-label="Avanzamento ${esc(group.title)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}">
              <div class="audio-progress-fill" style="width: ${pct.toFixed(1)}%;"></div>
            </div>`
      }

      <div class="audio-controls-row">
        <span class="tabular" style="font-size: 0.86rem; color: var(--ink-muted);">
          <strong>${esc(statusText)}</strong> · ${formatShortTime(rt.currentTime)} / ${formatShortTime(rt.duration)}
        </span>
        <div class="btn-row">
          ${
            isStudy
              ? `<button type="button" class="btn btn-primary btn-sm" data-action="audio-study-toggle" data-track="${trackId}">
                  ${rt.phase === 'playing' ? `${icons.pause()} <span>Pausa</span>` : `${icons.play()} <span>Riproduci</span>`}
                </button>`
              : rt.phase === 'error'
                ? `<button type="button" class="btn btn-primary btn-sm" data-action="audio-retry" data-track="${trackId}">
                    ${icons.play()} <span>Riprova ascolto</span>
                  </button>`
                : rt.phase === 'idle' && !locked
                  ? `<button type="button" class="btn btn-primary btn-sm" data-action="audio-start" data-track="${trackId}">
                      ${icons.play()} <span>${rt.completedPasses === 0 ? `Avvia lettura (${group.readSeconds} s) e ascolto` : 'Avvia 2° ascolto'}</span>
                    </button>
                    ${
                      rt.completedPasses === 0
                        ? `<button type="button" class="btn btn-sm" data-action="audio-start" data-track="${trackId}" data-skip-reading="true">
                            Ascolta subito
                          </button>`
                        : ''
                    }`
                  : rt.phase === 'reading' || rt.phase === 'pause_between' || rt.phase === 'checking'
                    ? `<button type="button" class="btn btn-sm" data-action="audio-skip-phase" data-track="${trackId}">
                        ${rt.phase === 'checking' ? 'Termina controllo' : 'Avvia subito ascolto'}
                      </button>`
                    : rt.phase === 'playing'
                      ? `<span class="badge badge-neutral">Riproduzione in corso</span>`
                      : `<span class="badge badge-ok">${icons.check()} Completata</span>`
          }
        </div>
      </div>
    `;
  }

  private renderSectionA(): string {
    return AUDIO_GROUPS.map((group) => {
      const items = SECTION_A_ITEMS.filter((i) => i.group === group.id);
      return `
        <div class="audio-panel" data-audio-panel="${group.id}">
          ${this.renderAudioPanelInner(group.id)}
        </div>
        <div class="question-list">
          ${items.map((item) => this.renderObjectiveQuestionBlock(item)).join('')}
        </div>
      `;
    }).join('<hr class="divider" />');
  }

  private renderSectionB(): string {
    const b1Items = SECTION_B_ITEMS.filter((i) => i.group === 'B1');
    const b2Items = SECTION_B_ITEMS.filter((i) => i.group === 'B2');
    const b3Items = SECTION_B_ITEMS.filter((i) => i.group === 'B3');
    const b3Counts: Record<string, number> = {};
    for (const it of b3Items) {
      const v = this.state.answers[it.id] ?? '';
      if (v) b3Counts[v] = (b3Counts[v] ?? 0) + 1;
    }

    return `
      <h2>B1 — ${esc(B1_PASSAGE.title)}</h2>
      <p class="lead" style="font-size: 0.92rem; margin-bottom: 10px;">${esc(B1_PASSAGE.instructions)}</p>
      <article class="reading-passage" aria-label="Testo di lettura: ${esc(B1_PASSAGE.title)}">
        <p style="margin: 0;">${esc(B1_PASSAGE.text)}</p>
      </article>
      <div class="question-list">
        ${b1Items.map((item) => this.renderObjectiveQuestionBlock(item)).join('')}
      </div>

      <hr class="divider" />

      <h2>B2 — Leggi gli avvisi e indica Vero o Falso</h2>
      <div class="notices-grid">
        ${B2_NOTICES.map(
          (n) => `
            <article class="notice-box" aria-labelledby="${n.id}">
              <h3 id="${n.id}" class="notice-heading">${esc(n.heading)}</h3>
              ${n.lines.map((line) => `<p>${esc(line)}</p>`).join('')}
            </article>
          `,
        ).join('')}
      </div>
      <div class="question-list">
        ${b2Items.map((item) => this.renderObjectiveQuestionBlock(item)).join('')}
      </div>

      <hr class="divider" />

      <h2>B3 — Abbina le persone agli annunci</h2>
      <p class="lead" style="font-size: 0.92rem; margin-bottom: 10px;">${esc(B3_INSTRUCTIONS)}</p>
      <div class="match-layout">
        <div class="match-notices-panel" aria-label="Annunci da A a G">
          ${B3_NOTICES.map(
            (n) => `
              <div class="match-notice-row ${(b3Counts[n.id] ?? 0) > 0 ? 'is-used' : ''}" data-b3-notice="${n.id}">
                <span class="match-letter">${n.id}</span>
                <span>${esc(n.text)}</span>
              </div>
            `,
          ).join('')}
        </div>
        <div class="question-list">
          ${b3Items
            .map((item) => {
              const selected = this.state.answers[item.id] ?? '';
              const flagged = Boolean(this.state.flagged[item.id]);
              const isDup = selected !== '' && (b3Counts[selected] ?? 0) > 1;
              return `
                <div class="question-block ${flagged ? 'is-flagged' : ''}" id="item-${item.id}">
                  <div class="question-head">
                    <label class="question-prompt" for="select-${item.id}">
                      <span class="q-id">${item.id}</span>${esc(item.prompt)}
                    </label>
                    ${this.renderFlagButton(item.id, flagged)}
                  </div>
                  <select
                    id="select-${item.id}"
                    class="select-input select-input-full"
                    data-match-item="${item.id}"
                    data-match-group="B3"
                    ${this.isMainReadOnly() ? 'disabled' : ''}
                  >
                    <option value="">— Seleziona un annuncio (A–G) —</option>
                    ${(item.options ?? [])
                      .map(
                        (opt) =>
                          `<option value="${esc(opt.id)}" ${selected === opt.id ? 'selected' : ''}>${esc(opt.id)} — ${esc(B3_NOTICES.find((n) => n.id === opt.id)?.text.slice(0, 56) ?? '')}…</option>`,
                      )
                      .join('')}
                  </select>
                  <div class="dup-hint" data-dup-hint="${item.id}" aria-live="polite">
                    ${isDup ? 'Opzione selezionata più di una volta — puoi cambiarla o azzerarla.' : ''}
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  private renderClozeParagraph(paragraph: ClozeParagraph, items: ObjectiveItem[], mode: 'fill' | 'match'): string {
    const readOnly = this.isMainReadOnly();
    const noSpell = this.state.mode === 'exam' ? 'spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off"' : 'autocomplete="off"';
    const d2Counts: Record<string, number> = {};
    if (mode === 'match') {
      for (const it of items) {
        const v = this.state.answers[it.id] ?? '';
        if (v) d2Counts[v] = (d2Counts[v] ?? 0) + 1;
      }
    }

    return `
      <h2>${esc(paragraph.title)}</h2>
      <p class="lead" style="font-size: 0.92rem; margin-bottom: 10px;">${esc(paragraph.instructions)}</p>
      ${
        mode === 'match'
          ? `<div class="word-bank" aria-label="Riquadro delle parole disponibili">
              ${D2_WORD_BANK.map(
                (w) => `<span class="word-chip ${(d2Counts[w] ?? 0) > 0 ? 'is-used' : ''}" data-d2-chip="${esc(w)}">${esc(w)}</span>`,
              ).join('')}
            </div>`
          : ''
      }
      <div class="cloze-box">
        ${paragraph.lines
          .map(
            (line) => `
              <p class="cloze-line">
                ${line
                  .map((seg) => {
                    if (seg.text !== undefined) return esc(seg.text);
                    const id = seg.itemId!;
                    const item = items.find((i) => i.id === id)!;
                    const val = this.state.answers[id] ?? '';
                    const ariaLabel = item.ariaContext ?? `${id}: ${item.prompt}`;

                    if (mode === 'match') {
                      const isDup = val !== '' && (d2Counts[val] ?? 0) > 1;
                      return `
                        <span class="cloze-slot" id="item-${id}">
                          <span class="cloze-tag">[${id}]</span>
                          <select
                            class="select-input cloze-select"
                            aria-label="${esc(ariaLabel)}"
                            data-match-item="${id}"
                            data-match-group="D2"
                            ${readOnly ? 'disabled' : ''}
                          >
                            <option value="">— scegli —</option>
                            ${D2_WORD_BANK.map((w) => `<option value="${esc(w)}" ${val === w ? 'selected' : ''}>${esc(w)}</option>`).join('')}
                          </select>
                          <span class="dup-hint" data-dup-hint="${id}" style="margin: 0; font-size: 0.76rem;">${isDup ? '(duplicata)' : ''}</span>
                        </span>
                      `;
                    }

                    return `
                      <span class="cloze-slot" id="item-${id}">
                        <span class="cloze-tag">[${id}]</span>
                        <input
                          type="text"
                          class="text-input cloze-input"
                          value="${esc(val)}"
                          aria-label="${esc(ariaLabel)}"
                          data-fill-item="${id}"
                          ${noSpell}
                          ${readOnly ? 'disabled' : ''}
                        />
                        ${seg.cue ? `<span class="cloze-cue">${esc(seg.cue)}</span>` : ''}
                      </span>
                    `;
                  })
                  .join('')}
              </p>
            `,
          )
          .join('')}
      </div>
    `;
  }

  private renderSectionC(): string {
    const c1 = SECTION_C_ITEMS.filter((i) => i.group === 'C1');
    const c2 = SECTION_C_ITEMS.filter((i) => i.group === 'C2');
    const c3 = SECTION_C_ITEMS.filter((i) => i.group === 'C3');
    const c4 = SECTION_C_ITEMS.filter((i) => i.group === 'C4');
    const c5 = SECTION_C_ITEMS.filter((i) => i.group === 'C5');
    const c6 = SECTION_C_ITEMS.filter((i) => i.group === 'C6');

    return `
      <h2>C1 — Articoli e accordo</h2>
      <p class="lead" style="font-size: 0.92rem; margin-bottom: 12px;">Completa con l'articolo richiesto o scrivi al plurale.</p>
      <div class="question-list">${c1.map((i) => this.renderObjectiveQuestionBlock(i)).join('')}</div>

      <hr class="divider" />
      ${this.renderClozeParagraph(C2_PARAGRAPH, c2, 'fill')}

      <hr class="divider" />
      <h2>C3 — Programmi e preposizioni</h2>
      <p class="lead" style="font-size: 0.92rem; margin-bottom: 12px;">Completa le frasi con la forma corretta.</p>
      <div class="question-list">${c3.map((i) => this.renderObjectiveQuestionBlock(i)).join('')}</div>

      <hr class="divider" />
      ${this.renderClozeParagraph(C4_PARAGRAPH, c4, 'fill')}

      <hr class="divider" />
      <h2>C5 — La città, il ristorante e la salute</h2>
      <div class="question-list">${c5.map((i) => this.renderObjectiveQuestionBlock(i)).join('')}</div>

      <hr class="divider" />
      <h2>C6 — Ieri e oggi</h2>
      <p class="lead" style="font-size: 0.92rem; margin-bottom: 12px;">Usa il passato prossimo o stare + gerundio, come indicato.</p>
      <div class="question-list">${c6.map((i) => this.renderObjectiveQuestionBlock(i)).join('')}</div>
    `;
  }

  private renderSectionD(): string {
    const d1 = SECTION_D_ITEMS.filter((i) => i.group === 'D1');
    const d2 = SECTION_D_ITEMS.filter((i) => i.group === 'D2');

    return `
      <h2>D1 — Completa i dialoghi</h2>
      <p class="lead" style="font-size: 0.92rem; margin-bottom: 12px;">Scegli l'espressione più adatta alla situazione.</p>
      <div class="question-list">${d1.map((i) => this.renderObjectiveQuestionBlock(i)).join('')}</div>

      <hr class="divider" />
      ${this.renderClozeParagraph(D2_PARAGRAPH, d2, 'match')}
    `;
  }

  private renderSectionE(): string {
    const readOnly = this.isMainReadOnly();
    const noSpell =
      this.state.mode === 'exam'
        ? 'spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off"'
        : '';

    return WRITING_TASKS.map((task) => {
      const value = this.state.writing[task.id];
      const words = countWords(value);
      const useAlt = task.id === 'E1' && this.state.writing.E1AltUsed;

      return `
        <div class="question-block" id="item-${task.id}" style="margin-bottom: 22px;">
          <h2 style="margin-top: 0;">${esc(task.title)}</h2>
          <p class="lead" style="font-size: 0.95rem; margin-bottom: 12px;">
            ${esc(useAlt && task.altTaskPrompt ? task.altTaskPrompt : task.instructions)}
          </p>
          ${
            task.hasImage
              ? `
                ${
                  !useAlt
                    ? `<figure class="scene-frame" style="margin-left: 0; margin-right: 0;">
                        ${CAFE_SCENE_SVG}
                      </figure>`
                    : ''
                }
                <div style="margin-bottom: 12px;">
                  <button type="button" class="btn btn-sm" data-action="toggle-e1-alt" ${readOnly ? 'disabled' : ''}>
                    ${useAlt ? "Mostra l'immagine originale" : 'Usa alternativa accessibile senza immagine'}
                  </button>
                </div>
              `
              : ''
          }
          <label class="sr-only" for="writing-${task.id}">Testo per ${esc(task.title)}</label>
          <textarea
            id="writing-${task.id}"
            class="textarea-input"
            data-writing-task="${task.id}"
            placeholder="Scrivi qui la tua risposta in italiano..."
            ${noSpell}
            ${readOnly ? 'disabled' : ''}
          >${esc(value)}</textarea>
          <div class="word-counter-row">
            <span class="tabular">
              Conteggio: <strong data-word-count="${task.id}">${words} ${words === 1 ? 'parola' : 'parole'}</strong>
              (fascia indicativa: ${task.minWords}–${task.maxWords} parole)
            </span>
            <span>${this.state.mode === 'exam' ? 'Correttore ortografico disattivato' : 'Modalità studio'}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  private renderFlagButton(itemId: string, flagged: boolean): string {
    if (this.isMainReadOnly()) return '';
    return `
      <button
        type="button"
        class="flag-btn"
        aria-pressed="${flagged}"
        data-action="toggle-flag"
        data-item-id="${itemId}"
      >
        ${icons.flag(flagged)}
        <span>${flagged ? 'Contrassegnata' : 'Rivedi'}</span>
      </button>
    `;
  }

  private renderObjectiveQuestionBlock(item: ObjectiveItem): string {
    const val = this.state.answers[item.id] ?? '';
    const flagged = Boolean(this.state.flagged[item.id]);
    const readOnly = this.isMainReadOnly();
    const noSpell =
      this.state.mode === 'exam'
        ? 'spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off"'
        : 'autocomplete="off"';

    if (item.type === 'fill') {
      return `
        <div class="question-block ${flagged ? 'is-flagged' : ''}" id="item-${item.id}">
          <div class="question-head">
            <label class="question-prompt" for="fill-${item.id}">
              <span class="q-id">${item.id}</span>${esc(item.prompt)}
            </label>
            ${this.renderFlagButton(item.id, flagged)}
          </div>
          <input
            id="fill-${item.id}"
            type="text"
            class="text-input text-input-wide"
            value="${esc(val)}"
            data-fill-item="${item.id}"
            placeholder="Scrivi la risposta..."
            ${noSpell}
            ${readOnly ? 'disabled' : ''}
          />
        </div>
      `;
    }

    const inline = item.type === 'boolean' || (item.section === 'C' && item.type === 'choice');
    return `
      <fieldset class="question-block ${flagged ? 'is-flagged' : ''}" id="item-${item.id}" style="margin: 0;">
        <div class="question-head">
          <legend class="question-prompt" style="padding: 0;">
            <span class="q-id">${item.id}</span>${esc(item.prompt)}
          </legend>
          ${this.renderFlagButton(item.id, flagged)}
        </div>
        <div class="options-group ${inline ? 'options-inline' : ''}">
          ${(item.options ?? [])
            .map(
              (opt) => `
                <label class="option-label">
                  <input
                    type="radio"
                    name="q-${item.id}"
                    value="${esc(opt.id)}"
                    data-choice-item="${item.id}"
                    ${val === opt.id ? 'checked' : ''}
                    ${readOnly ? 'disabled' : ''}
                  />
                  ${item.type === 'choice' ? `<span class="option-key">${esc(opt.label)}</span>` : ''}
                  <span>${esc(opt.text)}</span>
                </label>
              `,
            )
            .join('')}
        </div>
      </fieldset>
    `;
  }

  private renderResults(): string {
    const score = gradeMainExam(this.state);
    const filteredItems = score.items.filter((item) => {
      if (this.reviewFilter === 'errors') return !item.isCorrect;
      if (this.reviewFilter === 'flagged') return Boolean(this.state.flagged[item.id]);
      if (this.reviewFilter === 'A' || this.reviewFilter === 'B' || this.reviewFilter === 'C' || this.reviewFilter === 'D') {
        return item.section === this.reviewFilter;
      }
      return true;
    });

    const totalUnanswered = score.items.filter((i) => i.isBlank).length;
    const totalWrong = score.items.filter((i) => !i.isBlank && !i.isCorrect).length;

    return `
      <div class="sheet">
        <h1>Risultati e revisione dell'esame</h1>
        <p class="lead">
          ${
            this.state.submissionReason === 'timeout'
              ? 'Il tempo di 100 minuti è scaduto e l’esame è stato consegnato automaticamente.'
              : 'Esame consegnato. Di seguito trovi il punteggio oggettivo, la rubrica per la produzione scritta, le correzioni ragionate e le trascrizioni audio.'
          }
        </p>

        <div class="score-banner">
          <div class="score-tile">
            <p class="score-tile-label">Punteggio oggettivo (A–D)</p>
            <p class="score-tile-value">${formatScore(score.objectivePoints)} / 80</p>
            <p class="score-tile-note">${formatPercent(score.objectivePercentage)} · ${totalWrong} errori · ${totalUnanswered} senza risposta</p>
          </div>
          <div class="score-tile">
            <p class="score-tile-label">Produzione scritta (Sezione E)</p>
            <p class="score-tile-value">
              ${
                score.writing.allGraded
                  ? `${score.writing.gradedPoints} / 20`
                  : score.writing.anyGraded
                    ? `${score.writing.gradedPoints} / 20 (parziale)`
                    : 'In attesa'
              }
            </p>
            <p class="score-tile-note">
              E1: ${score.writing.E1.status === 'graded' ? `${score.writing.E1.score}/10` : score.writing.E1.isBlank ? 'non consegnata (in attesa)' : 'da valutare'} ·
              E2: ${score.writing.E2.status === 'graded' ? `${score.writing.E2.score}/10` : score.writing.E2.isBlank ? 'non consegnata (in attesa)' : 'da valutare'}
            </p>
          </div>
          <div class="score-tile">
            <p class="score-tile-label">${score.completeTotal !== null ? 'Punteggio completo' : 'Punteggio provvisorio'}</p>
            <p class="score-tile-value">
              ${score.completeTotal !== null ? `${formatScore(score.completeTotal)} / 100` : `${formatScore(score.provisionalTotal)} / 100*`}
            </p>
            <p class="score-tile-note">
              ${
                score.completeTotal !== null
                  ? score.meetsReadinessTarget
                    ? 'Raggiunto obiettivo diagnostico (≥ 80/100; non è la soglia ufficiale).'
                    : 'Sotto obiettivo diagnostico di preparazione (80/100; non è la soglia ufficiale).'
                  : '*Provvisorio finché E1 ed E2 non sono valutate con la rubrica.'
              }
            </p>
          </div>
        </div>

        <table class="data-table">
          <thead>
            <tr>
              <th>Sezione</th>
              <th class="num">Corrette</th>
              <th class="num">Non risposte</th>
              <th class="num">Percentuale</th>
              <th class="num">Punteggio</th>
            </tr>
          </thead>
          <tbody>
            ${(['A', 'B', 'C', 'D'] as const)
              .map((secId) => {
                const s = score.sections[secId];
                const meta = MAIN_SECTIONS.find((m) => m.id === secId)!;
                return `
                  <tr>
                    <td>${secId} — ${esc(meta.title)}</td>
                    <td class="num">${s.correctCount} / ${s.totalItems}</td>
                    <td class="num">${s.unansweredCount}</td>
                    <td class="num">${formatPercent(s.percentage)}</td>
                    <td class="num"><strong>${formatScore(s.rawPoints)} / ${s.maxPoints}</strong></td>
                  </tr>
                `;
              })
              .join('')}
            <tr>
              <td>E — Scrittura (valutazione manuale / rubrica)</td>
              <td class="num">${(score.writing.E1.status === 'graded' ? 1 : 0) + (score.writing.E2.status === 'graded' ? 1 : 0)} / 2 valutate</td>
              <td class="num">${(score.writing.E1.isBlank ? 1 : 0) + (score.writing.E2.isBlank ? 1 : 0)} vuote</td>
              <td class="num">${score.writing.allGraded ? formatPercent((score.writing.gradedPoints / 20) * 100) : '—'}</td>
              <td class="num"><strong>${score.writing.allGraded ? `${score.writing.gradedPoints} / 20` : 'In attesa'}</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="btn-row" style="margin: 18px 0 26px;">
          <button type="button" class="btn btn-primary" data-action="export-json">${icons.download()}<span>Esporta tentativo (JSON)</span></button>
          <button type="button" class="btn" data-action="export-txt">${icons.download()}<span>Esporta report testo (.txt)</span></button>
          <button type="button" class="btn" data-action="copy-txt">${icons.copy()}<span>Copia report (.txt)</span></button>
          <button type="button" class="btn" data-action="nav-view" data-view="unit7">Diagnostica Unità 7 (/12)</button>
          <button type="button" class="btn" data-action="nav-view" data-view="drill">Ripasso mirato (20)</button>
          <button type="button" class="btn" data-action="nav-view" data-view="oral">Prova orale (/10)</button>
        </div>
        ${this.copyToast ? `<div class="callout callout-ok">${esc(this.copyToast)}</div>` : ''}

        <hr class="divider" />

        <h2>Valutazione produzione scritta (Sezione E — /20)</h2>
        <p class="lead" style="font-size: 0.92rem;">
          Valuta ciascuna prova per criterio (interi) oppure esporta il report .txt/.json per la correzione tramite un agente locale.
          Un testo vuoto resta <em>in attesa</em> finché non assegni esplicitamente 0 nella rubrica.
        </p>

        ${(['E1', 'E2'] as const).map((taskId) => this.renderWritingRubricCard(taskId)).join('')}

        <details class="transcript-block" style="margin-top: 16px;">
          <summary>Opzionale: valutazione locale tramite endpoint LLM compatibile OpenAI (disattivata per impostazione predefinita)</summary>
          <div style="margin-top: 12px;">
            <p style="font-size: 0.88rem; color: var(--ink-muted); margin-top: 0;">
              Nessun dato viene inviato automaticamente. Solo premendo i pulsanti qui sotto il testo viene inviato all'endpoint locale configurato (es. Ollama / llama.cpp).
            </p>
            <div class="btn-row" style="margin-bottom: 10px;">
              <label style="font-size: 0.85rem;">Endpoint:
                <input type="text" class="text-input" style="width: 300px;" value="${esc(this.llmEndpoint)}" data-llm-field="endpoint" />
              </label>
              <label style="font-size: 0.85rem;">Modello:
                <input type="text" class="text-input" style="width: 190px;" value="${esc(this.llmModel)}" data-llm-field="model" />
              </label>
            </div>
            <div class="btn-row">
              <button type="button" class="btn btn-sm" data-action="llm-grade-writing" data-task-id="E1">Valuta E1 con LLM locale</button>
              <button type="button" class="btn btn-sm" data-action="llm-grade-writing" data-task-id="E2">Valuta E2 con LLM locale</button>
            </div>
            ${this.llmStatus.E1 ? `<p style="font-size: 0.85rem; margin: 8px 0 0;"><strong>E1:</strong> ${esc(this.llmStatus.E1)}</p>` : ''}
            ${this.llmStatus.E2 ? `<p style="font-size: 0.85rem; margin: 6px 0 0;"><strong>E2:</strong> ${esc(this.llmStatus.E2)}</p>` : ''}
          </div>
        </details>

        <hr class="divider" />

        <h2>Trascrizioni audio (Sezione A — disponibili solo dopo la consegna)</h2>
        ${AUDIO_TRANSCRIPTS.map(
          (tr) => `
            <details class="transcript-block">
              <summary>${esc(tr.title)}</summary>
              <ul class="transcript-list">
                ${tr.lines
                  .map(
                    (l) =>
                      `<li>${l.situation ? `<strong>[Sit. ${l.situation}]</strong> ` : ''}<strong>${esc(l.speaker)}:</strong> ${esc(l.text)}</li>`,
                  )
                  .join('')}
              </ul>
            </details>
          `,
        ).join('')}

        <hr class="divider" />

        <h2>Revisione dettagliata dei quesiti oggettivi (A–D)</h2>
        <div class="btn-row" style="margin: 12px 0 18px;" role="group" aria-label="Filtra revisione">
          ${(
            [
              ['all', `Tutti (${score.items.length})`],
              ['errors', `Errori e vuote (${totalWrong + totalUnanswered})`],
              ['flagged', `Contrassegnati (${this.getFlaggedCount()})`],
              ['A', 'Sezione A'],
              ['B', 'Sezione B'],
              ['C', 'Sezione C'],
              ['D', 'Sezione D'],
            ] as Array<[ReviewFilter, string]>
          )
            .map(
              ([id, label]) =>
                `<button type="button" class="btn btn-sm ${this.reviewFilter === id ? 'btn-primary' : ''}" data-action="set-review-filter" data-filter="${id}">${label}</button>`,
            )
            .join('')}
        </div>

        ${
          filteredItems.length === 0
            ? `<p class="lead">Nessun quesito corrisponde al filtro selezionato.</p>`
            : filteredItems
                .map(
                  (item) => `
                    <article class="review-row ${item.isCorrect ? 'is-correct' : 'is-wrong'}">
                      <div class="review-meta">
                        <div>
                          <span class="q-id">${item.id}</span>
                          <strong>${esc(item.prompt)}</strong>
                        </div>
                        <div class="btn-row" style="gap: 6px;">
                          ${item.unitTags.map((t) => `<span class="badge badge-neutral">${esc(t)}</span>`).join('')}
                          <span class="badge ${item.isCorrect ? 'badge-ok' : item.isBlank ? 'badge-warn' : 'badge-err'}">
                            ${item.isCorrect ? `${icons.check()} Corretta` : item.isBlank ? 'Senza risposta (0)' : `${icons.x()} Errata`}
                          </span>
                        </div>
                      </div>
                      <div style="font-size: 0.9rem; display: flex; gap: 18px; flex-wrap: wrap; margin-bottom: 4px;">
                        <span>La tua risposta: <strong>${esc(item.candidateDisplay)}</strong></span>
                        <span>Soluzione: <strong>${esc(item.correctDisplay)}</strong></span>
                      </div>
                      <div style="font-size: 0.87rem; color: var(--ink-muted);">${esc(item.feedback)}</div>
                    </article>
                  `,
                )
                .join('')
        }
      </div>
    `;
  }

  private renderWritingRubricCard(taskId: 'E1' | 'E2'): string {
    const task = WRITING_TASKS.find((t) => t.id === taskId)!;
    const text = this.state.writing[taskId];
    const words = countWords(text);
    const rubric = this.state.writingRubric[taskId];
    const criteria = WRITING_RUBRIC_CRITERIA[taskId];
    const allSet = criteria.every((c) => rubric[c.id] !== null);
    const total = allSet ? criteria.reduce((sum, c) => sum + (rubric[c.id] as number), 0) : null;

    return `
      <div class="question-block" style="margin-bottom: 18px;">
        <div class="review-meta">
          <h3 style="margin: 0;">${esc(task.title)}</h3>
          <span class="badge ${total !== null ? 'badge-ok' : 'badge-warn'}">
            ${total !== null ? `Valutata: ${total} / 10` : words === 0 ? 'Testo vuoto — in attesa' : 'In attesa di valutazione'}
          </span>
        </div>
        <div class="reading-passage" style="font-family: var(--font-sans); font-size: 0.94rem; padding: 14px 16px; margin: 10px 0;">
          ${text.trim() ? esc(text) : '<em>(Nessuna risposta scritta dal candidato)</em>'}
        </div>
        <div style="font-size: 0.85rem; color: var(--ink-muted); margin-bottom: 10px;">
          Parole scritte: <strong class="tabular">${words}</strong> (fascia consigliata: ${task.minWords}–${task.maxWords})
          ${
            words === 0
              ? `<button type="button" class="btn btn-sm" style="margin-left: 10px;" data-action="mark-writing-zero" data-task-id="${taskId}">Assegna 0/10 (testo vuoto)</button>`
              : ''
          }
        </div>
        <div class="rubric-grid">
          ${criteria
            .map((c) => {
              const current = rubric[c.id];
              return `
                <div class="rubric-row">
                  <div style="max-width: 56ch;">
                    <strong>${esc(c.label)} (0–${c.maxPoints})</strong>
                    <div style="font-size: 0.84rem; color: var(--ink-muted);">${esc(c.description)}</div>
                  </div>
                  <select
                    class="select-input"
                    aria-label="${esc(taskId)} ${esc(c.label)}"
                    data-rubric-task="${taskId}"
                    data-rubric-crit="${c.id}"
                  >
                    <option value="">—</option>
                    ${Array.from({ length: c.maxPoints + 1 }, (_, n) => `<option value="${n}" ${current === n ? 'selected' : ''}>${n} / ${c.maxPoints}</option>`).join('')}
                  </select>
                </div>
              `;
            })
            .join('')}
        </div>
        <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-top: 8px;">
          Note del valutatore (${taskId}):
          <textarea
            class="textarea-input"
            style="min-height: 70px; margin-top: 4px;"
            data-rubric-notes="${taskId}"
            placeholder="Commento sui criteri o sugli errori principali..."
          >${esc(rubric.notes)}</textarea>
        </label>
        <details class="transcript-block" style="margin-top: 10px;">
          <summary>Esempio di risposta modello (solo riferimento, non unica soluzione valida)</summary>
          <p style="margin: 8px 0 0; font-size: 0.92rem;">${esc(WRITING_MODEL_ANSWERS[taskId])}</p>
        </details>
      </div>
    `;
  }

  private renderUnit7(): string {
    const u7 = this.state.unit7;
    const submitted = u7.status === 'submitted';
    const result = submitted ? gradeUnit7(u7.answers) : null;
    const leftSec =
      u7.status === 'in_progress' && u7.deadlineAt
        ? Math.max(0, Math.ceil((u7.deadlineAt - Date.now()) / 1000))
        : UNIT7_DURATION_SECONDS;

    return `
      <div class="sheet sheet-narrow">
        <h1>Estensione diagnostica — Unità 7 e ripasso del manuale (/12)</h1>
        <p class="lead">
          Sezione diagnostica indipendente (12 quesiti, 1 punto ciascuno, 10 minuti consigliati).
          <strong>Il punteggio di questa sezione è separato e non modifica in alcun modo il risultato dell'esame principale (/100).</strong>
        </p>

        ${
          u7.status === 'not_started'
            ? `<button type="button" class="btn btn-primary" data-action="start-unit7">Avvia diagnostica Unità 7 (10 min consigliati)</button>`
            : `
              <div class="btn-row" style="justify-content: space-between; margin-bottom: 18px;">
                <span class="status-chip">
                  ${icons.clock()}
                  <span data-unit7-timer>${submitted ? 'Completata' : formatClock(leftSec)}</span>
                </span>
                <div class="btn-row">
                  ${
                    !submitted
                      ? `<button type="button" class="btn btn-primary" data-action="submit-unit7">Verifica diagnostica Unità 7</button>`
                      : `<button type="button" class="btn" data-action="reset-unit7">Ripeti Unità 7</button>`
                  }
                </div>
              </div>

              ${
                result
                  ? `<div class="callout callout-ok" style="margin-bottom: 18px;">
                      <strong>Punteggio diagnostica Unità 7 (separato): ${result.correctCount} / 12 (${formatPercent(result.percentage)})</strong>
                    </div>`
                  : ''
              }

              <div class="question-list">
                ${UNIT7_ITEMS.map((item) => {
                  const val = u7.answers[item.id] ?? '';
                  const graded = result?.items.find((r) => r.id === item.id);
                  return `
                    <div class="question-block">
                      <div class="question-head">
                        <label class="question-prompt" for="u7-${item.id}">
                          <span class="q-id">${item.id}</span>${esc(item.prompt)}
                        </label>
                        ${
                          graded
                            ? `<span class="badge ${graded.isCorrect ? 'badge-ok' : 'badge-err'}">${graded.isCorrect ? 'Corretta' : 'Errata'}</span>`
                            : ''
                        }
                      </div>
                      ${
                        item.type === 'fill'
                          ? `<input
                              id="u7-${item.id}"
                              type="text"
                              class="text-input text-input-wide"
                              value="${esc(val)}"
                              data-unit7-fill="${item.id}"
                              autocomplete="off"
                              spellcheck="false"
                              ${submitted ? 'disabled' : ''}
                            />`
                          : `<div class="options-group options-inline">
                              ${(item.options ?? [])
                                .map(
                                  (opt) => `
                                    <label class="option-label">
                                      <input
                                        type="radio"
                                        name="u7-${item.id}"
                                        value="${esc(opt.id)}"
                                        data-unit7-choice="${item.id}"
                                        ${val === opt.id ? 'checked' : ''}
                                        ${submitted ? 'disabled' : ''}
                                      />
                                      <span>${esc(opt.text)}</span>
                                    </label>
                                  `,
                                )
                                .join('')}
                            </div>`
                      }
                      ${
                        graded
                          ? `<div style="margin-top: 8px; font-size: 0.88rem; color: var(--ink-muted);">
                              Soluzione: <strong>${esc(graded.correctDisplay)}</strong> — ${esc(graded.feedback)}
                            </div>`
                          : ''
                      }
                    </div>
                  `;
                }).join('')}
              </div>
            `
        }
      </div>
    `;
  }

  private renderDrill(): string {
    return `
      <div class="sheet sheet-narrow">
        <h1>Ripasso mirato opzionale (20 esercizi non valutati)</h1>
        <p class="lead">
          Esercizi mirati sulle forme chiave del manuale non incluse nella sezione C principale.
          Le soluzioni rimangono nascoste finché non premi «Verifica». Non incide sul punteggio dell'esame.
        </p>
        <div class="btn-row" style="margin-bottom: 18px;">
          <button type="button" class="btn btn-primary btn-sm" data-action="check-drill-all">Verifica tutti</button>
          <button type="button" class="btn btn-sm" data-action="reset-drill">Azzera esercizi</button>
        </div>
        <div class="question-list">
          ${GAP_DRILL_ITEMS.map((item) => {
            const val = this.state.drill.answers[item.id] ?? '';
            const checked = Boolean(this.state.drill.checked[item.id]);
            const ok = checked ? checkGapDrillItem(item, val) : false;
            return `
              <div class="question-block">
                <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;">
                  <label for="drill-${item.id}" style="font-size: 0.95rem; font-weight: 500;">
                    <span class="q-id">${item.id}</span>
                    ${esc(item.promptBefore)}
                    <input
                      id="drill-${item.id}"
                      type="text"
                      class="text-input cloze-input"
                      value="${esc(val)}"
                      data-drill-input="${item.id}"
                      autocomplete="off"
                      spellcheck="false"
                    />
                    ${esc(item.promptAfter)}
                  </label>
                  <button type="button" class="btn btn-sm" data-action="check-drill-item" data-drill-id="${item.id}">Verifica</button>
                </div>
                ${
                  checked
                    ? `<div style="margin-top: 8px; font-size: 0.88rem;">
                        <span class="badge ${ok ? 'badge-ok' : 'badge-err'}">${ok ? 'Corretta' : 'Da rivedere'}</span>
                        <span style="margin-left: 8px; color: var(--ink-muted);">Risposta attesa: <strong>${esc(item.displayAnswer)}</strong></span>
                      </div>`
                    : ''
                }
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  private renderOral(): string {
    const oral = this.state.oral;
    const task = ORAL_TASKS[oral.currentTaskIndex] ?? ORAL_TASKS[0];
    const leftSec =
      oral.status === 'in_progress' && oral.deadlineAt
        ? Math.max(0, Math.ceil((oral.deadlineAt - Date.now()) / 1000))
        : ORAL_DURATION_SECONDS;
    const summary = evaluateOralRubric(oral.rubric);

    return `
      <div class="sheet sheet-narrow">
        <h1>Prova orale opzionale (5–10 minuti · punteggio separato /10)</h1>
        <p class="lead">
          Un prompt alla volta, senza risposte modello durante la prova. Puoi esercitarti ad alta voce in modalità senza microfono
          oppure registrare localmente la tua voce (le registrazioni restano solo in memoria nel browser).
          La prova orale è indipendente dal punteggio principale (/100) e la pronuncia richiede valutazione umana o di un partner.
        </p>

        ${
          oral.status === 'not_started'
            ? `<div class="btn-row">
                <button type="button" class="btn btn-primary" data-action="start-oral">Avvia prova orale</button>
              </div>`
            : oral.status === 'in_progress'
              ? `
                <div class="btn-row" style="justify-content: space-between; margin-bottom: 16px;">
                  <div class="btn-row">
                    <span class="status-chip">${icons.clock()} <span data-oral-timer>${formatClock(leftSec)}</span></span>
                    <span class="badge badge-neutral">Prova ${oral.currentTaskIndex + 1} di ${ORAL_TASKS.length} · ${esc(task.durationHint)}</span>
                  </div>
                  <button type="button" class="btn btn-sm" data-action="oral-toggle-nomic">
                    ${oral.noMicMode ? `${icons.micOff()} <span>Modalità senza microfono (attiva)</span>` : `${icons.mic()} <span>Registrazione microfono (attiva)</span>`}
                  </button>
                </div>

                ${this.oralError ? `<div class="callout callout-warn">${esc(this.oralError)}</div>` : ''}

                <div class="question-block">
                  <h2 style="margin-top: 0;">${esc(task.title)}</h2>
                  <p class="instructions-box" style="font-size: 1.04rem;">${esc(task.prompt)}</p>
                  ${
                    task.hasImage
                      ? `<figure class="scene-frame" style="margin-left: 0; margin-right: 0;">${CAFE_SCENE_SVG}</figure>`
                      : ''
                  }
                  ${
                    task.partnerCue
                      ? `<div class="callout">
                          <strong>Battuta del partner / esaminatore:</strong> «${esc(task.partnerCue)}»
                        </div>`
                      : ''
                  }
                  ${
                    !oral.noMicMode
                      ? `<div class="btn-row" style="margin: 12px 0;">
                          <button type="button" class="btn ${this.recordingTaskId === task.id ? 'btn-danger' : 'btn-primary'} btn-sm" data-action="oral-record-toggle" data-oral-task-id="${task.id}">
                            ${icons.mic()}
                            <span>${this.recordingTaskId === task.id ? 'Interrompi registrazione' : 'Registra localmente'}</span>
                          </button>
                          ${
                            this.oralRecordings[task.id]
                              ? `<audio controls src="${this.oralRecordings[task.id]}"></audio>`
                              : ''
                          }
                        </div>`
                      : `<p style="font-size: 0.87rem; color: var(--ink-muted);">Modalità senza microfono attiva: rispondi ad alta voce da solo o con un partner.</p>`
                  }
                  <label style="display: block; font-size: 0.86rem; font-weight: 600; margin-top: 10px;">
                    Appunti del partner / autovalutazione (opzionale):
                    <textarea class="textarea-input" style="min-height: 76px; margin-top: 4px;" data-oral-note="${task.id}" placeholder="Annota parole chiave o punti da rivedere...">${esc(oral.notes[task.id] ?? '')}</textarea>
                  </label>
                </div>

                <div class="section-footer">
                  <button type="button" class="btn" data-action="oral-prev" ${oral.currentTaskIndex === 0 ? 'disabled' : ''}>
                    ${icons.chevronLeft()} <span>Precedente</span>
                  </button>
                  <div class="btn-row">
                    ${
                      oral.currentTaskIndex < ORAL_TASKS.length - 1
                        ? `<button type="button" class="btn btn-primary" data-action="oral-next"><span>Prossima prova</span> ${icons.chevronRight()}</button>`
                        : `<button type="button" class="btn btn-primary" data-action="finish-oral">Concludi e apri rubrica orale (/10)</button>`
                    }
                  </div>
                </div>
              `
              : `
                <div class="callout callout-ok">
                  <strong>Prova orale conclusa.</strong>
                  Punteggio rubrica (separato): <strong>${summary.score !== null ? `${summary.score} / 10` : 'In attesa di valutazione'}</strong>
                </div>
                <p class="lead" style="font-size: 0.9rem;">
                  Nota: la qualità della pronuncia e l'intelligibilità non vengono stimate automaticamente senza valutazione audio da parte di un esaminatore o partner.
                </p>
                <div class="rubric-grid">
                  ${ORAL_RUBRIC_CRITERIA.map((c) => {
                    const current = oral.rubric[c.id];
                    return `
                      <div class="rubric-row">
                        <div>
                          <strong>${esc(c.label)} (0–${c.maxPoints})</strong>
                          <div style="font-size: 0.84rem; color: var(--ink-muted);">${esc(c.description)}</div>
                        </div>
                        <select class="select-input" aria-label="Orale ${esc(c.label)}" data-oral-rubric-crit="${c.id}">
                          <option value="">—</option>
                          ${Array.from({ length: c.maxPoints + 1 }, (_, n) => `<option value="${n}" ${current === n ? 'selected' : ''}>${n} / ${c.maxPoints}</option>`).join('')}
                        </select>
                      </div>
                    `;
                  }).join('')}
                </div>
                <label style="display: block; font-size: 0.86rem; font-weight: 600; margin-top: 10px;">
                  Note complessive prova orale:
                  <textarea class="textarea-input" style="min-height: 76px; margin-top: 4px;" data-oral-rubric-notes>${esc(oral.rubric.notes)}</textarea>
                </label>
                <div class="btn-row" style="margin-top: 16px;">
                  <button type="button" class="btn" data-action="reset-oral">Ripeti prova orale</button>
                </div>
              `
        }
      </div>
    `;
  }

  private renderModal(): string {
    if (!this.modal) return '';

    if (this.modal === 'submit_confirm') {
      const answered = this.getAnsweredCount();
      const unanswered = 71 - answered;
      const writingDone = this.getAnsweredCount('E');
      const flagged = this.getFlaggedCount();
      return `
        <div class="modal-backdrop" role="presentation">
          <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <h2 id="modal-title">Confermi la consegna dell'esame?</h2>
            <p>
              Dopo la consegna le risposte diventeranno di sola lettura e verranno mostrati i punteggi, le correzioni e le trascrizioni audio.
            </p>
            <div class="callout" style="margin-bottom: 18px;">
              <div>Quesiti oggettivi compilati: <strong class="tabular">${answered} / 71</strong> (senza risposta: <strong class="tabular">${unanswered}</strong>)</div>
              <div>Prove di scrittura compilate: <strong class="tabular">${writingDone} / 2</strong></div>
              <div>Quesiti contrassegnati da rivedere: <strong class="tabular">${flagged}</strong></div>
            </div>
            <div class="btn-row" style="justify-content: flex-end;">
              <button type="button" class="btn" data-action="close-modal">Torna all'esame</button>
              <button type="button" class="btn btn-primary" data-action="confirm-submit">Conferma e consegna</button>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="modal-backdrop" role="presentation">
        <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <h2 id="modal-title">Azzerare il tentativo corrente?</h2>
          <p>
            Tutte le risposte salvate, il conteggio degli ascolti, il timer e la valutazione della scrittura verranno eliminati in modo definitivo.
          </p>
          <div class="btn-row" style="justify-content: flex-end;">
            <button type="button" class="btn" data-action="close-modal">Annulla</button>
            <button type="button" class="btn btn-danger" data-action="confirm-reset">Azzera tutto</button>
          </div>
        </div>
      </div>
    `;
  }
}

const mount = document.getElementById('app');
if (mount) {
  new ExamApp(mount);
}
