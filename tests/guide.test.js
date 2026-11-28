import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve, dirname, extname } from "node:path";

const root = resolve(process.cwd());

function read(rel) {
  return readFileSync(join(root, rel), "utf8");
}

const docs = readdirSync(join(root, "docs")).filter((f) => f.endsWith(".md"));

const siteFiles = readdirSync(join(root, "site")).filter((f) => f.endsWith(".html"));

function mdLinks(text) {
  const links = [];
  const re = /\[[^\]]*\]\(([^)]+)\)/g;
  let m;
  while ((m = re.exec(text)) !== null) links.push(m[1]);
  return links;
}

function resolveLink(fromFile, target) {
  if (target.startsWith("#")) return fromFile;
  const [url] = target.split("#");
  return resolve(dirname(join(root, fromFile)), url);
}

function fileExists(rel) {
  try {
    statSync(join(root, rel));
    return true;
  } catch {
    return false;
  }
}

const forbidden = /(TODO|FIXME|STUB|placeholder|Lorem ipsum|XXX)/i;

test("LICENSE contains the exact copyright line", () => {
  const license = read("LICENSE");
  assert.ok(license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"));
});

test("README credits Asdale Dynamics, LLC", () => {
  const readme = read("README.md");
  assert.ok(/Asdale Dynamics, LLC/.test(readme));
});

test("README has a Usage section", () => {
  const readme = read("README.md");
  assert.ok(/^## Usage/m.test(readme));
});

test("README Usage section contains copy-paste commands", () => {
  const readme = read("README.md");
  const usage = readme.split(/^## Usage/m)[1];
  const next = usage.search(/^## /m);
  const section = next === -1 ? usage : usage.slice(0, next);
  assert.ok(/```/.test(section), "expected a code block in Usage");
});

test("all expected docs exist", () => {
  const expected = [
    "00-overview.md",
    "01-claude-desktop.md",
    "02-vscode.md",
    "03-cursor.md",
    "04-testing-tools.md",
    "05-safety-rules.md",
    "connection-worksheet.md",
  ];
  for (const name of expected) {
    assert.ok(docs.includes(name), `missing docs/${name}`);
  }
});

test("there are at least 3 real docs", () => {
  assert.ok(docs.length >= 3, `expected at least 3 docs, found ${docs.length}`);
});

test("docs contain 3000+ words total", () => {
  let total = 0;
  for (const file of docs) {
    const text = read(join("docs", file));
    total += text.split(/\s+/).filter((w) => w.length > 0).length;
  }
  assert.ok(total >= 3000, `expected 3000+ words, found ${total}`);
});

test("no stubs, TODOs, or placeholders in docs", () => {
  for (const file of docs) {
    const text = read(join("docs", file));
    assert.ok(!forbidden.test(text), `forbidden marker in ${file}`);
  }
});

test("no stubs, TODOs, or placeholders in README and LICENSE", () => {
  for (const file of ["README.md", "LICENSE"]) {
    const text = read(file);
    assert.ok(!forbidden.test(text), `forbidden marker in ${file}`);
  }
});

test("every markdown link resolves to an existing file", () => {
  const markdownFiles = [...docs.map((f) => join("docs", f)), "README.md"];
  for (const file of markdownFiles) {
    const text = read(file);
    for (const target of mdLinks(text)) {
      if (target.startsWith("http://") || target.startsWith("https://")) continue;
      if (target.startsWith("#")) continue;
      const resolved = resolveLink(file, target);
      const rel = resolved.slice(root.length).replace(/\\/g, "/").replace(/^\//, "");
      assert.ok(fileExists(rel), `broken link in ${file}: ${target} -> ${rel}`);
    }
  }
});

test("site HTML files exist for each doc", () => {
  const allSite = readdirSync(join(root, "site"));
  const expectedHtml = docs.map((f) => f.replace(/\.md$/, ".html"));
  for (const name of expectedHtml) {
    assert.ok(allSite.includes(name), `missing site/${name}`);
  }
  assert.ok(allSite.includes("index.html"), "missing site/index.html");
  assert.ok(allSite.some((f) => f.endsWith(".css")), "missing site stylesheet");
});

test("every site HTML link resolves to an existing file", () => {
  for (const file of siteFiles) {
    const fullPath = join("site", file);
    const text = read(fullPath);
    const links = [];
    const hrefRe = /href="([^"]+)"/g;
    let m;
    while ((m = hrefRe.exec(text)) !== null) links.push(m[1]);
    const srcRe = /src="([^"]+)"/g;
    while ((m = srcRe.exec(text)) !== null) links.push(m[1]);
    for (const target of links) {
      if (target.startsWith("http://") || target.startsWith("https://")) continue;
      if (target.startsWith("#")) continue;
      const resolved = resolveLink(fullPath, target);
      const rel = resolved.slice(root.length).replace(/\\/g, "/").replace(/^\//, "");
      assert.ok(fileExists(rel), `broken link in ${file}: ${target} -> ${rel}`);
    }
  }
});

test("status file exists after verification", () => {
  assert.ok(fileExists("STATUS.md"), "STATUS.md missing");
});
