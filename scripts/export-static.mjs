/* ---------------------------------------------------------------------------
   Builds the site as plain files for ordinary web hosting.

     npm run export

   The result is the `out` folder: upload its *contents* to the domain's
   public folder (public_html, www or htdocs, depending on the host). No Node
   server is needed on the host.

   Two things a server would otherwise do are done here instead:
   - Large photos are shrunk, because a static host has no image optimizer.
     Only the copies in `out` change; the originals in `public` stay as they
     are.
   - Route-segment files get a second, flat name. This Next version writes
     link-prefetch data as nested folders (__next.products/__PAGE__.txt) but
     the router asks for the flat name (__next.products.__PAGE__.txt); without
     the copy every prefetch 404s and links fall back to full page loads.
   - An .htaccess is written for Apache/LiteSpeed hosts (most shared
     hosting): the site's own 404 page, and long caching for the
     fingerprinted build files. Hosts that do not read .htaccess ignore it.
   --------------------------------------------------------------------------- */

import { spawnSync } from "node:child_process";
import { copyFile, readdir, stat, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "out");

const build = spawnSync(
  process.execPath,
  [require.resolve("next/dist/bin/next"), "build"],
  { cwd: root, stdio: "inherit", env: { ...process.env, STATIC_EXPORT: "1" } },
);
if (build.status !== 0) process.exit(build.status ?? 1);

/* -- Shrink oversized photos ------------------------------------------------ */

const sharp = require("sharp");
// Without this, sharp keeps the source file open on Windows and the
// overwrite below fails with EBUSY.
sharp.cache(false);

const MAX_WIDTH = 2400;
const LIMIT = 600 * 1024;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

let before = 0;
let after = 0;
for await (const file of walk(out)) {
  if (!/\.jpe?g$/i.test(file)) continue;
  const { size } = await stat(file);
  if (size <= LIMIT) continue;
  const smaller = await sharp(file)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .jpeg({ quality: 80, progressive: true, mozjpeg: true })
    .toBuffer();
  if (smaller.length < size) {
    await writeFile(file, smaller);
    before += size;
    after += smaller.length;
  }
}
if (before > 0) {
  const mb = (n) => (n / 1024 / 1024).toFixed(1);
  console.log(`\nPhotos shrunk: ${mb(before)} MB -> ${mb(after)} MB`);
}

/* -- Flat names for route-segment files ------------------------------------ */

let flattened = 0;
async function flatten(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      // __next.products/$d$series/__PAGE__.txt -> __next.products.$d$series.__PAGE__.txt
      for await (const file of walk(full)) {
        const parts = path.relative(full, file).split(path.sep);
        await copyFile(file, path.join(dir, [entry.name, ...parts].join(".")));
        flattened += 1;
      }
    } else {
      await flatten(full);
    }
  }
}
await flatten(out);
console.log(`Prefetch files given flat names: ${flattened}`);

/* -- .htaccess for Apache/LiteSpeed hosts ----------------------------------- */

await writeFile(
  path.join(out, ".htaccess"),
  `# Written by scripts/export-static.mjs
DirectoryIndex index.html
ErrorDocument 404 /404.html

<IfModule mod_mime.c>
  AddType image/webp .webp
  AddType image/avif .avif
  AddType font/woff2 .woff2
  AddType video/mp4 .mp4
</IfModule>
`,
);
await writeFile(
  path.join(out, "_next", "static", ".htaccess"),
  `# Fingerprinted build files never change under the same name.
<IfModule mod_headers.c>
  Header set Cache-Control "public, max-age=31536000, immutable"
</IfModule>
`,
);

console.log(`\nStatic site ready in: ${out}`);
console.log("Upload the contents of that folder to the domain's public folder.");
