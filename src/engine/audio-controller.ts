import { AUDIO_GROUPS } from '../data/exam-content.ts';
import type { AudioGroupConfig, AudioTrackId, ExamMode } from '../types.ts';

export type TrackPhase =
  | 'idle'
  | 'reading'
  | 'playing'
  | 'pause_between'
  | 'checking'
  | 'completed'
  | 'error';

export interface AudioAssetHealth {
  id: AudioTrackId;
  filename: string;
  sourceKind: 'embedded' | 'local' | 'imported';
  status: 'checking' | 'ready' | 'error';
  duration: number | null;
  errorMessage?: string;
}

export interface TrackRuntimeState {
  id: AudioTrackId;
  phase: TrackPhase;
  phaseSecondsLeft: number;
  currentTime: number;
  duration: number;
  completedPasses: number;
  errorMessage: string | null;
}

declare global {
  interface Window {
    __EMBEDDED_AUDIO__?: Partial<Record<AudioTrackId, string>>;
  }
}

export class ListeningAudioController {
  private elements = new Map<AudioTrackId, HTMLAudioElement>();
  private sources = new Map<AudioTrackId, { url: string; kind: 'embedded' | 'local' | 'imported'; objectUrl?: string }>();
  private health = new Map<AudioTrackId, AudioAssetHealth>();
  private runtime = new Map<AudioTrackId, TrackRuntimeState>();
  private activeTimer: number | null = null;
  private activeTrackId: AudioTrackId | null = null;
  private mode: ExamMode = 'exam';
  private onChange: () => void;
  private onPassCompleted: (id: AudioTrackId, completedPasses: number) => void;

  constructor(
    initialPasses: Record<AudioTrackId, number>,
    mode: ExamMode,
    onChange: () => void,
    onPassCompleted: (id: AudioTrackId, completedPasses: number) => void,
  ) {
    this.mode = mode;
    this.onChange = onChange;
    this.onPassCompleted = onPassCompleted;

    for (const group of AUDIO_GROUPS) {
      const embedded = window.__EMBEDDED_AUDIO__?.[group.id];
      const url = embedded ?? `./assets/audio/${group.filename}`;
      const kind = embedded ? 'embedded' : 'local';
      this.sources.set(group.id, { url, kind });
      this.health.set(group.id, {
        id: group.id,
        filename: group.filename,
        sourceKind: kind,
        status: 'checking',
        duration: null,
      });

      const passes = initialPasses[group.id] ?? 0;
      this.runtime.set(group.id, {
        id: group.id,
        phase: mode === 'exam' && passes >= 2 ? 'completed' : 'idle',
        phaseSecondsLeft: 0,
        currentTime: 0,
        duration: 0,
        completedPasses: passes,
        errorMessage: null,
      });

      this.createAudioElement(group, url);
    }
  }

  private createAudioElement(group: AudioGroupConfig, url: string): HTMLAudioElement {
    const prev = this.elements.get(group.id);
    if (prev) {
      prev.pause();
      prev.removeAttribute('src');
      prev.load();
    }

    const audio = new Audio();
    audio.preload = 'metadata';
    audio.src = url;

    audio.addEventListener('loadedmetadata', () => {
      const dur = Number.isFinite(audio.duration) ? audio.duration : 0;
      if (dur > 0) {
        const h = this.health.get(group.id)!;
        h.status = 'ready';
        h.duration = dur;
        h.errorMessage = undefined;
        const rt = this.runtime.get(group.id)!;
        rt.duration = dur;
      } else {
        const h = this.health.get(group.id)!;
        h.status = 'error';
        h.errorMessage = 'Durata audio non valida.';
      }
      this.onChange();
    });

    audio.addEventListener('timeupdate', () => {
      const rt = this.runtime.get(group.id)!;
      rt.currentTime = audio.currentTime;
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        rt.duration = audio.duration;
      }
      this.onChange();
    });

