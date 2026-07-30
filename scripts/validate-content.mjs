import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const contentRoot = path.join(process.cwd(), "src", "content");
const strict = process.argv.includes("--strict");
const placeholderPattern = /isPlaceholder\s*:\s*true/;

async function listContentFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await listContentFiles(entryPath)));
      continue;
    }

    if (/\.(?:ts|tsx)$/.test(entry.name)) {
      files.push(entryPath);
    }
  }

  return files;
}

function findPlaceholderLines(source) {
  return source
    .split(/\r?\n/)
    .map((line, index) => ({ line, lineNumber: index + 1 }))
    .filter(({ line }) => placeholderPattern.test(line));
}

const contentFiles = await listContentFiles(contentRoot);
const findings = [];

for (const filePath of contentFiles) {
  const source = await readFile(filePath, "utf8");

  for (const match of findPlaceholderLines(source)) {
    findings.push({
      file: path.relative(process.cwd(), filePath),
      line: match.lineNumber,
    });
  }
}

if (findings.length === 0) {
  console.log("Content validation passed: no placeholder records found.");
  process.exit(0);
}

console.warn(`Content validation found ${findings.length} placeholder record(s):`);

for (const finding of findings) {
  console.warn(`- ${finding.file}:${finding.line}`);
}

if (strict) {
  console.error("Strict content validation failed. Replace all required placeholders before release.");
  process.exit(1);
}

console.warn("Placeholder content is allowed for local development, but release validation must use --strict.");
