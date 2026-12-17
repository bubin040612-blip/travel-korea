// PRD.md + AI_REPORT.md → submission/overleaf/main.tex
// 실행: node scripts/build-tex.mjs
// Overleaf에 올린 뒤 Menu → Compiler 를 XeLaTeX 로 바꿔 컴파일합니다.
// 작성자 이름·학번은 저장소에 올리지 않는 submission/author.txt 에서 읽습니다.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const outDir = join(root, "submission", "overleaf");
const authorFile = join(root, "submission", "author.txt");
const author = existsSync(authorFile) ? readFileSync(authorFile, "utf8").trim() : "";
const COURSE = "Introduction to AI Programming (2026 Fall Semester), Assignment 3";

// ---------- 글자 처리 ----------

const TEX_SPECIAL = { "\\": "\\textbackslash{}", "#": "\\#", $: "\\$", "%": "\\%", "&": "\\&", _: "\\_", "{": "\\{", "}": "\\}", "^": "\\textasciicircum{}", "~": "\\textasciitilde{}" };

function escapeText(s) {
  return s
    .replace(/(\S)~(?=\S)/g, "$1--") // 10~18장 → 10–18장
    .replace(/[\\#$%&_{}^~]/g, (ch) => TEX_SPECIAL[ch])
    .replace(/→/g, "$\\rightarrow$")
    .replace(/①/g, "(1)")
    .replace(/②/g, "(2)")
    .replace(/\s*\(☰\)/g, "")
    .replace(/…/g, "\\ldots{}");
}

/** 한 줄 안의 마크다운(굵게, 코드, 주소, 따옴표)을 LaTeX로 바꿉니다. */
function inline(text, { heading = false } = {}) {
  const saved = [];
  const keep = (tex) => `\u0000${saved.push(tex) - 1}\u0000`;

  let s = text.replace(/`([^`]+)`/g, (_, code) => {
    if (heading) return code;
    const urlLike = /^[\x21-\x7e]+$/.test(code) && /[./]/.test(code) && !/[#%{}\\]/.test(code);
    return keep(urlLike ? `\\nolinkurl{${code}}` : `\\texttt{${escapeText(code)}}`);
  });
  if (!heading) s = s.replace(/https?:\/\/[^\s)<|]+/g, (url) => keep(`\\url{${url}}`));
  s = s.replace(/"([^"\n]*)"/g, "“$1”");
  s = escapeText(s).replace(/\*\*([^*]+)\*\*/g, "\\textbf{$1}");
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => saved[Number(i)]);
}

/** 표 열 너비를 정하기 위한 대략적인 글자 폭 (한글 1, 영문·숫자 0.55) */
const textWidth = (s) =>
  [...s.replace(/\*\*|`/g, "")].reduce((w, ch) => w + (ch.codePointAt(0) < 0x2000 ? 0.55 : 1), 0);
