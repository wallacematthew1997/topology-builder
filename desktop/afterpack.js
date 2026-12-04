/* Stamp the app icon and version details into Riser Builder.exe.
   electron-builder normally does this with rcedit, which needs Wine on Linux;
   resedit does the same job in plain JavaScript, so the build runs anywhere. */
const fs = require('fs');
const path = require('path');

exports.default = async function afterPack(ctx) {
  if (ctx.electronPlatformName !== 'win32') return;
  const ResEdit = await import('resedit');
  const R = ResEdit.default || ResEdit;
  const exe = path.join(ctx.appOutDir, ctx.packager.appInfo.productFilename + '.exe');
  const version = ctx.packager.appInfo.version;

  const data = fs.readFileSync(exe);
  const pe = R.NtExecutable.from(data, { ignoreCert: true });
  const res = R.NtExecutableResource.from(pe);

  const ico = R.Data.IconFile.from(fs.readFileSync(path.join(__dirname, 'build', 'icon.ico')));
  const groups = R.Resource.IconGroupEntry.fromEntries(res.entries);
  const target = groups.length ? groups[0] : { id: 1, lang: 1033 };
  R.Resource.IconGroupEntry.replaceIconsForResource(
    res.entries, target.id, target.lang, ico.icons.map(i => i.data));

  const vi = R.Resource.VersionInfo.fromEntries(res.entries)[0] || R.Resource.VersionInfo.createEmpty();
  const [a, b, c] = version.split('.').map(n => parseInt(n, 10) || 0);
  vi.setFileVersion(a, b, c, 0, 1033);
  vi.setProductVersion(a, b, c, 0, 1033);
  vi.setStringValues({ lang: 1033, codepage: 1200 }, {
    FileDescription: 'Riser Builder',
    ProductName: 'Riser Builder',
    CompanyName: 'Bridge Cable',
    OriginalFilename: 'Riser Builder.exe',
    InternalName: 'Riser Builder',
    LegalCopyright: 'Bridge Cable',
    FileVersion: version,
    ProductVersion: version
  });
  vi.outputToResourceEntries(res.entries);

  res.outputResource(pe);
  fs.writeFileSync(exe, Buffer.from(pe.generate()));
  console.log('  • stamped icon and version into', path.basename(exe));
};
