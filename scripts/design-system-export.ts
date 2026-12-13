// Writes the files of the Déjà Gatsby Design System artifact to
// .design-system/project/, from the same tokens, fonts and marks the site uses.
// It only writes locally: publishing is a separate step Reno approves.
import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseTokens, resolveColor, type Mode, type Tokens } from "../src/design-system/contrast.ts";
import { STAR_PATH } from "../src/design-system/components/SparkleStar/star.ts";

type ColourToken = { name: string; value: string | Record<Mode, string>; usage: string };
type TypeStyle = { name: string; fontSize: string; lineHeight: number; fontWeight: number; letterSpacing?: string; usage: string };

const short = (token: string) => token.replace(/^--dg-/, "");
const HEX = /^#[0-9a-f]{6}$/i;
const ALIAS = /^var\(--dg-([a-z0-9-]+)\)$/;

function specRows(spec: string): string[][] {
  return spec
    .split("\n")
    .filter((line) => line.startsWith("| `--dg-"))
    .map((line) => line.slice(1, -1).split(/(?<!\\)\|/).map((cell) => cell.trim().replace(/\\\|/g, "|")));
}

const SEMANTIC = /### Semantic tokens\n([\s\S]*?)\n###/;

// Most tables end in a "used for" column. The semantic colour table is
// Token | Dark | Light instead, so its note says both, and a row naming
// several tokens ("`--dg-fg` / `--dg-fg-muted`") gives each of them the note.
export function specUsage(spec: string): Map<string, string> {
  const plain = (cell: string) => cell.replace(/`/g, "");
  const usage = new Map(specRows(spec).map((cells) => [plain(cells[0]), plain(cells.at(-1)!)]));
  for (const [token, dark, light] of specRows(SEMANTIC.exec(spec)?.[1] ?? "")) {
    const note = light ? `Dark: ${plain(dark)}. Light: ${plain(light)}.` : plain(dark);
    for (const name of plain(token).split(" / ")) usage.set(name, note);
  }
  return usage;
}

const px = (value: string) => {
  const largest = /^clamp\(.*,\s*([\d.]+)rem\)$/.exec(value)?.[1] ?? /^([\d.]+)rem$/.exec(value)?.[1];
  if (!largest) throw new Error(`Can't read the size "${value}"`);
  return `${Number(largest) * 16}px`;
};

// A colour as the artifact reads it: a palette hex, an alias of another
// token, or rgba() for a translucent mix, since the format refuses color-mix().
function colourValue(values: Tokens, token: string): string {
  const value = values.get(token)!;
  const alias = ALIAS.exec(value)?.[1];
  if (alias) return `{${alias}}`;
  if (HEX.test(value)) return value.toLowerCase();
  const { r, g, b, a } = resolveColor(values, token);
  return `rgba(${r}, ${g}, ${b}, ${Number(a.toFixed(4))})`;
}

export function buildTokens(css: string, spec: string) {
  // The widest values, so a size is the one the desktop boards show. Dark
  // comes first: the artifact gives a token missing a theme the first one.
  const values = parseTokens(css, 1440, "dark");
  const light = parseTokens(css, 1440, "light");
  const usage = specUsage(spec);
  const isColour = (value: string | undefined): boolean => {
    if (!value) return false;
    const alias = ALIAS.exec(value)?.[1];
    return HEX.test(value) || value.startsWith("color-mix(") || (!!alias && isColour(values.get(`--dg-${alias}`)));
  };
  const note = (token: string, fallback: string) => usage.get(token) ?? fallback;

  const colours: ColourToken[] = [];
  for (const [token, value] of values) {
    if (!isColour(value)) continue;
    const dark = colourValue(values, token);
    const day = colourValue(light, token);
    const alias = ALIAS.exec(value)?.[1];
    colours.push({ name: short(token), value: dark === day ? dark : { dark, light: day }, usage: note(token, alias ? `The role ${alias} plays here.` : "Palette colour.") });
  }

  const scale = (pattern: RegExp) =>
    [...values].filter(([token]) => pattern.test(token)).map(([token, value]) => ({ name: short(token), value, usage: note(token, "From the spacing and shape scale.") }));

  const groups = new Map<string, TypeStyle[]>([["Display", []], ["Interface", []], ["Readout", []]]);
  for (const cells of specRows(spec)) {
    const token = cells[0].replace(/`/g, "");
    if (!token.startsWith("--dg-text-")) continue;
    const font = cells[1];
    const group = font.startsWith("Aero") ? "Display" : font.startsWith("VT323") ? "Readout" : "Interface";
    const tracking = /`([\d.]+em)`/.exec(font)?.[1];
    groups.get(group)!.push({
      name: short(token).replace(/^text-/, ""),
      fontSize: px(values.get(token)!),
      lineHeight: group === "Display" ? 1 : group === "Readout" ? 1.1 : 1.5,
      fontWeight: /\b600\b/.test(font) ? 600 : 400,
      ...(tracking ? { letterSpacing: tracking } : {}),
      usage: cells.at(-1)!.replace(/`/g, ""),
    });
  }
  const FAMILY = { Display: "display", Interface: "ui", Readout: "readout" } as const;

  return {
    tokens: {
      name: "Déjà Gatsby",
      version: 1,
      meta: { source: "repository", paths: { tokens: ["src/design-system/tokens.css"], docs: ["SPEC-design-system.md"] } },
      color: { themes: [{ id: "dark", name: "Dark" }, { id: "light", name: "Light" }], tokens: colours },
      type: {
        // Aero's file stays out until its licence is confirmed (SPEC.md, open question 1).
        fonts: [
          { family: "Chakra Petch", file: "fonts/chakra-petch-400.woff2", weight: "400" },
          { family: "Chakra Petch", file: "fonts/chakra-petch-600.woff2", weight: "600" },
          { family: "VT323", file: "fonts/vt323-400.woff2", weight: "400" },
        ],
        families: {
          display: '"Aero", "Chakra Petch", system-ui, sans-serif',
          ui: '"Chakra Petch", system-ui, sans-serif',
          readout: '"VT323", ui-monospace, monospace',
        },
        groups: [...groups].map(([name, styles]) => ({ name, family: FAMILY[name as keyof typeof FAMILY], styles })),
      },
      spacing: { tokens: scale(/^--dg-space-\d+$/) },
      radius: { tokens: scale(/^--dg-radius-[0a-z]$/) },
    },
  };
}