const longestToken = (s) =>
  Math.max(0, ...(s.match(/`[^`]+`/g) ?? []).map((c) => textWidth(c)), ...s.replace(/`[^`]+`/g, "").split(/\s+/).map(textWidth));

// ---------- 블록 처리 ----------

function table(rows) {
  const cells = rows.map((r) => r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
  const [header, , ...body] = cells;
  const n = header.length;

  // 본문 글자 크기(\small) 기준으로 한 줄에 약 46.6em, 칸마다 좌우 여백 1.2em.
  // 글이 많은 칸일수록 넓게 주되, 가장 긴 단어보다 좁거나 가장 긴 칸보다 넓지는 않게 나눕니다.
  const available = 46.6 - 1.2 * n;
  const cols = header.map((_, i) => {
    const all = [header[i], ...body.map((r) => r[i] ?? "")];
    return {
      weight: Math.sqrt(all.reduce((w, c) => w + textWidth(c), 0)),
      lo: Math.min(Math.max(...all.map(longestToken)) + 0.3, 12),
      hi: Math.max(...all.map(textWidth)) + 0.6,
    };
  });
  let widths = new Array(n).fill(0);
  let free = cols.map((_, i) => i);
  let space = available;
  while (free.length) {
    const total = free.reduce((w, i) => w + cols[i].weight, 0);
    const clamp = free.find((i) => {
      const share = (space * cols[i].weight) / total;
      return share < cols[i].lo || share > cols[i].hi;
    });
    if (clamp === undefined) {
      for (const i of free) widths[i] = (space * cols[i].weight) / total;
      break;
    }
    const share = (space * cols[clamp].weight) / total;
    widths[clamp] = share < cols[clamp].lo ? cols[clamp].lo : cols[clamp].hi;
    space -= widths[clamp];
    free = free.filter((i) => i !== clamp);
  }
  const sum = widths.reduce((a, b) => a + b, 0);
  if (sum > available) widths = widths.map((w) => (w * available) / sum);

  const spec = widths.map((w) => `>{\\raggedright\\arraybackslash}p{${(w / 46.6).toFixed(3)}\\linewidth}`).join("");
  const row = (r, bold) => r.map((c) => (bold ? `\\textbf{${inline(c)}}` : inline(c))).join(" & ") + " \\\\";
  return [
    "\\begingroup\\small",
    `\\begin{longtable}{${spec}}`,
    "\\toprule",
    row(header, true),
    "\\midrule",
    "\\endfirsthead",
    "\\toprule",
    row(header, true),
    "\\midrule",
    "\\endhead",
    ...body.map((r) => row(r, false)),
    "\\bottomrule",
    "\\end{longtable}",
    "\\endgroup",
  ].join("\n");
}

function list(items) {
  // items: { indent, ordered, text }
  const out = [];
  const stack = [];
  const open = (ordered) => {
    stack.push(ordered);
    out.push(ordered ? "\\begin{enumerate}" : "\\begin{itemize}");
  };
  const close = () => out.push(stack.pop() ? "\\end{enumerate}" : "\\end{itemize}");
  for (const it of items) {
    const depth = Math.floor(it.indent / 2) + 1;
    while (stack.length > depth) close();
    if (stack.length < depth) open(it.ordered);
    const check = it.text.match(/^\[([ xX])\]\s+(.*)$/);
    out.push(check ? `\\item[${check[1] === " " ? "$\\square$" : "\\checkmark"}] ${inline(check[2])}` : `\\item ${inline(it.text)}`);
  }
  while (stack.length) close();
  return out.join("\n");
}

function titleBlock(title, info, first) {
  const [main, sub] = title.split(" — ");
  const rows = [...(author ? [["Author", author]] : []), ["Course", COURSE], ...info];
  return [
    first ? "" : "\\clearpage\n\\setcounter{section}{0}",
    "\\begin{center}",
    `{\\sffamily\\bfseries\\LARGE ${inline(main, { heading: true })}\\par}`,
    sub ? `\\vspace{6pt}{\\sffamily\\large ${inline(sub, { heading: true })}\\par}` : "",
    "\\end{center}",
    "\\vspace{4pt}",
    "\\begingroup\\small",
    "\\begin{tabular}{@{}l@{\\hspace{1.5em}}l@{}}",
    ...rows.map(([k, v]) => `${inline(k)} & ${inline(v)} \\\\`),
    "\\end{tabular}",
    "\\endgroup",
    "\\par\\vspace{6pt}\\noindent\\rule{\\linewidth}{0.4pt}",
  ]
    .filter(Boolean)
    .join("\n");
}

function convert(md, first) {
  const lines = md.replace(/\r/g, "").split("\n");
  const out = [];
  let para = [];
  const flushPara = () => {
    if (!para.length) return;
    const text = para.join(" ");
    const boldOnly = text.match(/^\*\*([^*]+)\*\*$/);
    out.push(boldOnly ? `\\medskip\\noindent\\textbf{${inline(boldOnly[1])}}\\par\\nopagebreak` : inline(text));
    out.push("");
    para = [];
  };

  for (let i = 0; i < lines.length; ) {
    const line = lines[i];

    if (line.startsWith("# ")) {
      flushPara();
      const info = [];
      i++;
      while (i < lines.length && lines[i].trim() === "") i++;
      let m;
      while (i < lines.length && (m = lines[i].match(/^- ([^:]+):\s*(.*)$/))) {
        info.push([m[1], m[2]]);
        i++;
      }
      out.push(titleBlock(line.slice(2), info, first), "");
      continue;
    }
    if (line.startsWith("## ")) {
      flushPara();
      out.push(`\\section{${inline(line.slice(3).replace(/^\d+\.\s*/, ""), { heading: true })}}`, "");
      i++;
      continue;
    }
    if (line.startsWith("### ")) {
      flushPara();
      out.push(`\\subsection{${inline(line.slice(4).replace(/^\d+(\.\d+)*\.?\s*/, ""), { heading: true })}}`, "");
      i++;
      continue;
    }
    if (line.startsWith("|")) {
      flushPara();
      const rows = [];
      while (i < lines.length && lines[i].startsWith("|")) rows.push(lines[i++]);
      out.push(table(rows), "");
      continue;
    }
    if (line.startsWith(">")) {
      flushPara();
      const quote = [];
      while (i < lines.length && lines[i].startsWith(">")) quote.push(lines[i++].replace(/^>\s?/, ""));
      out.push("\\begin{quote}\\small", quote.map((q) => inline(q)).join(" \\\\\n"), "\\end{quote}", "");
      continue;
    }
    const li = line.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
    if (li) {
      flushPara();
      const items = [];
      let m;
      while (i < lines.length && (m = lines[i].match(/^(\s*)([-*]|\d+\.)\s+(.*)$/))) {
        items.push({ indent: m[1].length, ordered: /\d/.test(m[2]), text: m[3] });
        i++;
      }
      out.push(list(items), "");
      continue;
    }
    if (line.trim() === "") {
      flushPara();
      i++;
      continue;
    }
    para.push(line.trim());
    i++;
  }
  flushPara();
  return out.join("\n");
}

// ---------- 문서 ----------

const preamble = String.raw`% Travel Korea (트레블코리아) - PRD and AI-Assisted Development Report
% Overleaf: 왼쪽 위 Menu → Compiler 를 XeLaTeX 로 바꾼 뒤 Recompile 하세요.
% 이 파일은 저장소의 scripts/build-tex.mjs 가 PRD.md, AI_REPORT.md 로 만든 것입니다.
\documentclass[10pt,a4paper]{article}
\usepackage[a4paper,top=2.2cm,bottom=2.2cm,left=2.1cm,right=2.1cm]{geometry}
\usepackage{iftex}
\usepackage{kotex}
\ifXeTeX
  % 영문 본문은 Times 계열(TeX Gyre Termes), 제목은 Helvetica 계열(TeX Gyre Heros)로 씁니다.
  % 둘 다 TeX Live에 들어 있는 글꼴이고, 찾지 못하면 LaTeX 기본 글꼴을 그대로 씁니다.
  \IfFontExistsTF{texgyretermes-regular.otf}{%
    \setmainfont{texgyretermes}[Extension=.otf,UprightFont=*-regular,BoldFont=*-bold,ItalicFont=*-italic,BoldItalicFont=*-bolditalic]%
  }{}%
  \IfFontExistsTF{texgyreheros-regular.otf}{%
    \setsansfont{texgyreheros}[Extension=.otf,UprightFont=*-regular,BoldFont=*-bold,ItalicFont=*-italic,BoldItalicFont=*-bolditalic]%
  }{}%
  % Overleaf에 있는 한글 글꼴을 순서대로 찾아 씁니다.
  \IfFontExistsTF{Noto Serif CJK KR}{%
    \setmainhangulfont{Noto Serif CJK KR}%
    \setsanshangulfont{Noto Sans CJK KR}%
    \setmonohangulfont{Noto Sans CJK KR}%
  }{%
    \IfFontExistsTF{UnBatang.ttf}{%
      \setmainhangulfont{UnBatang.ttf}%
      \setsanshangulfont{UnDotum.ttf}%
      \setmonohangulfont{UnDotum.ttf}%
    }{}%
  }
\fi
\usepackage{array,longtable,booktabs}
\usepackage{enumitem}
\usepackage{amssymb}
\usepackage{titlesec}
\usepackage{xcolor}
\usepackage{xurl}
\usepackage[hidelinks]{hyperref}
\hypersetup{pdftitle={Travel Korea - PRD and AI-Assisted Development Report}}

\linespread{1.15}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0.35em}
\setlist{itemsep=1pt,topsep=3pt,parsep=0pt,leftmargin=1.6em}
\titleformat{\section}{\sffamily\bfseries\large}{\thesection.}{0.5em}{}
\titleformat{\subsection}{\sffamily\bfseries\normalsize}{\thesubsection}{0.5em}{}
\titlespacing*{\section}{0pt}{1.2em}{0.4em}
\titlespacing*{\subsection}{0pt}{0.8em}{0.3em}
\renewcommand{\arraystretch}{1.2}
\setlength{\LTpre}{4pt}
\setlength{\LTpost}{8pt}
`;

const body = [
  convert(readFileSync(join(root, "PRD.md"), "utf8"), true),
  convert(readFileSync(join(root, "AI_REPORT.md"), "utf8"), false),
].join("\n");

const tex = `${preamble}\n\\begin{document}\n\n${body}\n\\end{document}\n`;

// 간단한 검사: 중괄호와 환경 짝이 맞는지
const stripped = tex.replace(/\\[{}]/g, "");
const depth = [...stripped].reduce((d, ch) => (d < 0 ? d : d + (ch === "{" ? 1 : ch === "}" ? -1 : 0)), 0);
if (depth !== 0) throw new Error(`중괄호 짝이 맞지 않습니다 (${depth})`);
const envs = [...tex.matchAll(/\\(begin|end)\{(\w+)\}/g)];
const envStack = [];
for (const [, kind, name] of envs) {
  if (kind === "begin") envStack.push(name);
  else if (envStack.pop() !== name) throw new Error(`환경 짝이 맞지 않습니다: ${name}`);
}
if (envStack.length) throw new Error(`닫히지 않은 환경: ${envStack.join(", ")}`);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "main.tex"), tex);
console.log(`LaTeX 생성: ${join(outDir, "main.tex")}${author ? "" : " (submission/author.txt 가 없어 작성자 줄 없음)"}`);
