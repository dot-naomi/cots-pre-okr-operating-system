#!/usr/bin/env node
// Builds cots_pre_okr_operating_system.pdf from the Markdown files in this repo.
// Needs Node 18+ and Google Chrome. Set CHROME to use another Chromium-based browser.
//
// The converter covers only the Markdown this kit uses: headings, paragraphs,
// tables, flat bullet / numbered / task lists, fenced code, rules, bold,
// italic, and inline code. Keep new content inside that subset.

import { readFileSync, writeFileSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'cots_pre_okr_operating_system.pdf');
const TITLE = 'Chief of Technical Staff (CoTS) Pre-OKR Operating System';
const FILES = [
  'README.md',
  '00_forum_charter.md',
  '01_launch_sequence.md',
  '02_meeting_agenda.md',
  '03_pre_read_template.md',
  '04_running_log.md',
  '05_partner_handshake.md',
  '06_escalation_brief.md',
  '07_discovery_checklist.md',
  '08_forum_eval.md',
  'examples/example_pre_read.md',
  'examples/example_scorecard.md',
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function inline(text) {
  const codes = [];
  let out = esc(text).replace(/`([^`]+)`/g, (_, c) => {
    codes.push(c);
    return `\u0000${codes.length - 1}\u0000`;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*])\*([^*\s][^*]*)\*(?!\*)/g, '$1<em>$2</em>');
  // Keep log IDs (D-1, A-n) and dates on one line.
  out = out.replace(/\[?(?:\b[A-Z]-(?:\d+|n)\b|YYYY-MM-DD|\d{4}-\d{2}-\d{2})\]?/g, '<span class="nb">$&</span>');
  return out.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[Number(i)]}</code>`);
}

const isHeading = (l) => /^#{1,4} /.test(l);
const isRule = (l) => /^---+\s*$/.test(l);
const isTable = (l) => /^\s*\|/.test(l);
const isBullet = (l) => /^- /.test(l);
const isNumbered = (l) => /^\d+\. /.test(l);
const isFence = (l) => /^```/.test(l);
const startsBlock = (l) =>
  isHeading(l) || isRule(l) || isTable(l) || isBullet(l) || isNumbered(l) || isFence(l);

function cells(row) {
  return row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
}

function table(rows) {
  const head = cells(rows[0]);
  const align = cells(rows[1]).map((c) =>
    c.startsWith(':') && c.endsWith(':') ? 'center' : c.endsWith(':') ? 'right' : 'left');
  const cell = (tag, c, i) => `<${tag} style="text-align:${align[i] || 'left'}">${inline(c)}</${tag}>`;
  const body = rows.slice(2).map((r) => `<tr>${cells(r).map((c, i) => cell('td', c, i)).join('')}</tr>`);
  return `<table><thead><tr>${head.map((c, i) => cell('th', c, i)).join('')}</tr></thead>` +
    `<tbody>${body.join('')}</tbody></table>`;
}

function render(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const html = [];
  let i = 0;
  const take = (test) => {
    const block = [];
    while (i < lines.length && test(lines[i])) block.push(lines[i++]);
    return block;
  };
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (isHeading(line)) {
      const [, hashes, text] = line.match(/^(#{1,4}) (.*)$/);
      html.push(`<h${hashes.length}>${inline(text)}</h${hashes.length}>`);
      i++;
    } else if (isRule(line)) {
      html.push('<hr>');
      i++;
    } else if (isFence(line)) {
      i++;
      const code = take((l) => !isFence(l));
      i++;
      html.push(`<pre>${esc(code.join('\n'))}</pre>`);
    } else if (isTable(line)) {
      html.push(table(take(isTable)));
    } else if (isBullet(line)) {
      const items = take(isBullet).map((l) => {
        const task = l.match(/^- \[( |x)\] (.*)$/);
        if (!task) return `<li>${inline(l.slice(2))}</li>`;
        return `<li class="task"><span class="box">${task[1] === 'x' ? '&#10003;' : ''}</span>${inline(task[2])}</li>`;
      });
      html.push(`<ul>${items.join('')}</ul>`);
    } else if (isNumbered(line)) {
      const items = take(isNumbered).map((l) => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`);
      html.push(`<ol>${items.join('')}</ol>`);
    } else {
      const para = take((l) => l.trim() && !startsBlock(l)).map((l) => l.trim());
      html.push(`<p>${inline(para.join(' '))}</p>`);
    }
  }
  return html.join('\n');
}

const CSS = `
@page { size: Letter; margin: 0.7in 0.75in; }
* { box-sizing: border-box; }
body { font: 10pt/1.45 -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif; color: #1f2937; margin: 0; }
section + section { break-before: page; }
h1 { font-size: 19pt; color: #111827; border-bottom: 2px solid #1e3a8a; padding-bottom: 6px; margin: 0 0 12px; }
h2 { font-size: 13pt; color: #1e3a8a; border-bottom: 1px solid #d1d5db; padding-bottom: 3px; margin: 18px 0 8px; }
h3 { font-size: 11pt; color: #111827; margin: 14px 0 6px; }
h4 { font-size: 10pt; color: #1e3a8a; margin: 12px 0 4px; }
h1, h2, h3, h4 { break-after: avoid; }
p { margin: 0 0 8px; }
em { color: #4b5563; }
hr { border: 0; border-top: 1px solid #d1d5db; margin: 12px 0; }
code { font: 8.5pt ui-monospace, Menlo, Consolas, monospace; background: #f3f4f6; padding: 1px 4px; border-radius: 3px; }
pre { font: 8.5pt ui-monospace, Menlo, Consolas, monospace; background: #f3f4f6; padding: 8px 10px; border-radius: 4px; }
ul, ol { margin: 0 0 8px; padding-left: 20px; }
li { margin: 0 0 3px; }
li.task { list-style: none; margin-left: -20px; padding-left: 20px; text-indent: -20px; break-inside: avoid; }
.box { display: inline-block; width: 10px; height: 10px; border: 1px solid #374151; margin-right: 10px; text-indent: 0;
  font-size: 8pt; line-height: 9px; text-align: center; vertical-align: -1px; }
table { width: 100%; border-collapse: collapse; margin: 6px 0 12px; font-size: 8.5pt; line-height: 1.35; }
thead { display: table-header-group; }
table, ul, ol, tr { break-inside: avoid; }
.nb { white-space: nowrap; }
th { background: #1e3a8a; color: #fff; font-weight: 600; padding: 6px 7px; border: 1px solid #1e3a8a; vertical-align: bottom; }
td { padding: 6px 7px; border: 1px solid #d1d5db; vertical-align: top; }
tbody tr:nth-child(even) td { background: #f9fafb; }
`;

function findChrome() {
  const candidates = [
    process.env.CHROME,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ].filter(Boolean);
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error('Chrome not found. Set CHROME to the path of a Chromium-based browser.');
  return found;
}

const sections = FILES.map((f) => `<section>\n${render(readFileSync(join(ROOT, f), 'utf8'))}\n</section>`);
const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(TITLE)}</title>` +
  `<style>${CSS}</style></head><body>\n${sections.join('\n')}\n</body></html>`;

const work = mkdtempSync(join(tmpdir(), 'cots-pdf-'));
try {
  const htmlPath = join(work, 'kit.html');
  writeFileSync(htmlPath, page);
  execFileSync(findChrome(), [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--user-data-dir=${join(work, 'profile')}`,
    `--print-to-pdf=${OUT}`,
    pathToFileURL(htmlPath).href,
  ], { stdio: 'ignore' });
  console.log(`Wrote ${OUT}`);
} finally {
  rmSync(work, { recursive: true, force: true });
}