export const README = `# Déjà Gatsby

Nostalgia seen through a cyberpunk lens, in black and white: a night city shot on grainy black-and-white film, lit by CRT glow. Déjà Gatsby is a music artist. Everything here serves one job: a fan hears a snippet, then streams the full song.

## Content fundamentals

- Say it short and plainly: "New single", "Play snippet", "Hear the full track", "Follow the signal".
- Readouts talk like a VCR, in VT323 capitals with zero-padded time: \`PLAY 00:12 / 00:30\`, \`30 SEC SNIPPETS\`, \`© 2026 DÉJÀ GATSBY · REC\`.
- Write the artist as "Déjà Gatsby", with both accents. Handles are @thesamegatsby.
- Use a release's title exactly as it's written: "Welcome to Vapor_City" keeps its underscore.

## Visual foundations

1. **Black and white only.** Every interface colour is \`black\`, \`white\` or a neutral grey (\`gray-950\` to \`gray-50\`). Only cover art and photos keep their colour.
2. **Two modes, one system.** The **Dark** theme is the default: \`bg\` is \`black\` and \`fg\` is \`white\`. The **Light** theme swaps them. Use the semantic tokens (\`bg\`, \`surface\`, \`fg\`, \`fg-muted\`, \`line\`, \`accent\`), never a grey picked by eye, and the design works in both.
3. **"On" inverts.** The playing row, the primary button and the selected filter swap ground and text (\`inverse-bg\`, \`inverse-fg\`). At most two accents on any surface: here the accent is the text colour itself.
4. **Cover art is sacred.** Never put text, marks, scanlines or filters on cover art.
5. **The sparkle means "this one".** It marks the active thing, at most three on screen.
6. **Texture stays quiet.** Grain is at or under 8% opacity, over a slowly drifting grid in \`grid-line\`.
7. **Motion moves like tape:** steps and snaps, no bouncy springs, and none under reduced motion.

## Type

- **Aero** is display only: release titles and the wordmark. Never set it below 24 px or in body text, and never fake its bold or italic.
- **Stacked tape (V5):** Aero is \`fg\`, with a hard \`tape-near\` shadow at \`0.03em 0.04em\` and \`tape-far\` at \`0.06em 0.08em\`. No chrome or gloss. On artwork it becomes \`white\` with a \`black\` drop.
- **Chakra Petch** is for the interface, and **VT323** for readouts.
- **Licence:** Aero's web and artwork licence isn't confirmed yet, so its font file is not in this system. Use the outlined wordmark asset, which needs no font. If Aero isn't available for a title, say so instead of passing another face off as it.

## Marks

- \`assets/Marks/wordmark.svg\` is "Déjà Gatsby" outlined, white with grey tape, for dark grounds and artwork. Always use the file, never retype the logo.
- \`assets/Marks/sparkle-star.svg\` is the four-point star, in \`white\`.

## Making a post or story

Posts and stories are always drawn in the **Dark** theme. Given a track title and its cover:

- **Sizes:** a post is exactly **1080 × 1350**, and a story exactly **1080 × 1920**.
- **Ground:** \`black\`, a soft \`grid-glow\` from the upper middle, and a faint 72 px grid in \`grid-line\`.
- **Cover:** 920 px square, 80 px from each side, 24 px corners, a \`line\` hairline and a soft \`glow-tint-cover\` glow. Crop to the centre if it isn't square. The cover keeps its colour.
- **Label:** the sparkle, then "NEW SINGLE", "NEW EP", "NEW ALBUM", "NEW REMIX" or "NEW EDIT" in VT323, \`white\`, about 48 px.
- **Title:** in Aero with the stacked tape, as large as fits the 920 px column: up to two lines on a post and three on a story.
- **Wordmark:** the asset, left-aligned at the 80 px margin.
- **Post order:** cover, label, title, wordmark.
- **Story order:** wordmark, cover, label, title. Keep everything 250 px clear of the top and 340 px clear of the bottom, for Instagram's interface.
- Nothing overlaps the cover. Use only what you're given: no invented dates, quotes or platform claims.

## Not in this system

- **Aero's font file**, until the licence is confirmed.
- **Glows, shadows and the tape's shape.** Their colours are here as tints (\`shadow-tint\`, \`glow-tint\`, \`tape-near\`, \`tape-far\`), but their offsets and blurs live in \`src/design-system/tokens.css\`.
- **React components.** The live ones are in the site's repository.
`;

