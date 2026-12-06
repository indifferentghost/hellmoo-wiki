import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

type UtilityRule = {
  selector: string;
  declarations: Record<string, string>;
};

const spacingScale: Record<string, string> = {
  '0': '0',
  '1': 'var(--size-1)',
  '2': 'var(--size-2)',
  '3': 'var(--size-3)',
  '4': 'var(--size-4)',
  '5': 'var(--size-7)',
};

const spacingProperties: Record<string, string[]> = {
  p: ['padding'],
  pt: ['padding-block-start'],
  pr: ['padding-inline-end'],
  pb: ['padding-block-end'],
  pl: ['padding-inline-start'],
  pv: ['padding-block'],
  ph: ['padding-inline'],
  m: ['margin'],
  mt: ['margin-block-start'],
  mr: ['margin-inline-end'],
  mb: ['margin-block-end'],
  ml: ['margin-inline-start'],
  mv: ['margin-block'],
  mh: ['margin-inline'],
};

const gapScale: Record<string, string> = {
  '2': 'var(--size-2)',
  '3': 'var(--size-3)',
  '4': 'var(--size-4)',
};

const fontSizes: Record<string, string> = {
  '1': 'clamp(1.35rem, 3.5vw, 1.9rem)',
  '2': 'var(--font-size-3)',
  '3': 'var(--font-size-1)',
  '4': 'var(--font-size-2)',
  '5': 'var(--font-size-1)',
  '6': 'var(--font-size-0)',
};

const lineHeights: Record<string, string> = {
  '1': '1.2',
  '2': '1.25',
  '3': '1.5',
  '4': '1.5',
  '5': '1.5',
  '6': '1.4',
};

const fontWeights: Record<string, string> = {
  '4': 'var(--font-weight-4)',
  '6': 'var(--font-weight-6)',
  '7': 'var(--font-weight-7)',
};

const colors: Record<string, string> = {
  'bg-surface': 'var(--site-surface)',
  'bg-surface-2': 'var(--site-surface-2)',
  'bg-site': 'var(--site-bg)',
  muted: 'var(--site-muted)',
  accent: 'var(--site-accent)',
  text: 'var(--site-text)',
  'term-green': 'var(--term-green)',
  'term-orange': 'var(--term-orange)',
  'term-yellow': 'var(--term-yellow)',
  'term-aqua': 'var(--term-aqua)',
};

const borderRules: UtilityRule[] = [
  { selector: '.ba', declarations: { border: '1px solid var(--site-line)' } },
  { selector: '.bb', declarations: { 'border-bottom': '1px solid var(--site-line)' } },
  { selector: '.bt', declarations: { 'border-top': '1px solid var(--site-line)' } },
  { selector: '.bl', declarations: { 'border-left': '1px solid var(--site-line)' } },
  { selector: '.br', declarations: { 'border-right': '1px solid var(--site-line)' } },
  { selector: '.br2', declarations: { 'border-radius': '0' } },
];

const staticRules: UtilityRule[] = [
  {
    selector: '.wrap',
    declarations: {
      width: 'min(calc(100% - var(--size-6)), var(--site-max))',
      'margin-inline': 'auto',
    },
  },
  { selector: '.flex', declarations: { display: 'flex' } },
  { selector: '.flex-wrap', declarations: { 'flex-wrap': 'wrap' } },
  { selector: '.items-start', declarations: { 'align-items': 'flex-start' } },
  { selector: '.items-baseline', declarations: { 'align-items': 'baseline' } },
  { selector: '.items-center', declarations: { 'align-items': 'center' } },
  { selector: '.justify-between', declarations: { 'justify-content': 'space-between' } },
  { selector: '.db', declarations: { display: 'block' } },
  { selector: '.dib', declarations: { display: 'inline-block' } },
  { selector: '.di', declarations: { display: 'inline' } },
  { selector: '.list', declarations: { 'list-style': 'none', margin: '0', padding: '0' } },
  { selector: '.link-plain', declarations: { color: 'inherit', 'text-decoration': 'none' } },
  { selector: '.serif', declarations: { 'font-family': 'var(--font-mono)' } },
  { selector: '.sans', declarations: { 'font-family': 'var(--font-mono)' } },
  { selector: '.mono', declarations: { 'font-family': 'var(--font-mono)' } },
  { selector: '.lh-copy', declarations: { 'line-height': '1.7' } },
  { selector: '.measure', declarations: { 'max-width': '60ch' } },
  { selector: '.measure-wide', declarations: { 'max-width': '72ch' } },
  { selector: '.tl', declarations: { 'text-align': 'left' } },
  { selector: '.tr', declarations: { 'text-align': 'right' } },
  { selector: '.tc', declarations: { 'text-align': 'center' } },
  { selector: '.ttu', declarations: { 'text-transform': 'uppercase' } },
  { selector: '.tracked', declarations: { 'letter-spacing': '0.06em' } },
  { selector: '.overflow-x-auto', declarations: { 'overflow-x': 'auto' } },
  { selector: '.ws-pre-wrap', declarations: { 'white-space': 'pre-wrap' } },
];

