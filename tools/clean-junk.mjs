// Borra los archivos AppleDouble (._*) que macOS crea en volúmenes exFAT:
// Next los confunde con rutas y OpenNext falla al generar el bundle.
import { readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';

const skip = new Set(['.git', '.next', '.open-next', 'node_modules']);
let removed = 0;

async function walk(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.name.startsWith('._')) {
      await rm(p, { force: true, recursive: true });
      removed++;
    } else if (e.isDirectory() && !skip.has(e.name)) {
      await walk(p);
    }
  }
}

await walk(process.cwd());
if (removed) console.log(`clean-junk: ${removed} archivos ._* eliminados`);
