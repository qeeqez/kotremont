import {execFileSync} from "node:child_process";
import {mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join, resolve} from "node:path";
import {describe, expect, it} from "vite-plus/test";
import {featuredReviewIds, serviceSlugs} from "../src/config/identifiers";
import {buildRouteKeyMatchers, buildSitemapDates} from "./sitemap-dates.mjs";

const repoRoot = resolve(import.meta.dirname, "..");

function withTempDir(fn: (dir: string) => void) {
  const dir = mkdtempSync(join(tmpdir(), "kotremont-sitemap-dates-"));
  try {
    fn(dir);
  } finally {
    rmSync(dir, {recursive: true, force: true});
  }
}

function git(dir: string, args: string[], date?: string) {
  const {GIT_DIR: _d, GIT_WORK_TREE: _w, GIT_INDEX_FILE: _i, GIT_COMMON_DIR: _c, ...cleanEnv} = process.env;
  const env = date ? {...cleanEnv, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date, TZ: "UTC"} : {...cleanEnv, TZ: "UTC"};
  return execFileSync("git", args, {cwd: dir, encoding: "utf8", env, stdio: ["ignore", "pipe", "ignore"]});
}

function commitAll(dir: string, message: string, date: string) {
  git(dir, ["add", "."]);
  git(dir, ["commit", "-m", message], `${date}T12:00:00Z`);
}

function writeJson(dir: string, relPath: string, data: Record<string, string>) {
  writeFileSync(join(dir, relPath), `${JSON.stringify(data, null, 2)}\n`);
}

function setupFixtureRepo(dir: string) {
  mkdirSync(join(dir, "project.inlang"), {recursive: true});
  mkdirSync(join(dir, "messages"), {recursive: true});
  mkdirSync(join(dir, "src/config"), {recursive: true});
  mkdirSync(join(dir, "src/routes"), {recursive: true});
  writeFileSync(join(dir, "project.inlang/settings.json"), JSON.stringify({locales: ["en"]}));
  writeFileSync(
    join(dir, "src/config/identifiers.ts"),
    `export const featuredReviewIds = ["03"] as const;\nexport const serviceSlugs = ["interior"] as const;\n`
  );
  writeFileSync(join(dir, "src/config/content.ts"), `export const contact = {\n  phone: "+90 555 000 0000",\n};\n`);
  writeFileSync(join(dir, "src/routes/index.tsx"), `export const Home = () => null;\n`);
  writeJson(dir, "messages/en.json", {
    home_hero_heading: "Home",
    about_warranty_title: "Warranty",
    contact_note: "Call us",
    service_interior_title: "Interior",
    service_interior_q1: "Q1?",
    fallback404_title: "404",
  });
  git(dir, ["init"]);
  git(dir, ["config", "user.email", "test@example.com"]);
  git(dir, ["config", "user.name", "Test"]);
  commitAll(dir, "initial", "2026-12-01");
}

