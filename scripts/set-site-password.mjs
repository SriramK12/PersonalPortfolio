// Sets the password for the site's password screen. Run with `npm run site:password`.
//
// Asks for the password twice (typed hidden), then stores only its salted SHA-256 hash:
//   - as the SITE_PASSWORD_HASH GitHub Actions secret (via the gh CLI), for the live site
//   - in .env.local (git-ignored), for local builds
// and starts a site rebuild so the new password takes effect. The password itself is never saved.
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';

const REPO = 'SriramK12/PersonalPortfolio';
const SALT = 'sriramkakumanu.com:'; // must match components/SiteGate.tsx
const ENV_FILE = new URL('../.env.local', import.meta.url);
const ENV_KEY = 'NEXT_PUBLIC_SITE_PASSWORD_HASH';

/** Reads a line with no echo. */
function askHidden(question) {
  return new Promise((resolve) => {
    process.stdout.write(question);
    const { stdin } = process;
    let value = '';
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding('utf8');
    const onData = (chunk) => {
      for (const ch of chunk) {
        if (ch === '\r' || ch === '\n') {
          stdin.setRawMode(false);
          stdin.pause();
          stdin.off('data', onData);
          process.stdout.write('\n');
          return resolve(value.replace(/\x1b\[20[01]~/g, ''));
        }
        if (ch === '\u0003') process.exit(130); // Ctrl-C
        if (ch === '\u007f') value = value.slice(0, -1); // Backspace
        else value += ch;
      }
    };
    stdin.on('data', onData);
  });
}

function findGh() {
  for (const bin of ['gh', `${homedir()}/.local/bin/gh`, '/opt/homebrew/bin/gh', '/usr/local/bin/gh']) {
    if (spawnSync(bin, ['--version']).status === 0) return bin;
  }
  return null;
}

if (!process.stdin.isTTY) {
  console.error('Run this in a terminal: npm run site:password');
  process.exit(1);
}

const password = await askHidden('New site password: ');
if (password.length < 6) {
  console.error('Use at least 6 characters.');
  process.exit(1);
}
if ((await askHidden('Type it again: ')) !== password) {
  console.error('The two passwords did not match. Nothing was changed.');
  process.exit(1);
}
const hash = createHash('sha256').update(`${SALT}${password}`).digest('hex');

const gh = findGh();
if (!gh) {
  console.error('The GitHub CLI (gh) was not found, so the live site was not updated.');
  process.exit(1);
}
const secret = spawnSync(gh, ['secret', 'set', 'SITE_PASSWORD_HASH', '--repo', REPO], { input: hash });
if (secret.status !== 0) {
  console.error(`Could not save the GitHub secret: ${secret.stderr}`);
  process.exit(1);
}
console.log('Saved for the live site.');

const env = existsSync(ENV_FILE) ? readFileSync(ENV_FILE, 'utf8') : '';
const lines = env.split('\n').filter((l) => l && !l.startsWith(`${ENV_KEY}=`));
writeFileSync(ENV_FILE, [...lines, `${ENV_KEY}=${hash}`].join('\n') + '\n');
console.log('Saved for local builds (.env.local).');

const run = spawnSync(gh, ['workflow', 'run', 'preview-pages.yml', '--repo', REPO, '--ref', 'main']);
console.log(run.status === 0
  ? 'Rebuilding the site; the new password works in about 2 minutes.'
  : 'Could not start a rebuild; the new password takes effect at the next deploy.');
