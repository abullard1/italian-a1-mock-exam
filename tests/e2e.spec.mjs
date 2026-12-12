import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const standalonePath = path.join(rootDir, 'Italian_A1_Mock_Exam_Standalone.html');
const authoringKey = JSON.parse(fs.readFileSync(path.join(rootDir, 'authoring', 'answer-key.json'), 'utf8')).answerKey;
const shotsDir = process.env.SHOTS_DIR || path.join(rootDir, 'test-screenshots');
fs.mkdirSync(shotsDir, { recursive: true });

function findChromiumExecutable() {
  const candidates = [
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    path.join(os.homedir(), '.cache', 'ms-playwright', 'chromium-1254', 'chrome-linux64', 'chrome'),
    path.join(os.homedir(), '.cache', 'ms-playwright', 'chromium-1243', 'chrome-linux64', 'chrome'),
    '/opt/google/chrome/chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return undefined;
}

async function assertNoHorizontalOverflow(page, label) {
  const { scrollWidth, innerWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  assert.ok(
    scrollWidth <= innerWidth + 1,
    `Horizontal overflow detected at ${label}: scrollWidth=${scrollWidth} > innerWidth=${innerWidth}`,
  );
}

async function startLocalServer(port) {
  const proc = spawn('node', [path.join(rootDir, 'server.mjs')], {
    env: { ...process.env, PORT: String(port), HOST: '127.0.0.1' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Server startup timeout')), 5000);
    proc.stdout.on('data', (chunk) => {
      if (chunk.toString().includes('running at')) {
        clearTimeout(timer);
        resolve();
      }
    });
    proc.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Server exited prematurely with code ${code}`));
    });
  });
  return proc;
}

async function runTests() {
  assert.ok(fs.existsSync(standalonePath), `Standalone HTML missing: ${standalonePath}`);
  const executablePath = findChromiumExecutable();
  const browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ['--autoplay-policy=no-user-gesture-required'],
  });

  const consoleErrors = [];
  const pageErrors = [];

  try {
    // =========================================================================
    // 1. STANDALONE OFFLINE HTML TEST (network aborted, real embedded audio)
    // =========================================================================
    const context = await browser.newContext({
      viewport: { width: 1280, height: 860 },
      acceptDownloads: true,
    });
    // Abort any external http/https request to prove 100% offline standalone operation
    await context.route(/^https?:\/\//i, (route) => route.abort());

    const page = await context.newPage();
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(String(err)));

    await page.goto(`file://${standalonePath}`, { waitUntil: 'domcontentloaded' });

    // Wait for all 3 embedded audio tracks to decode and report Pronto
    await page.waitForFunction(() => {
      const ctrl = window.__EXAM_AUDIO__;
      return ctrl && ctrl.allAudioReady();
    }, { timeout: 10000 });

    const health = await page.evaluate(() => window.__EXAM_AUDIO__.getHealth());
    assert.equal(health.length, 3);
    assert.ok(health[0].duration > 20 && health[0].sourceKind === 'embedded', `Bad Track 1 health: ${JSON.stringify(health[0])}`);
    assert.ok(health[1].duration > 25 && health[1].sourceKind === 'embedded', `Bad Track 2 health: ${JSON.stringify(health[1])}`);
    assert.ok(health[2].duration > 55 && health[2].sourceKind === 'embedded', `Bad Track 3 health: ${JSON.stringify(health[2])}`);
    assert.equal(await page.isVisible('[data-audio-warning]'), false, 'Audio waiting warning must hide once all tracks are ready');

    // No answers or audio transcripts leaked before starting/submitting
    const setupText = await page.innerText('body');
    assert.ok(!setupText.includes('Sabato mattina vado al mercato'), 'Transcript leaked on setup screen');
    assert.ok(!setupText.includes('binario quattro'), 'Track 2 transcript leaked on setup screen');
    assert.ok(!setupText.includes('mal di schiena e resto a casa'), 'Track 3 transcript leaked on setup screen');

    await assertNoHorizontalOverflow(page, 'desktop-setup');
    await page.screenshot({ path: path.join(shotsDir, '01-desktop-setup.png'), fullPage: true });

    // Test audio file import control on setup (import real local ascolto_1.mp3)
    await page.setInputFiles('input[data-import-audio="ascolto_1"]', path.join(rootDir, 'assets', 'audio', 'ascolto_1.mp3'));
    await page.waitForFunction(() => {
      const h = window.__EXAM_AUDIO__.getHealth().find((x) => x.id === 'ascolto_1');
      return h && h.sourceKind === 'imported' && h.status === 'ready' && h.duration > 20;
    });

    // Start Exam Mode
    await page.click('[data-action="start-exam"]');
    await page.waitForSelector('[data-global-timer]');
    const initialDeadline = await page.evaluate(() => JSON.parse(localStorage.getItem('unipd_cla_a1_bianco_exam_v1')).deadlineAt);
    assert.ok(typeof initialDeadline === 'number' && initialDeadline > Date.now() + 95 * 60 * 1000, 'Global 100-min deadline not saved');

    // Verify zero transcript leakage in Section A DOM & attributes
    const secAHtml = await page.innerHTML('#main-content');
    assert.ok(!secAHtml.includes('Sabato mattina vado al mercato'), 'Transcript text leaked in Section A');
    assert.ok(!secAHtml.includes('Dodici euro. Paga in contanti'), 'Track 2 script leaked in Section A');

    // Test real audio playback, playback error non-consumption, and actual `ended` protocol
    await page.click('[data-action="audio-start"][data-track="ascolto_1"][data-skip-reading="true"]');
    await page.waitForFunction(() => {
      const el = window.__EXAM_AUDIO__.getAudioElement('ascolto_1');
      return el && !el.paused && el.readyState >= 2;
    }, { timeout: 6000 });

    // Simulate a playback error on ascolto_2 and confirm completedPasses stays 0 and Retry appears
    await page.evaluate(() => {
      const ctrl = window.__EXAM_AUDIO__;
      const el = ctrl.getAudioElement('ascolto_2');
      const origPlay = el.play.bind(el);
      el.play = () => Promise.reject(new Error('Simulated playback block'));
      ctrl.startExamProtocol('ascolto_2', true);
      setTimeout(() => { el.play = origPlay; }, 50);
    });
    await page.waitForSelector('[data-action="audio-retry"][data-track="ascolto_2"]');
    const passesAfterError = await page.evaluate(() => window.__EXAM_AUDIO__.getRuntime('ascolto_2').completedPasses);
    assert.equal(passesAfterError, 0, 'Failed playback must not consume a completed pass');

    // Retry ascolto_2 -> plays cleanly
    await page.click('[data-action="audio-retry"][data-track="ascolto_2"]');
    await page.waitForFunction(() => {
      const el = window.__EXAM_AUDIO__.getAudioElement('ascolto_2');
      return el && !el.paused;
    });

    // Fast-forward ascolto_1 to near end so actual `ended` event fires naturally -> Pass 1 -> pause_between
    await page.click('[data-action="audio-start"][data-track="ascolto_1"][data-skip-reading="true"]');
    await page.waitForFunction(() => window.__EXAM_AUDIO__.getRuntime('ascolto_1').phase === 'playing');
    await page.evaluate(() => {
      const el = window.__EXAM_AUDIO__.getAudioElement('ascolto_1');
      el.currentTime = Math.max(0, el.duration - 0.15);
    });
    await page.waitForFunction(() => window.__EXAM_AUDIO__.getRuntime('ascolto_1').completedPasses === 1, { timeout: 5000 });
    assert.equal(
      await page.evaluate(() => window.__EXAM_AUDIO__.getRuntime('ascolto_1').phase),
      'pause_between',
      'Pass 1 should enter pause_between countdown',
    );

    // Reload during in-flight pause/playback -> completedPasses stays 1 (not 2!), deadline unchanged!
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-global-timer]');
    const afterReload = await page.evaluate(() => {
      const saved = JSON.parse(localStorage.getItem('unipd_cla_a1_bianco_exam_v1'));
      return { deadlineAt: saved.deadlineAt, passes1: saved.audioPasses.ascolto_1.completedPasses };
    });
    assert.equal(afterReload.deadlineAt, initialDeadline, 'Refresh must not reset deadline');
    assert.equal(afterReload.passes1, 1, 'Completed pass count must persist across reload');

    // Complete Pass 2 on ascolto_1 via natural `ended` event -> enters checking -> completed -> locked at 2/2
    await page.click('[data-action="audio-start"][data-track="ascolto_1"]');
    await page.waitForFunction(() => window.__EXAM_AUDIO__.getRuntime('ascolto_1').phase === 'playing');
    await page.evaluate(() => {
      const el = window.__EXAM_AUDIO__.getAudioElement('ascolto_1');
      el.currentTime = Math.max(0, el.duration - 0.15);
    });
    await page.waitForFunction(() => window.__EXAM_AUDIO__.getRuntime('ascolto_1').completedPasses === 2, { timeout: 5000 });
    await page.click('[data-action="audio-skip-phase"][data-track="ascolto_1"]');
    assert.equal(await page.evaluate(() => window.__EXAM_AUDIO__.getRuntime('ascolto_1').phase), 'completed');

    // Answer ALL 16 Section A items correctly (and flag A03 for review)
    for (let n = 1; n <= 16; n += 1) {
      const id = `A${String(n).padStart(2, '0')}`;
      const val = authoringKey[id].correctOptionId;
      await page.check(`input[data-choice-item="${id}"][value="${val}"]`);
    }
    await page.click('[data-action="toggle-flag"][data-item-id="A03"]');
    assert.equal(await page.innerText('[data-rail-section-count="A"]'), '16/16');
    assert.equal(await page.innerText('[data-rail-total-count]'), '16 / 71');
    assert.equal(await page.innerText('[data-rail-flag-count]'), '1');
    await assertNoHorizontalOverflow(page, 'desktop-section-A');
    await page.screenshot({ path: path.join(shotsDir, '02-desktop-section-A.png') });

    // Section B: test B1, B2, and B3 duplicate warning + clearing without getting trapped
    await page.click('[data-action="nav-view"][data-view="B"]');
    await page.waitForSelector('#select-B11');
    await page.selectOption('#select-B11', 'B');
    await page.selectOption('#select-B12', 'B'); // duplicate on purpose
    const dupText = await page.innerText('[data-dup-hint="B12"]');
    assert.ok(dupText.includes('più di una volta'), 'Duplicate matching warning missing');
    // User can clear and change B12 freely without getting trapped
    await page.selectOption('#select-B12', '');
    assert.equal(await page.inputValue('#select-B12'), '');

    for (let n = 1; n <= 10; n += 1) {
      const id = `B${String(n).padStart(2, '0')}`;
      await page.check(`input[data-choice-item="${id}"][value="${authoringKey[id].correctOptionId}"]`);
    }
    for (let n = 11; n <= 15; n += 1) {
      const id = `B${String(n).padStart(2, '0')}`;
      await page.selectOption(`#select-${id}`, authoringKey[id].correctOptionId);
    }
    await assertNoHorizontalOverflow(page, 'desktop-section-B');
    await page.screenshot({ path: path.join(shotsDir, '03-desktop-section-B.png') });

    // Section C: fill all 30 items (test curly apostrophe on C04 & uppercase + period on C05)
    await page.click('[data-action="nav-view"][data-view="C"]');
    await page.waitForSelector('input[data-fill-item="C01"]');
    for (let n = 1; n <= 30; n += 1) {
      const id = `C${String(n).padStart(2, '0')}`;
      const k = authoringKey[id];
      if (k.correctOptionId) {
        await page.check(`input[data-choice-item="${id}"][value="${k.correctOptionId}"]`);
      } else {
        let val = k.acceptedAnswers[0];
        if (id === 'C04') val = 'un’ '; // curly apostrophe + space
        if (id === 'C05') val = 'LE CITTÀ ITALIANE.'; // uppercase + trailing period
        await page.fill(`input[data-fill-item="${id}"]`, val);
      }
    }
    await assertNoHorizontalOverflow(page, 'desktop-section-C');
    await page.screenshot({ path: path.join(shotsDir, '04-desktop-section-C.png') });

    // Section D: answer all 10 items
    await page.click('[data-action="nav-view"][data-view="D"]');
    for (let n = 1; n <= 5; n += 1) {
      const id = `D${String(n).padStart(2, '0')}`;
      await page.check(`input[data-choice-item="${id}"][value="${authoringKey[id].correctOptionId}"]`);
    }
    for (let n = 6; n <= 10; n += 1) {
      const id = `D${String(n).padStart(2, '0')}`;
      await page.selectOption(`select[data-match-item="${id}"]`, authoringKey[id].correctOptionId);
    }

    // Section E: verify SVG renders, spellcheck=false, alt task toggle, live word count
    await page.click('[data-action="nav-view"][data-view="E"]');
    await page.waitForSelector('.exam-scene-svg');
    const svgBox = await page.locator('.exam-scene-svg').boundingBox();
    assert.ok(svgBox && svgBox.width > 300 && svgBox.height > 180, 'Cafe SVG illustration failed to render properly');
    assert.equal(await page.getAttribute('#writing-E1', 'spellcheck'), 'false', 'Spellcheck must be disabled in exam mode');

    // Toggle accessible alternate task and back
    await page.click('[data-action="toggle-e1-alt"]');
    assert.equal(await page.locator('.exam-scene-svg').count(), 0);
    await page.click('[data-action="toggle-e1-alt"]');
    assert.equal(await page.locator('.exam-scene-svg').count(), 1);

    const e1Text = 'Due studenti sono seduti al tavolo di un bar all’aperto. La ragazza legge un libro e il ragazzo guarda il telefono. Sul tavolo ci sono due caffè e un cornetto.';
    const e2Text = 'Ciao Marco! Vuoi mangiare una pizza con me sabato sera? Ci vediamo alle sette davanti alla stazione di Padova. A presto!';
    await page.fill('#writing-E1', e1Text);
    await page.fill('#writing-E2', e2Text);
    assert.equal(await page.innerText('[data-word-count="E1"]'), '30 parole');
    assert.equal(await page.innerText('[data-word-count="E2"]'), '21 parole');
    await assertNoHorizontalOverflow(page, 'desktop-section-E');
    await page.screenshot({ path: path.join(shotsDir, '05-desktop-section-E.png'), fullPage: true });

    // Reload and verify ALL answers persisted
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#writing-E1');
    assert.equal(await page.inputValue('#writing-E1'), e1Text);
    assert.equal(await page.innerText('[data-progress-label]'), '71 / 71');

    // Test early submit modal cancel & confirm
    await page.click('[data-action="open-submit-modal"]');
    await page.waitForSelector('.modal-dialog');
    await page.click('[data-action="close-modal"]');
    assert.equal(await page.locator('.modal-dialog').count(), 0);

    await page.click('[data-action="open-submit-modal"]');
    await page.click('[data-action="confirm-submit"]');
    await page.waitForSelector('.score-banner');

    // Verify 80/80 objective score, provisional status while writing pending
    const resultsTextBeforeWriting = await page.innerText('#main-content');
    assert.ok(resultsTextBeforeWriting.includes('80 / 80'), 'Expected 80 / 80 objective score');
    assert.ok(resultsTextBeforeWriting.includes('Punteggio provvisorio'), 'Expected provisional score label before writing graded');
    assert.ok(resultsTextBeforeWriting.includes('Trascrizioni audio'), 'Audio transcripts should unlock after submit');

    // Grade E1 = 10/10 and E2 = 10/10 -> complete total = 100 / 100
    for (const taskId of ['E1', 'E2']) {
      await page.selectOption(`select[data-rubric-task="${taskId}"][data-rubric-crit="completion"]`, '4');
      await page.selectOption(`select[data-rubric-task="${taskId}"][data-rubric-crit="grammar"]`, '3');
      await page.selectOption(`select[data-rubric-task="${taskId}"][data-rubric-crit="vocabulary"]`, '2');
      await page.selectOption(`select[data-rubric-task="${taskId}"][data-rubric-crit="coherence"]`, '1');
    }
    const resultsTextFull = await page.innerText('#main-content');
    assert.ok(resultsTextFull.includes('100 / 100'), 'Expected 100 / 100 complete score after rubric');
    assert.ok(resultsTextFull.includes('Punteggio completo'), 'Expected complete score label');
    await assertNoHorizontalOverflow(page, 'desktop-results');
    await page.screenshot({ path: path.join(shotsDir, '06-desktop-results.png') });

    // Verify exported JSON and TXT files
    const [jsonDl] = await Promise.all([
      page.waitForEvent('download'),
      page.click('[data-action="export-json"]'),
    ]);
    const jsonFile = await jsonDl.path();
    const exportedJson = JSON.parse(fs.readFileSync(jsonFile, 'utf8'));
    assert.equal(exportedJson.scores.objectiveTotal, 80);
    assert.equal(exportedJson.scores.completeTotal, 100);
    assert.equal(exportedJson.objectiveItems.length, 71);
    assert.equal(exportedJson.writingResponses.E1.text, e1Text);
    assert.equal(exportedJson.writingResponses.E2.text, e2Text);

    const [txtDl] = await Promise.all([
      page.waitForEvent('download'),
      page.click('[data-action="export-txt"]'),
    ]);
    const txtFile = await txtDl.path();
    const exportedTxt = fs.readFileSync(txtFile, 'utf8');
    assert.ok(exportedTxt.includes('COMPLETE TOTAL:                      100 / 100'));
    assert.ok(exportedTxt.includes(e1Text));
    assert.ok(exportedTxt.includes(e2Text));

    // Verify completed attempt stays read-only on main tabs
    await page.click('[data-action="nav-view"][data-view="C"]');
    assert.equal(await page.isDisabled('input[data-fill-item="C01"]'), true, 'Submitted exam must be read-only');

    // Unit 7 diagnostic: test `e andata` rejected, score isolated from main 100/100
    await page.click('[data-action="nav-view"][data-view="unit7"]');
    await page.click('[data-action="start-unit7"]');
    await page.fill('#u7-X01', 'e andata'); // missing accent -> MUST fail
    await page.fill('#u7-X02', 'si sono alzati');
    await page.click('[data-action="submit-unit7"]');
    const u7Text = await page.innerText('#main-content');
    assert.ok(u7Text.includes('1 / 12'), `Expected 1 / 12 when X01 lacks accent; got: ${u7Text.slice(0, 400)}`);

    // Gap Drill: answer hidden until Verifica
    await page.click('[data-action="nav-view"][data-view="drill"]');
    const drillBefore = await page.innerText('#main-content');
    assert.ok(!drillBefore.includes('Risposta attesa:'), 'Gap drill answers must stay hidden before check');
    await page.fill('#drill-G08', 'è');
    await page.click('[data-action="check-drill-item"][data-drill-id="G08"]');
    assert.ok((await page.innerText('#main-content')).includes('Risposta attesa: è'));

    // Oral Exam: one prompt at a time, no-mic mode, O3 shows SVG, O4 shows partner cue
    await page.click('[data-action="nav-view"][data-view="oral"]');
    await page.click('[data-action="start-oral"]');
    assert.ok((await page.innerText('#main-content')).includes('Prova O1'));
    await page.click('[data-action="oral-next"]');
    assert.ok((await page.innerText('#main-content')).includes('Prova O2'));
    await page.click('[data-action="oral-next"]');
    assert.equal(await page.locator('.exam-scene-svg').count(), 1, 'Oral O3 must show cafe scene SVG');
    await page.click('[data-action="oral-next"]');
    assert.ok((await page.innerText('#main-content')).includes('Certo. Altro? Sono quattro euro.'));
    await page.click('[data-action="oral-next"]');
    await page.click('[data-action="finish-oral"]');
    assert.ok((await page.innerText('#main-content')).includes('Prova orale conclusa'));

    // Test Reset confirmation modal
    await page.click('[data-action="open-reset-modal"]');
    await page.waitForSelector('.modal-dialog');
    await page.click('[data-action="confirm-reset"]');
    await page.waitForSelector('[data-action="start-exam"]');

    // =========================================================================
    // 2. AUTO-SUBMIT ON TIMER EXPIRATION TEST
    // =========================================================================
    await page.click('[data-action="start-exam"]');
    await page.waitForSelector('[data-global-timer]');
    await page.evaluate(() => {
      const saved = JSON.parse(localStorage.getItem('unipd_cla_a1_bianco_exam_v1'));
      saved.deadlineAt = Date.now() + 400;
      localStorage.setItem('unipd_cla_a1_bianco_exam_v1', JSON.stringify(saved));
    });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.score-banner', { timeout: 5000 });
    const expiredReason = await page.evaluate(() => JSON.parse(localStorage.getItem('unipd_cla_a1_bianco_exam_v1')).submissionReason);
    assert.equal(expiredReason, 'timeout', 'Expired timer must auto-submit with reason=timeout');

    // Keyboard tab operation check
    await page.keyboard.press('Tab');
    const focusedTag = await page.evaluate(() => document.activeElement?.tagName);
    assert.ok(focusedTag && focusedTag !== 'BODY', 'Keyboard Tab focus did not land on an interactive element');

    await context.close();

    // =========================================================================
    // 3. MOBILE VIEWPORT (390x844) VISUAL & OVERFLOW VERIFICATION
    // =========================================================================
    const mobileCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await mobileCtx.route(/^https?:\/\//i, (route) => route.abort());
    const mPage = await mobileCtx.newPage();
    mPage.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`mobile: ${msg.text()}`);
    });
    mPage.on('pageerror', (err) => pageErrors.push(`mobile: ${String(err)}`));

    await mPage.goto(`file://${standalonePath}`, { waitUntil: 'domcontentloaded' });
    await mPage.waitForFunction(() => window.__EXAM_AUDIO__?.allAudioReady());
    await assertNoHorizontalOverflow(mPage, 'mobile-setup');
    await mPage.screenshot({ path: path.join(shotsDir, '07-mobile-setup.png') });

    await mPage.click('[data-action="start-exam"]');
    await mPage.waitForSelector('[data-audio-panel="ascolto_1"]');
    await assertNoHorizontalOverflow(mPage, 'mobile-section-A');
    await mPage.screenshot({ path: path.join(shotsDir, '08-mobile-section-A.png') });

    await mPage.click('[data-action="nav-view"][data-view="B"]');
    await assertNoHorizontalOverflow(mPage, 'mobile-section-B');

    await mPage.click('[data-action="nav-view"][data-view="C"]');
    await assertNoHorizontalOverflow(mPage, 'mobile-section-C');

    await mPage.click('[data-action="nav-view"][data-view="E"]');
    await assertNoHorizontalOverflow(mPage, 'mobile-section-E');
    await mPage.screenshot({ path: path.join(shotsDir, '09-mobile-section-E.png') });

    await mobileCtx.close();

    // =========================================================================
    // 4. FOLDER BUILD VIA LOCAL SERVER (server.mjs) VERIFICATION
    // =========================================================================
    const port = 4391;
    const srv = await startLocalServer(port);
    try {
      const srvCtx = await browser.newContext({ viewport: { width: 1280, height: 860 } });
      const srvPage = await srvCtx.newPage();
      srvPage.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(`server: ${msg.text()}`);
      });
      srvPage.on('pageerror', (err) => pageErrors.push(`server: ${String(err)}`));

      await srvPage.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle' });
      await srvPage.waitForFunction(() => window.__EXAM_AUDIO__?.allAudioReady(), { timeout: 10000 });
      const srvHealth = await srvPage.evaluate(() => window.__EXAM_AUDIO__.getHealth());
      assert.ok(srvHealth.every((h) => h.status === 'ready' && h.sourceKind === 'local' && h.duration > 20));
      await srvCtx.close();
    } finally {
      srv.kill('SIGTERM');
    }

    assert.equal(consoleErrors.length, 0, `Console errors observed:\n${consoleErrors.join('\n')}`);
    assert.equal(pageErrors.length, 0, `Page errors observed:\n${pageErrors.join('\n')}`);
    console.log('ALL E2E ACCEPTANCE TESTS PASSED (offline standalone + mobile + local HTTP server).');
  } finally {
    await browser.close();
  }
}

runTests().catch((err) => {
  console.error('E2E TEST FAILURE:', err);
  process.exit(1);
});