function extractMessageKeys(files: string[]) {
  const keys = new Set<string>();
  for (const relPath of files) {
    const source = readFileSync(join(repoRoot, relPath), "utf8");
    for (const match of source.matchAll(/\bm\.([a-z0-9_]+)\s*\(/g)) keys.add(match[1]);
  }
  return [...keys];
}

describe("buildSitemapDates", () => {
  it("falls back safely to {} outside a git work tree", () => {
    withTempDir((dir) => {
      expect(buildSitemapDates({rootDir: dir})).toEqual({});
    });
  });

  it("bumps only affected routes on key edits and ignores code-only and formatting-only commits", () => {
    withTempDir((dir) => {
      setupFixtureRepo(dir);
      // 1. Edit only /about key -> /about bumps, / and /contact stay on 2026-12-01.
      writeJson(dir, "messages/en.json", {
        home_hero_heading: "Home",
        about_warranty_title: "Warranty 24m",
        contact_note: "Call us",
        service_interior_title: "Interior",
        service_interior_q1: "Q1?",
        fallback404_title: "404",
      });
      commitAll(dir, "update about warranty", "2026-12-10");
      // 2. Edit only route JSX (JSON-LD/code-only) -> nothing bumps.
      writeFileSync(join(dir, "src/routes/index.tsx"), `export const Home = () => ({ld: true});\n`);
      commitAll(dir, "json-ld only", "2026-12-15");
      // 3. Reformat messages JSON / reorder keys -> nothing bumps.
      writeFileSync(
        join(dir, "messages/en.json"),
        `{"fallback404_title":"404","service_interior_q1":"Q1?","service_interior_title":"Interior","contact_note":"Call us","about_warranty_title":"Warranty 24m","home_hero_heading":"Home"}`
      );
      commitAll(dir, "reformat json", "2026-12-16");
      // 4. Edit non-contact code inside src/config/content.ts -> nothing bumps.
      writeFileSync(
        join(dir, "src/config/content.ts"),
        `export const contact = {\n  phone: "+90 555 000 0000",\n};\nexport const helper = () => 1;\n`
      );
      commitAll(dir, "content helper only", "2026-12-17");

      expect(buildSitemapDates({rootDir: dir})).toEqual({
        "en:/": "2026-12-01",
        "en:/about": "2026-12-10",
        "en:/services": "2026-12-01",
        "en:/services/interior": "2026-12-01",
        "en:/contact": "2026-12-01",
      });

      // 5. Edit contact block value -> /, /about, /contact bump; /services stays untouched.
      writeFileSync(
        join(dir, "src/config/content.ts"),
        `export const contact = {\n  phone: "+90 555 111 2222",\n};\nexport const helper = () => 1;\n`
      );
      commitAll(dir, "update phone", "2026-12-20");

      expect(buildSitemapDates({rootDir: dir})).toEqual({
        "en:/": "2026-12-20",
        "en:/about": "2026-12-20",
        "en:/services": "2026-12-01",
        "en:/services/interior": "2026-12-01",
        "en:/contact": "2026-12-20",
      });
    });
  });

  it("ignores JSON-LD-only commit 054a9e4 on / and isolates e54c626 keys to /about", () => {
    const beforeLd = buildSitemapDates({rootDir: repoRoot, ref: "054a9e4^"});
    const afterLd = buildSitemapDates({rootDir: repoRoot, ref: "054a9e4"});
    expect(afterLd["ru:/"]).toBe("2026-12-19");
    expect(afterLd["ru:/"]).toBe(beforeLd["ru:/"]);
    expect(afterLd).toEqual(beforeLd);

    const beforeAbout = JSON.parse(git(repoRoot, ["show", "e54c626^:messages/ru.json"])) as Record<string, string>;
    const afterAbout = JSON.parse(git(repoRoot, ["show", "e54c626:messages/ru.json"])) as Record<string, string>;
    const changedKeys = [...new Set([...Object.keys(beforeAbout), ...Object.keys(afterAbout)])].filter(
      (key) => key !== "$schema" && beforeAbout[key] !== afterAbout[key]
    );
    const matchers = buildRouteKeyMatchers([...serviceSlugs], [...featuredReviewIds]);
    expect(changedKeys.length).toBeGreaterThan(0);
    expect(changedKeys.every((key) => matchers["/about"](key))).toBe(true);
    expect(changedKeys.some((key) => matchers["/contact"](key))).toBe(false);
    expect(changedKeys.some((key) => matchers["/"](key))).toBe(false);
  });

  it("covers all content message keys rendered by each route", () => {
    const matchers = buildRouteKeyMatchers([...serviceSlugs], [...featuredReviewIds]);
    const ignored = new Set(["breadcrumbs_label", "breadcrumbs_home", "breadcrumbs_services", "brand_name"]);
    const routeFiles: Record<string, string[]> = {
      "/": [
        "src/routes/index.tsx",
        "src/components/RepairNavigation.tsx",
        "src/components/PopularTasks.tsx",
        "src/components/HomeSeoSections.tsx",
      ],
      "/about": ["src/routes/about.tsx", "src/components/CompanyDetails.tsx"],
      "/services": ["src/routes/services.tsx", "src/components/PopularTasks.tsx"],
      "/reviews": ["src/routes/reviews.tsx", "src/components/ReviewGallery.tsx"],
      "/contact": ["src/routes/contact.tsx"],
    };
    for (const [route, files] of Object.entries(routeFiles)) {
      const unmatched = extractMessageKeys(files).filter((key) => !ignored.has(key) && !matchers[route](key));
      expect(unmatched, `Unmatched keys for ${route}`).toEqual([]);
    }
  });
});
