/**
 *  @fileOverview Bumps every package in packages/ to its next version.
 *
 *  Usage: npm run bump -- <major|minor|patch>
 *
 *  Packages that depend on @moxie-design/styles are pointed at its new version,
 *  then `npm install` brings package-lock.json and node_modules in line.
 *
 *  From 0.1.0 on, it also adds the new version's section to CHANGELOG.md, built
 *  from the commits since the last v* tag. 0.0.x versions are test releases and
 *  get no release notes.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const STYLES = '@moxie-design/styles';
const rootDir = path.resolve(import.meta.dirname, '../..');
const packagesDir = path.join(rootDir, 'packages');

/**
 * Increments a version number.
 * @param {string} version the current version, as major.minor.patch.
 * @param {string} release which part to increment: major, minor or patch.
 *
 * @returns {string} the next version.
 */
const nextVersion = (version, release) => {
  if (!/^\d+\.\d+\.\d+$/.test(version)) {
    throw new Error(`Expected a major.minor.patch version, got "${version}"`);
  }

  const [major, minor, patch] = version.split('.').map(Number);

  if (release === 'major') return `${major + 1}.0.0`;
  if (release === 'minor') return `${major}.${minor + 1}.0`;
  return `${major}.${minor}.${patch + 1}`;
};

/**
 * Adds a version's release notes to the top of CHANGELOG.md.
 * @param {string} version the version being released.
 */
const updateChangelog = (version) => {
  execFileSync(
    'npx',
    [
      '--no',
      '--',
      'git-cliff',
      '--config',
      'config/git-cliff/cliff.toml',
      '--unreleased',
      '--tag',
      `v${version}`,
      '--prepend',
      'CHANGELOG.md',
    ],
    { cwd: rootDir, stdio: 'inherit' }
  );
};

const release = process.argv[2];

if (!['major', 'minor', 'patch'].includes(release)) {
  console.error('Usage: npm run bump -- <major|minor|patch>');
  process.exit(1);
}

try {
  const packages = fs
    .readdirSync(packagesDir)
    .map((dir) => path.join(packagesDir, dir, 'package.json'))
    .filter((file) => fs.existsSync(file))
    .map((file) => ({ file, json: JSON.parse(fs.readFileSync(file, 'utf8')) }));

  // Work out every change before writing, so a bad version changes nothing.
  for (const { json } of packages) {
    const next = nextVersion(json.version, release);
    console.log(`${json.name}: ${json.version} → ${next}`);
    json.version = next;
  }

  const styles = packages.find(({ json }) => json.name === STYLES);

  if (!styles) throw new Error(`${STYLES} was not found in packages/`);

  for (const { json } of packages) {
    if (json.dependencies?.[STYLES]) {
      json.dependencies[STYLES] = `^${styles.json.version}`;
    }
  }

  if (styles.json.version.startsWith('0.0.')) {
    console.log('Skipping CHANGELOG.md: 0.0.x is a test release.');
  } else {
    console.log('Updating CHANGELOG.md...');
    updateChangelog(styles.json.version);
  }

  for (const { file, json } of packages) {
    fs.writeFileSync(file, `${JSON.stringify(json, null, 2)}\n`);
  }

  console.log('Updating package-lock.json...');
  execFileSync('npm', ['install', '--no-audit', '--no-fund'], {
    cwd: rootDir,
    stdio: 'inherit',
  });

  console.log('🎉 Version bump complete!');
} catch (error) {
  console.error('❌ Version bump failed:', error.message);
  process.exit(1);
}
