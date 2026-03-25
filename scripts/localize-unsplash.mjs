import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

const root = process.cwd();
const srcDir = path.join(root, "src");
const outDir = path.join(root, "public", "remote-cache");
await fs.mkdir(outDir, { recursive: true });

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const files = await walk(srcDir);
const urlRegex = /https:\/\/images\.unsplash\.com\/[^"'\s)]+/g;
const textByFile = new Map();
const urls = new Set();

for (const file of files) {
  const text = await fs.readFile(file, "utf8");
  textByFile.set(file, text);
  const matches = text.match(urlRegex) || [];
  for (const url of matches) urls.add(url);
}

const mapping = new Map();
for (const url of urls) {
  const hash = crypto.createHash("sha1").update(url).digest("hex").slice(0, 12);
  const fileName = `${hash}.jpg`;
  const localPath = `/remote-cache/${fileName}`;
  const absPath = path.join(outDir, fileName);

  try {
    await fs.access(absPath);
    mapping.set(url, localPath);
    continue;
  } catch {}

  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.error(`skip ${res.status} ${url}`);
      continue;
    }
    const buffer = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(absPath, buffer);
    mapping.set(url, localPath);
    console.log(`cached ${url} -> ${localPath}`);
  } catch (error) {
    console.error(`error ${url}: ${error?.message || error}`);
  }
}

for (const [file, original] of textByFile.entries()) {
  let next = original;
  let changed = false;
  for (const [remote, local] of mapping.entries()) {
    if (next.includes(remote)) {
      next = next.split(remote).join(local);
      changed = true;
    }
  }
  if (changed) {
    await fs.writeFile(file, next);
    console.log(`updated ${path.relative(root, file)}`);
  }
}

console.log(`done: localized ${mapping.size} urls`);