    audio.addEventListener('ended', () => {
      const rt = this.runtime.get(group.id)!;
      if (rt.phase !== 'playing') return;
      rt.currentTime = rt.duration;
      rt.completedPasses += 1;
      this.onPassCompleted(group.id, rt.completedPasses);

      if (this.mode === 'exam') {
        if (rt.completedPasses === 1) {
          this.startCountdown(group.id, 'pause_between', group.pauseSeconds, () => {
            void this.playPass(group.id);
          });
        } else if (rt.completedPasses >= 2) {
          this.startCountdown(group.id, 'checking', group.checkSeconds, () => {
            const latest = this.runtime.get(group.id)!;
            latest.phase = 'completed';
            latest.phaseSecondsLeft = 0;
            this.activeTrackId = null;
            this.onChange();
          });
        }
      } else {
        // Study mode: stop cleanly after playback, allow unlimited replay
        rt.phase = 'idle';
        rt.currentTime = 0;
        this.activeTrackId = null;
      }
      this.onChange();
    });

    audio.addEventListener('error', () => {
      const h = this.health.get(group.id)!;
      const rt = this.runtime.get(group.id)!;
      const msg = 'Impossibile riprodurre la traccia audio. Riprova o carica un file MP3 locale.';
      if (h.status === 'checking') {
        h.status = 'error';
        h.errorMessage = msg;
      }
      if (rt.phase === 'playing') {
        // Do NOT consume a completed pass on playback error
        rt.phase = 'error';
        rt.errorMessage = msg;
        this.clearTimer();
      }
      this.onChange();
    });

