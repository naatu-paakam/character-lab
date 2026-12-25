// Fails the build if anything secret-looking ships in dist/ or sits in src/.
// Patterns are deliberately specific to avoid flagging prose about keys.
import { readdirSync, readFileSync, statSync, existsSync } from 'fs';
import { join, relative } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const patterns = [
  /sk-ant-[A-Za-z0-9_-]{20,}/,                 // Anthropic keys
  /sk-[A-Za-z0-9]{32,}/,                        // OpenAI-style keys
  /ghp_[A-Za-z0-9]{30,}/,                       // GitHub personal tokens
  /github_pat_[A-Za-z0-9_]{30,}/,               // GitHub fine-grained tokens
  /AKIA[0-9A-Z]{16}/,                           // AWS access key ids
  /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /(?:api[_-]?key|secret|password|token)\s*[:=]\s*["'][^"'\s]{16,}["']/i,
];
const skipDirs = new Set(['node_modules', '.git', 'test-results', 'playwright-report']);
const textExt = /\.(html|js|mjs|ts|tsx|css|json|md|toml|txt|xml|ya?ml)$/i;
let hits = 0;
let scanned = 0;

function walk(dir) {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    if (skipDirs.has(name)) continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else if (textExt.test(name)) {
      scanned += 1;
      const text = readFileSync(p, 'utf8');
      for (const re of patterns) {
        if (re.test(text)) {
          hits += 1;
          console.error(`check-no-secrets: possible secret in ${relative(root, p)} (pattern ${re})`);
        }
      }
    }
  }
}

walk(join(root, 'dist'));
walk(join(root, 'src'));
walk(join(root, 'scripts'));
if (hits > 0) {
  console.error(`check-no-secrets: FAILED with ${hits} hit(s) across ${scanned} files`);
  process.exit(1);
}
console.log(`check-no-secrets: clean (${scanned} files scanned)`);
