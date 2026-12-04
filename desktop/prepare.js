/* Copies the web app into desktop/app and keeps the desktop version in step with it. */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(__dirname, 'app');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'icons'), { recursive: true });
for (const f of ['index.html', 'version.json', 'manifest.webmanifest']) fs.copyFileSync(path.join(root, f), path.join(out, f));
for (const f of fs.readdirSync(path.join(root, 'icons'))) fs.copyFileSync(path.join(root, 'icons', f), path.join(out, 'icons', f));
const ver = JSON.parse(fs.readFileSync(path.join(root, 'version.json'), 'utf8')).version;
const pkgFile = path.join(__dirname, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgFile, 'utf8'));
if (pkg.version !== ver) { pkg.version = ver; fs.writeFileSync(pkgFile, JSON.stringify(pkg, null, 2) + '\n'); }
console.log('app copied, version', ver);