const star = (x: number, y: number, size: number, tone: string) =>
  `<path class="${tone}" transform="translate(${x} ${y}) scale(${size / 24})" d="${STAR_PATH}"/>`;

export const COVER_HTML = `<!-- @dsCard height=288 -->
<style>
  html, body { margin: 0; height: 100%; background: var(--bg); }
  .cover { position: relative; width: 960px; height: 288px; overflow: hidden; background: var(--bg); }
  svg { position: absolute; inset: 0; }
  .slab { fill: var(--fg); } .lit { fill: var(--gray-500); } .raised { fill: var(--surface-raised); }
  .low { fill: var(--gray-300); } .star { fill: var(--star); } .cut { fill: var(--bg); }
  .text { position: absolute; left: 32px; bottom: 32px; width: 440px; }
  h1 { margin: 0; font: 400 64px/.95 var(--font-display); color: var(--fg); }
  p { margin: 12px 0 0; font: 400 14px/1.4 var(--font-ui); color: var(--fg-muted); }
</style>
<div class="cover">
  <!-- blocks: fg 256x288, gray-500 128x96, surface-raised 224x128, gray-300 96x64
       arrangement: a tall slab in the text colour with lit windows beside it, bleeding off the top and right
       pattern: the literal motif, the four-point sparkle the brand uses to mean "this one"
       scales: every side is a multiple of space-8 (64px) or space-6 (32px), corners radius-0
       modes: semantic tokens only, so the cover inverts with the theme -->
  <svg width="960" height="288" viewBox="0 0 960 288" aria-hidden="true">
    <rect class="slab" x="480" y="0" width="256" height="288"/>
    <rect class="lit" x="736" y="0" width="128" height="96"/>
    <rect class="raised" x="736" y="96" width="224" height="128"/>
    <rect class="low" x="864" y="224" width="96" height="64"/>
    ${star(512, 40, 96, "cut")}${star(632, 176, 64, "star")}${star(824, 128, 64, "star")}
  </svg>
  <div class="text"><h1>Déjà Gatsby</h1><p>Nostalgia seen through a cyberpunk lens.</p></div>
</div>
`;

const MARKS_README = `# Marks

The wordmark is drawn in white with grey tape, for dark grounds and artwork. The sparkle's ink is \`white\`. Don't recolour or redraw either.
`;

async function main() {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const out = join(root, ".design-system", "project");
  const source = (path: string) => join(root, "src/design-system", path);
  await rm(join(root, ".design-system"), { recursive: true, force: true });
  for (const dir of ["components/Cover", "fonts", "assets/Marks"]) await mkdir(join(out, dir), { recursive: true });

  const [css, spec] = await Promise.all([readFile(source("tokens.css"), "utf8"), readFile(join(root, "SPEC-design-system.md"), "utf8")]);
  const { tokens } = buildTokens(css, spec);
  await writeFile(join(out, "tokens.json"), `${JSON.stringify(tokens, null, 2)}\n`);
  await writeFile(join(out, "README.md"), README);
  await writeFile(join(out, "components/Cover/preview.html"), COVER_HTML);
  await writeFile(join(out, "assets/Marks/README.md"), MARKS_README);
  for (const font of ["chakra-petch-400.woff2", "chakra-petch-600.woff2", "vt323-400.woff2"]) await copyFile(source(`fonts/${font}`), join(out, "fonts", font));
  for (const mark of ["wordmark.svg", "sparkle-star.svg"]) await copyFile(source(`assets/${mark}`), join(out, "assets/Marks", mark));
  console.log(`Wrote ${out}\n${tokens.color.tokens.length} colours, ${tokens.spacing.tokens.length} spaces, ${tokens.radius.tokens.length} radii.`);
}

if (import.meta.main) await main();
