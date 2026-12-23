import {
  cp,
  mkdir,
  readdir,
} from "node:fs/promises";

import {
  dirname,
  relative,
  resolve,
} from "node:path";

import { fileURLToPath } from "node:url";

const source = fileURLToPath(
  new URL("../src/", import.meta.url)
);

const destination = fileURLToPath(
  new URL("../dist/", import.meta.url)
);

async function copyCss(directory) {
  const entries = await readdir(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const sourcePath = resolve(directory, entry.name);

    if (entry.isDirectory()) {
      await copyCss(sourcePath);
      continue;
    }

    if (entry.isFile() && entry.name.endsWith(".css")) {
      const relativePath = relative(source, sourcePath);
      const destinationPath = resolve(destination, relativePath);

      await mkdir(dirname(destinationPath), {
        recursive: true,
      });

      await cp(sourcePath, destinationPath);

      console.log(`Copied: ${relativePath}`);
    }
  }
}

await mkdir(destination, { recursive: true });
await copyCss(source);

console.log("CSS copying completed.");
