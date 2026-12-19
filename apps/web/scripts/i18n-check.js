#!/usr/bin/env node
// Checks the UI translations (spec §14.4):
// - every locale has exactly the keys of messages/en.json (no missing, no extra keys)
// - every message uses the same ICU arguments as English ({language}, {count}…)
// - every key of en.json is used in the code (no unused keys)
// Exits with code 1 on any problem.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const messagesDir = path.join(root, 'messages');
const sourceDirs = ['app', 'components', 'lib', 'i18n'];

/** Key prefixes built at runtime (e.g. `errors.${code}`), always counted as used. */
// `options.*` are the registry's OptionDef labelKeys, read by the settings panel.
// `tools.resize.preset.*` and `tools.resize.fits.*` follow the presets and fits of ToolControls.
// `tools.watermark.*` and `tools.blur.*` follow the choices of their settings.
const DYNAMIC_PREFIXES = [
  'options.',
  'tools.resize.preset.',
  'tools.resize.fits.',
  'tools.watermark.',
  'tools.blur.modes.',
];

function flatten(tree, prefix = '', out = new Map()) {
  for (const [key, value] of Object.entries(tree)) {
    const full = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object') flatten(value, full, out);
    else out.set(full, String(value));
  }
  return out;
}

const args = (message) => new Set([...message.matchAll(/\{(\w+)\s*[,}]/g)].map((m) => m[1]));

async function listSources(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true }).catch(() => []);
  return entries
    .filter((e) => e.isFile() && /\.(tsx?|jsx?)$/.test(e.name))
    .map((e) => path.join(e.parentPath, e.name));
}

const problems = [];
const files = (await readdir(messagesDir)).filter((f) => f.endsWith('.json')).sort();
const load = async (file) =>
  flatten(JSON.parse(await readFile(path.join(messagesDir, file), 'utf8')));
const en = await load('en.json');

for (const file of files.filter((f) => f !== 'en.json')) {
  const locale = file.replace('.json', '');
  const messages = await load(file);
  for (const key of en.keys())
    if (!messages.has(key)) problems.push(`${locale}: missing key "${key}"`);
  for (const [key, value] of messages) {
    if (!en.has(key)) {
      problems.push(`${locale}: extra key "${key}" (not in en.json)`);
      continue;
    }
    const expected = [...args(en.get(key) ?? '')].sort().join(', ');
    const actual = [...args(value)].sort().join(', ');
    if (expected !== actual) {
      problems.push(`${locale}: "${key}" uses {${actual}} instead of {${expected}}`);
    }
  }
}

const sources = (await Promise.all(sourceDirs.map((d) => listSources(path.join(root, d))))).flat();
const code = (await Promise.all(sources.map((f) => readFile(f, 'utf8')))).join('\n');
const used = new Set(
  [...code.matchAll(/\bt(?:En)?(?:\.rich|\.markup|\.raw|\.has)?\(\s*['"`]([\w.-]+)['"`]/g)].map(
    (m) => m[1],
  ),
);
for (const key of en.keys()) {
  if (!used.has(key) && !DYNAMIC_PREFIXES.some((p) => key.startsWith(p))) {
    problems.push(`en: unused key "${key}"`);
  }
}

if (problems.length > 0) {
  console.error(`i18n:check found ${problems.length} problem(s):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.warn(`i18n:check OK: ${en.size} keys × ${files.length} locales.`);
