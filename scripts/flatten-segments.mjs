// After `next build` with output: "export", Next 16 writes route segment prefetch files as
// nested folders (about/__next.about/__PAGE__.txt) while the client requests flat names
// (about/__next.about.__PAGE__.txt). Static hosts such as GitHub Pages then return 404s.
// This writes a flat copy next to each nested one. Usage: node scripts/flatten-segments.mjs [out]
import { readdirSync, statSync, copyFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = process.argv[2] ?? "out";
let copied = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(dir, full);
    else if (name !== "_next") walk(full);
  }
}

function flatten(parent, segDir) {
  for (const name of readdirSync(segDir)) {
    const full = join(segDir, name);
    if (statSync(full).isDirectory()) flatten(parent, full);
    else if (name.endsWith(".txt")) {
      const flat = relative(parent, full).split(sep).join(".");
      copyFileSync(full, join(parent, flat));
      copied++;
    }
  }
}

walk(root);
console.log(`flatten-segments: wrote ${copied} flat segment files in ${root}`);
