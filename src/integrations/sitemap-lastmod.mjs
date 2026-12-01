import { execFileSync } from "node:child_process";
import path from "node:path";

const DOCS_DIR = "src/content/docs";
const BULK_COMMIT_FILES = 15;

let cache;

// Map each docs route to the date of the last commit that touched its source file, so the
// sitemap, the page's "Last updated" line and its dateModified schema tell crawlers which pages
// actually changed. Computed once per build.
export function gitLastModified() {
  cache ??= readGitDates();
  return cache;
}

// Last-modified date for a source file such as "src/content/docs/faq.md", or undefined.
export function gitLastModifiedForFile(file) {
  return gitLastModified().get(routeFromSource(path.posix.normalize(file)));
}

function readGitDates() {
  const dates = new Map();
  let log = "";

  try {
    // Author date (%aI), not committer date: rebases and cherry-picks rewrite the committer date,
    // which would give every rebased page the time of the rebase.
    log = execFileSync("git", ["log", "--format=@%aI", "--name-only", "--", DOCS_DIR], {
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
    });
  } catch {
    return dates;
  }

  const commits = [];
  for (const line of log.split("\n")) {
    if (line.startsWith("@")) {
      commits.push({ date: line.slice(1), files: [] });
    } else if (/\.mdx?$/.test(line) && commits.length > 0) {
      commits[commits.length - 1].files.push(line);
    }
  }

  // Prefer the last focused commit. Bulk commits (renames, reformatting, mass edits) touch pages
  // without changing their content and would give many pages the same misleading date, so they
  // only count for pages that no focused commit has touched.
  const fallback = new Map();
  for (const { date, files } of commits) {
    const target = files.length > BULK_COMMIT_FILES ? fallback : dates;
    for (const file of files) {
      const route = routeFromSource(file);
      // Log output is newest first; keep the first date seen for each route.
      if (!target.has(route)) target.set(route, date);
    }
  }
  for (const [route, date] of fallback) {
    if (!dates.has(route)) dates.set(route, date);
  }

  return dates;
}

function routeFromSource(file) {
  const parsed = path.posix.parse(path.posix.relative(DOCS_DIR, file));
  const parts = parsed.dir ? parsed.dir.split("/") : [];
  if (parsed.name !== "index") parts.push(parsed.name);

  return parts.length === 0 ? "/" : `/${parts.join("/")}/`;
}
