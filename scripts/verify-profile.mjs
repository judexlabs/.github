import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const RAW_BASE = 'https://raw.githubusercontent.com/judexlabs/.github/release/profile/assets';

const REQUIRED_FILES = [
  'LICENSE',
  'NOTICE',
  'AGENTS.md',
  'README.md',
  'SECURITY.md',
  'SUPPORT.md',
  'CONTRIBUTING.md',
  'CODE_OF_CONDUCT.md',
  'CHARTER.md',
  'CHARTER.zh-CN.md',
  'brand/README.md',
  'brand/judex-mark-light.svg',
  'brand/judex-mark-dark.svg',
  'brand/judex-mark-mono.svg',
  'brand/judex-favicon.svg',
  'brand/judex-app-icon.svg',
  'brand/exports/judex-mark-light-1024.png',
  'brand/exports/judex-mark-dark-1024.png',
  'brand/exports/judex-app-icon-512.png',
  'brand/exports/judex-avatar-light-512.png',
  'brand/exports/judex-avatar-dark-512.png',
  'profile/README.md',
  'profile/README.zh-CN.md',
  'profile/assets/hero-light.svg',
  'profile/assets/hero-dark.svg',
  'profile/assets/stack-light.svg',
  'profile/assets/stack-dark.svg',
];

const SVG_FILES = [
  'profile/assets/hero-light.svg',
  'profile/assets/hero-dark.svg',
  'profile/assets/stack-light.svg',
  'profile/assets/stack-dark.svg',
];

const BRAND_SVG_FILES = [
  'brand/judex-mark-light.svg',
  'brand/judex-mark-dark.svg',
  'brand/judex-mark-mono.svg',
  'brand/judex-favicon.svg',
  'brand/judex-app-icon.svg',
];

const BRAND_PNG_SPECS = [
  { path: 'brand/exports/judex-mark-light-1024.png', size: 1024 },
  { path: 'brand/exports/judex-mark-dark-1024.png', size: 1024 },
  { path: 'brand/exports/judex-app-icon-512.png', size: 512 },
  { path: 'brand/exports/judex-avatar-light-512.png', size: 512 },
  { path: 'brand/exports/judex-avatar-dark-512.png', size: 512 },
];

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

const J_ARC_PATH = 'M 50 10 A 40 40 0 1 1 10 50 H 30 A 20 20 0 0 0 50 70 Z';
const QUADRANT_PATH = 'M 10.62 43 A 40 40 0 0 1 43 10.62 V 43 Z';

const LIGHT_TOKENS = ['#FAF9F6', '#14151A', '#D93829'];
const DARK_TOKENS = ['#0F1013', '#F3F2EE', '#EA5444'];

