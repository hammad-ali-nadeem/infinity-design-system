import { cp, copyFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(packageRoot, "src");
const destination = resolve(packageRoot, "dist");

await mkdir(resolve(destination, "fonts"), { recursive: true });
await copyFile(resolve(source, "icons.css"), resolve(destination, "icons.css"));
await cp(resolve(source, "fonts"), resolve(destination, "fonts"), { recursive: true });
