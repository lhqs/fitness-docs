import {promises as fs} from 'node:fs';
import path from 'node:path';

const sourceDir =
  process.env.SOURCE_DIR ??
  '/Users/lhqs/developer/workspace/lhqs-misc/lhqs-handbook/健身减肥完全指南';
const destDir = process.env.DEST_DIR ?? path.join(process.cwd(), 'docs', 'handbook');
const cleanDest = process.env.CLEAN_DEST !== '0';

const ignorePatterns = [/^\./u, /^\d+\.\s/u];

const normalizeKey = (name) =>
  name
    .replace(/\.md$/iu, '')
    .replace(/^\d+\s*[-_.]?\s*/u, '')
    .replace(/[\s·._-]/gu, '')
    .toLowerCase();

const scoreFile = (name) => {
  if (name.includes('-') || name.includes('_')) {
    return 2;
  }
  return 1;
};

const shouldIgnore = (name) =>
  ignorePatterns.some((pattern) => pattern.test(name));

const ensureDir = async (dir) => {
  await fs.mkdir(dir, {recursive: true});
};

const cleanDir = async (dir) => {
  await fs.rm(dir, {recursive: true, force: true});
  await ensureDir(dir);
};

const defaultCategory = {
  label: '健身减肥完全指南',
  position: 1,
  link: {
    type: 'generated-index',
    title: '健身减肥完全指南',
    description: '一套覆盖理论、饮食、训练与人群适配的系统化健身减肥方案。',
    slug: '/handbook',
  },
};

const ensureCategory = async () => {
  const categoryPath = path.join(destDir, '_category_.json');
  try {
    await fs.access(categoryPath);
  } catch {
    await fs.writeFile(categoryPath, `${JSON.stringify(defaultCategory, null, 2)}\n`);
  }
};

const copyDocs = async () => {
  const entries = await fs.readdir(sourceDir);
  const mdFiles = entries.filter((name) => name.endsWith('.md'));

  const selected = new Map();
  const skipped = [];

  for (const name of mdFiles) {
    if (shouldIgnore(name)) {
      skipped.push({name, reason: 'ignored-by-pattern'});
      continue;
    }

    const filePath = path.join(sourceDir, name);
    const stat = await fs.stat(filePath);
    const key = normalizeKey(name);
    const score = scoreFile(name);

    if (!selected.has(key)) {
      selected.set(key, {name, filePath, stat, score});
      continue;
    }

    const existing = selected.get(key);
    const shouldReplace =
      score > existing.score ||
      (score === existing.score && stat.mtimeMs > existing.stat.mtimeMs);

    if (shouldReplace) {
      skipped.push({name: existing.name, reason: 'dedup-replaced'});
      selected.set(key, {name, filePath, stat, score});
    } else {
      skipped.push({name, reason: 'dedup-skipped'});
    }
  }

  if (cleanDest) {
    await cleanDir(destDir);
  } else {
    await ensureDir(destDir);
  }

  const ordered = Array.from(selected.values()).sort((a, b) =>
    a.name.localeCompare(b.name, 'zh-Hans', {numeric: true, sensitivity: 'base'}),
  );

  for (const entry of ordered) {
    const content = await fs.readFile(entry.filePath, 'utf8');
    const sanitized = content.replace(/</gu, '&lt;');
    await fs.writeFile(path.join(destDir, entry.name), sanitized);
  }

  await ensureCategory();

  return {total: ordered.length, skipped};
};

const main = async () => {
  try {
    const result = await copyDocs();
    console.log(
      `Imported ${result.total} markdown files into ${path.relative(
        process.cwd(),
        destDir,
      )}`,
    );

    if (result.skipped.length) {
      console.log('Skipped files:');
      for (const item of result.skipped) {
        console.log(`- ${item.name} (${item.reason})`);
      }
    }
  } catch (error) {
    console.error('Import failed:', error);
    process.exit(1);
  }
};

await main();