const FORBIDDEN_SVG_PATTERNS = [
  { label: '<script>', regex: /<script\b/i },
  { label: '<foreignObject>', regex: /<foreignObject\b/i },
  { label: 'external URL', regex: /https?:\/\//i },
  { label: 'CSS custom property', regex: /var\(--/i },
  { label: '@import', regex: /@import\b/i },
];

// Built dynamically so this verifier does not match itself.
const LEAK_DENYLIST = [
  ['/', 'Users', '/'].join(''),
  ['/', 'home', '/'].join(''),
  ['judexlabs', '/', 'judex'].join(''),
  ['judexlabs', '/', 'curia'].join(''),
  ['@judexlabs', '/', 'core'].join(''),
  ['@judexlabs', '/', 'inquest-core'].join(''),
  ['@judexlabs', '/', 'inquest-extension'].join(''),
  ['curia', '.', 'judexlabs.com'].join(''),
  ['id', '.', 'judexlabs.com'].join(''),
  ['normalize', 'Theme', 'Patch'].join(''),
];

const LEAK_REGEXES = [
  {
    label: ['judexlabs', 'inquest-private'].join('/'),
    regex: new RegExp(['judexlabs', 'inquest-private'].join('\\/'), 'i'),
  },
  {
    label: 'stale repo URL github.com/judexlabs/inquest-mcp',
    regex: /github\.com\/judexlabs\/inquest-mcp\b/i,
  },
  {
    label: ['@judexlabs', 'inquest'].join('/'),
    regex: new RegExp(
      ['@judexlabs', 'inquest'].join('\\/') + '(?!-(?:mcp|protocol)(?![-a-z0-9]))',
      'i',
    ),
  },
];

// Built dynamically so this verifier does not match itself.
const STALE_COPY_DENYLIST = [
  ['M1', 'spec', 'finalized'].join(' '),
  ['Early', 'Incubation'].join(' '),
  ['EARLY', 'INCUBATION'].join(' '),
  ['早期', '孵化'].join(''),
  ['IN', 'DEVELOPMENT'].join(' '),
  ['10', 'tools'].join(' '),
  ['10', 'MCP', 'Tools'].join(' '),
  ['10', '个', '工具'].join(''),
  ['14', 'W3C'].join(' '),
  ['14', '条', '映射'].join(''),
];

const STALE_COPY_TARGETS = [
  'profile/README.md',
  'profile/README.zh-CN.md',
  'profile/assets/stack-light.svg',
  'profile/assets/stack-dark.svg',
];

const STACK_ARCHITECTURE_TOKENS = [
  'VERIFICATION ARCHITECTURE',
  'DEVELOPERS &amp; AI CODING AGENTS',
  '01 &#183; BEFORE CODE',
  '02 &#183; AT THE GATE',
  '03 &#183; IN THE BROWSER',
  'SHARED OPEN FOUNDATION',
  'Docket',
  'Remand',
  'Inquest + MCP',
  '<animateMotion',
  'prefers-reduced-motion',
];

const MAX_README_LINES = 60;

const errors = [];

function check(condition, message) {
  if (!condition) {
    errors.push(message);
  }
}

function readText(relPath) {
  return readFileSync(join(ROOT, relPath), 'utf8');
}

function walkFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    if (entry === '.git') continue;
    const full = join(dir, entry);
    const stats = statSync(full);
    if (stats.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (stats.isFile()) {
      results.push(relative(ROOT, full).replace(/\\/g, '/'));
    }
  }
  return results;
}

// 1. Required files exist and are non-empty.
for (const relPath of REQUIRED_FILES) {
  try {
    const stats = statSync(join(ROOT, relPath));
    check(stats.isFile() && stats.size > 0, `Missing or empty required file: ${relPath}`);
  } catch {
    errors.push(`Missing required file: ${relPath}`);
  }
}

// 2. Validate SVGs for Camo safety, structure, mark geometry, and theme tokens.
for (const relPath of SVG_FILES) {
  let content;
  try {
    content = readText(relPath);
  } catch {
    continue;
  }
  const trimmed = content.trim();
  check(trimmed.startsWith('<svg'), `${relPath}: must start with <svg`);
  check(trimmed.endsWith('</svg>'), `${relPath}: must end with </svg>`);
  check(trimmed.includes('xmlns="http://www.w3.org/2000/svg"'), `${relPath}: missing xmlns`);
  check(/\bwidth="\d+"/.test(trimmed), `${relPath}: missing explicit integer width`);
  check(/\bheight="\d+"/.test(trimmed), `${relPath}: missing explicit integer height`);
  check(/\bviewBox="[^"]+"/.test(trimmed), `${relPath}: missing viewBox`);

  const withoutXmlns = trimmed.replaceAll('xmlns="http://www.w3.org/2000/svg"', '');
  for (const rule of FORBIDDEN_SVG_PATTERNS) {
    const target = rule.label === 'external URL' ? withoutXmlns : trimmed;
    check(!rule.regex.test(target), `${relPath}: contains forbidden ${rule.label}`);
  }

  check(trimmed.includes('prefers-reduced-motion'), `${relPath}: missing prefers-reduced-motion media query`);
  check(trimmed.includes('.motion-only'), `${relPath}: missing .motion-only reduced-motion class`);
  for (const match of trimmed.matchAll(/<(?!\/)([a-zA-Z][\w:-]*)\b([^>]*?)(\/?)>/g)) {
    const [, tagName, attrs, selfClosing] = match;
    if (selfClosing === '/') continue;
    const endIdx = trimmed.indexOf(`</${tagName}>`, match.index + match[0].length);
    if (endIdx === -1) continue;
    const inner = trimmed.slice(match.index + match[0].length, endIdx);
    if (/<animateMotion\b/i.test(inner)) {
      const hasNonZeroCenter = /\b(?:cx|cy)=["'](?!0(?:\.0+)?["'])[^"']+["']/i.test(attrs);
      check(
        !hasNonZeroCenter,
        `${relPath}: <animateMotion> element <${tagName}> must sit at local origin (cx/cy 0 or omitted)`,
      );
    }
  }

  if (relPath.includes('hero-')) {
    check(trimmed.includes(J_ARC_PATH), `${relPath}: missing exact 06B J-arc path`);
    check(trimmed.includes(QUADRANT_PATH), `${relPath}: missing exact 06B vermilion quadrant path`);
    check(trimmed.includes('<animate'), `${relPath}: missing SMIL <animate> element`);
  }

  if (relPath.includes('stack-')) {
    for (const token of STACK_ARCHITECTURE_TOKENS) {
      check(trimmed.includes(token), `${relPath}: missing architecture token "${token}"`);
    }
  }

  const tokens = relPath.includes('-light.') ? LIGHT_TOKENS : DARK_TOKENS;
  for (const hex of tokens) {
    check(trimmed.includes(hex), `${relPath}: missing expected brand token ${hex}`);
  }
}

// 2b. Validate Brand Kit vector masters, PNG exports, charter links, and brand/README.md links.
for (const relPath of BRAND_SVG_FILES) {
  let content;
  try {
    content = readText(relPath);
  } catch {
    continue;
  }
  const trimmed = content.trim();
  check(trimmed.startsWith('<svg'), `${relPath}: must start with <svg`);
  check(trimmed.endsWith('</svg>'), `${relPath}: must end with </svg>`);
  check(trimmed.includes('xmlns="http://www.w3.org/2000/svg"'), `${relPath}: missing xmlns`);
  check(/\bviewBox="[^"]+"/.test(trimmed), `${relPath}: missing viewBox`);

  const withoutXmlns = trimmed.replaceAll('xmlns="http://www.w3.org/2000/svg"', '');
  for (const rule of FORBIDDEN_SVG_PATTERNS) {
    const target = rule.label === 'external URL' ? withoutXmlns : trimmed;
    check(!rule.regex.test(target), `${relPath}: contains forbidden ${rule.label}`);
  }

  check(trimmed.includes(J_ARC_PATH), `${relPath}: missing exact 06B J-arc path`);
  check(trimmed.includes(QUADRANT_PATH), `${relPath}: missing exact 06B vermilion quadrant path`);
}

for (const { path: relPath, size } of BRAND_PNG_SPECS) {
  let buf;
  try {
    buf = readFileSync(join(ROOT, relPath));
  } catch {
    continue;
  }
  const hasSig = PNG_SIGNATURE.every((byte, idx) => buf[idx] === byte);
  check(hasSig, `${relPath}: invalid PNG signature`);
  if (hasSig && buf.length >= 24) {
    check(buf.subarray(12, 16).toString('ascii') === 'IHDR', `${relPath}: missing PNG IHDR chunk`);
    check(buf.readUInt32BE(16) === size, `${relPath}: expected width ${size}, got ${buf.readUInt32BE(16)}`);
    check(buf.readUInt32BE(20) === size, `${relPath}: expected height ${size}, got ${buf.readUInt32BE(20)}`);
  }
}

try {
  const charterEn = readText('CHARTER.md');
  check(charterEn.includes('./CHARTER.zh-CN.md'), 'CHARTER.md: missing link to ./CHARTER.zh-CN.md');
} catch {
  // Already reported above.
}

try {
  const charterZh = readText('CHARTER.zh-CN.md');
  check(charterZh.includes('./CHARTER.md'), 'CHARTER.zh-CN.md: missing link to ./CHARTER.md');
} catch {
  // Already reported above.
}

try {
  const brandReadme = readText('brand/README.md');
  const brandLinks = [...brandReadme.matchAll(/\]\((\.\/[^)]+)\)/g)].map((match) => match[1]);
  check(brandLinks.length >= 10, `brand/README.md: expected >= 10 relative asset links, found ${brandLinks.length}`);
  for (const relLink of brandLinks) {
    const targetPath = join(ROOT, 'brand', relLink.slice(2));
    try {
      check(statSync(targetPath).isFile(), `brand/README.md: broken link ${relLink}`);
    } catch {
      errors.push(`brand/README.md: broken link ${relLink}`);
    }
  }
} catch {
  // Already reported above.
}

