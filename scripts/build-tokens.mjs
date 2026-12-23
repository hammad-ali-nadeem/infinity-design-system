import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const sourcePath = path.join(root, "tokens/src/tokens.json");
const outputPath = path.join(root, "tokens/dist/tokens.css");
const check = process.argv.includes("--check");

const data = JSON.parse(fs.readFileSync(sourcePath, "utf8"));

function resolve(value, rootData, seen = new Set()) {
  if (typeof value !== "string" || !/^\{.+\}$/.test(value)) return value;
  const key = value.slice(1, -1);
  if (seen.has(key)) throw new Error(`Circular token reference: ${key}`);
  const next = key.split(".").reduce((obj, part) => obj?.[part], rootData);
  if (next === undefined) throw new Error(`Unknown token reference: ${key}`);
  return resolve(next, rootData, new Set([...seen, key]));
}
function kebab(s) {
  return s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/_/g, "-").toLowerCase();
}
function flatten(obj, prefix = []) {
  return Object.entries(obj).flatMap(([key, value]) => {
    const parts = [...prefix, key];
    return value && typeof value === "object" && !Array.isArray(value)
      ? flatten(value, parts)
      : [[parts.join("-"), resolve(value, data)]];
  });
}
const light = flatten(data.color.semantic.light, ["ds"]);
const dark = flatten(data.color.semantic.dark, ["ds"]);
const spacing = flatten(data.spacing, ["ds", "space"]);
const radius = flatten(data.radius, ["ds", "radius"]);
const fontSize = flatten(data.typography.fontSize, ["ds", "font-size"]);
const fontWeight = flatten(data.typography.fontWeight, ["ds", "font-weight"]);
const lineHeight = flatten(data.typography.lineHeight, ["ds", "line-height"]);
const shadow = flatten(data.shadow, ["ds", "shadow"]);
const border = flatten(data.border.width, ["ds", "border-width"]);
const motion = flatten(data.motion, ["ds", "motion"]);
const zIndex = flatten(data.zIndex, ["ds", "z-index"]);

function declarations(entries) {
  return entries.map(([key, value]) => `  --${kebab(key)}: ${value};`).join("\n");
}
const css = `/* Generated file. Edit tokens/src/tokens.json instead. */
:root,
[data-infinity-theme="light"] {
${declarations([...light, ...spacing, ...radius, ...fontSize, ...fontWeight, ...lineHeight, ...shadow, ...border, ...motion, ...zIndex])}
  --ds-font-family-sans: ${data.typography.fontFamily.sans};
  --ds-font-family-mono: ${data.typography.fontFamily.mono};
  --ds-easing-standard: ${data.motion.easingStandard};
}
[data-infinity-theme="dark"] {
${declarations(dark)}
}
`;
if (check) {
  if (!fs.existsSync(outputPath) || fs.readFileSync(outputPath, "utf8") !== css) {
    console.error("Generated token CSS is out of date. Run pnpm tokens:build.");
    process.exit(1);
  }
  console.log("Token CSS is up to date.");
} else {
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, css);
  console.log(`Generated ${path.relative(root, outputPath)}`);
}