function formatRule(rule: UtilityRule): string {
  const declarations = Object.entries(rule.declarations)
    .map(([property, value]) => `  ${property}: ${value};`)
    .join('\n');
  return `${rule.selector} {\n${declarations}\n}`;
}

function buildSpacingRules(): UtilityRule[] {
  const rules: UtilityRule[] = [];
  for (const [prefix, properties] of Object.entries(spacingProperties)) {
    for (const [step, value] of Object.entries(spacingScale)) {
      const declarations: Record<string, string> = {};
      for (const property of properties) {
        declarations[property] = value;
      }
      rules.push({ selector: `.${prefix}${step}`, declarations });
    }
  }
  return rules;
}

function buildGapRules(): UtilityRule[] {
  return Object.entries(gapScale).map(([step, value]) => ({
    selector: `.gap-${step}`,
    declarations: { gap: value },
  }));
}

function buildFontSizeRules(): UtilityRule[] {
  return Object.entries(fontSizes).map(([step, value]) => ({
    selector: `.f${step}`,
    declarations: {
      'font-size': value,
      'line-height': lineHeights[step] ?? '1.5',
    },
  }));
}

function buildFontWeightRules(): UtilityRule[] {
  return Object.entries(fontWeights).map(([step, value]) => ({
    selector: `.fw${step}`,
    declarations: { 'font-weight': value },
  }));
}

function buildColorRules(): UtilityRule[] {
  return Object.entries(colors).map(([name, value]) => ({
    selector: `.${name}`,
    declarations: name.startsWith('bg-') ? { background: value } : { color: value },
  }));
}

export function buildCss(): string {
  const layoutSelectors = new Set([
    '.wrap',
    '.flex',
    '.flex-wrap',
    '.items-start',
    '.items-baseline',
    '.items-center',
    '.justify-between',
    '.db',
    '.dib',
    '.di',
    '.overflow-x-auto',
  ]);
  const typographySelectors = new Set([
    '.serif',
    '.sans',
    '.mono',
    '.lh-copy',
    '.measure',
    '.measure-wide',
    '.list',
    '.link-plain',
    '.tl',
    '.tr',
    '.tc',
    '.ttu',
    '.tracked',
    '.ws-pre-wrap',
  ]);

  const sections: Array<{ title: string; rules: UtilityRule[] }> = [
    { title: 'Layout', rules: staticRules.filter((rule) => layoutSelectors.has(rule.selector)) },
    { title: 'Spacing', rules: buildSpacingRules() },
    { title: 'Gap', rules: buildGapRules() },
    {
      title: 'Typography',
      rules: [
        ...staticRules.filter((rule) => typographySelectors.has(rule.selector)),
        ...buildFontSizeRules(),
        ...buildFontWeightRules(),
      ],
    },
    { title: 'Color', rules: buildColorRules() },
    { title: 'Borders', rules: borderRules },
  ];

  const header = `/* Generated file: scripts/generate-css.ts */\n/* Regenerate with: nub run css:generate */\n`;
  const body = sections
    .map(
      (section) =>
        `/* ${section.title} */\n${section.rules.map((rule) => formatRule(rule)).join('\n')}`,
    )
    .join('\n\n');

  return `${header}\n${body}\n`;
}

async function main(): Promise<void> {
  const outputPath = path.resolve('src/assets/styles/utilities.generated.css');
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, buildCss(), 'utf8');
  process.stdout.write(`Generated ${outputPath}\n`);
}

if (process.argv[1]?.endsWith('generate-css.ts')) {
  await main();
}