// 3. Validate bilingual profile READMEs.
for (const relPath of ['profile/README.md', 'profile/README.zh-CN.md']) {
  let content;
  try {
    content = readText(relPath);
  } catch {
    continue;
  }

  check(content.includes('<picture>'), `${relPath}: missing <picture> element`);
  const lineCount = content.trimEnd().split('\n').length;
  check(
    lineCount <= MAX_README_LINES,
    `${relPath}: expected concise profile README (<= ${MAX_README_LINES} lines), found ${lineCount}`,
  );
  check(
    content.includes('(prefers-color-scheme: dark)') &&
      content.includes('(prefers-color-scheme: light)'),
    `${relPath}: missing prefers-color-scheme dark/light sources`,
  );

  for (const asset of ['hero-dark.svg', 'hero-light.svg', 'stack-dark.svg', 'stack-light.svg']) {
    check(content.includes(`${RAW_BASE}/${asset}`), `${relPath}: missing canonical URL for ${asset}`);
  }

  check(!/href=["']#["']/i.test(content), `${relPath}: contains dead placeholder link href="#"`);
  check(!/javascript:void\(0\)/i.test(content), `${relPath}: contains javascript:void(0) link`);
  check(!/img\.shields\.io/i.test(content), `${relPath}: contains Shields.io badge`);

  for (const url of [
    'https://x.com/judexlabs',
    'https://github.com/orgs/judexlabs/discussions',
    'https://judexlabs.com',
    'https://judexlabs.com/llms.txt',
    'https://docket.judexlabs.com',
    'https://github.com/judexlabs/docket',
    'https://remand.judexlabs.com',
    'https://github.com/judexlabs/remand',
    'https://inquest.judexlabs.com',
    'https://github.com/judexlabs/inquest',
    'https://assize.judexlabs.com',
    'https://github.com/judexlabs/assize',
    'https://miter.judexlabs.com',
    'https://github.com/judexlabs/miter',
    'https://rostra.judexlabs.com',
    'https://github.com/judexlabs/rostra',
    'https://rubric.judexlabs.com',
    'https://github.com/judexlabs/rubric',
    'https://github.com/judexlabs/website',
  ]) {
    check(content.includes(url), `${relPath}: missing required link ${url}`);
  }
}

try {
  const en = readText('profile/README.md');
  check(
    en.includes('https://judexlabs.com/docs'),
    'profile/README.md: missing link to English docs',
  );
  check(
    en.includes('https://github.com/judexlabs/.github/blob/release/profile/README.zh-CN.md'),
    'profile/README.md: missing link to Chinese profile README',
  );
} catch {
  // Already reported above.
}

try {
  const zh = readText('profile/README.zh-CN.md');
  check(
    zh.includes('https://github.com/judexlabs'),
    'profile/README.zh-CN.md: missing return link to English org home',
  );
  check(
    zh.includes('https://judexlabs.com/zh-cn/docs'),
    'profile/README.zh-CN.md: missing link to Chinese docs',
  );
} catch {
  // Already reported above.
}

// 4. Stale-copy regression check across profile READMEs and stack SVGs.
for (const relPath of STALE_COPY_TARGETS) {
  let text;
  try {
    text = readText(relPath);
  } catch {
    continue;
  }
  const lower = text.toLowerCase();
  for (const needle of STALE_COPY_DENYLIST) {
    check(!lower.includes(needle.toLowerCase()), `${relPath}: contains stale copy "${needle}"`);
  }
}

// 5. Leak-prevention denylist scan across all text files except this script.
for (const relPath of walkFiles(ROOT)) {
  if (relPath === 'scripts/verify-profile.mjs') continue;
  if (relPath.endsWith('.png')) continue;
  const text = readText(relPath);
  const lower = text.toLowerCase();
  for (const needle of LEAK_DENYLIST) {
    check(!lower.includes(needle.toLowerCase()), `${relPath}: contains disallowed token "${needle}"`);
  }
  for (const { label, regex } of LEAK_REGEXES) {
    check(!regex.test(text), `${relPath}: contains disallowed pattern "${label}"`);
  }
}

if (errors.length > 0) {
  console.error(`verify-profile FAILED (${errors.length} issue${errors.length === 1 ? '' : 's'}):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `verify-profile PASSED: ${REQUIRED_FILES.length} required files, ${SVG_FILES.length} profile SVGs, ${BRAND_SVG_FILES.length} brand SVGs, ${BRAND_PNG_SPECS.length} brand PNGs, bilingual files, and leak scan clean.`,
);
