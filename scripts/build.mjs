import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const distAudioDir = path.join(distDir, 'assets', 'audio');
const srcAudioDir = path.join(rootDir, 'assets', 'audio');

const TRACKS = ['ascolto_1', 'ascolto_2', 'ascolto_3'];

async function build() {
  fs.mkdirSync(distAudioDir, { recursive: true });

  // 1. Bundle TypeScript SPA to clean single IIFE script
  const jsBuild = await esbuild.build({
    entryPoints: [path.join(rootDir, 'src', 'ui', 'app.ts')],
    bundle: true,
    format: 'iife',
    target: 'es2022',
    minify: true,
    write: false,
    charset: 'utf8',
  });
  const appJs = jsBuild.outputFiles[0].text;

  // 2. Minify CSS
  const cssRaw = fs.readFileSync(path.join(rootDir, 'src', 'ui', 'styles.css'), 'utf8');
  const cssBuild = await esbuild.transform(cssRaw, { loader: 'css', minify: true });
  const appCss = cssBuild.code;

  const htmlTemplate = fs.readFileSync(path.join(rootDir, 'src', 'index.html'), 'utf8');

  // 3. Copy local audio assets into dist/assets/audio/
  const audioDataMap = {};
  for (const track of TRACKS) {
    const filename = `${track}.mp3`;
    const srcPath = path.join(srcAudioDir, filename);
    if (!fs.existsSync(srcPath)) {
      throw new Error(`Missing audio asset: ${srcPath}`);
    }
    const bytes = fs.readFileSync(srcPath);
    fs.writeFileSync(path.join(distAudioDir, filename), bytes);
    audioDataMap[track] = `data:audio/mpeg;base64,${bytes.toString('base64')}`;
  }
  // Copy optional individual Track 3 clips & manifest if present
  for (const extra of fs.readdirSync(srcAudioDir)) {
    if (extra.startsWith('situazione_') || extra === 'audio_manifest.json') {
      fs.copyFileSync(path.join(srcAudioDir, extra), path.join(distAudioDir, extra));
    }
  }

  // 4. Write folder production build (dist/index.html + dist/app.js + dist/styles.css)
  fs.writeFileSync(path.join(distDir, 'app.js'), appJs, 'utf8');
  fs.writeFileSync(path.join(distDir, 'styles.css'), appCss, 'utf8');

  const folderHtml = htmlTemplate
    .replace('<!--STYLE_PLACEHOLDER-->', '<link rel="stylesheet" href="./styles.css" />')
    .replace('<!--AUDIO_DATA_PLACEHOLDER-->', '')
    .replace('<!--SCRIPT_PLACEHOLDER-->', '<script src="./app.js" defer></script>');
  fs.writeFileSync(path.join(distDir, 'index.html'), folderHtml, 'utf8');

  // 5. Write single standalone offline HTML file with embedded CSS, JS, SVG & base64 MP3 audio
  // Escape </script> defensively if it ever appears inside bundled strings
  const safeJs = appJs.replace(/<\/script>/gi, '<\\/script>');
  const audioBootstrap = `<script>window.__EMBEDDED_AUDIO__ = ${JSON.stringify(audioDataMap)};</script>`;

  const standaloneHtml = htmlTemplate
    .replace('<!--STYLE_PLACEHOLDER-->', `<style>${appCss}</style>`)
    .replace('<!--AUDIO_DATA_PLACEHOLDER-->', audioBootstrap)
    .replace('<!--SCRIPT_PLACEHOLDER-->', `<script>${safeJs}</script>`);

  const standalonePath = path.join(rootDir, 'Italian_A1_Mock_Exam_Standalone.html');
  fs.writeFileSync(standalonePath, standaloneHtml, 'utf8');

  // 6. Export separate authoring-only JSON snapshots from the TypeScript source of truth
  const authoringDir = path.join(rootDir, 'authoring');
  fs.mkdirSync(authoringDir, { recursive: true });
  const keyBundle = await esbuild.build({
    entryPoints: [path.join(rootDir, 'src', 'data', 'answer-key.ts')],
    bundle: true,
    format: 'esm',
    write: false,
  });
  const keyModule = await import(`data:text/javascript;base64,${Buffer.from(keyBundle.outputFiles[0].text).toString('base64')}`);
  fs.writeFileSync(
    path.join(authoringDir, 'answer-key.json'),
    JSON.stringify(
      {
        note: 'Authoring-only answer key and model answers. Keep separate from candidate launch view.',
        answerKey: keyModule.ANSWER_KEY,
        writingModelAnswers: keyModule.WRITING_MODEL_ANSWERS,
      },
      null,
      2,
    ),
    'utf8',
  );
  fs.writeFileSync(
    path.join(authoringDir, 'transcripts.json'),
    JSON.stringify(
      {
        note: 'Authoring-only audio transcripts. Unlocked in the app only after submission.',
        transcripts: keyModule.AUDIO_TRANSCRIPTS,
      },
      null,
      2,
    ),
    'utf8',
  );

  const standaloneSizeMB = (fs.statSync(standalonePath).size / (1024 * 1024)).toFixed(2);
  console.log(`Built folder site: ${path.join(distDir, 'index.html')}`);
  console.log(`Built standalone HTML: ${standalonePath} (${standaloneSizeMB} MB)`);
  console.log(`Updated authoring files: ${path.join(authoringDir, 'answer-key.json')}, transcripts.json`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
