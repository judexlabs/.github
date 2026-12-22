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
  ['judexlabs', '/', 'website'].join(''),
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
    label: ['judexlabs', 'inquest'].join('/'),
    regex: new RegExp(
      '(?<!@)' + ['judexlabs', 'inquest'].join('\\/') + '(?!-mcp(?![-a-z0-9]))',
      'i',
    ),
  },
  {
    label: ['@judexlabs', 'inquest'].join('/'),
    regex: new RegExp(
      ['@judexlabs', 'inquest'].join('\\/') + '(?!-(?:mcp|protocol)(?![-a-z0-9]))',
      'i',
    ),
  },
];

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

  if (relPath.includes('hero-')) {
    check(trimmed.includes(J_ARC_PATH), `${relPath}: missing exact 06B J-arc path`);
    check(trimmed.includes(QUADRANT_PATH), `${relPath}: missing exact 06B vermilion quadrant path`);
  }

  const tokens = relPath.includes('-light.') ? LIGHT_TOKENS : DARK_TOKENS;
  for (const hex of tokens) {
    check(trimmed.includes(hex), `${relPath}: missing expected brand token ${hex}`);
  }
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
    'https://docs.judexlabs.com',
  ]) {
    check(content.includes(url), `${relPath}: missing required link ${url}`);
  }
}

try {
  const en = readText('profile/README.md');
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
    zh.includes('https://docs.judexlabs.com/zh-cn'),
    'profile/README.zh-CN.md: missing link to Chinese docs',
  );
} catch {
  // Already reported above.
}

// 4. Leak-prevention denylist scan across all files except this script.
for (const relPath of walkFiles(ROOT)) {
  if (relPath === 'scripts/verify-profile.mjs') continue;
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
  `verify-profile PASSED: ${REQUIRED_FILES.length} required files, ${SVG_FILES.length} SVGs, bilingual READMEs, and leak scan clean.`,
);
