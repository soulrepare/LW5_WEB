import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd(), 'src');
const ALLOWED_FILES = new Set([path.resolve(ROOT, 'styles', 'tokens.css')]);

const CHECKS = [
  { name: 'hex color', regex: /#[0-9a-fA-F]{3,8}\b/g },
  { name: 'rgb/rgba color', regex: /\brgba?\s*\(/gi },
  { name: 'hsl/hsla color', regex: /\bhsla?\s*\(/gi },
  {
    name: 'raw px value (outside @media)',
    regex: /(?<![-\w])(?:\d+(?:\.\d+)?|\.\d+)px\b/gi,
  },
  {
    name: 'raw rem/em font/spacing',
    regex: /(?<![-\w])(?:\d+(?:\.\d+)?|\.\d+)(?:rem|em)\b/gi,
  },
];

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(css|ts|tsx|js|jsx)$/i.test(entry.name)) out.push(full);
  }
  return out;
}

let issues = 0;
for (const file of walk(ROOT)) {
  if (ALLOWED_FILES.has(path.resolve(file))) continue;
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split(/\r?\n/);
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('/*') || trimmed.startsWith('*') || trimmed.startsWith('//')) return;
    // Skip @media / @container query lines where CSS custom properties cannot be used in standard CSS
    if (trimmed.startsWith('@media') || trimmed.startsWith('@container')) return;
    for (const check of CHECKS) {
      const matches = line.match(check.regex);
      if (matches) {
        console.error(`${path.relative(process.cwd(), file)}:${idx + 1} [${check.name}] ${matches.join(', ')} -> ${trimmed}`);
        issues += matches.length;
      }
    }
  });
}

if (issues > 0) {
  console.error(`\nToken audit failed: ${issues} hardcoded value(s) found outside src/styles/tokens.css.`);
  process.exit(1);
}
console.log('Token audit passed: 0 hardcoded colors, spacings, radii, or font sizes outside src/styles/tokens.css.');
