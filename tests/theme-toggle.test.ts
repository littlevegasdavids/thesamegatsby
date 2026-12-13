import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, test } from "node:test";
import { ALWAYS_DARK_PATH, MODE_SCRIPT, THEME_KEY } from "../src/design-system/components/ThemeToggle/theme.ts";

const read = (path: string) => readFileSync(new URL(`../src/${path}`, import.meta.url), "utf8");
const strip = (source: string) => source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
const tsx = strip(read("design-system/components/ThemeToggle/ThemeToggle.tsx"));
const css = strip(read("design-system/components/ThemeToggle/ThemeToggle.module.css"));

type Visit = { path?: string; saved?: string | null; prefersLight?: boolean; storage?: "refused" };

// Runs the head script against a stand-in page and returns the mode it set.
function modeFor({ path = "/", saved = null, prefersLight = false, storage }: Visit): string | undefined {
  const dataset: { theme?: string } = {};
  const page = {
    document: { documentElement: { dataset } },
    location: { pathname: path },
    localStorage: {
      getItem: (key: string) => {
        if (storage === "refused") throw new Error("SecurityError");
        return key === THEME_KEY ? saved : null;
      },
    },
    matchMedia: (query: string) => ({ matches: query === "(prefers-color-scheme: light)" && prefersLight }),
  };
  new Function(...Object.keys(page), MODE_SCRIPT)(...Object.values(page));
  return dataset.theme;
}

describe("the head script that sets the mode before first paint", () => {
  test("follows the device on a first visit", () => {
    assert.equal(modeFor({ prefersLight: true }), "light");
    assert.equal(modeFor({ prefersLight: false }), "dark");
  });

  test("lets a saved choice win over the device", () => {
    assert.equal(modeFor({ saved: "dark", prefersLight: true }), "dark");
    assert.equal(modeFor({ saved: "light", prefersLight: false }), "light");
  });

  test("ignores a saved value it doesn't know", () => {
    assert.equal(modeFor({ saved: "sepia", prefersLight: true }), "light");
  });

  test("keeps the release kit dark, whatever was chosen", () => {
    assert.equal(ALWAYS_DARK_PATH, "/kit");
    assert.equal(modeFor({ path: "/kit/", saved: "light", prefersLight: true }), "dark");
  });

  test("leaves the page on tokens.css's dark default if storage is refused", () => {
    assert.equal(modeFor({ storage: "refused", prefersLight: true }), undefined);
  });
});

describe("ThemeToggle", () => {
  test("is a named button that flips the mode and saves it, surviving refused storage", () => {
    assert.match(tsx, /<button type="button"[^>]*aria-label="Switch between light and dark mode"/);
    assert.match(tsx, /root\.dataset\.theme = next/);
    assert.match(tsx, /try \{\s*localStorage\.setItem\(THEME_KEY, next\);\s*\} catch/);
  });

  test("keeps following the device until a choice is saved", () => {
    assert.match(tsx, /matchMedia\("\(prefers-color-scheme: light\)"\)/);
    assert.match(tsx, /if \(readSaved\(\)\) return;/);
  });

  test("is a 44 px target with a focus ring, and hovers only for a real pointer", () => {
    assert.match(css, /\.toggle \{[^}]*width: 44px;[^}]*height: 44px;/);
    assert.match(css, /\.toggle:focus-visible \{[^}]*outline: 2px solid var\(--dg-focus\);/);
    assert.match(css, /@media \(hover: hover\) \{\s*\.toggle:hover/);
  });

  test("shows the icon for the mode it would switch to", () => {
    assert.match(css, /\.moon \{\s*display: none;/);
    assert.match(css, /:global\(:root\[data-theme="light"\]\) \.sun \{\s*display: none;/);
  });

  test("sits in the site header", () => {
    assert.match(strip(read("design-system/components/SiteHeader/SiteHeader.tsx")), /<ThemeToggle \/>/);
  });
});
