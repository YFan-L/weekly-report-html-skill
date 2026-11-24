import { readFile, writeFile } from 'node:fs/promises';
import { basename, dirname, extname, resolve } from 'node:path';
import { parseArgs } from 'node:util';

const mediaTypes = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};
const reportFields = ['date', 'brandName', 'reportName', 'overviewIntro', 'brandColor', 'accentColor'];
const itemFields = [
  'title', 'summary', 'status', 'done', 'progress', 'open', 'remark', 'impact',
  'doneLabel', 'progressLabel', 'openLabel', 'remarkLabel', 'article', 'articleTitle', 'link',
];
const hexColor = /^#[0-9a-f]{6}$/i;

function object(value, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`${label} must be an object.`);
  }
  return value;
}

function pickText(value, keys, label) {
  object(value, label);
  const fields = {};
  for (const key of keys) {
    if (!Object.hasOwn(value, key)) continue;
    if (typeof value[key] !== 'string') throw new Error(`${label}.${key} must be text.`);
    fields[key] = value[key];
  }
  return fields;
}

function list(value, label) {
  if (!Array.isArray(value)) throw new Error(`${label} must be an array.`);
  return value;
}

function webLink(value, label) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`${label} must be an absolute HTTP or HTTPS link.`);
  }
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) {
    throw new Error(`${label} must be an HTTP or HTTPS link without credentials.`);
  }
  return url.href;
}

async function embedFile(path, inputDir, label, imageOnly = false) {
  if (typeof path !== 'string' || !path.trim() || /^(https?|file|data):/i.test(path)) {
    throw new Error(`${label} must be a local file path.`);
  }
  const mime = mediaTypes[extname(path).toLowerCase()];
  if (!mime || (imageOnly && !mime.startsWith('image/'))) {
    throw new Error(`${label} must be a supported ${imageOnly ? 'image' : 'image or video'} file.`);
  }
  const bytes = await readFile(resolve(inputDir, path));
  if (!bytes.length) throw new Error(`${label} is empty.`);
  return { type: mime.startsWith('image/') ? 'image' : 'video', src: `data:${mime};base64,${bytes.toString('base64')}` };
}

async function normalize(input, inputDir, output) {
  const report = pickText(input, reportFields, 'report');
  report.fileName = basename(output);
  if (input.template === true) report.template = true;
  for (const key of ['brandColor', 'accentColor']) {
    if (Object.hasOwn(report, key) && !hexColor.test(report[key])) {
      throw new Error(`report.${key} must be a 6-digit hex color.`);
    }
  }
  if (Object.hasOwn(input, 'logoPath')) {
    report.brandLogo = (await embedFile(input.logoPath, inputDir, 'report.logoPath', true)).src;
  }
  report.items = [];
  for (const [index, raw] of list(input.items, 'report.items').entries()) {
    const label = `items[${index}]`;
    const item = pickText(raw, itemFields, label);
    if (!item.title?.trim()) throw new Error(`${label}.title is required.`);
    if (item.link) item.link = webLink(item.link, `${label}.link`);
    item.media = [];
    for (const [n, asset] of list(raw.media ?? [], `${label}.media`).entries()) {
      const field = `${label}.media[${n}]`;
      const caption = pickText(asset, ['title', 'note'], field);
      const embedded = await embedFile(asset.path, inputDir, `${field}.path`);
      item.media.push({ ...embedded, title: caption.title || basename(asset.path), note: caption.note ?? '' });
    }
    item.resources = list(raw.resources ?? [], `${label}.resources`).map((resource, n) => {
      const field = `${label}.resources[${n}]`;
      const link = pickText(resource, ['title', 'url'], field);
      if (!link.title?.trim()) throw new Error(`${field}.title is required.`);
      return { title: link.title, url: webLink(link.url, `${field}.url`) };
    });
    report.items.push(item);
  }
  return report;
}

async function main() {
  const { values } = parseArgs({ options: {
    input: { type: 'string' },
    output: { type: 'string' },
    help: { type: 'boolean' },
  } });
  const usage = 'Usage: node scripts/build.mjs --input report.json --output weekly-report.html';
  if (values.help) {
    console.log(usage);
    return;
  }
  if (!values.input || !values.output) throw new Error(usage);
  const input = resolve(values.input);
  const output = resolve(values.output);
  if (extname(output).toLowerCase() !== '.html') throw new Error('Output must have an .html extension.');
  const json = (await readFile(input, 'utf8')).replace(/^\uFEFF/, '');
  const report = await normalize(JSON.parse(json), dirname(input), output);
  const template = await readFile(new URL('../assets/template.html', import.meta.url), 'utf8');
  const payload = JSON.stringify(report).replaceAll('<', '\\u003c');
  const html = template.replace('__REPORT_DATA__', () => payload);
  try {
    await writeFile(output, html, { encoding: 'utf8', flag: 'wx' });
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error('Output already exists. Choose a new filename.');
    throw error;
  }
  console.log(`Created ${output}`);
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
