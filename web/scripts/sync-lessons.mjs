import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const WEB_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(WEB_ROOT, '..');
const LESSONS_ROOT = path.join(REPO_ROOT, 'lessons');
const STARTER_ROOT = path.join(WEB_ROOT, 'src', 'starter-content');
const DOCS_ROOT = path.join(WEB_ROOT, 'src', 'content', 'docs');
const PUBLIC_MEDIA_ROOT = path.join(WEB_ROOT, 'public', 'media', 'lessons');
const GENERATED_DIR = path.join(WEB_ROOT, 'src', 'generated');

const PHASE_PREFIX_RE = /^\d{2}-/;

function listPhaseDirectories(localeDir) {
  if (!fs.existsSync(localeDir)) {
    return [];
  }
  return fs
    .readdirSync(localeDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && PHASE_PREFIX_RE.test(entry.name))
    .map((entry) => entry.name)
    .sort();
}

function removeGeneratedPhases(targetDir) {
  if (!fs.existsSync(targetDir)) {
    return;
  }
  for (const entry of fs.readdirSync(targetDir, { withFileTypes: true })) {
    if (entry.isDirectory() && PHASE_PREFIX_RE.test(entry.name)) {
      fs.rmSync(path.join(targetDir, entry.name), { recursive: true, force: true });
    }
  }
}

function copyDirectoryRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirectoryRecursive(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function parseFrontmatterTitle(filePath) {
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const content = fs.readFileSync(filePath, 'utf8');
  const match = content.match(/^---\s*\n([\s\S]*?)\n---/);
  if (!match) {
    return null;
  }
  const titleMatch = match[1].match(/^title:\s*(.+)$/m);
  if (!titleMatch) {
    return null;
  }
  return titleMatch[1].trim().replace(/^['"]|['"]$/g, '');
}

function slugFromRelative(phaseDir, relFile) {
  const withoutExt = relFile.replace(/\.(mdx|md)$/i, '');
  if (withoutExt === 'index') {
    return phaseDir;
  }
  if (withoutExt.endsWith('/index')) {
    return `${phaseDir}/${withoutExt.slice(0, -'/index'.length)}`;
  }
  return `${phaseDir}/${withoutExt}`;
}

function makeItem(phaseDir, relFile, enPhaseRoot, idPhaseRoot) {
  const slug = slugFromRelative(phaseDir, relFile);
  const enTitle = parseFrontmatterTitle(path.join(enPhaseRoot, relFile)) ?? slug;
  const idTitle = parseFrontmatterTitle(path.join(idPhaseRoot, relFile));

  const item = {
    label: enTitle,
    slug,
  };
  if (idTitle) {
    item.translations = { id: idTitle };
  }
  return item;
}

function collectMdxFiles(dirPath, prefix = '') {
  if (!fs.existsSync(dirPath)) {
    return [];
  }
  const files = [];
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isFile() && /\.(mdx|md)$/i.test(entry.name)) {
      files.push(rel);
    }
  }
  return files.sort();
}

function buildPhaseSidebar(phaseDir, enBaseDir, idBaseDir, isStarter) {
  const enPhaseRoot = path.join(enBaseDir, phaseDir);
  const idPhaseRoot = path.join(idBaseDir, phaseDir);

  const phaseTitleEn =
    parseFrontmatterTitle(path.join(enPhaseRoot, 'index.mdx')) ??
    'Phase 01 — Python Fundamentals';
  const phaseTitleId =
    parseFrontmatterTitle(path.join(idPhaseRoot, 'index.mdx')) ??
    'Fase 01 — Fundamental Python';

  if (isStarter) {
    const items = [];
    const topFiles = collectMdxFiles(enPhaseRoot);
    for (const file of topFiles) {
      items.push(makeItem(phaseDir, file, enPhaseRoot, idPhaseRoot));
    }
    return {
      label: phaseTitleEn,
      translations: { id: phaseTitleId },
      badge: { text: 'Starter', variant: 'note' },
      items,
    };
  }

  const items = [];

  if (fs.existsSync(path.join(enPhaseRoot, 'index.mdx'))) {
    items.push(makeItem(phaseDir, 'index.mdx', enPhaseRoot, idPhaseRoot));
  }

  // Core numbered lessons (01-*.mdx .. 12-*.mdx)
  const coreFiles = collectMdxFiles(enPhaseRoot).filter((f) => /^\d{2}-/.test(f));
  if (coreFiles.length > 0) {
    items.push({
      label: 'Core Lessons',
      translations: { id: 'Materi Inti' },
      items: coreFiles.map((f) => makeItem(phaseDir, f, enPhaseRoot, idPhaseRoot)),
    });
  }

  // Exercises
  const exercisesDir = path.join(enPhaseRoot, 'exercises');
  if (fs.existsSync(exercisesDir)) {
    const order = ['index.mdx', 'basic.mdx', 'intermediate.mdx', 'challenge.mdx'];
    const found = collectMdxFiles(exercisesDir, 'exercises');
    const ordered = [
      ...order
        .map((name) => `exercises/${name}`)
        .filter((rel) => found.includes(rel)),
      ...found.filter((rel) => !order.includes(path.basename(rel))),
    ];
    items.push({
      label: 'Exercises',
      translations: { id: 'Latihan Praktik' },
      items: ordered.map((f) => makeItem(phaseDir, f, enPhaseRoot, idPhaseRoot)),
    });
  }

  // Quizzes
  const quizzesDir = path.join(enPhaseRoot, 'quizzes');
  if (fs.existsSync(quizzesDir)) {
    const order = ['index.mdx', 'fundamentals.mdx', 'programming-concepts.mdx'];
    const found = collectMdxFiles(quizzesDir, 'quizzes');
    const ordered = [
      ...order
        .map((name) => `quizzes/${name}`)
        .filter((rel) => found.includes(rel)),
      ...found.filter((rel) => !order.includes(path.basename(rel))),
    ];
    items.push({
      label: 'Quizzes',
      translations: { id: 'Kuis Evaluasi' },
      items: ordered.map((f) => makeItem(phaseDir, f, enPhaseRoot, idPhaseRoot)),
    });
  }

  // Practical Projects
  const projectsDir = path.join(enPhaseRoot, 'projects');
  if (fs.existsSync(projectsDir)) {
    const order = ['index.mdx', '01-dataset-profiler.mdx', '02-student-management.mdx'];
    const found = collectMdxFiles(projectsDir, 'projects');
    const ordered = [
      ...order
        .map((name) => `projects/${name}`)
        .filter((rel) => found.includes(rel)),
      ...found.filter((rel) => !order.includes(path.basename(rel))),
    ];
    items.push({
      label: 'Practical Projects',
      translations: { id: 'Proyek Praktis' },
      items: ordered.map((f) => makeItem(phaseDir, f, enPhaseRoot, idPhaseRoot)),
    });
  }

  // Instructor / Editorial Solutions (collapsed by default and clearly badged)
  const editorialDir = path.join(enPhaseRoot, 'editorial');
  if (fs.existsSync(editorialDir)) {
    const editorialItems = [];
    if (fs.existsSync(path.join(editorialDir, 'index.mdx'))) {
      editorialItems.push(
        makeItem(phaseDir, 'editorial/index.mdx', enPhaseRoot, idPhaseRoot),
      );
    }
    const edExDir = path.join(editorialDir, 'exercises');
    if (fs.existsSync(edExDir)) {
      const order = [
        'basic-solutions.mdx',
        'intermediate-solutions.mdx',
        'challenge-solutions.mdx',
      ];
      const found = collectMdxFiles(edExDir, 'editorial/exercises');
      const ordered = [
        ...order
          .map((name) => `editorial/exercises/${name}`)
          .filter((rel) => found.includes(rel)),
        ...found.filter((rel) => !order.includes(path.basename(rel))),
      ];
      editorialItems.push(
        ...ordered.map((f) => makeItem(phaseDir, f, enPhaseRoot, idPhaseRoot)),
      );
    }
    const edQuizDir = path.join(editorialDir, 'quizzes');
    if (fs.existsSync(edQuizDir)) {
      const found = collectMdxFiles(edQuizDir, 'editorial/quizzes');
      editorialItems.push(
        ...found.map((f) => makeItem(phaseDir, f, enPhaseRoot, idPhaseRoot)),
      );
    }
    items.push({
      label: 'Instructor / Editorial Solutions',
      translations: { id: 'Editorial & Kunci Jawaban' },
      badge: { text: 'Solutions', variant: 'caution' },
      collapsed: true,
      items: editorialItems,
    });
  }

  // References
  if (fs.existsSync(path.join(enPhaseRoot, 'references.mdx'))) {
    items.push(makeItem(phaseDir, 'references.mdx', enPhaseRoot, idPhaseRoot));
  }

  return {
    label: phaseTitleEn,
    translations: { id: phaseTitleId },
    items,
  };
}

function main() {
  const canonicalEn = path.join(LESSONS_ROOT, 'en');
  const canonicalId = path.join(LESSONS_ROOT, 'id');
  const canonicalAssets = path.join(LESSONS_ROOT, 'assets');

  const hasCanonicalLessons =
    listPhaseDirectories(canonicalEn).length > 0 &&
    listPhaseDirectories(canonicalId).length > 0;

  const sourceEn = hasCanonicalLessons ? canonicalEn : path.join(STARTER_ROOT, 'en');
  const sourceId = hasCanonicalLessons ? canonicalId : path.join(STARTER_ROOT, 'id');
  const mode = hasCanonicalLessons ? 'canonical (lessons/)' : 'starter (web/src/starter-content/)';

  const phases = listPhaseDirectories(sourceEn);

  // Clean previously generated phase directories in docs/ without touching index.mdx
  removeGeneratedPhases(DOCS_ROOT);
  removeGeneratedPhases(path.join(DOCS_ROOT, 'id'));

  for (const phase of phases) {
    const srcEnPhase = path.join(sourceEn, phase);
    const dstEnPhase = path.join(DOCS_ROOT, phase);
    copyDirectoryRecursive(srcEnPhase, dstEnPhase);

    const srcIdPhase = path.join(sourceId, phase);
    if (fs.existsSync(srcIdPhase)) {
      const dstIdPhase = path.join(DOCS_ROOT, 'id', phase);
      copyDirectoryRecursive(srcIdPhase, dstIdPhase);
    }
  }

  // Sync canonical lesson media assets if present
  fs.rmSync(PUBLIC_MEDIA_ROOT, { recursive: true, force: true });
  if (hasCanonicalLessons && fs.existsSync(canonicalAssets)) {
    copyDirectoryRecursive(canonicalAssets, PUBLIC_MEDIA_ROOT);
  }

  // Generate sidebar metadata for astro.config.mjs
  const sidebar = phases.map((phase) =>
    buildPhaseSidebar(phase, sourceEn, sourceId, !hasCanonicalLessons),
  );

  fs.mkdirSync(GENERATED_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(GENERATED_DIR, 'sidebar.json'),
    `${JSON.stringify(sidebar, null, 2)}\n`,
    'utf8',
  );

  console.log(
    `[sync-lessons] Mode: ${mode} | Synced phases: ${phases.join(', ') || 'none'}`,
  );
}

main();
