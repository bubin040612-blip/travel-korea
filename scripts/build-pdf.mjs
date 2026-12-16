// PRD.md + AI_REPORT.md → submission/PRD_and_AI_Report.pdf
// 실행: node scripts/build-pdf.mjs
// 작성자 이름·학번은 공개 저장소에 올리지 않으려고 문서에 적지 않았습니다.
// submission/author.txt (git에 올라가지 않는 폴더)에 "이름 (학번)"을 적어 두면 PDF에만 작성자로 들어갑니다.
// 외부 패키지 없이, 이 문서들에 쓰인 마크다운 문법만 HTML로 바꾼 뒤
// 설치된 Edge(또는 Chrome)의 헤드리스 모드로 PDF를 인쇄합니다.

import { readFileSync, writeFileSync, mkdirSync, existsSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const outDir = join(root, "submission");
const sources = ["PRD.md", "AI_REPORT.md"];

// ---------- 마크다운 → HTML ----------

const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function inline(text) {
  const saved = [];
  const keep = (html) => `\u0000${saved.push(html) - 1}\u0000`;
  let s = escapeHtml(text);
  s = s.replace(/`([^`]+)`/g, (_, c) => keep(`<code>${c}</code>`));
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => keep(`<a href="${u}">${t}</a>`));
  // 주소 끝의 ** (굵게 표시)까지 링크로 삼키지 않도록 * 는 제외
  s = s.replace(/https?:\/\/[^\s<|)*]+/g, (u) => keep(`<a href="${u}">${u}</a>`));
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  // 날짜(2026-12-17)와 우선순위(Must-have)가 표 안에서 두 줄로 쪼개지지 않게
  s = s.replace(/\d{4}-\d{2}-\d{2}|\b(?:Must|Should|Nice-to)-have\b/g, (d) => `<span class="nowrap">${d}</span>`);
  s = s.replace(/^\[x\]\s/i, "☑ ").replace(/^\[ \]\s/, "☐ ");
  s = s.replace(/✏️/g, '<mark class="todo">✏️</mark>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => saved[Number(i)]);
}

const LIST = /^(\s*)([-*]|\d+\.)\s+(.*)$/;
const splitRow = (line) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

function renderList(items) {
  // items: { indent, ordered, text }[] → 들여쓰기에 따라 중첩된 목록
  let html = "";
  const stack = [];
  for (const it of items) {
    while (stack.length && it.indent < stack.at(-1).indent) html += `</li></${stack.pop().tag}>`;
    const top = stack.at(-1);
    if (!top || it.indent > top.indent) {
      const tag = it.ordered ? "ol" : "ul";
      stack.push({ indent: it.indent, tag });
      html += `<${tag}><li>`;
    } else {
      html += "</li><li>";
    }
    html += inline(it.text);
  }
  while (stack.length) html += `</li></${stack.pop().tag}>`;
  return html;
}

function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  let html = "";
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) { html += `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`; i++; continue; }

    if (/^---+\s*$/.test(line)) { html += "<hr>"; i++; continue; }

    if (line.trim().startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) rows.push(lines[i++]);
      const [head, , ...body] = rows;
      const cells = (r, tag) => splitRow(r).map((c) => `<${tag}>${inline(c)}</${tag}>`).join("");
      const headCells = splitRow(head).every((c) => !c) ? "" : `<thead><tr>${cells(head, "th")}</tr></thead>`;
      html += `<table>${headCells}<tbody>${body.map((r) => `<tr>${cells(r, "td")}</tr>`).join("")}</tbody></table>`;
      continue;
    }

    if (line.startsWith(">")) {
      const quote = [];
      while (i < lines.length && lines[i].startsWith(">")) quote.push(lines[i++].replace(/^>\s?/, ""));
      const cls = quote.some((q) => q.includes("✏️")) ? ' class="todo-box"' : "";
      html += `<blockquote${cls}>${quote.map(inline).join("<br>")}</blockquote>`;
      continue;
    }

    if (LIST.test(line)) {
      const items = [];
      while (i < lines.length && LIST.test(lines[i])) {
        const [, sp, marker, text] = lines[i++].match(LIST);
        items.push({ indent: sp.length, ordered: /\d/.test(marker), text });
      }
      html += renderList(items);
      continue;
    }

    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#|\||>|---)/.test(lines[i]) && !LIST.test(lines[i])) para.push(lines[i++]);
    html += `<p>${para.map(inline).join(" ")}</p>`;
  }
  return html;
}

// ---------- 문서 조립 ----------

const css = `
@page { size: A4; margin: 18mm 16mm; }
body { font-family: "Segoe UI", "Malgun Gothic", "Noto Sans KR", sans-serif; font-size: 10.5pt; line-height: 1.6; color: #12263a; word-break: keep-all; }
h1 { font-size: 20pt; color: #12263a; border-bottom: 3px solid #ff6b4a; padding-bottom: 6px; margin: 0 0 12px; }
h2 { font-size: 14pt; color: #12263a; border-left: 5px solid #ff6b4a; padding-left: 8px; margin: 22px 0 8px; break-after: avoid; }
h3 { font-size: 11.5pt; color: #0b6f69; margin: 14px 0 6px; break-after: avoid; }
p, ul, ol { margin: 6px 0; }
li { margin: 2px 0; }
table { width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 9.5pt; break-inside: auto; }
tr { break-inside: avoid; }
th, td { border: 1px solid #e4ddd1; padding: 5px 7px; vertical-align: top; text-align: left; }
th { background: #efe8dc; }
code { font-family: Consolas, monospace; background: #f3efe8; padding: 0 3px; border-radius: 3px; font-size: 9pt; }
blockquote { margin: 8px 0; padding: 6px 12px; border-left: 4px solid #0f9d94; background: #f2faf9; }
blockquote.todo-box, mark.todo { background: #fff3b0; }
blockquote.todo-box { border-left-color: #eab308; }
a { color: #c2410c; text-decoration: none; }
.nowrap { white-space: nowrap; }
.doc + .doc { break-before: page; }
`;

// 제목 바로 아래 정보 목록의 맨 앞에 "Author" 줄을 넣습니다.
const authorFile = join(outDir, "author.txt");
const author = existsSync(authorFile) ? readFileSync(authorFile, "utf8").trim() : "";
if (!author) console.log("참고: submission/author.txt 가 없어 PDF에 작성자 줄을 넣지 않았습니다.");
const withAuthor = (md) => (author ? md.replace(/^- /m, `- Author: ${author}\n- `) : md);

const body = sources
  .map((f) => `<section class="doc">${markdownToHtml(withAuthor(readFileSync(join(root, f), "utf8")))}</section>`)
  .join("");
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Travel Korea — PRD &amp; AI Development Report</title><style>${css}</style></head><body>${body}</body></html>`;

mkdirSync(outDir, { recursive: true });
const htmlPath = join(outDir, "PRD_and_AI_Report.html");
const pdfPath = join(outDir, "PRD_and_AI_Report.pdf");
writeFileSync(htmlPath, html);

// ---------- PDF 인쇄 ----------

const browsers = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
];
const browser = browsers.find(existsSync);
if (!browser) {
  console.log(`브라우저를 찾지 못했습니다. ${htmlPath} 를 브라우저로 열어 PDF로 인쇄하세요.`);
  process.exit(1);
}

const started = Date.now();
const profile = mkdtempSync(join(tmpdir(), "pdf-profile-"));
try {
  execFileSync(browser, [
    "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--run-all-compositor-stages-before-draw",
    `--user-data-dir=${profile}`, `--print-to-pdf=${pdfPath}`, pathToFileURL(htmlPath).href,
  ], { stdio: "ignore", timeout: 60_000 });
} finally {
  // Edge 실행 파일이 PDF를 다 쓰기 전에 끝날 때가 있어, 새 PDF가 생길 때까지 최대 30초 기다립니다.
  const isFresh = () => existsSync(pdfPath) && statSync(pdfPath).mtimeMs >= started;
  for (let i = 0; i < 60 && !isFresh(); i++) await new Promise((r) => setTimeout(r, 500));
  // Edge가 임시 프로필 폴더를 잠깐 더 쓰고 있을 수 있어, 지우지 못해도 PDF 생성은 계속합니다.
  try {
    rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });
  } catch {}
}
if (!existsSync(pdfPath) || statSync(pdfPath).mtimeMs < started) {
  console.log("PDF를 만들지 못했습니다. " + htmlPath + " 를 브라우저로 열어 PDF로 인쇄하세요.");
  process.exit(1);
}
console.log(`PDF 생성: ${pdfPath}`);