    this.elements.set(group.id, audio);
    audio.load();
    return audio;
  }

  public setMode(mode: ExamMode, passes: Record<AudioTrackId, number>): void {
    this.stopAll();
    this.mode = mode;
    for (const group of AUDIO_GROUPS) {
      const rt = this.runtime.get(group.id)!;
      rt.completedPasses = passes[group.id] ?? 0;
      rt.phase = mode === 'exam' && rt.completedPasses >= 2 ? 'completed' : 'idle';
      rt.phaseSecondsLeft = 0;
      rt.currentTime = 0;
      rt.errorMessage = null;
    }
    this.onChange();
  }

  public getHealth(): AudioAssetHealth[] {
    return AUDIO_GROUPS.map((g) => ({ ...this.health.get(g.id)! }));
  }

  public allAudioReady(): boolean {
    return AUDIO_GROUPS.every((g) => this.health.get(g.id)?.status === 'ready');
  }

  public getRuntime(id: AudioTrackId): TrackRuntimeState {
    return { ...this.runtime.get(id)! };
  }

  public getAudioElement(id: AudioTrackId): HTMLAudioElement | undefined {
    return this.elements.get(id);
  }

  public async importLocalFile(id: AudioTrackId, file: File): Promise<AudioAssetHealth> {
    const group = AUDIO_GROUPS.find((g) => g.id === id);
    if (!group) throw new Error(`Unknown track ${id}`);
    this.stopAll();

    const prevSource = this.sources.get(id);
    if (prevSource?.objectUrl) {
      URL.revokeObjectURL(prevSource.objectUrl);
    }

    const objectUrl = URL.createObjectURL(file);
    this.sources.set(id, { url: objectUrl, kind: 'imported', objectUrl });
    this.health.set(id, {
      id,
      filename: file.name,
      sourceKind: 'imported',
      status: 'checking',
      duration: null,
    });
    const rt = this.runtime.get(id)!;
    rt.errorMessage = null;
    if (rt.phase === 'error') rt.phase = 'idle';

    const audio = this.createAudioElement(group, objectUrl);
    await new Promise<void>((resolve) => {
      const done = () => resolve();
      audio.addEventListener('loadedmetadata', done, { once: true });
      audio.addEventListener('error', done, { once: true });
      window.setTimeout(done, 4000);
    });
    this.onChange();
    return { ...this.health.get(id)! };
  }

  public startExamProtocol(id: AudioTrackId, skipReading = false): void {
    const group = AUDIO_GROUPS.find((g) => g.id === id);
    if (!group) return;
    const rt = this.runtime.get(id)!;

    if (this.mode === 'exam' && rt.completedPasses >= 2) {
      rt.phase = 'completed';
      this.onChange();
      return;
    }

    this.stopAll(id);
    rt.errorMessage = null;

    if (this.mode === 'study' || skipReading || rt.completedPasses >= 1) {
      void this.playPass(id);
      return;
    }

    this.startCountdown(id, 'reading', group.readSeconds, () => {
      void this.playPass(id);
    });
  }

  public skipCurrentCountdown(id: AudioTrackId): void {
    const rt = this.runtime.get(id)!;
    if (this.activeTrackId !== id) return;
    if (rt.phase === 'reading' || rt.phase === 'pause_between') {
      this.clearTimer();
      void this.playPass(id);
    } else if (rt.phase === 'checking') {
      this.clearTimer();
      rt.phase = 'completed';
      rt.phaseSecondsLeft = 0;
      this.activeTrackId = null;
      this.onChange();
    }
  }

  public async retryPlayback(id: AudioTrackId): Promise<void> {
    const rt = this.runtime.get(id)!;
    rt.errorMessage = null;
    await this.playPass(id);
  }

  public pauseStudyPlayback(id: AudioTrackId): void {
    if (this.mode !== 'study') return;
    const audio = this.elements.get(id);
    const rt = this.runtime.get(id)!;
    if (!audio) return;
    if (audio.paused) {
      void this.playPass(id, false);
    } else {
      audio.pause();
      rt.phase = 'idle';
      this.onChange();
    }
  }

  public seekStudyPlayback(id: AudioTrackId, seconds: number): void {
    if (this.mode !== 'study') return;
    const audio = this.elements.get(id);
    const rt = this.runtime.get(id)!;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    audio.currentTime = Math.max(0, Math.min(audio.duration, seconds));
    rt.currentTime = audio.currentTime;
    this.onChange();
  }

  private async playPass(id: AudioTrackId, resetPosition = true): Promise<void> {
    const audio = this.elements.get(id);
    const rt = this.runtime.get(id)!;
    if (!audio) return;

    if (this.mode === 'exam' && rt.completedPasses >= 2) {
      rt.phase = 'completed';
      this.onChange();
      return;
    }

    this.stopAll(id);
    this.activeTrackId = id;
    rt.phase = 'playing';
    rt.phaseSecondsLeft = 0;
    rt.errorMessage = null;
    if (resetPosition) {
      try {
        audio.currentTime = 0;
      } catch {
        // Ignore if not seekable yet
      }
      rt.currentTime = 0;
    }
    this.onChange();

    try {
      await audio.play();
    } catch {
      // Do NOT consume a completed repetition on play() failure
      rt.phase = 'error';
      rt.errorMessage =
        'Riproduzione bloccata o non riuscita. Premi «Riprova» per avviare questo ascolto (il tentativo non è stato conteggiato).';
      this.activeTrackId = null;
      this.onChange();
    }
  }

  private startCountdown(
    id: AudioTrackId,
    phase: 'reading' | 'pause_between' | 'checking',
    seconds: number,
    onDone: () => void,
  ): void {
    this.clearTimer();
    this.activeTrackId = id;
    const rt = this.runtime.get(id)!;
    rt.phase = phase;
    rt.phaseSecondsLeft = seconds;
    this.onChange();

    const deadline = Date.now() + seconds * 1000;
    this.activeTimer = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      rt.phaseSecondsLeft = remaining;
      if (remaining <= 0) {
        this.clearTimer();
        onDone();
      } else {
        this.onChange();
      }
    }, 250);
  }

  private clearTimer(): void {
    if (this.activeTimer !== null) {
      window.clearInterval(this.activeTimer);
      this.activeTimer = null;
    }
  }

  public stopAll(exceptId?: AudioTrackId): void {
    this.clearTimer();
    for (const group of AUDIO_GROUPS) {
      if (exceptId && group.id === exceptId) continue;
      const audio = this.elements.get(group.id);
      const rt = this.runtime.get(group.id)!;
      if (audio && !audio.paused) {
        audio.pause();
      }
      if (rt.phase === 'playing' || rt.phase === 'reading' || rt.phase === 'pause_between' || rt.phase === 'checking') {
        rt.phase = this.mode === 'exam' && rt.completedPasses >= 2 ? 'completed' : 'idle';
        rt.phaseSecondsLeft = 0;
      }
    }
    if (!exceptId) {
      this.activeTrackId = null;
    }
  }
}
