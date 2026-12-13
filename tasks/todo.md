# Tasks: design-system, cloudflare-infra, media-pipeline, audio-engine, site, release-kit and claude-design-system

Plan: [plan.md](plan.md). Specs: [SPEC.md](../SPEC.md), [SPEC-design-system.md](../SPEC-design-system.md), [SPEC-cloudflare-infra.md](../SPEC-cloudflare-infra.md), [SPEC-media-pipeline.md](../SPEC-media-pipeline.md), [SPEC-audio-engine.md](../SPEC-audio-engine.md). Visual reference: the approved canvas ["Déjà Gatsby Screens"](https://claude.ai/artifact/WSB4B7NtCYipXV3GSXmmSo).

**Every task, before it's ticked:**
- its acceptance criteria are met
- `npm run ci` passes (from DS-2 on)
- it has been checked at runtime, not just compiled
- there's no dead code or debug output
- it's one commit on `develop` (on `redesign` before 13 Dec 2026)

**Every UI task (DS-5 on) also:**
- is checked on `/system` at 360, 768 and 1280 px, by keyboard, and with reduced motion on
- is compared side by side with the canvas boards on its **Canvas** line, at each board's own width (390 px for phone, 1440 px for desktop). Drift is fixed, or listed for the next checkpoint. Where the canvas and the spec disagree, the spec wins. The known cases are in plan.md

**Every component task also** adds its export to `src/design-system/index.ts` and its section to `src/app/system/page.tsx`. Those one-line edits aren't repeated in the file lists.

🔒 means I ask before doing it. 👤 means Reno does it.

---

## Phase 0: Screens for approval

- [x] **DS-0: Mock up the redesign** on the design canvas ["Déjà Gatsby Screens"](https://claude.ai/artifact/WSB4B7NtCYipXV3GSXmmSo)
  - 19 boards. The ones that serve as references are listed in plan.md:
    - the clickable phone home and the full-length phone page
    - the desktop home
    - the sticky and filter-open phone states
    - the EP and album heroes on phone and desktop
    - the playing, ended and "More" states
    - the style tile and the wordmark variations

    The rest are options Reno didn't pick.
  - Real covers (downsized), real titles, and real stream links for Spotify, Apple Music, YouTube Music and SoundCloud. Bandcamp links to the artist page.
  - **Placeholders:**
    - The platform and social icons are hand-drawn stand-ins until DS-15.
    - The Amazon Music, Deezer and Tidal links are `#`.
    - Entries in [brackets] stand in for an album, a remix and an edit.

### Checkpoint 0: Reno approves the screens

Review round 1 (3 Nov 2026):
- [x] Animated background: the grid was chosen and now has even strength down the page
- [x] No filter or text over cover art, on the hero (phone and desktop)
- [x] Releases grouped with option A (filter chips + expandable EPs and albums), built into the clickable phone screen and the desktop page
- [x] Player bar: no change wanted
- [x] Wordmark: V5 "stacked tape" picked and applied to every screen and the style tile

Review round 2 (3 Nov 2026):
- [x] Grid background approved
- [x] Hero for a new EP or album designed on phone and desktop
- [x] Reno reviews the V5 wordmark in place
- [x] Reno reviews the EP and album heroes
- [x] Hero titles switched to V5, matching the wordmark (also the EP sheet title and the style tile)

Review round 3 (3 Nov 2026):
- [x] Top-right channel readout removed from every phone and desktop header (a comment on the canvas)
- [x] Three options for socials on a phone designed
- [x] Socials: Instagram and TikTok only, in the header row beside the wordmark with no "Follow" label. Icons only on a phone, icon + @thesamegatsby on desktop. The phone footer also dropped SoundCloud and Bandcamp
- [x] Filter sticky under the header, and an expanded EP/album row sticky under it until its last track passes. Done on phone and desktop, with a mid-scroll phone board showing it
- [x] Filter box contained like the header (inset, glass, border, radius), after a comment that it bled into the screen edges
- [x] Filter is a "Show" dropdown on a phone (clickable, plus an "open" board) and stays as buttons on desktop
- [x] Header made sticky, in its own floating glass box, on phone and desktop. A full-width bar version is in the clickable phone board's Tweaks
- [x] Bandcamp added to every release's stream links (hero, now-playing bar, desktop), linking to the artist page until the per-release URLs are collected

- [x] **Screens approved by Reno on 3 Nov 2026**
- [x] Every change from review is in SPEC.md's decisions and SPEC-design-system.md (checked item by item on 3 Nov 2026)

### Before DS-1

- [x] Reno approved the G1–G7 recommendations in plan.md with the plan (3 Nov 2026). They're folded into SPEC-design-system.md, along with the canvas values the token tables didn't list (shadows, glows, glass blur, grid strength, sticky-stack heights and insets, scanline and vignette). Contrast values for the new translucent surfaces were computed and added to the contrast table.

---

## Phase 1: Foundation

- [x] **DS-1: Upgrade to Next.js 16 with the App Router, exported as static files** 🔒 *(branch, dependencies)*
  - Replace Next 13 / React 18 / Chakra with Next 16 / React 19 / TypeScript 5. Versions match teaming-adventures' pins. Set `output: 'export'` and `images: { unoptimized: true }`. `/` becomes a plain placeholder listing the six titles from `songs/index.ts`.
  - **Acceptance:**
    - `npm run build` writes `out/index.html` containing all six titles
    - `@chakra-ui/*`, `@emotion/*`, `framer-motion`, `react-icons` and `yarn.lock` are gone, along with `pages/`, `components/`, `styles/` and `next.config.js`
    - nothing needs a server: every route builds as static (○), the middleware and functions manifests are empty, and there's no `.next/standalone`. (`.next/server/` is still written, because every export build prerenders through it.)
  - **Verify:** `npm run build`. `npm run dev`, then load `/` in the built-in browser with no console errors.
  - **Done 3 Nov 2026.** `.eslintrc.json` and the `lint` and `start` scripts were removed too, because `next lint` is gone in Next 16 and `next start` can't serve an export. DS-2 adds the flat config and `lint`.
  - **Depends on:** none
  - **Files:** `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `src/app/layout.tsx`, `src/app/page.tsx` (plus deletions)
  - **Size:** M

- [x] **DS-2: Check scripts and repo hygiene**
  - Add `lint` (ESLint 9 flat config), `typecheck`, `test` (`node --test`) and `ci` (all three, then build). Add `.node-version` (`24`). Add `.env`, `.env.*`, `.dev.vars*` and `.wrangler/` to `.gitignore`. First real code: `formatTime` with its test.
  - **Acceptance:**
    - `npm run ci` passes
    - `formatTime` gives `00:00` for 0, `00:12` for 12.4, `00:30` for 30, and `--:--` for NaN or negative input
    - `git check-ignore .env .dev.vars` matches both
  - **Verify:** `npm run ci`. Confirm the test fails if `formatTime` is broken on purpose.
  - **Depends on:** DS-1
  - **Files:** `package.json`, `eslint.config.mjs`, `.node-version`, `.gitignore`, `src/design-system/format.ts`, `tests/format.test.ts`
  - **Size:** S

- [x] **DS-3: Project `CLAUDE.md`**
  - A lean working agreement. It covers:
    - what the site is
    - where the specs and the plan live
    - the canvas link as the visual reference, and the rule that the spec wins where they disagree
    - the stack and the commands
    - the boundaries that matter most: the branch, ask-first, no secrets, the Aero rules

    It points at the SPEC files rather than repeating them.
  - **Acceptance:** under about 60 lines, with nothing the repo already records.
  - **Verify:** read it against SPEC.md for contradictions.
  - **Depends on:** DS-2
  - **Files:** `CLAUDE.md`
  - **Size:** XS

### Checkpoint 1
- [x] `npm run ci` passes on a clean checkout
- [x] The placeholder `/` renders in dev
- [x] DS-1 to DS-3 are committed on `redesign` (not pushed)

---

## Phase 2: The look

- [x] **DS-4: Tokens, with contrast and no-stray-values tests**
  - `tokens.css` holds every token in SPEC-design-system.md: primitive, semantic, type (as settled by G1), space, radius, motion, layers, and the canvas values folded in before DS-1. Phone values come first, redefined from 768 px in the same file (the header height, inset and sticky offsets differ). It's imported once in the root layout. `contrast.ts` parses colours and computes WCAG ratios, compositing translucent tokens such as the glass over `--dg-bg` first.
  - Two tests:
    - one checks every pair in the spec's contrast table, plus fg and fg-muted on the glass surface
    - the other fails on a hex, `rgb()` or font-family name anywhere under `src/` outside `tokens.css` and `textures.css`
  - **Acceptance:**
    - both tests pass
    - changing `--dg-fg-subtle` to `#5A5650` makes the contrast test fail
    - adding `color: #fff` to any component CSS makes the stray-values test fail
  - **Verify:** `npm test`. Break each rule once on purpose and confirm the failure.
  - **Done 3 Nov 2026.** Some choices the spec doesn't make:
    - **Layer values.** The spec gives the layer tokens no values. They're 100 (bar), 200 (overlay) and 300 (texture), so the grain sits over the bar, as it does on the canvas. DS-7 settles the stacking.
    - **What the backdrop tokens hold.** `--dg-scanline` and `--dg-vignette` hold whole gradients. `--dg-grid-line` and `--dg-grid-glow` are colours only, so DS-8 draws the radial's shape.
    - **The vignette is centred**, as the spec reads. The canvas centres it at 50% 35%.
    - **Extra colour functions.** The stray-values test also catches `hsl()`, `hwb()`, `lab()`, `lch()`, `oklab()` and `oklch()`.
  - **Depends on:** DS-2, and G1 answered
  - **Files:** `src/design-system/tokens.css`, `src/design-system/contrast.ts`, `src/app/layout.tsx`, `tests/tokens.test.ts`, `tests/no-raw-values.test.ts`
  - **Size:** M

- [x] **DS-5: Fonts** 🔒 *(fonttools venv, font downloads)*
  - Subset Aero (from `~/Downloads/Aero.ttf`) to Latin-1 and convert it to WOFF2. Fetch Chakra Petch 400/600 and VT323 from `google/fonts` and subset them the same way. Check VT323 for `▶■◌`. Declare all four with `next/font/local`, preloading only Aero and Chakra Petch 400. Commit the OFL texts. Keep the venv for DS-10.
  - **Acceptance:**
    - the four WOFF2 files total 90 KB or less
    - `font-display: swap` throughout
    - exactly two font preloads in `out/index.html`
    - "Déjà Gatsby" renders in Aero with correct accents
    - the glyph check result is recorded in SPEC-design-system.md's open question 1
  - **Verify:**
    - `ls -l` for the file sizes
    - `npm run build`, then grep the preload links in `out/index.html`
    - **Canvas:** `StyleTile.dc.html` at 1440 px, type block. Aero, Chakra Petch and VT323 render with the same glyphs and accents as on the board (the canvas uses the same Aero file)
  - **Done 3 Nov 2026.** The four files total 43,260 bytes: Aero 11,240, Chakra Petch 400 7,760 and 600 7,988, VT323 16,272. `out/index.html` has the two preloads, and all four faces are `swap`. VT323 has no `▶■◌`, which is recorded in the spec. Some choices the spec doesn't make:
    - **Family names.** Under Turbopack, next/font points a font's class and variable at a family named after its constant, so `fonts.ts` relies on that. Chakra Petch 600 is its own declaration with `preload: false`, and joins the `chakraPetch` family through `declarations`. Without that split, both weights would be preloaded.
    - **`tokens.css` changed**, though it isn't in the file list. The font tokens read next/font's variables, which add its size-adjusted fallback face, and fall back to the plain family name outside Next.
    - **Hinting is kept**, and so are the licence name records (IDs 13 and 14) in the OFL binaries. Dropping Aero's hinting would take 5.7 KB off the preload path if that's ever wanted.
    - **The venv** is at `~/.local/share/venvs/dejagatsby-fonttools` (Python 3.14.6, fonttools 4.68.0, brotli 1.2.1), outside the repo and the scratchpad, for DS-10.
    - **`/system` checks** wait for DS-6, which creates the route. Fonts have no keyboard or motion behaviour. The canvas check was done at 1440 px against a rebuilt type block, with no drift, and every subset glyph matches its source's outline and advance.
  - **Depends on:** DS-4
  - **Files:** `src/design-system/fonts/*.woff2`, `src/design-system/fonts/OFL-*.txt`, `src/design-system/fonts.ts`, `src/design-system/tokens.css`, `src/app/layout.tsx`, `tests/fonts.test.ts`
  - **Size:** M

- [x] **DS-6: The `/system` route and its tokens section**
  - An unlinked, `noindex` route. It shows every colour swatch with its contrast value against `--dg-bg`, the type scale in each font, and space, radius and motion samples. The section reads the values from `tokens.css` at build time and computes ratios with `contrast.ts`, so no hex appears in its source.
  - **Acceptance:**
    - `/system` renders at 360, 768 and 1280 px with no horizontal scroll and no console errors
    - `/` contains no link to it
    - its JavaScript chunk isn't referenced by `out/index.html`
    - the stray-values test passes with the section in place
  - **Verify:**
    - the built-in browser at each width
    - `grep` the chunk names in `out/index.html`
    - **Canvas:** `StyleTile.dc.html` at 1440 px, colour and type blocks. Same swatches, names and ratios, and the same type samples at the sizes G1 settled
  - **Done 3 Nov 2026.** `/system` has `noindex`, nothing links to it, and its one extra asset is a CSS chunk that `out/index.html` doesn't reference. It's all server components, so there's no `/system` JS chunk at all. No horizontal scroll or console errors at 360, 768 and 1280 px, and the 768 px tokens switch as specified. Some choices the spec doesn't make:
    - **The section shows every colour, type, space, radius and motion token.** That's the 14 primitives (the tile's 12 plus white and black), the 20 semantic colours, and all 11 type looks at their token sizes. `tests/system-tokens.test.ts` fails if a token in `tokens.css` has no sample. `--dg-glass-filter` and the `--dg-grid-*` colours wait for DS-7 and DS-8, and the shadows and tape for the textures section.
    - **Every swatch shows its ratio on `--dg-bg`.** The tile's role words (Ground, Surface, Raised, Lines, Panels) go on their own line, under the ratio.
    - **`src/app/system/body.css`** gives the route a dark ground and no body margin. It's imported by `/system` only, because no global stylesheet exists before DS-7, and `tokens.css` only takes `:root`. DS-7 can delete it once `Screen` frames every page.
    - **Motion samples run from a checkbox**, using CSS `:has()` and no JS. Each dot slides at its duration on `--dg-ease-tape`, and under reduced motion they jump.
    - **Checks:** Tab reaches the toggle, which shows the 2 px `--dg-focus` ring and has a 44 px label. The reduced-motion rule was checked by applying its body directly. Real `prefers-reduced-motion` emulation wasn't available: the pane can't emulate it, and the DevTools MCP needs Google Chrome, which isn't installed.
    - **Canvas drift, for Checkpoint 2:**
      - Ultra light reads 7.5:1 against the tile's 7.6. The true value is 7.547, so the tile and the spec's contrast table ("link on bg 7.6") round it wrong. The other six text ratios match.
      - The type samples are at G1 sizes, not the tile's specimen sizes: the Aero sample is 72 px at 1440 px (48 on the tile), Give me that KaiZen is 15 px (18), and the readout is 22 px (28).
      - Swatch names are 14 px and captions 18 px (13 and 17 on the tile), per the spec's small-type floor.
      - The colour column is 632 px wide at 1440 px, against the tile's 540, with four swatches a row either way.
  - **Depends on:** DS-5
  - **Files:** `src/app/system/page.tsx`, `src/app/system/system.module.css`, `src/app/system/body.css`, `src/app/system/sections/TokensSection.tsx`, `src/app/system/sections/tokens.ts`, `tests/system-tokens.test.ts`
  - **Size:** S

### Checkpoint 2: `/system` matches the approved style tile
- [x] Screenshots of `/system` at 360 and 1440 px shared next to the style tile
- [x] Any drift from the mockup fixed or agreed. **Reno agreed all four DS-6 items on 3 Nov 2026:**
  - Ultra light reads 7.5:1. The spec's contrast table now says 7.5 too. The tile's copy is Reno's to update
  - the type samples stay at the G1 token sizes
  - the 14 and 18 px small-type floor
  - the 632 px colour column

---

## Phase 3: Edge path (alongside phases 4–8)

- [x] **CF-1: Move the zone to Cloudflare as DNS only** 👤 🔒
  - Reno adds `thesamegatsby.com` to Cloudflare (Free plan). In the import, keep only the apex and `www`, still pointing at Vercel's IPs, DNS-only. Delete the wildcard, the CAA records and `_domainconnect`. Then Reno changes the nameservers at Host Africa.
  - **Done 4 Nov 2026, differently from planned.**
    - **Reno deleted the Vercel project and removed the domain from Vercel** before the move, so there was nothing left to keep serving.
    - **He chose to leave the domain pointing at nothing** until the new site is ready and launched, with no holding page.
    - The zone holds no records. The import step, and the two acceptance checks that expected Vercel to keep serving, no longer apply.
    - A first attempt put `tessa` and `west` at the registry, a pair Cloudflare had assigned to a mistaken `thesamegatsby.co.za`. They refused queries for the .com, so lookups failed for a while. Reno then added the .com, and the registry now lists its own pair.
  - **Checks, run from the laptop:**
    - `whois` and `dig NS` through 1.1.1.1 return `journey.ns.cloudflare.com` and `leland.ns.cloudflare.com`, and the dashboard shows the zone active
    - both nameservers answer with `NOERROR` for the zone, and serve no A, AAAA, CNAME, MX, TXT or CAA records for the apex, `www` or a made-up name
    - there's no DS record, so DNSSEC is off
  - **Not checked:** resolvers other than 1.1.1.1 and 8.8.8.8, and the laptop's own resolver, which was still caching Vercel's answers.
  - **Files:** `SPEC-cloudflare-infra.md` (Current state and Rollout rewritten for no Vercel)
  - **Size:** S

- [x] **CF-2: Local Worker config and `cf:dev`** 🔒 *(wrangler dependency)*
  - Add `wrangler.jsonc` (assets only, `./out`, `404-page`), `public/_headers` (immutable `/_next/static/*`, `nosniff`, referrer policy), and the `cf:dev` script.
  - **Acceptance:**
    - `npm run cf:dev` serves `/` and `/system` on :8787
    - `/_next/static/*` responses carry `immutable`
    - an unknown path returns the 404 page
  - **Verify:** `curl -sI` against `localhost:8787` for each case.
  - **Done 4 Nov 2026.**
    - **`wrangler` is pinned to 4.153.0** as a dev dependency. The two-week-old 4.151.3 was installed first, but its bundled `undici` 7.29 carries high-severity advisories (TLS validation bypass, cache poisoning). 4.153.0 is the earliest release with `undici` 7.30.1. After the change, `npm audit` is back to the 8 moderate ESLint-chain findings it had before.
    - **`wrangler.jsonc`** is assets only, serving `./out` with `404-page`, and `compatibility_date` is `2026-10-26`.
    - **`preview_urls: true`,** because Wrangler 4.153 defaults it to `false`, which would leave CF-4's branch uploads without a preview URL.
    - **No `routes`.** `www` is attached at launch (CF-5), so nothing points at the Worker before then.
    - **`public/_headers`** has the spec's two rules. Next copies it into `out/`, and Wrangler reports "Parsed 2 valid header rules".
  - **Checks:** `npm run cf:dev` built the site and served `/system` on :8787 after 5 s. Run with `curl -sI` against `localhost:8787`:
    - `/` and `/system`: `200`, with `public, max-age=0, must-revalidate`
    - a JS chunk and a woff2 font under `/_next/static/`: `public, max-age=31536000, immutable`
    - an unknown path: `404`, with Next's 404 page
    - every response carries `nosniff` and `strict-origin-when-cross-origin`

    The log showed no warnings. `npm run ci` passes.
  - **Not checked:** the headers on Cloudflare's edge, which is CF-4's preview.
  - **Depends on:** DS-2
  - **Files:** `package.json`, `wrangler.jsonc`, `public/_headers`
  - **Size:** S

- [x] **CF-3: Media bucket, zone settings, rules and a probe object** 🔒 👤
  - Run `wrangler login`. Create the `thesamegatsby-media` bucket and connect `media.thesamegatsby.com`.
  - Set the zone to SSL/TLS Full (strict), Always Use HTTPS, and HSTS at Vercel's two years. SPEC-cloudflare-infra.md lists these, but the first version of this plan left them out. They only touch proxied hostnames, so Vercel's DNS-only `www` is unaffected.
  - Add the Cache Rule, the Transform Rule (static `Access-Control-Allow-Origin: *`) and Smart Tiered Cache.
  - Upload one probe: `probe/snippet.m4a`, a copy of an existing snippet, with immutable `Cache-Control` and `audio/mp4`.
  - Write `scripts/check-edge.sh` with the media rows of the spec's acceptance table.
  - **Acceptance:**
    - `scripts/check-edge.sh media` passes:
      - the second request is a `HIT`
      - `cache-control: public, max-age=31536000, immutable` and `content-type: audio/mp4`
      - `206` for a range
      - `access-control-allow-origin: *` on a cached copy primed without `Origin`
      - `http://` redirects to `https://`
    - `r2.dev` is disabled
  - **Verify:** run the script twice, with a cache purge of the probe in between to prove the `HIT` comes from the rule.
  - **Done 4 Nov 2026.**
    - **Reno did most of it in the dashboard.** He enabled R2, created the bucket (Standard, placed in Western Europe) and connected `media.thesamegatsby.com` himself.
    - **I uploaded the probe with Reno's OK.** It's Kaizen's current `audio.m4a`, at `probe/snippet.m4a`, with `audio/mp4` and immutable `Cache-Control`. Read back, its SHA-256 matches the original.
    - **Reno also uploaded a test `.jpeg`.** It can't stand in for the probe, because Cloudflare caches `.jpeg` by default and it isn't audio. It stays unless Reno deletes it.
    - **Reno set the zone and the rules from my steps:**
      - Full (strict)
      - Always Use HTTPS
      - HSTS at 12 months, the longest the dashboard offers, so not Vercel's two years
      - minimum TLS 1.2 on the zone and on the media domain
      - the Cache Rule and the Transform Rule
      - Smart Tiered Cache
  - **Checks:**
    - **Before the rules,** `check-edge.sh media` failed three rows: `DYNAMIC` (so `.m4a` isn't cached by default, as the spec said), no CORS header, and plain `http://` served.
    - **After the rules and Reno's purge of the probe URL,** the first request was a `MISS` and then all 10 rows passed: `HIT`, immutable, `audio/mp4`, `206`, CORS with and without `Origin`, HSTS, the `https://` redirect and `r2.dev` off. TLS 1.1 is refused and TLS 1.2 works.
    - **R2 sends `Vary: Origin`,** so the first request with `Origin` can be a `MISS` even when the plain copy is cached. The Transform Rule adds the header either way. The script checks the header on the plain cached copy and on a request with `Origin`, not a `HIT` for the second.
    - **The script resolves names through 1.1.1.1** and pins them with `--resolve`. The laptop's resolver was still caching the earlier `NXDOMAIN` for the media host.
  - **Not checked from outside:** Full (strict) and Smart Tiered Cache, which don't show in responses. Reno set them in the dashboard.
  - **Depends on:** CF-1 (zone active)
  - **Files:** `scripts/check-edge.sh`
  - **Size:** S
  - **Note:** the probe stays in the bucket. Deleting R2 objects is something Reno does, not me.

- [x] **CF-4: Workers Builds connected to GitHub, with a preview URL for `redesign`** 👤 🔒 *(push)*
  - Reno connects the repo in Workers Builds with these settings:
    - production branch `main`
    - build command `npm run ci`
    - production deploy `npx wrangler deploy`
    - branch deploy `npx wrangler versions upload`

    Then I push `redesign`.
  - **Acceptance:**
    - the push produces a preview URL serving `/` and `/system`
    - the build log shows Node 24 and the lint, typecheck and test steps running
    - `main` and `www` are untouched: `www` still resolves to nothing
  - **Verify:** the build log, then `curl` and the built-in browser on the preview URL. Note whether a GitHub status check appears.
  - **Done 12 Nov 2026.**
    - **Reno connected the repo** with these settings. The import also deployed a starter Worker as production (`710954b8`). It isn't on any domain or public address, and the first good `main` deploy replaces it at launch.
    - **The first `redesign` push came before the connection,** so an empty commit (`aab4326`) triggered the first build. It failed at `tsc`: `next-env.d.ts` is gitignored and only written by `next dev`, `next build` or `next typegen`, so a fresh clone had no types for the `.svg` imports. `9350483` runs `next typegen` before `tsc`. A fresh clone then passed lint, typecheck, 450 tests and the build.
    - **The build of `9350483` passed** in 1 m 18 s on Node 24.22.2, read from `.node-version`, and uploaded version `b36921b6` with the alias `redesign`. The `main` build failed, as expected: `main` is still the old site.
    - **No preview URL at first.** Both `workers.dev` switches on the Worker's Domains tab were off. Reno switched on Preview only. `workers_dev: false` now keeps the production address off in config too.
    - **The build uses a token named "kerdo-site build token",** an account token Cloudflare reused from another project. Reno is replacing it with one for this site.
  - **Checks:**
    - `https://redesign-thesamegatsby.renodavids8.workers.dev`: `/` and `/system` return `200` with `max-age=0, must-revalidate`, a `/_next/static/` chunk is `immutable`, and an unknown path is `404` with Next's 404 page. Every response has `nosniff` and the referrer policy.
    - `/system` loads in the built-in browser with no console errors.
    - The production address, `thesamegatsby.renodavids8.workers.dev`, returns error 1042, and `www` still resolves to nothing.
    - GitHub shows a "Workers Builds: thesamegatsby" check on each commit: failure on `aab4326`, success on `9350483`.
  - **Not checked:** a build with `workers_dev: false` in `wrangler.jsonc`. It runs on the next push.
  - **Depends on:** CF-2, DS-2
  - **Files:** `wrangler.jsonc` (if the previews setting needs changing), `SPEC-cloudflare-infra.md` (answer its open questions 1 and 4)
  - **Size:** S

### Checkpoint 3
- [x] The preview URL serves the latest `redesign` push (CF-4, 12 Nov 2026)
- [x] `scripts/check-edge.sh media` passes (CF-3, 4 Nov 2026)
- [x] `www` still points at nothing, as Reno chose (12 Nov 2026)

---

## Phase 4: Surfaces

- [x] **DS-7: Textures, the glass surface and `Screen`**
  - The utilities in `textures.css`:
    - `.dg-grain`, `.dg-scanlines`, `.dg-halftone`, `.dg-tape` (the V5 shadows), `.dg-glow`, `.dg-sticker` and `.dg-vignette`
    - `.dg-glass`: the glass colour and blur, with a solid `--dg-surface` fallback under `@supports not (backdrop-filter: …)`, used by the header and filter boxes

    The `Screen` page frame renders grain and vignette as one fixed layer, pads for the safe areas, and wraps every page from the root layout. Grain starts as an SVG `feTurbulence` tile, with AVIF as the fallback.
  - **Acceptance:**
    - grain and vignette are one fixed, `pointer-events: none` layer, and grain opacity is 0.08 or less
    - `Screen` clips horizontal overflow with `overflow-x: clip`, not `hidden`, so sticky children still stick
    - `.dg-glass` shows solid `--dg-surface` when `backdrop-filter` is unsupported (tested by disabling the property in DevTools)
    - no layout shift (CLS 0 on `/system`)
    - with 4× CPU throttling, scrolling `/system` shows no long frames caused by the texture layer
    - jitter stops under reduced motion
  - **Verify:**
    - a DevTools performance trace with throttling
    - side-by-side screenshots in Safari and Chrome
    - the spec updated with the grain approach that ships
    - **Canvas:** `StyleTile.dc.html` at 1440 px, the "Motifs · textures" tiles (grain, scanlines, halftone, stacked tape, glow, sticker). `Main.dc.html` at 390 px for the vignette. Grain is expected to look a little fainter (spec 0.07, canvas 0.09)
  - **Done 3 Nov 2026.** `Screen` wraps every page from the root layout, and `body.css` is gone. `textures.css` holds the eight utilities plus the page ground (`html` background, no body margin). `/system` has a Textures section, and `tests/system-textures.test.ts` fails if a utility or texture token has no sample there. Decisions:
    - **Grain is normal-blended and static. Reno chose both on 3 Nov 2026, and the spec is updated.** On tape black, the spec's `overlay` at 0.07 measured sd 0 (invisible), normal at 0.07 measured sd 1.61, and the canvas (screen, 0.09) measured sd 2.08. So the jitter criterion doesn't apply, and a test fails if `textures.css` gains any animation.
    - **The grain tile is the canvas's `feTurbulence` SVG**, inline in `textures.css` (371 bytes), with its filter region pinned to the tile so it repeats seamlessly at 256 px. No AVIF.
    - **Grain and vignette are one fixed element.** The vignette is its background, and the grain is its `::after` at `--dg-grain-opacity`. That only works because the grain has no blend mode.
    - **`.dg-glow` is text-shadow only.** Lit boxes use `--dg-glow-accent-box`, and the spec now says so.
    - **`viewportFit: "cover"`** is set in the root layout, because without it the safe-area insets `Screen` pads by are always 0.
    - **`Screen` is imported from its own file in the layout, not `index.ts`.** Importing the barrel would put every later component's CSS on every page.
    - **Gotcha for DS-24 and later:** a `background` shorthand in a component's CSS module loads after `textures.css` and resets `.dg-scanlines` and `.dg-vignette`. Use `background-color` for the colour. The first Textures section build hit this: its scanlines didn't draw.
  - **Checks.** Chrome isn't installed, so with Reno's OK these ran in headless Brave 1.98 (Chromium 156) over the DevTools protocol, against `npm run build` served locally:
    - 360, 768, 1280, 390 and 1440 px: no horizontal scroll and no console errors or warnings. The layer is fixed, `inset: 0`, `pointer-events: none`, z-index 300, and doesn't take a click at the centre. `Screen` computes `overflow-x: clip`.
    - **4× CPU, touch-scrolling the whole of `/system` at 360 px and back,** 8 runs alternating with and without the layer: no long animation frames, and the worst frame gap was 17 ms either way. The trace (`trace-system-360-4x.json`, in the session scratchpad only) has no `Paint` events during the scroll. One cold, traced run had a single 117 ms task. The trace shows nothing of the page's own inside it, and it didn't recur.
    - **Glass without `backdrop-filter`.** I rewrote the stylesheet over the protocol, flipping the `@supports` condition and dropping the blur, the same edit as disabling it in DevTools. `.dg-glass` then computes `rgb(14, 17, 32)` (`--dg-surface`). Disabling the property alone doesn't trigger `@supports not`, so the acceptance wording undersells the check.
    - **Reduced motion, emulated:** nothing on the page animates, and the motion samples run 0 transitions, against 3 without emulation.
    - **CLS: DS-7 adds none.** Cold loads shift by 0.001–0.005, but the same shifts happen at Checkpoint 2's commit. The sources are the VT323 captions, moving when VT323 (not preloaded) swaps in. Left for DS-25.
    - **Keyboard:** DS-7 adds no focusable element. The motion checkbox is still the only one.
    - **Safari:** rendered through WKWebView (the WebKit in Safari 27.0.1) with a Swift script, not the Safari app. Every sample matches Chromium. WebKit's grain is about 20% softer (sd 1.3 against 1.65), with the same mean.
    - **Not checked:** a real phone, and the built-in pane at full size (it stayed hidden).
  - **Canvas drift, for Checkpoint 4:**
    - **Vignette:** centred, as the spec reads, where the phone board has it at `50% 35%`. At 390 × 844, the top corners darken 27% (canvas 10%), and the bottom corners 27% on both. It also lies over the header box, where the canvas puts it underneath, so DS-18's header will show darker top corners. Changing `--dg-vignette` to `ellipse at 50% 35%` would match the canvas.
    - **Scanlines** use the token's 22%. The tile's sample uses 55%.
    - **The glow sample** is an amber PLAY readout. The tile's is a hazard REC, and the spec has only sodium glow tokens.
    - **The sticker sample** is a halftone square until DS-14's fixture covers exist. The tile uses a cover.
    - **The stacked-tape "Aa"** is `--dg-text-display-l` (36 px at 1440), where the tile uses 30 px. An artwork-tone "Aa" sits beside it.
    - **Layout:** four tiles a row in the 632 px column, where the tile has two a row in 300 px. Glass and vignette are extra tiles.
  - **Depends on:** DS-6
  - **Files:** `src/design-system/textures.css`, `src/design-system/components/Screen/*`, `src/app/layout.tsx`, `src/app/system/sections/TexturesSection.tsx`. Also `src/design-system/index.ts` (new), `src/app/system/sections/textures.ts`, `src/app/system/system.module.css`, `tests/textures.test.ts` and `tests/system-textures.test.ts`, plus the spec and plan edits above, with `src/app/system/body.css` deleted
  - **Size:** M

- [x] **DS-8: The drifting grid backdrop**
  - `.dg-backdrop`, rendered by `Screen` as one fixed layer behind all content:
    - an ultramarine grid of 32 px cells below 768 px and 40 px from 768 px
    - roughly even strength from top to bottom
    - a downward drift in a seamless loop (5 s on a phone, 6 s on desktop)
    - a soft ultramarine glow in the upper part of the screen, behind where the hero sits
  - **Acceptance:**
    - the loop translates exactly one cell per cycle, with no visible jump
    - the animation touches `transform` only: paint flashing shows no per-frame repaint
    - the grid has no fade mask, and is as strong at the bottom of a long page as at the top
    - it's static under reduced motion
    - fail-fast check for DS-18 and DS-21: a plain `.dg-glass` box scrolled over the drifting grid shows no long frames at 4× CPU. If it does, apply the mitigation in plan.md's risks and record which
  - **Verify:**
    - a performance trace with 4× throttling
    - paint flashing
    - reduced-motion emulation
    - **Canvas:** `Main.dc.html` at 390 px and `HomeDesktop.dc.html` at 1440 px, both with Tweaks › background set to grid. Cell size, line strength, glow position and drift speed match
  - **Done 3 Nov 2026.** `Screen` renders `.dg-backdrop` as its first child, fixed at z-index −1, so it lies over the `html` ground and under everything in flow. Grain and vignette stay on top at 300. In `textures.css`, the glow is the host's background, and the grid is its `::before`, one cell taller than the host. One `conic-gradient` tile per cell draws the top and left edges, so lines don't double up where they cross, and `transform` moves the layer down one cell per `--dg-grid-drift`. The glow's shape and position are read off the boards (70% at 50% 20% on a phone, 60% at 30% 25% from 768 px), and the spec now gives them. `/system`'s Textures section has a Grid backdrop tile, and `tests/system-textures.test.ts` now fails if a `--dg-grid-*` token has no sample. `tests/textures.test.ts` checks the one-cell loop, transform-only keyframes, reduced motion, no mask and the fixed layer.
  - **Checks.** In headless Brave 1.98 (Chromium 156) over the DevTools protocol, and in headed Brave through the DevTools MCP, against `npm run build` served locally:
    - **360, 768, 1280, 390 and 1440 px:** no horizontal scroll, and no console errors or warnings. The layer is fixed, `inset: 0`, z-index −1 and `pointer-events: none`, and it doesn't take a click at the centre. Cells are 32 px, then 40 px, the drift is 5 s, then 6 s, and the grid layer is exactly one cell taller than the viewport.
    - **The loop:** held at the end of a cycle, the frame is pixel-identical to its start (largest channel difference 0) at 390 and 1440 px. Half a cycle moves the lines exactly half a cell.
    - **Paint flashing:** over 3 s of drift there were 5 `Paint` events, and no paint rects on screen. A control drifting by `background-position` repainted the whole screen every frame (378 events). No animation reported `compositeFailed`.
    - **Glass over the drift at 4× CPU:** two fixed `.dg-glass` boxes sat at the header and filter positions while touch-scrolling the whole of `/system` at 360 px and back. Over 13 headless runs, alternating glass over the drift, no glass, and glass over a still grid, there were no long animation frames and no long tasks. The worst frame gap was 17 ms. In headed Brave on the Mac's GPU, 9 warm runs had none either, with a worst gap of 10 ms. **No mitigation is needed.** Two one-offs didn't recur:
      - In a fresh headless browser, eight 200–360 ms `GPUTask`s ran when the glass first appeared mid-scroll (first use of the blur, in software GL).
      - The first traced headed run had one 243 ms frame.
    - **Reduced motion, emulated:** no drift animation runs, and the backdrop's frame doesn't change over 1 s.
    - **Keyboard:** DS-8 adds no focusable element.
    - **Safari:** WKWebView draws the grid and the glow at 390 and 1280 px. Its drift wasn't checked.
    - **Not checked:** a real phone, 3× displays, and the built-in pane.
  - **Canvas drift, for Checkpoint 4** (side-by-sides in the session notes, `ds-8/`):
    - **Line strength.** Our lines are about 1.9× as strong as the canvas's:
      - Each canvas tile strokes a 1 px line along its own edge and clips half of it, so the canvas lines are 0.5 px wide, at 50% (45% from 768 px) under the fade. The spec's 38% (32%) is that opacity times the fade, applied to a full 1 px line.
      - Measured as the blue a line adds, top / middle / bottom of a phone screen: canvas 47 / 47 / 43, ours 85 / 89 / 92.
      - `--dg-grid-line` at 20% (17% from 768 px) would give 46 / 49 / 48. On desktop: canvas 38 / 38 / 37, ours at 17% 36 / 39 / 41.
    - **No fade.** The canvas fades its grid from 85% to 70%, top to bottom (80% to 65% on desktop). Ours is even, as the spec says.
    - **The glow matches** the canvas at every point sampled, on both boards.
  - **Depends on:** DS-7
  - **Files:** `src/design-system/textures.css`, `src/design-system/components/Screen/*`, `src/app/system/sections/TexturesSection.tsx`
  - **Size:** M

### Checkpoint 4: Surfaces
- [x] With nothing on it, the page (backdrop, grain, vignette) matches `Main.dc.html` and `HomeDesktop.dc.html`. **Reno settled both open items on 3 Nov 2026. The tokens and spec rows are updated:**
  - **Grid lines are 20%, or 17% from 768 px** (they were 38% and 32%). The spec's value came from applying the canvas's stroke opacity times its fade to a full 1 px line, but each canvas tile clips half its stroke. The blue a line adds, top / middle / bottom, measured on the bare page with grain and vignette:
    - phone: canvas 39 / 39 / 39, before 68 / 77 / 84, now 37 / 41 / 44
    - desktop: canvas 35 / 33 / 35, before 61 / 67 / 72, now 34 / 35 / 40
  - **The vignette sits at `50% 35%` on phones and is `none` from 768 px**, as the two boards draw it. `HomeDesktop.dc.html` has no vignette at all, which DS-7 missed. On grey at 390 px, the top corners now darken 10%, the same as the board. Centred, they darkened 27%. `/system`'s Vignette tile now reads "below 768 px".
  - The side-by-sides at 390 and 1440 px are in the session notes (`checkpoint-4/`): canvas | before | proposed, and canvas | after. The canvas frames are rebuilt from each board's own grid, vignette and grain markup. After the change, `/` and `/system` at 360, 768, 1280, 390 and 1440 px show no console problems and no horizontal scroll.
- [x] The DS-7 and DS-8 performance traces are noted, with no long frames at 4× CPU:
  - **DS-7:** 8 runs, none, with a worst gap of 17 ms.
  - **DS-8, warm runs:** none, headless or headed, with worst gaps of 17 and 10 ms.
  - **DS-8, cold first runs:** these did have long frames. The first two runs in a fresh headless browser had frames of up to 693 ms (glass over the drift) and 181 ms (no glass), recorded in `ds8-report.json`. The first traced headed run had one of 243 ms. DS-8's note gives the first and the last of these, not the 181 ms. Watch the cold case when DS-18 puts real glass on the page.
  - The checkpoint's token changes only alter colours, so nothing was re-traced.
- [x] Drift from the canvas is listed. What's left on the bare page is where the spec wins (plan.md's known cases):
  - **Grain:** 0.07 with normal blending, against the canvas's 0.09 screen.
  - **No fade on the grid.**
  - **The vignette lies over the header and the bar on phones.**
  - The `/system` samples differ from the style tile as DS-7 listed.

---

## Phase 5: Primitives

- [x] **DS-9: `SparkleStar`**
  - The four-point star drawn for this system on the canvas, as `assets/sparkle-star.svg` and an inline-SVG component with `size` and `twinkle?`. It's filled with `currentColor`, which defaults to `--dg-star`, so the hero's label row can show it in amber as on the canvas. It's decorative (`aria-hidden`) unless given a label.
  - **Acceptance:**
    - the twinkle uses `steps()` timing and stops under reduced motion
    - the SVG is under 1 KB
    - it's `aria-hidden` by default, and `role="img"` with a name when labelled
  - **Verify:**
    - reduced-motion emulation
    - the accessibility tree via `read_page`
    - **Canvas:** `StyleTile.dc.html` at 1440 px, the motif row with the star at 56, 28 and 14 px
  - **Done 3 Nov 2026.** `SparkleStar` draws the canvas path inline. The path, the viewBox and the label-to-attributes logic live in `star.ts`, so the tests can import them. Its CSS sets `color: var(--dg-star)`, and the path fills with `currentColor`, so a parent retints the star by setting `--dg-star`. `/system`'s hero-label sample sets it to the accent. `assets/sparkle-star.svg` is 210 bytes. `/system` has a Marks section, with the static and twinkling rows at 56, 28 and 14 px, the hero label, and the file itself. `tests/sparkle-star.test.ts` checks the attributes, the file's size, path and colour, `steps()` timing, opacity and transform only, and reduced motion. Decisions:
    - **The twinkle is DS-9's proposal, for Checkpoint 5.** The canvas draws every star still. Every 2.4 s (20 × `--dg-dur-1`), it snaps to 70% size at 40% opacity, then 85% at 70%, then back, one `--dg-dur-1` each. The spec now describes it.
    - **The file bakes in signal yellow, not `currentColor`.** With `currentColor`, it would render black as an `<img>` or in a design tool. A test ties the hex to `--dg-star`.
    - **`size` is a number of px**, as the canvas sizes every star.
    - **Gotcha for DS-10 and later:** a `/system` section imports its component from the component's own file, never through `index.ts`. Through the barrel (which also exports `Screen`), Turbopack put all of `/system`'s CSS, the twinkle included, into the chunk `/` loads. A build of the previous commit showed that this change caused it. With the direct import, `/` loads the same CSS chunk as before.
  - **Checks.** These ran in headed Brave through the DevTools MCP, and in headless Brave over the protocol (`ds-9/tools/` in the session notes), against `npm run build` served locally:
    - **Accessibility tree:** the labelled star is `image "Sparkle star"`. The six other stars and the file's `alt=""` image don't appear.
    - **Computed:** signal yellow by default, `rgb(255, 178, 63)` in the hero label. The twinkle is `steps(1)` over 2.4 s, from the star's centre. Stepping the animation by hand shows full size until 1.92 s, then 0.4 opacity at 0.7× for 120 ms, then 0.7 at 0.85× for 120 ms, then full, with no eased values in between.
    - **Reduced motion, emulated:** nothing on the page animates (5 animations without it: two drifts and three twinkles). The twinkling stars hold full size and opacity for 3 s, longer than one cycle.
    - **360, 768, 1280, 390 and 1440 px,** on `/system` and `/`: no horizontal scroll, no console errors or warnings, and the stars stay inside the column. `/` has no star. None of its JS chunks holds star or `/system` code.
    - **Keyboard:** DS-9 adds no focusable element. The motion checkbox is still the only one.
    - **Canvas:** the board's motif-row markup, rebuilt in headless Brave at 1440 px, is pixel-identical to `/system`'s static row at 56, 28 and 14 px (0 pixels differ). The board was also opened in the built-in pane, at Fit scale, since the hidden pane is 800 px wide.
    - **Not checked:** Safari, a real phone, and the twinkle on a real screen beyond screenshots and stepped frames.
  - **Canvas drift, for Checkpoint 5:**
    - The motif row's gap is 16 px (`--dg-space-4`), where the tile uses 18 px. The caption sits under the row, not beside it.
    - The twinkle has no canvas reference.
    - `/system` shows seven stars and the file at once, more than the "at most three on screen" principle allows. It's a test bench, so it's listed only.
  - **Depends on:** DS-6
  - **Files:** `src/design-system/assets/sparkle-star.svg`, `src/design-system/components/SparkleStar/*`, `src/app/system/sections/MarksSection.tsx`. Also `src/app/system/system.module.css`, `tests/sparkle-star.test.ts` and the spec edits above
  - **Size:** S

- [x] **DS-10: `Wordmark`**
  - Outline "Déjà Gatsby" from Aero's glyphs in the DS-5 venv (fonttools' SVG pen), with the path data rounded.
  - The component is inline SVG: three uses of one path, with V5's hazard-at-55% and ultramarine copies under a bone fill, all filled from tokens.
  - Props:
    - `size: xl | l` from the type tokens
    - `tone: screen | artwork`. Artwork is white with the `0.045em 0.06em` black drop that the spec's Assets section defines

    `assets/wordmark.svg` is exported in the screen tone, with the colours baked in.
  - **Acceptance:**
    - with font requests blocked in DevTools, the wordmark still renders identically
    - the shadow offsets equal the spec's em values, measured in the SVG's units
    - it has an accessible name of "Déjà Gatsby"
    - `wordmark.svg` is under 6 KB
  - **Verify:**
    - block font requests and reload
    - file size
    - **Canvas:** `WordmarkVariants.dc.html` at 1440 px, the V5 cell at both sizes, and V7 for the artwork tone. The header wordmark on `Main.dc.html` at 390 px and `HomeDesktop.dc.html` at 1440 px
  - **Done 3 Nov 2026.** The DS-5 venv outlined the string from `~/Downloads/Aero.ttf`, the canvas's own file. Aero has no kern, GPOS or GSUB tables, so each glyph sits at its advance. The path is 1,885 bytes, in whole font units on Aero's 1000-unit em. `outline.ts` holds the path, the svg's attributes and each tone's copies, so the tests can import them. `Wordmark.tsx` draws the path once in `<defs>` and fills one `<use>` per copy, with a `useId` id per instance. Screen is hazard at 55%, then ultramarine, then `--dg-fg`. Artwork is `--dg-ink-950` under `--dg-white`. `assets/wordmark.svg` is 2,183 bytes. `/system` › Marks has a Wordmark block beside the star: xl, l, artwork on a `--dg-panel` stage, and the file. `tests/wordmark.test.ts` (13 tests) parses `--dg-tape` and `--dg-tape-artwork` and checks that each copy's offset in font units, divided by the em, and its fill equal the token's shadows. It also checks the size classes, the file's size, title, path, offsets, colours, and that its viewBox clips nothing. Decisions:
    - **The component's box is the type's own at line-height 1:** 6.099em × 1em, with the baseline 776 units down, where macOS and iOS put it (hhea). The ink is centred in it, at 86 to 914 units. It has `overflow: visible`, so the D's 0.03em slant and the tape draw past the box, as they do on type. In every board container (both V5 cells, V7, and both header boxes), the svg's box lands exactly where the board's span does, to 0.016 px. DS-18 gets the canvas's header layout without adjustment.
    - **The file's viewBox is the whole mark,** −30 86 6190 910, and its size, 619 × 91, is the mark at a 100 px em. It uses SVG 2 `href` on `<use>`, which Brave and QuickLook (WebKit) both draw. The spec now says this.
    - **The data file is `outline.ts`, not `wordmark.ts`.** On a case-insensitive disk, TypeScript rejects `wordmark.ts` beside `Wordmark.tsx`.
    - `tone` defaults to `screen`, and the name "Déjà Gatsby" is fixed.
  - **Checks.** These ran against `npm run build` served locally: in headless Brave over the protocol (`ds-10/tools/` in the session notes), and in headed Brave through the DevTools MCP.
    - **Fonts blocked:** `Network.setBlockedURLs` blocked all six font requests, and every face reported `error`. All three wordmarks kept their size and were pixel-identical to the loaded run, at 390 and 1280 px.
    - **Accessibility tree:** three `image "Déjà Gatsby"` nodes, plus the star. No path or use nodes are exposed, and the file's `alt=""` image doesn't appear.
    - **Shadow offsets:** 60, 80 and 30, 40 units for screen, and 45, 60 for artwork. Over the 1000-unit em, they equal the tokens' em values exactly (the test).
    - **360, 768, 1280, 390 and 1440 px:** no horizontal scroll and no console problems. The computed fills are the tokens. The only thing past the column is the D's slant, under 2.2 px, which reaches into the page padding as type does. `/` has no wordmark, and its CSS chunk holds no wordmark or `/system` rule.
    - **Keyboard and motion:** DS-10 adds no focusable element and no animation. Under reduced motion, nothing on the page animates.
    - **Canvas:** the board's markup was rebuilt in headless Brave with its own Aero TTF, then compared with ours in the same containers, at 72 px (V5, V7), 28 px (V5 header size and `Main`'s header at 390 px) and 36 px (`HomeDesktop`'s header at 1440 px). Our boxes match exactly. The ink differs only in rasterising. With font smoothing off on the board's type and its baseline snap applied to ours, pixels differing by more than 64 fall from 1,155 to 19 in the phone header. The board was also opened in the built-in pane at Fit scale and checked by eye.
    - **Not checked:** Safari and a real phone. WebKit was tried on the file only (QuickLook).
  - **Canvas drift, for Checkpoint 5:**
    - **On a Mac, the board's type looks a hair heavier** than the outline, because macOS font smoothing thickens text and not paths. On phones, as drawn, there's no such smoothing.
    - **Brave snaps the type's baseline to a whole pixel.** It sits at 21 px in a 28 px box, where ours stays at 21.73. At 36 and 72 px the gap is under 0.13 px.
    - **The V5 cell's small sample is 28 px at 1440 px.** By G1, the l size is 36 px from 768 px, so it was compared at 390 px, where l is 28 px.
    - **The artwork tone sits on a `--dg-panel` stage on `/system`,** not on a cover. Fixture covers come with DS-14.
  - **Depends on:** DS-5, DS-6
  - **Files:** `src/design-system/assets/wordmark.svg`, `src/design-system/components/Wordmark/*`, `src/app/system/sections/MarksSection.tsx`. Also `src/app/system/system.module.css`, `tests/wordmark.test.ts` and the spec edits above
  - **Size:** M

- [x] **DS-11: `Button`**
  - Three variants, as settled by G2:
    - `primary`: amber with the cut corner
    - `ghost`: outline
    - `hardware`: the square icon button for stop, replay and close

    An optional icon. Default, hover, focus-visible, active and disabled states.
  - **Acceptance:**
    - a 44 px minimum target (primary is 48 px, as drawn)
    - a visible `--dg-focus` ring on keyboard focus only, and the cut corner doesn't clip it
    - disabled uses the `disabled` attribute, so it's announced and can't be focused
    - icon-only buttons need an accessible name (enforced by the prop types)
    - the label passes contrast in every variant
  - **Verify:**
    - Tab through `/system`
    - the contrast test covers the label pairs
    - **Canvas:** `StyleTile.dc.html` at 1440 px, the Components row (Play snippet, Ghost, Stop, Focus ring). The "Play snippet" button on `Main.dc.html` at 390 px
  - **Done 3 Nov 2026.** `Button` renders one `<button type="button">`. `glyphs.ts` holds the four glyphs the canvas draws on buttons (play, stop, replay and close) at its sizes, painted in `currentColor`. The props require a `label` on every button: the visible text on primary and ghost, and `aria-label` on hardware. They also require an `icon` on hardware, so no button can be nameless. Primary's chamfer clips a `::before` layer behind the label, so the button's own outline is never clipped. `/system` has a Buttons section with each variant at rest and disabled, and hover, press and focus live. `tests/button.test.ts` (32 tests) checks the props through `@ts-expect-error` lines, which `npm run typecheck` runs. It reads `Button.module.css` for the sizes, the ring (keyboard only, `--dg-focus`, standing off the button), the clip on the inner layer only, and hover and press keyed to `:enabled`. It also checks every label pair in every state: 4.5:1 for text and 3:1 for the hardware icon, on `--dg-bg`, `--dg-surface` and `--dg-surface-raised`. Four mutations each failed the right test: the clip on the button, a 40 px hardware button, hover without `:enabled`, and a dim ghost label. Decisions:
    - **The state looks are DS-11's proposal, for Checkpoint 5.** The canvas draws only rest. Hover and press light the button: primary takes `--dg-glow-accent-box` as a drop-shadow that follows the cut corner, while ghost and hardware fill with `--dg-surface-raised` and their border turns `--dg-fg`. Press also pushes it down 1 px. Disabled primary is `--dg-fg-subtle` on `--dg-surface-raised`, the lamp off. Each change is a snap, with no transition. The spec now describes them.
    - **`label` is required on every button,** where the spec said "required when icon-only". A text button's label is its text, so its name can't drift from what it shows.
    - **`icon` is a name, not a node,** so the button sizes and colours the glyph and hides it from assistive tech. A later task that needs another icon adds a glyph.
    - **There's no `pressed` prop yet.** DS-23's "Stop snippet" needs `aria-pressed`, and adds it then.
    - **There's no `"use client"`.** The button holds no state, and a client parent that passes `onClick` brings it into the client bundle.
    - **Padding and gap are the nearest space tokens,** per SPEC.md's rule against raw spacing: 16 and 24 px with an 8 px gap on primary (the board has 18, 22 and 10), and 16 px on ghost (the board has 20).
    - **Hover and press aren't pinned on `/system`.** Pinning them would need a prop or selector that exists only for the bench, so the checks forced them through the protocol instead.
  - **Checks.** These ran against `npm run build` served locally: in headless Brave over the protocol (`ds-11/tools/` in the session notes), and in headed Brave through the DevTools MCP.
    - **360, 768, 1280, 390 and 1440 px:** primary 177.3 × 48, ghost 87.6 × 48 and hardware 44 × 44 at every width. No horizontal scroll, the ring always has room on screen, and there are no console problems. `/` has no button, none of the seven files it loads holds a Button class, and its CSS chunk is still `0jh8-bqbyvw1l.css`.
    - **States, forced through `CSS.forcePseudoState`:** the computed colours are the tokens. The label contrast is 11.1:1 on primary, 4.6:1 on disabled primary, 16.8:1 on ghost and hardware at rest (14.3:1 hovered or pressed), and 5.4:1 disabled. Press moves the button 1 px, and no button has a transition.
    - **Ring and chamfer, in pixels:** focused, the signal-yellow ring is whole 3 px outside the cut corner and at four other points, while the corner inside the box shows the ground. Hover lights the edge below the primary (19,21,48 becomes 81,63,54).
    - **Keyboard:** at 360 and 1280 px, Tab goes from the motion checkbox through the seven enabled buttons in order, each with the ring, and skips the three disabled ones. Shift+Tab goes back. A mouse click focuses a button without the ring, and a disabled button doesn't take focus.
    - **Accessibility tree:** ten buttons, with the three disabled ones marked disabled. The hardware buttons are "Stop snippet", "Replay snippet" and "Close player". No glyph is exposed. Brave builds a text button's name from its rendered text, so it reads "PLAY SNIPPET" in capitals.
    - **Reduced motion:** nothing on the page animates, and the buttons have no transitions to stop.
    - **Canvas:** the tile's Components row and `Main`'s hero button were rebuilt from the board source in headless Brave, at 1440 and 390 px and in our Chakra Petch, beside ours. Heights, label widths (113.34 px) and label lines (15 px down) match. The widths differ only by the spacing tokens. The board was also opened in the built-in pane at Fit scale and checked by eye.
    - **Not checked:** Safari, Windows and a real phone, including whether iOS shows `:active` on a tap.
  - **Canvas drift, for Checkpoint 5:**
    - Primary is 2 px narrower and ghost 8 px narrower than drawn, from the spacing tokens.
    - The tile's Stop is 48 px. The spec's 44 px is built, as the bar boards draw it.
    - The ended bar's Close is drawn borderless in `--dg-fg-muted`. The spec makes it a hardware button, so it's outlined in `--dg-fg`. DS-24 inherits this.
    - The ring round the primary is a square box and doesn't follow the cut corner. The tile's ring sample is rounded by 4 px, as ours is on ghost and hardware.
    - Hover, press and disabled have no canvas reference.
  - **Depends on:** DS-6, and G2 answered
  - **Files:** `src/design-system/components/Button/*`, `src/app/system/sections/ButtonSection.tsx`. Also `src/app/system/system.module.css`, `tests/button.test.ts` and the spec edits above
  - **Size:** S

- [x] **DS-12: `VhsReadout`**
  - The load, play, stop and ended modes, using `formatTime`. It reads "PLAY 00:12 / 00:30", or "END 00:30 / 00:30" when ended, as on the canvas. The glyphs come from VT323 or the SVG fallback, as DS-5 found. Play glows amber, and ended drops to `--dg-fg-muted`.
  - **Acceptance:**
    - a screen reader reads the text correctly, with the glyphs `aria-hidden`
    - it's never below the 18 px readout floor
    - it isn't a live region, so it never announces every second
  - **Verify:**
    - the accessibility tree via `read_page`
    - **Canvas:** the readout in `PhonePlaying.dc.html` and `PhoneEnded.dc.html` at 390 px, and the VT323 sample in `StyleTile.dc.html` at 1440 px
  - **Done 4 Nov 2026.** `VhsReadout` renders one `<span>`: the mode's glyph as an 11 px SVG (`aria-hidden`), then the text. `modes.ts` holds each mode's word, glyph and whether it's lit, the glyph paths, and `readoutText()`, which builds "PLAY 00:12 / 00:30" through `formatTime`, so the tests can import them. Play and the square are the bar boards' own paths. VT323 has none of `▶■◌`, so no glyph is ever text. The CSS sets VT323 at `--dg-text-readout` with `nowrap`, muted by default, and `.lit` adds `--dg-accent` and `--dg-glow-accent` for play. `/system` has a Readout section with each mode on a `--dg-surface-raised` strip (the bar's surface), plus load before the length is known ("--:--"). `tests/vhs-readout.test.ts` (22 tests) checks the text in every mode, that it holds only Basic Latin and capitals, the glyph per mode and its size, that only play is lit, the glyph's `aria-hidden` and the absence of any live-region attribute or role in the `.tsx`, the one font size and its floor at 360 and 1280 px, the colours and glow, no motion, and 4.5:1 lit and muted on the bar and the page. Five mutations each failed the right test: `aria-live` on the span, the glyph without `aria-hidden`, a second font size, `▶` in the text, and stop lit. Decisions:
    - **Load and stop are DS-12's proposal, for Checkpoint 5.** The canvas draws neither. Both are muted with no glow, like ended, so the lamp is lit only while the tape runs. Stop takes the square, and load takes a dotted circle, eight dots on a ring. Neither moves. The spec now describes them.
    - **The word is written in capitals,** not set with `text-transform`. Brave puts transformed capitals in the accessible name (DS-11), and other browsers may not, so the text read is the text shown everywhere.
    - **The gap is `--dg-space-2` (8 px),** the nearest token. The bar boards draw 6 px and the style tile 8 px.
    - **`elapsed` isn't pinned to `duration` when ended.** The component shows what it's given. At the `ended` event, `currentTime` equals the duration, so the parent's value reads "END 00:30 / 00:30".
    - **It's a `<span>`,** so it can sit in any phrasing context.
  - **Checks.** These ran against `npm run build` served locally: in headless Brave over the protocol (`ds-12/tools/` in the session notes), and in headed Brave through the DevTools MCP.
    - **360, 768, 1280, 390 and 1440 px:** 20 px below 768 and 22 px from it, in VT323, the glyph 11 × 11 and centred on the line. Play is `rgb(255, 178, 63)` with the glow, and the rest `rgb(189, 182, 166)` with none. No horizontal scroll, every readout stays inside its strip, and there are no console problems. `/` has no readout, none of its six files holds the readout's class, and its CSS chunk is still `0jh8-bqbyvw1l.css`.
    - **Fonts:** `CSS.getPlatformFontsForNode` reports VT323 alone for every readout, with one glyph per character, so the line never switches typeface.
    - **Accessibility tree,** headless and headed: each readout is one text node ("PLAY 00:12 / 00:30", "END 00:30 / 00:30" and so on) under an ignored generic. No glyph is in the tree, and nothing in the section is live. The page's only live region is Next's route announcer.
    - **Keyboard:** Tab still makes 8 stops at 360 and 1280 px, as after DS-11. None is in the readout section.
    - **Reduced motion:** nothing on the page animates (5 animations without it, as before). The readouts have no animation or transition.
    - **Canvas:** the readout markup from `Main`'s bar (playing and ended) at 390 px, `HomeDesktop`'s bar at 1440 px, and the tile's 28 px sample were rebuilt in headless Brave in our VT323, on the bar's surface, beside ours. The text is pixel-identical in all four (0 pixels differ by more than 64), and so are the box heights and the glyph's centring on the text. The tile case set ours to 28 px for the comparison.
    - **Not checked:** Safari, Windows, a real phone, and a real screen reader. The board wouldn't zoom to the player row in the built-in pane, so it wasn't checked there by eye.
  - **Canvas drift, for Checkpoint 5:**
    - The text sits 2 px further from the glyph than on the bars (8 px gap against 6), from the spacing token. It matches the tile.
    - The tile's sample glyph is 13 px at 28 px. The built glyph is 11 px at every size, as the bars draw it.
    - Load and stop have no canvas reference. The dotted circle is faint at 11 px.
  - **Depends on:** DS-2, DS-6
  - **Files:** `src/design-system/components/VhsReadout/*`, `src/app/system/sections/ReadoutSection.tsx`. Also `src/app/system/system.module.css`, `tests/vhs-readout.test.ts` and the spec edits above
  - **Size:** S

- [x] **DS-13: `ProgressTape`**
  - The 3 px strip at the top of the player bar: an amber fill with its glow, on a `--dg-line` track. It's driven by the `--progress` custom property through `transform: scaleX()`, so it causes no layout.
  - **Acceptance:**
    - it's `aria-hidden`
    - at 0 and 1 it renders flush, with no overflow
    - it doesn't animate under reduced motion
  - **Verify:**
    - a visual check at 0, 0.5 and 1
    - **Canvas:** the strip in `PhonePlaying.dc.html` at 390 px and `HomeDesktop.dc.html` at 1440 px
  - **Done 4 Nov 2026.** `ProgressTape` renders two `<div>`s: an `aria-hidden` track that sets `--progress` inline (the one inline style SPEC.md allows), and the fill inside it. `progress.ts` holds `tapeProgress()`, which holds a ratio to 0–1 and reads NaN as 0, so the tests can import it. Without it, NaN before the audio knows its length would make `scaleX()` invalid, and the fill would show the whole track. The CSS draws the boards' strip: a 3 px `--dg-line` track, and an `--dg-accent` fill with `--dg-glow-accent-box` that keeps the track's width and is scaled by `scaleX(var(--progress))` from the left edge, so 0 and 1 sit flush. `/system`'s section is now "Readout and tape". Its Progress tape block sits beside the VHS readout, with the tape along the top of the bar's surface over the readout it goes with: 0 over load, 0.4 over "PLAY 00:12" (the boards' 12 of 30) and 1 over "END". `RunningTape` adds a "Run the tape" checkbox that runs a 30 s snippet on a 250 ms clock, as `timeupdate` does, then holds for a second and rewinds. `tests/progress-tape.test.ts` (14 tests) checks the clamp, `aria-hidden` on the root and no role or live region, that the only inline style is `--progress` through `tapeProgress`, the height and colours, the scale and its origin with no width, margin or position set, the transition and its reduced-motion stop, and 3:1 for the fill on its track. Seven mutations each failed the right test: no `aria-hidden`, `width` in place of `scaleX`, no reduced-motion rule, no NaN guard, an eased transition, the raw ratio inline, and a centre origin. Decisions:
    - **The glide is DS-13's proposal, for Checkpoint 5.** The boards step the fill once a second with no motion. The built fill moves on a linear `--dg-dur-2` transition on `transform`, close to the 250 ms between `timeupdate` events, so it doesn't jump 3 px (phone) to 12 px (desktop) four times a second. A jump back, such as replay or a new track, rewinds in the same 240 ms. Under reduced motion it jumps to each value. The spec now describes it.
    - **`scaleX`, as planned, over `translateX`.** A prototype in headless Brave compared three builds against the board's `width` sizing. `scaleX` is pixel-identical at 0 and 1. A full-width fill slid by `translateX` under `overflow-x: clip` matches the tip's glow but leaks glow in at the left edge at 0, so it isn't flush. A `drop-shadow` on an unscaled parent draws a wider, softer glow than the board's box-shadow.
    - **`linear`, not `--dg-ease-tape`,** because the fill follows a steady clock. An eased curve would make it surge at every update.
    - **The bench's running tape is a client component in `/system` only** (`RunningTape.tsx`). Nothing else exercises the transition, and `ProgressTape` itself holds no state.
    - **No `className` or position prop.** `NowPlayingBar` (DS-24) places the tape.
  - **Checks.** These ran against `npm run build` served locally: in headless Brave over the protocol (`ds-13/tools/` in the session notes), and in headed Brave through the DevTools MCP.
    - **360, 768, 1280, 390 and 1440 px:** each track is 3 px tall, the strip's width and on its top edge. Its drawn fill is 0, 0.4 and 1 of the track's width, starting at its left edge, and the full one ends at its right edge. The computed colours are `rgb(42, 48, 80)` and `rgb(255, 178, 63)`, with the glow and `transform 0.24s linear`. No horizontal scroll, and no console problems.
    - **Drawn, at 0, 0.5 and 1:** read from 390 px screenshots along the strip's middle row, the lit run is 0, 179 and 358 of 358 px (and 143 at 0.4), exactly the expected widths.
    - **No layout:** setting `--progress` 30 times, a frame apart, caused 0 layouts (67 style recalcs).
    - **Accessibility tree:** no tape or fill node, and no progressbar, meter or slider on the page. The toggle is a checkbox named "RUN THE TAPE" (Brave puts the `text-transform` capitals in the name, as DS-11 found).
    - **Motion:** while it runs, the fill took 106 different scales over 121 frames, 98 of them between the 250 ms steps, so it glides. With reduced motion emulated, it took 9, all on the steps, with no transition and no running animation. At rest, the page has 0 animations reduced and 5 without, as before. Headed Brave at 390 px gave the same results (287 different scales in 3 s, and 9 on the steps when reduced).
    - **Keyboard:** Tab now makes 9 stops at 360 and 1280 px. The new one is the "Run the tape" checkbox, with the `--dg-focus` ring, and Space starts the run.
    - **`/`:** none of its six files holds a tape class, "Run the tape" or `--progress`, and its CSS chunk is still `0jh8-bqbyvw1l.css`.
    - **Canvas:** the strip from `Main`'s bar at 390 px and `HomeDesktop`'s at 1440 px was rebuilt from the board source in headless Brave, across the width on the bar's surface, with ours beneath. Over the strip and 12 px either side, 0 pixels differ at 0 and 1. At 0.4, 29 differ, by at most 10 of 255: the tip's glow and the left end's corner (see below).
    - **Not checked:** Safari, Windows and a real phone, and real audio. A real `timeupdate` cadence is DS-24's to check. The board wasn't opened in the built-in pane.
  - **Canvas drift, for Checkpoint 5:**
    - **The glow past the tip is shorter.** It's scaled with the fill, so it reaches 8 × ratio px (3.2 px at 0.4) where the board's reaches 8 px. Above and below the tape it's the same.
    - **The glow spills past the track's ends,** as on the board: past the left end whenever there's a fill, and past the right end at 1. In the bar the track spans the screen, so it falls off-screen. On `/system` it shows past the strip.
    - The motion has no canvas reference (see the decision above).
  - **Depends on:** DS-12 (they share a section)
  - **Files:** `src/design-system/components/ProgressTape/*`, `src/app/system/sections/ReadoutSection.tsx`. Also `src/app/system/sections/RunningTape.tsx`, `src/app/system/system.module.css`, `tests/progress-tape.test.ts` and the spec edits above
  - **Size:** S

### Checkpoint 5: Primitives
- [x] DS-9 to DS-13 are on `/system` in every state, matched against `StyleTile.dc.html` and `WordmarkVariants.dc.html`. **Reno approved them on 4 Nov 2026, with the four looks the canvas doesn't draw:**
  - the star's twinkle (DS-9)
  - Button's hover, press and disabled states (DS-11)
  - the readout's muted load and stop modes (DS-12)
  - the tape's glide between updates (DS-13)

  The spec no longer calls them proposals.
- [x] Drift from the canvas is listed, under each task's **Canvas drift** line, and Reno accepted it as it stands. What carries forward:
  - **DS-24 inherits two:** the ended bar's Close is an outlined hardware button, not the board's borderless one, and the tape's glow past the tip is 8 × ratio px, not 8 px.
  - **DS-14's fixture covers** replace the `--dg-panel` stage behind the artwork-tone wordmark.
  - The rest are spacing-token roundings (Button, readout gap, motif row) and Mac font smoothing on the board's wordmark. Nothing is changed for them.

---

## Phase 6: Links and header

- [x] **DS-14: View types, the `/system` fixture and filter options**
  - `types.ts` holds the shapes the components render:
    - release: id, type single/EP/album, title, cover, tracks, lead track, links
    - track: id, title, kind original/remix/edit, duration
    - stream link and social

    `releaseFilterOptions(releases)` returns All, Singles, EPs, Albums, and Remixes & edits, with counts, leaving out any type with no releases. It counts per G6.
  - The fixture:
    - the five real releases, newest first: four singles plus the Can't You See EP with UKG 333
    - the [bracketed] album (eight tracks), remix and edit from the canvas, with `#` links for the three "More" platforms so the "More" states can be shown

    The covers are 320 px JPEGs: `sips` for the PNGs, and `qlmanage`, then `sips`, for Bring That Change's SVG. UKG 333 uses the EP cover. A plain hand-written SVG tile stands in for the bracketed releases.
  - **Acceptance:**
    - the filter-options test covers the counts, All first, empty types left out, and a remix single counted under Remixes & edits, not Singles
    - the fixture typechecks against `types.ts`
    - the fixture covers total under 200 KB
  - **Verify:**
    - `npm test`
    - `du -sh public/system-fixtures`
    - **Canvas:** the same releases, in the same order, as the discography on `Main.dc.html` with the examples Tweak on
  - **Done 4 Nov 2026.** `types.ts` holds `Release`, `Track`, `StreamLink` and `SocialLink`, plus the `PlatformId`, `SocialNetwork`, `TrackKind` and `ReleaseType` unions. `release-filter.ts` holds `releaseCategory()`, which puts each release under exactly one type, and `releaseFilterOptions()`, which returns All first, then Singles, EPs, Albums and Remixes & edits in that order, each with its count, leaving out empty types. Both and the types are exported from `index.ts`. `src/app/system/fixtures.ts` holds the eight releases in `Main.dc.html`'s order, as in its examples Tweak, and the two socials. `public/system-fixtures/` holds five 320 × 320 JPEGs and `placeholder.svg`, a hand-written ink tile with bone brackets. `/system` has a Fixture section: each release with its cover at 56 px, type, track count and the type it counts under, and the filter options with their counts. `tests/release-filter.test.ts` (11 tests) covers the counts, All first, the fixed order, empty types left out, remix and edit singles under Remixes & edits, an EP holding a remix under EPs, the lead track deciding a single, and the canvas's counts for the fixture. `tests/system-fixture.test.ts` (9 tests) checks the order against the canvas, the album's eight tracks and the EP's two, that each lead track is one of the release's own, unique ids, the three More platforms on the bracketed releases, the five main platforms on the real ones, that every cover exists, and the 200 KB budget. Three mutations each failed the right test: an EP holding a remix counted as a remix, empty types kept, and a single judged by any track instead of its lead. Decisions:
    - **A single takes its lead track's kind.** G6 speaks of "a single whose track is a remix". Every single in the catalogue has one track, and the lead track settles one with a B-side.
    - **`duration` is the snippet's length in seconds,** which is what the rows and the readout show, not the full song's.
    - **Links belong to the release.** The canvas also gives UKG 333 its own links in the player bar. `NowPlayingBar` takes its own `streamLinks`, so `site` can pass a track's links once the catalogue has them, without a second links field here.
    - **The handle is stored without its "@",** which `SocialLinks` adds.
    - **All is labelled "All",** as on the desktop buttons. The phone dropdown reads "All releases", which is DS-21's to render.
    - **The covers are JPEG quality 70.** At 80 they came to 218 KB. At 70 they're 185,478 bytes, and `du -sh` reports 192 K with the placeholder. KaiZen's cover is 1469 × 1457, so it was cropped to a centred square first, 6 px off each side. Bring That Change's SVG went through `qlmanage` at 1600 px, then `sips`.
    - **The bracketed releases carry all eight platforms with `#` links,** so DS-16 can show More from them. The real releases carry the five main ones, with the canvas's links (tracking parameters dropped) and the Bandcamp artist page.
    - **The artwork-tone wordmark now sits on the KaiZen cover** on `/system` › Marks, in place of the `--dg-panel` stage, as Checkpoint 5 carried forward. KaiZen's own cover sets the name the same way.
  - **Checks.** These ran in headless Brave over the protocol (`phase-6/tools/ds14-check.mjs` in the session notes), against `npm run build` served locally:
    - **360, 768, 1280, 390 and 1440 px:** the Fixture section lists the eight releases in the canvas's order, each cover 56 × 56 and loaded at 320 px, inside the column. The options read All 8, Singles 4, EPs 1, Albums 1, Remixes & edits 2, as on `HomeDesktop.dc.html`'s buttons and `Main.dc.html`'s dropdown. The artwork stage's cover loads and fills it, with the wordmark in front and inside it. No horizontal scroll, and no console problems.
    - **`/`:** it makes no request for any fixture file, at any width.
    - **Keyboard:** Tab still makes 9 stops. DS-14 adds no focusable element.
    - **Reduced motion:** 0 animations, against 5 without it, as before.
    - **Not checked:** headed Brave, Safari and a real phone. The placeholder tile wasn't compared with the canvas's own placeholder image, which can't be read from the board source.
  - **Canvas drift, for Checkpoint 6:**
    - The bracketed releases show our placeholder tile, not the canvas's.
    - KaiZen's fixture cover loses 6 px off each side to the square crop.
  - **Depends on:** DS-6, and G6 answered
  - **Files:** `src/design-system/types.ts`, `src/design-system/release-filter.ts`, `tests/release-filter.test.ts`, `src/app/system/fixtures.ts`, `public/system-fixtures/*`. Also `tests/system-fixture.test.ts`, `src/app/system/sections/FixtureSection.tsx`, `src/app/system/sections/MarksSection.tsx`, `src/app/system/system.module.css`, `src/design-system/index.ts` and `src/app/system/page.tsx`
  - **Size:** M

- [x] **DS-15: Platform and social icons** 🔒 *(Simple Icons download)*
  - The eight platform icons and two social icons as monochrome inline SVG, in one `PlatformIcon` component filled with `currentColor`. `platforms.ts` holds:
    - the ids
    - full and short labels (the bar at 360 px uses "YouTube" and "Amazon")
    - the fixed order: Spotify, Apple Music, YouTube Music, SoundCloud, Bandcamp, then Amazon Music, Deezer and Tidal under "More"
    - `splitLinks(links)`, which returns `{ main, more }` and leaves out missing platforms
  - **Acceptance:**
    - the test covers the order, a missing main platform left out, and an empty `more` when there are no extras
    - the icons inherit `currentColor`
    - the source and CC0 licence are noted beside them
  - **Verify:**
    - `npm test`
    - **Canvas:** `PhoneMore.dc.html` at 390 px. Icon size and stroke weight sit like the stand-ins (20–22 px). The shapes change to the real brand marks, as intended
  - **Done 4 Nov 2026.** Reno approved the download on 4 Nov 2026. Nine files came from Simple Icons 16.36.0 on jsDelivr: Spotify, Apple Music, YouTube Music, SoundCloud, Bandcamp, Deezer, Tidal, Instagram and TikTok. 16.36.0 has no Amazon Music. `assets/icon-paths.ts` holds each mark's path data, and `assets/icons.tsx` holds `PlatformIcon` (`icon`, `size` in px), which paints it in `currentColor` and is always `aria-hidden`. `assets/icons-source.md` lists each file with its size and SHA-256, the CC0 1.0 licence, the brands' guideline links, and the Amazon stand-in. `platforms.ts` holds the ids in the fixed order (`MAIN_PLATFORMS`, `MORE_PLATFORMS`), each platform's full and short label, and `splitLinks()`. `/system` has an Icons section: the eight platforms and two socials at 22 and 20 px in `--dg-fg`, and at 20 px in the accent. `tests/platforms.test.ts` (18 tests) checks the order, the labels, `splitLinks` (any input order, a missing main platform left out, an empty `more`, only the extras the release has, the first of two links kept, URLs untouched), that every platform and social has a path, the viewBoxes, the one stroked stand-in, `currentColor` with no hex, `aria-hidden` with no title or role, and the source note. Four mutations each failed the right test: the last duplicate winning, no `aria-hidden`, a baked hex fill, and Deezer before Amazon Music. Decisions:
    - **Amazon Music uses the canvas's stand-in**, Reno's pick on 4 Nov 2026: its smile and note, stroked at 1.8 units as drawn. It must be replaced before public launch, and fetching Amazon's mark is a separate ask. The spec, plan.md's risk row and the source note say so.
    - **The marks get 2 units of air** (`viewBox="-2 -2 28 28"`). Simple Icons draws edge to edge on 24 units, while the canvas's line icons leave about 2 units inside the box. Edge to edge, the marks read about 15% larger than the stand-ins at the same size. With the air, a 22 px Spotify ring is 18.9 px across, where the stand-in's is 19.1. The stand-in keeps its own `0 0 24 24`.
    - **The licence was re-checked at download.** None of the nine entries in 16.36.0's `data/simple-icons.json` has a `license` field, so all are under the project's CC0. The downloaded files themselves aren't committed, only their path data.
    - **Path data sits in `icon-paths.ts`, beside `icons.tsx`.** Node's runner can't import `.tsx`, and the tests need the paths. `IconName` covers the eight platforms and the two socials, so `SocialLinks` uses the same component.
    - **Labels follow the canvas:** "Tidal", not the brand's "TIDAL". The short labels are "YouTube" and "Amazon", the rest as the full label.
    - `PlatformIcon`, `IconName`, the platform lists and `splitLinks` are exported from `index.ts`.
  - **Checks.** These ran in headless Brave over the protocol (`phase-6/tools/page-check.mjs` and `ds15-canvas.mjs` in the session notes), against `npm run build` served locally:
    - **360, 768, 1280, 390 and 1440 px:** 30 icons at 22 and 20 px, inside the column. The filled marks compute to `rgb(242, 235, 218)` and the amber ones to `rgb(255, 178, 63)`, and the stand-in's stroke follows the same two colours. No horizontal scroll, and no console problems.
    - **Accessibility tree:** the Icons section shows its headings, lists and items only. No icon is exposed.
    - **`/`:** none of the 11 files it loads holds an icon path or an Icons class.
    - **Keyboard:** Tab still makes 9 stops. DS-15 adds no focusable element.
    - **Reduced motion:** 0 animations, against 5 without it, as before.
    - **Canvas:** the stand-ins from `Main.dc.html`'s bar, More row and header (the same drawings as `PhoneMore.dc.html`) were set beside the built marks at 22 px, at 390 px wide. Ink boxes, built against canvas: Spotify and YouTube Music 18.9 against 19.1 px, SoundCloud 18.9 × 8.4 against 18.3 × 10.8, Bandcamp 18.9 × 10.6 against 17.2 × 10.8, Tidal 18.9 × 12.6 against 18.1 × 12.6, Instagram 18.9 against 17.2. The side-by-side is `ds15-strip.png` in the session scratchpad.
    - **Not checked:** headed Brave, Safari and a real phone. The board itself wasn't opened in the built-in pane: its markup was rebuilt from the source.
  - **Canvas drift, for Checkpoint 6:**
    - **The real marks are filled,** so they read heavier than the canvas's 1.8-unit line drawings. That's the intended change of shape.
    - **Apple Music, Deezer and TikTok stand taller** than their stand-ins: 18.9 px against 15.9, 11.6 and 14.9. Apple's mark is a rounded square, Deezer's is now a heart, and TikTok's note is tall.
    - Amazon Music is still the stand-in.
  - **Depends on:** DS-14
  - **Files:** `src/design-system/assets/icons.tsx`, `src/design-system/assets/icons-source.md`, `src/design-system/platforms.ts`, `tests/platforms.test.ts`, `src/app/system/sections/IconsSection.tsx`. Also `src/design-system/assets/icon-paths.ts`, `src/app/system/system.module.css`, `src/design-system/index.ts`, `src/app/system/page.tsx` and plan.md's risk row
  - **Size:** M

- [x] **DS-16: `StreamLinks`**
  - The five main platforms as equal buttons in the fixed order, and Amazon Music, Deezer and Tidal behind "More". "More" is a `<button aria-expanded>` with `defaultOpen`, and only renders when there's an extra. It takes a `heading` ("Stream full track", "Stream it on", …), so the "More" toggle can sit on the heading row, as on the canvas.
  - Layouts, as settled by G3:
    - `bar`, below 768 px: a 5-column grid, each button with the icon over the short label, and the extras in a 3-column row underneath
    - `bar`, from 768 px: icon and label inline, 44 px tall
    - `chips`: wrapping text chips, 44 px tall, with "More" as the last chip
  - `emphasis` fills the bar buttons amber for the ended state. Links open in a new tab with `rel="noopener"`.
  - **Acceptance:**
    - at 360 px the five bar buttons fit in one row at 44 px or more (about 62 px wide), with no overflow
    - a platform the release isn't on is left out, not disabled
    - Enter and Space toggle "More", and focus stays on the toggle
    - every link has an accessible name that includes the platform
  - **Verify:**
    - the `/system` states: the five only, all eight with "More" closed and open, one of the five missing, emphasised
    - a keyboard check of the disclosure
    - **Canvas:** the bar layout against `PhonePlaying.dc.html`, `PhoneEnded.dc.html` and `PhoneMore.dc.html` at 390 px, and `HomeDesktop.dc.html` at 1440 px. The chips against the hero on `Main.dc.html` and `PhoneHeroEP.dc.html` at 390 px, and `DesktopHeroes.dc.html` at 1440 px. The chips are 44 px, not the canvas's 36 px
  - **Done 4 Nov 2026.** `StreamLinks` is a client component taking `links`, `heading`, `variant` (`bar` or `chips`), `emphasis?` (bar only, by the types) and `defaultOpen?`. It puts the links in the fixed order through `splitLinks`, and renders nothing when there are none. It's a `role="group"` labelled by its heading. The bar has the heading, a list of the five, the toggle, and a list of the extras. The chips are one list, with the toggle as the item after the five and the extras after it. Each link opens in a new tab with `rel="noopener"` and is named with the platform's full name. The toggle is a `<button>` with `aria-expanded` and `aria-controls`, reads "More" or "Less", and flips its chevron. It renders only when there are extras. Emphasis fills the five bar buttons amber and adds the 12 px sparkle to the heading. Hover is amber, pointer-only, and snaps, per the spec. `/system` has a Links section with every state the spec lists: the bar with the five only, all eight closed and open, YouTube Music missing, and emphasised, then the chips with the five only, all eight closed, and open. `tests/stream-links.test.ts` (26 tests) checks `"use client"`, `splitLinks`, every link's target, rel and name, the toggle's attributes and words, the extras' `hidden` and the rule that keeps it working, the group's label, no live region, emphasis on the bar only, the five and three columns, every target 44 px or more, micro text in the phone bar only, the short and full labels, both layouts, the focus ring, the emphasised fill, hover only inside `hover: hover`, no transition, and the contrast of every label and border on the bar's surface and the page. Five mutations each failed the right test: no `[hidden]` rule, no `rel`, a hover outside the media query, a 40 px phone button, and a toggle that always reads More. Decisions:
    - **The toggle comes after the five in the source,** so the extras it opens are the very next Tab stops, and a screen reader meets it after the five. CSS lifts it onto the heading row in the phone bar. From 768 px the source order is the board's order.
    - **The extras stay in the page, `hidden` while closed,** so `aria-controls` always points at something. The bar's extras list is a grid, which would override `hidden`, so a `.more[hidden]` rule puts it back.
    - **Every link is named with the platform's full name.** The phone bar shows "YouTube" and "Amazon", which read as "YouTube Music" and "Amazon Music", so the name still contains the visible label.
    - **The phone bar's buttons are 58 px and the extras 50 px.** The board sets 56 and 48 px on links that size their content box, so its 1 px borders draw them at 58 and 50. At those heights the bar matches the board to the pixel: 358 × 102 closed and 358 × 164 open. The desktop bar and the chips stay at the 44 px this task fixes.
    - **The phone toggle is 44 px, with a −6 px block margin,** so the heading row stays as tall as the board's 32 px toggle.
    - **The chips' "More" is a chip,** in `--dg-fg-muted`, sentence case, with the chevron. The open chips show the extras after it, the DS-16 proposal the spec records.
    - **The extras' gap is `--dg-space-1` (4 px),** the five's gap, where the board uses 6 px.
    - **The heading inherits the page's line-height of 1.5,** as the boards' does, which keeps the chips' heading row at the board's height.
    - `StreamLinks` is exported from `index.ts`.
  - **Checks.** These ran in headless Brave over the protocol (`phase-6/tools/page-check.mjs`, `ds16-interact.mjs` and `ds16-canvas.mjs` in the session notes), against `npm run build` served locally:
    - **360 px:** the five bar buttons are 62.4 × 58 each, in one row, with no label overflowing. The extras are 106.7 × 50. At 390 px the buttons are 68.4 px wide.
    - **360, 768, 1280, 390 and 1440 px:** every state renders inside the page, with no horizontal scroll and no console problems. From 768 px the bar is one wrapping row of 44 px buttons with full names. In `/system`'s 640 px column at 768 px, it wraps onto a second row. Inside the real bar it shares the row with the track, which DS-24 checks. The emphasised buttons compute to `rgb(255, 178, 63)` with `rgb(7, 8, 13)` text.
    - **Keyboard,** at 360 and 1280 px: Enter opens More, the label turns to "Less", the chevron flips, focus stays on the toggle, and the next Tab is Amazon Music. Space closes it, and the next Tab skips the extras. Tab makes 59 stops on `/system`, every link and toggle with the 2 px `rgb(244, 228, 9)` ring 2 px out.
    - **Accessibility tree:** each state is a group named for its heading, with a list of links named Spotify, Apple Music, YouTube Music, SoundCloud and Bandcamp. The toggle is a button with `expanded` false or true. Closed extras aren't in the tree. Brave names the transformed text in capitals ("MORE", "STREAM FULL TRACK"), as DS-11 found.
    - **Hover, forced through `CSS.forcePseudoState`:** a link's text and border go from `rgb(242, 235, 218)` and `rgb(138, 133, 120)` to `rgb(255, 178, 63)`. Both toggles' text turns amber, and the chip toggle's border too. An emphasised button keeps its fill and takes the 8 px glow. Each has a 0 s transition.
    - **Reduced motion:** 0 animations, against 5 without it.
    - **`/`:** none of its 11 files holds a StreamLinks class or the chevron path.
    - **Canvas:** the boards' markup (`Main.dc.html`'s bar in its playing, ended and More modes, which are the `PhonePlaying`, `PhoneEnded` and `PhoneMore` views, the hero chips on `Main` and `PhoneHeroEP` at 390 px, and `HomeDesktop`'s bar and `DesktopHeroes`' chips at 1440 px) was rebuilt from the source in our fonts, in the same containers as ours. The phone bar matches exactly, in all three modes: the same 358 × 102 and 358 × 164 boxes, 68.4 × 58 buttons, and rows at the same offsets. The extras are 116.7 px wide against 115.3. The rest is listed below.
    - **Not checked:** headed Brave, Safari, a real phone, a real mouse (hover was forced), and a real screen reader.
  - **Canvas drift, for Checkpoint 6:**
    - **The chips are 44 px tall, against the boards' 38 px** (36 declared, plus borders), and set in 14 px, not 13 px, so each is 3–7 px wider. Both are plan.md's known cases. The phone hero's chips still wrap 3 and 3, and the phone block is 122 px tall against 110.
    - **The desktop bar's buttons are 44 px, against 46 px** (44 plus borders), and 3–7 px wider from the 14 px text. The desktop chips are 44 against 46, and their heading's gap is 8 px against 10.
    - **The phone toggle's target is 44 px, against 32,** though the row it sits in is the board's height.
    - **The chips' "More" has a chevron,** where the hero boards draw none. The open chips have no board.
    - **The desktop bar's chevron points down when closed,** where `HomeDesktop` draws it pointing up. One chevron, flipped when open, serves every layout.
    - **The phone extras are 1.4 px wider** each, from the 4 px gap.
    - The boards draw hover on desktop only. It's built for any real pointer.
  - **Depends on:** DS-15, and G3 answered
  - **Files:** `src/design-system/components/StreamLinks/*`, `src/app/system/sections/LinksSection.tsx`. Also `tests/stream-links.test.ts`, `src/app/system/system.module.css`, `src/design-system/index.ts` and `src/app/system/page.tsx`
  - **Size:** M

- [x] **DS-17: `SocialLinks`**
  - Instagram and TikTok, in three variants:
    - `icons`: 44 px icon targets, named "Instagram" and "TikTok"
    - `handles`: the icon plus "@thesamegatsby" in VT323, named "Instagram: @thesamegatsby"
    - `footer`: the "Follow the signal" block, two outlined 44 px buttons with icon and name
  - **Acceptance:**
    - every link has an accessible name and `rel="noopener"`, and opens in a new tab
    - targets are 44 px or more
    - the focus ring is visible on each
  - **Verify:**
    - Tab through the three variants
    - **Canvas:** the header icons on `Main.dc.html` and the footer on `HomePhoneFull.dc.html` at 390 px. The header handles on `HomeDesktop.dc.html` at 1440 px
  - **Done 4 Nov 2026.** `SocialLinks` takes `links` and `variant` (`icons`, `handles` or `footer`). It's a server component with no state. `networks.ts` holds the fixed order (Instagram, then TikTok), the labels, the footer's heading, `orderSocials()`, `socialHandle()` and `socialName()`, so the tests can import them. Every link opens in a new tab with `rel="noopener"` and draws its network's mark through `PlatformIcon` at 20 px. icons are two 44 × 44 targets named "Instagram" and "TikTok". handles add "@thesamegatsby" in VT323 at `--dg-text-readout`, named "Instagram: @thesamegatsby". footer is a nav labelled by its "Follow the signal" `<h2>`, with two outlined 44 px buttons in two equal columns, icon and name. The header variants are a `<nav aria-label="Social">`, as the boards mark them. Hover is pointer-only and snaps: the text turns amber, and so does the footer's border. `/system` › Links has a Social links block: icons and handles each on the header's glass, and the footer on the page. `tests/social-links.test.ts` (22 tests) checks the order, the first of two links kept, the single "@", the names, the footer heading, each link's target, rel and name, the two navs and the `<h2>`, the 20 px mark, what each variant shows, no client state, the 44 px targets, the handle's VT323 at the readout size, the footer's grid, outline and heading, the focus ring, hover only inside `hover: hover`, no transition, and contrast on the glass and the page. Four mutations each failed the right test: a doubled "@", a handles link named without its handle, a 40 px icon target, and TikTok first. Decisions:
    - **The handle is in the name where it shows.** "Instagram: @thesamegatsby" holds the visible "@thesamegatsby", as the desktop board names it. icons and footer are named for the network alone.
    - **A handle stored with its "@" still shows one.** The types say it's stored without, and `socialHandle()` makes a slip harmless.
    - **The header variants are a nav named "Social", and the footer a nav named by its heading,** so a phone page has two navigation landmarks, each for what it holds. `SiteHeader` renders icons and handles both, and CSS shows one, so only one header nav is ever exposed.
    - **The handle is `--dg-text-readout`,** 22 px from 768 px, where the board draws 21 px. The handles only show from 768 px.
    - **Spacing is the nearest token:** 8 px padding on the handles (the board's 10), and an 8 px gap between icon and name in the footer (the board's 10).
    - **The footer buttons are 44 px, as this task fixes.** The board's links size their content box, so they draw at 46.
    - `SocialLinks` is exported from `index.ts`.
  - **Checks.** These ran in headless Brave over the protocol (`phase-6/tools/page-check.mjs` and `ds17-canvas.mjs` in the session notes), against `npm run build` served locally:
    - **360, 768, 1280, 390 and 1440 px:** icons are 44 × 44, handles 156 × 44 below 768 px (VT323 at 20 px) and 167.2 × 44 from it (22 px), and the footer buttons 44 tall in two equal columns. Every icon is 20 px. All of them are inside the column, with no horizontal scroll and no console problems.
    - **Keyboard:** Tab reaches the six social links, each with the 2 px `rgb(244, 228, 9)` ring 2 px out, after the stream links. That makes 65 stops on `/system`.
    - **Accessibility tree:** two navigations named "Social", with links "Instagram" and "TikTok", and "Instagram: @thesamegatsby" and "TikTok: @thesamegatsby". The footer is a navigation named "FOLLOW THE SIGNAL", with its heading and the two links. No icon is exposed.
    - **Hover, forced:** each link's text goes from `rgb(242, 235, 218)` to `rgb(255, 178, 63)`. The footer's border goes from `rgb(138, 133, 120)` to amber. Each has a 0 s transition.
    - **Reduced motion:** 0 animations, against 5 without it.
    - **`/`:** none of its 11 files holds "Follow the signal", the handle or a SocialLinks class.
    - **Canvas:** the boards' markup was rebuilt in our fonts beside ours. `Main.dc.html`'s header nav at 390 px matches exactly: 120 × 44, two 44 × 44 links at the same offsets. `HomeDesktop.dc.html`'s handles at 1440 px are 167.2 px wide against 165.6, with the second starting 1 px later. `Main`'s footer (which `HomePhoneFull.dc.html` shows) is the same width, 171 px per button, and 74 px tall against 76.
    - **Not checked:** headed Brave, Safari, a real phone, a real mouse, and a real screen reader.
  - **Canvas drift, for Checkpoint 6:**
    - **The footer's buttons are 44 px, against the board's 46** drawn. The icon sits 2 px closer to the name (8 px gap against 10).
    - **The handles are 1.6 px wider each:** VT323 at 22 px against 21, with 8 px padding against 10.
    - Brave names the footer's nav "FOLLOW THE SIGNAL" in capitals, from `text-transform`, as it does every transformed label.
  - **Depends on:** DS-15
  - **Files:** `src/design-system/components/SocialLinks/*`, `src/app/system/sections/LinksSection.tsx`. Also `tests/social-links.test.ts`, `src/app/system/system.module.css` and `src/design-system/index.ts`
  - **Size:** S

- [x] **DS-18: `SiteHeader`**
  - Sticky to the top, with `Wordmark` (`l`) on the left and `SocialLinks` on the right: icons below 768 px, handles from 768 px. Two variants:
    - `floating` (the default): a box inset 10 px on a phone and 12 px from the top on desktop, with a 12 px radius, `.dg-glass`, a `--dg-line` border and the floating shadow, at the heights from the tokens
    - `bar`: full width with a bottom hairline

    It stays in flow, so the page reserves its height. This task also adds `SystemFrame`, the fixed-height, self-scrolling `/system` frame with `contain: layout paint`, so the header can be shown at the top and mid-scroll.
  - **Acceptance:**
    - at 360 px the wordmark and both icons fit one row, with no overflow
    - mid-scroll, the grid and content scroll visibly behind the glass
    - with `backdrop-filter` disabled, the box is solid `--dg-surface`
    - nothing on the page loads hidden beneath it
    - with 4× CPU throttling, scrolling under the header while the grid drifts shows no long frames
  - **Verify:**
    - both variants at the top and mid-scroll, at 360, 768 and 1280 px
    - a performance trace
    - **Canvas:** `Main.dc.html` at 390 px, floating, and with Tweaks › header set to bar. The header on `HomeDesktop.dc.html` at 1440 px. Inset, height, radius, blur, border, shadow, wordmark size and icon/handle spacing match
  - **Done 4 Nov 2026.** `SiteHeader` takes `socials` and `variant` (`floating`, the default, or `bar`). It renders one `<header>` on `.dg-glass`: `Wordmark` at `l`, then `SocialLinks` twice, icons and handles, with CSS showing the icons below 768 px and the handles from it. It holds no state. It's sticky at `--dg-header-inset` (bar at 0), on `--dg-z-bar`, at `--dg-header-h` with `border-box`, and stays in flow, so the page reserves its height. Floating has a 1 px `--dg-line` border, `--dg-radius-l` and `--dg-shadow-float`. It's inset by `--dg-header-inset` on three sides on a phone, and from 768 px spans its parent. Bar has a bottom hairline only, square corners and no margin. Padding is the boards': 0 4 0 16 px on a phone, 8 12 8 24 px from 768 px, all tokens. `SystemFrame` (`/system` only, a client component) is an outer box with `contain: layout paint` and its own drifting grid, which doesn't scroll, around an inner box that does. It takes `label`, `height` (set through `--frame-h`) and `scrollTop`, and the scroller is a focusable, labelled region. `/system` has a Header section with four frames: floating and bar, each at the top and mid-scroll, over a stand-in page of the fixture's covers. `tests/site-header.test.ts` (18 tests) checks the markup, the wordmark's size and place, both socials layouts and the CSS that picks one, no state, sticky at the inset with the bar at 0, in flow at the token height, the insets and spans, the floating box, the bar, the padding, the glass with its `--dg-surface` fallback, the layer, no overflow, and the frame's containment, scroller, height, starting offset, keyboard access and backdrop. Five mutations each failed the right test: `fixed` in place of `sticky`, `overflow: hidden`, a raw 64 px height, a frame without containment, and the bar stuck at the inset. Decisions:
    - **`SystemFrame` is two boxes.** A scroll container that is also the containing block takes its fixed children along when it scrolls. The outer box contains layout and paint and stays put, so a fixed child (DS-24's bar) stays put too. The inner box scrolls, and the sticky header sticks to it.
    - **The frames run to the screen's edges at every width,** past `/system`'s own padding, so each is as wide as the screen it stands for. In the 640 px column at 768 px, the header got 574 px and the handles overflowed it by 21 px. A real 768 px screen gives it about 706 px.
    - **The header needs about 606 px from 768 px:** 36 px of padding, the 220 px wordmark, a 12 px gap and the 338 px of handles. A 768 px screen fits that with up to 81 px of side padding. `site` sets that padding.
    - **From 768 px the floating header spans its parent,** as on `HomeDesktop.dc.html`, where it sits in the page's container and aligns with the content. On a phone it's inset 10 px from the screen's edges, wider than the content, as on `Main.dc.html`. On `/system` the bar sits straight in the frame, since it's full width.
    - **The bar keeps the floating shadow,** as `Main.dc.html`'s Tweak draws it.
    - **The desktop header is 12 px from the top at rest and when stuck,** as the spec says. The board's 16 px rest margin is listed as drift below.
    - **No `overflow` anywhere in the header,** so nothing in it clips and nothing stops it sticking.
    - **The frames' covers load eagerly.** Fluid and lazy, they drew a DevTools issue ("Lazy-loaded images should have explicit dimensions"). The fill cover behind the artwork wordmark (DS-14) does the same.
    - `SiteHeader` is exported from `index.ts`.
  - **Checks.** These ran against `npm run build` served locally: in headless Brave over the protocol (`phase-6/tools/page-check.mjs`, `ds18-extra.mjs` and `ds18-shots.mjs` in the session notes), and in headed Brave through the DevTools MCP.
    - **360 and 390 px, every frame:** floating is 10 px from the frame's top, left and right, 340 × 60 at 360 px and 370 × 60 at 390, with a 12 px radius, a 1 px `rgb(42, 48, 80)` border, the glass at 0.82 with `blur(12px) saturate(1.2)`, and `0 8px 24px` shadow. Bar is at 0, 0, 0, full width and 60 tall, with a 1 px bottom border and 0 radius. The wordmark (170.8 × 28) and both 44 px icons sit on one row, with no overflow. The visible nav is the icons.
    - **768, 1280 and 1440 px, every frame:** floating is 12 px from the top and spans the 32 px-padded container, 68 tall, with the `0 10px 30px` shadow. Bar spans the frame at 0. The wordmark (219.6 × 36) and both handles sit on one row, the handles ending 13 px from the right. The visible nav is the handles.
    - **Top and mid-scroll:** at the top, the first content starts 12 px below the header on a phone and 32 px on desktop, so nothing loads hidden beneath it. Mid-scroll (360 px down, or the most there is), the header is still at its inset, with a cover under its glass.
    - **Glass without `backdrop-filter`:** with the `@supports` rule flipped over the protocol, as in DS-7, the header computes solid `rgb(14, 17, 32)`, which is `--dg-surface`.
    - **Performance:** at 360 px with 4× CPU throttling, three touch scrolls of the mid-scroll frame all the way down (2,534 px) and back, with the grid drifting, showed 0 long animation frames and 0 frame gaps over 50 ms. The worst was 17 ms.
    - **Keyboard:** Tab makes 77 stops on `/system`. Each frame adds its scroller (with an inset ring) and its two visible social links (with the ring 2 px out). The hidden nav takes none.
    - **Reduced motion:** 0 animations, against 9 without it (the four frames' drifts are new).
    - **Headed Brave,** emulated at 390 px with reduced motion, then at 1440 px: the same boxes (370 × 60 at the 10 px inset mid-scroll, 1376 × 68 at 12 px), covers behind the glass, no horizontal scroll, 0 animations reduced, no console errors or warnings. The window itself won't go below 500 px, where the phone layout still holds.
    - **`/`:** none of its 11 files holds a frame or header class.
    - **Canvas:** the boards' header markup was rebuilt in our fonts in the same frame as ours. `Main.dc.html` at 390 px, floating and bar, matches exactly: the box, the wordmark at 27, 26 (16, 15.5 in the bar) and the two icons at the same offsets. `HomeDesktop.dc.html` at 1440 px matches inside the box (the wordmark 25 px in and 16 px down, the handles 4 px apart and 13 px from the right edge), with the box 12 px from the top against the board's 16. Crops in the session scratchpad: `ds18-phone-floating.png`, `ds18-phone-bar.png`, `ds18-desk-floating.png`, and the eight `header-*.png` frames.
    - **Not checked:** Safari, a real phone, and the header on a page with the real sticky filter beneath it (DS-22).
  - **Canvas drift, for Checkpoint 6:**
    - **The desktop header rests 12 px from the top,** against the board's 16 px (it sticks at 12 on both). The spec wins.
    - **The desktop handles end about 3 px further left,** from their 1.6 px of extra width each (DS-17).
    - **The desktop bar has no board.** It's built full width at 68 px, with the wordmark and handles at the desktop padding.
    - The phone header and bar match the board to the pixel.
  - **Depends on:** DS-8, DS-10, DS-17
  - **Files:** `src/design-system/components/SiteHeader/*`, `src/app/system/SystemFrame.tsx`, `src/app/system/SystemFrame.module.css`, `src/app/system/sections/HeaderSection.tsx`. Also `tests/site-header.test.ts`, `src/app/system/system.module.css`, `src/app/system/sections/MarksSection.tsx` (the eager stage cover), `src/design-system/index.ts` and `src/app/system/page.tsx`
  - **Size:** M

### Checkpoint 6: Links and header
- [x] The header, in both variants, at the top and mid-scroll, matches `Main.dc.html` and `HomeDesktop.dc.html`. **Reno approved it on 4 Nov 2026**, from the eight `/system` frames at 390 and 1440 px, with the looks the canvas doesn't draw:
  - the open chips putting the extras after "More", which now has a chevron in every layout, pointing down while closed (DS-16)
  - the desktop bar, full width with the floating shadow kept, as the phone bar has it (DS-18)

  Before this checkpoint, Reno also chose four answers the spec now records: the Amazon Music stand-in, the amber hover on links, and "More"/"Less", along with the open-chips order above.
- [x] Drift from the canvas is listed, under each task's **Canvas drift** line, and Reno accepted it as it stands. What carries forward:
  - **Before public launch:** Amazon Music's stand-in is replaced with Amazon's own mark, which is a separate ask.
  - **DS-24 inherits:** the bar's `StreamLinks` wraps in `/system`'s column at 768 px, so check it inside the real bar.
  - **`site` inherits:** the desktop header needs about 606 px, so a 768 px screen fits it with up to 81 px of side padding.
  - The rest is the spec winning (44 px targets, 14 px type, the desktop header 12 px from the top) and token roundings. Nothing is changed for them.

---

## Phase 7: Discography

- [x] **DS-19: `TrackRow`**
  - The whole row is one `<button>` with `aria-pressed`, labelled "Play {title} snippet" or "Stop {title} snippet". The states are idle, loading, playing and played.
  - When playing, the number becomes the sparkle, the time column shows the elapsed time ("00:12") from `elapsed`, and the ring fills amber with a stop square. When played, the time reads "END". Loading isn't drawn on the canvas, so it uses the readout's load glyph in the time column.
  - Variants, as settled by G4:
    - `nested`: indented under an expanded release, on the translucent surface
    - `list`: the hero tracklist, with an optional LEAD tag
  - **Acceptance:**
    - the label switches between "Play …" and "Stop …"
    - the whole row is the hit area, 44 px or more
    - at 360 px a long title truncates without pushing the time or the ring off the row
    - switching states causes no layout shift (fixed column widths)
  - **Verify:**
    - the `/system` states for both variants at 360 px
    - **Canvas:** nested rows in the expanded EP on `Main.dc.html` at 390 px and `HomeDesktop.dc.html` at 1440 px. List rows on `PhoneHeroEP.dc.html` and `PhoneHeroAlbum.dc.html` at 390 px, and `DesktopHeroes.dc.html` at 1440 px
  - **Done 4 Nov 2026.** Before writing it, Reno answered two things the boards draw and the spec didn't cover, and the spec now records both. **Rows hover as the desktop boards draw them,** and **a played row stays lit.** `TrackRow` renders one `<button type="button">` with `aria-pressed` and an `aria-label` of "Play {title} snippet" or "Stop {title} snippet", holding four columns: the number, the title (with LEAD), the time and the ring. `states.ts` holds `TRACK_ROW_STATES`, `trackRowLook()` (lit in every state but idle, running while loading or playing), `trackRowLabel()`, `trackNumber()` and `trackRowTime()`, so the tests can import them. `format.ts` gains `formatLength()`, which gives the rows' "0:30". Lit rows take `--dg-surface-raised`, the sparkle in place of the number, and an amber title and time. Running rows fill the ring amber with the stop square. `/system` has a Discography section: nested rows on the backdrop, and list rows under their hairline, each in the four states plus a long title, with LEAD on the lead track. `tests/track-row.test.ts` (30 tests) and two `formatLength` tests check the states, the label, the time per state, the one button with no link in it, no client state, the glyph swaps, `aria-hidden` glyphs and no live region, LEAD, the heights, the nested indent, the surfaces, the fixed columns, the ellipsis, the type tokens, the lit and running looks, the muted load glyph, the ring, hover only inside `hover: hover`, no transition, and every text and outline pair's contrast. Decisions:
    - **Loading is DS-19's proposal, for Checkpoint 7.** It looks like playing, but the time column shows the readout's dotted circle, muted and still. The spec describes it.
    - **The row is pressed only while it runs.** A played row is lit but not pressed, and reads "Play …", since a tap plays it again.
    - **The time column is a fixed 5ch,** the width of "00:12" in VT323, so the title never moves between states. The boards size it to its text.
    - **The nested indent is the release row's padding, its cover and its gap:** 12 + 56 + 12 = 80 px on a phone and 16 + 60 + 16 = 92 px from 768 px, both the boards' indents, built from space tokens. DS-20 uses the same padding and gap, so the titles line up.
    - **The glyphs are reused:** the ring's play and stop from `Button`'s `glyphs.ts`, the load glyph from `VhsReadout`'s `modes.ts`, and the sparkle at 14 px.
    - **`onToggle` is optional,** as `Button`'s `onClick` is, so `/system`'s server sections can show the states. `site` always passes it.
    - **The aria-label leaves out LEAD,** as the spec words the label.
    - `TrackRow` and its state and variant types are exported from `index.ts`.
  - **Checks.** These ran in headless Brave over the protocol (`phase-7/tools/page-check.mjs`, `ds19-probe.js` and `hover.mjs` in the session notes), against `npm run build` served locally:
    - **360, 768, 1280, 390 and 1440 px:** nested rows are 56 px tall below 768 px and 60 px from it, list rows 52 and 56, every one 44 px or more. The number column is 24, then 28, px, the time 40, then 44, px, and the ring 36 × 36. In each variant the title is the same width in all four states, so nothing shifts. The long title truncates with an ellipsis, with the time and ring inside the row. The colours compute to the tokens. No horizontal scroll, and no console problems.
    - **Keyboard:** Tab now makes 87 stops on `/system`. The ten new ones are the rows, each with the 2 px `rgb(244, 228, 9)` ring 2 px out.
    - **Accessibility tree:** each row is a button named "Play …" or "Stop …", pressed only while loading or playing. No glyph, number or time is exposed.
    - **Hover, forced:** an idle nested row goes from the translucent surface to `rgb(23, 27, 48)`, an idle list row from transparent to `rgb(14, 17, 32)`, and lit rows stay raised, each with a 0 s transition.
    - **Reduced motion:** 0 animations, against 9 without it, as before.
    - **`/`:** none of its 11 files holds a TrackRow class or the long title.
    - **Canvas:** the boxes were compared with the boards' declared values: `Main.dc.html`'s nested rows at 390 px, `HomeDesktop.dc.html`'s at 1440 px, and the list rows on `PhoneHeroAlbum.dc.html` and `DesktopHeroes.dc.html`. Row heights, the nested indent, the list padding, the column widths of the number and ring, and the type sizes match. The rest is listed below. A screenshot at 390 px is `ds19-390.png` in the session scratchpad.
    - **Not checked:** the board markup rebuilt in the browser beside ours, as earlier tasks did, plus headed Brave, Safari, a real phone and a real screen reader. Clicking a row does nothing on `/system` yet. DS-22's stack plays and stops rows.
  - **Canvas drift, for Checkpoint 7:**
    - **The gaps are the space tokens:** 12 px between columns on a phone (the board has 14) and 16 px from 768 px (18). So the title starts 2 px further left, and the ring sits 12 px (16 px) from the right edge, against 10 (14).
    - **The time column is 40 px (44 px) wide at every state,** where the board's "0:30" takes 32 px (35 px), so an idle title has 8 px less room.
    - **LEAD is 12 px label type,** against the boards' 9 and 10 px, with 4 px padding and a 4 px radius (the boards have 5–6 px and 3 px).
    - Loading has no canvas reference. The dotted circle is faint at 11 px, as DS-12 found.
  - **Depends on:** DS-9, DS-12, DS-14, and G4 answered
  - **Files:** `src/design-system/components/TrackRow/*`, `src/app/system/sections/DiscographySection.tsx`. Also `src/design-system/format.ts`, `tests/track-row.test.ts`, `tests/format.test.ts`, `src/app/system/system.module.css`, `src/design-system/index.ts`, `src/app/system/page.tsx` and the spec edits above
  - **Size:** M

- [x] **DS-20: `ReleaseRow`**
  - **A single** is one `<button aria-pressed>` that plays. It holds:
    - the cover at a fixed 56 px (60 px on desktop)
    - the title
    - a meta line: "SINGLE", "PLAYING 00:09" with the sparkle, or "PLAYED"
    - "0:30" and the play/stop ring

    While playing, the row sits on the raised surface, with an amber title and cover outline.
  - **An EP or album** is one `<button aria-expanded>` labelled "Show/Hide {title} tracks", with "EP · 2 TRACKS" meta and a chevron ring. Desktop adds the "Show tracks" / "Hide tracks" text. Expanded, it renders its nested `TrackRow`s and sticks inside its own release group, at `top: var(--dg-sticky-release)` on opaque `--dg-surface`. Collapsed releases and singles never stick.
  - Remix and edit tags use the hazard outline. Stream links are never inside the row button.
  - **Acceptance:**
    - the tags show on remix and edit releases
    - at 360 px a long title truncates cleanly
    - the cover has fixed dimensions (CLS 0)
    - the sparkle marks the playing row, including a playing nested track
  - **Verify:**
    - the `/system` states at 360 px
    - Lighthouse CLS on `/system`
    - **Canvas:** the full discography on `Main.dc.html` at 390 px (EP expanded, plus `PhonePlaying.dc.html` for a playing single). The discography on `HomeDesktop.dc.html` at 1440 px
  - **Done 4 Nov 2026.** `ReleaseRow` takes `release`, `expanded?`, `playingTrackId?`, `playState?` (loading, playing or played), `elapsed?`, `onToggle?` and `onPlay?(trackId)`. It holds no state, and renders a plain wrapper (the release group) round its row. **A single** is one `<button aria-pressed>`, labelled as `TrackRow` labels it: the cover at 56 px (60 px from 768 px) through `next/image` with fixed `width` and `height`, the title, the meta line, "0:30", and a 40 px ring. Its meta reads "SINGLE", "PLAYING 00:09", "PLAYED" or "LOADING", and a remix or edit single adds its hazard tag. Lit, it takes the raised surface with an 8 px radius, an amber title and cover outline, and the sparkle in the meta. **An EP or album** is one `<button aria-expanded aria-controls>`, labelled "Show/Hide {title} tracks", with "EP · 2 TRACKS" meta, "Show tracks" / "Hide tracks" from 768 px, and a chevron ring. Its nested `TrackRow`s follow in the group, `hidden` while collapsed, so `aria-controls` always points at them. The playing track takes `playState`, and the rest are idle. Expanded, the row is sticky at `var(--dg-sticky-release)` on opaque `--dg-surface`, at z-index 1 over its tracks. `view.ts` holds `releaseRowView()`, so the tests can import it. `/system` › Discography has a Release rows block: single idle, playing, played and loading, the EDIT and REMIX tags (the remix one playing), the EP collapsed and expanded with UKG 333 playing, the album collapsed, and a long title. `tests/release-row.test.ts` (32 tests) checks the view for every single state, the length, the tags, the group label, meta, words and track states, no client state, the two buttons and their attributes, no link, the cover's fixed size and empty alt, the hidden tracks, the sparkle, the heights, the padding and gap shared with `TrackRow`, the cover sizes, the ellipsis, the sticky rule and that nothing else sticks, that only the title clips, the type tokens, the desktop words, the lit looks, the meta colours, the running ring, the tags, focus, hover and no transition, and six contrast pairs. Decisions:
    - **The padding and gap are `TrackRow`'s:** 12 px on a phone and 16 px from 768 px, where the boards have 10/14 and 14/18. That puts a nested track's number exactly under the release title: measured at 0.0 px apart at every width.
    - **The chevron's ring is a `--dg-line` hairline, as both boards draw it.** The spec keeps `--dg-line` off a control's only boundary, but here the whole row is the control, and the chevron and the words carry the state. The play ring stays `--dg-outline`.
    - **Loading on a single extends DS-19's proposal:** lit and pressed, with "LOADING" muted beside the sparkle. The spec now says so.
    - **The meta is written in capitals,** as the readout is, so Brave's names match what's shown.
    - **The tag follows `releaseCategory`,** so only a remix or edit single gets one, and an EP holding a remix doesn't.
    - **The nested tracks' `elapsed` is passed only to the track playing.**
    - `ReleaseRow` and `PlayState` are exported from `index.ts`.
  - **Checks.** These ran in headless Brave over the protocol (`phase-7/tools/page-check.mjs`, `ds20-probe.js`, `cls.mjs` and `hover.mjs` in the session notes), against `npm run build` served locally:
    - **360, 768, 1280, 390 and 1440 px:** rows are 72 px tall below 768 px and 80 px from it, with every cover loaded at 56 or 60 px. The ring stays inside the row, and the long title truncates. At 360 and 390 px, "Welcome to Vapor_City", "You who could be Forever" and the remix title truncate too. The computed colours are the tokens, and the expanded EP computes `position: sticky` on `rgb(14, 17, 32)`. No horizontal scroll, and no console problems.
    - **Keyboard:** Tab makes 99 stops on `/system`. The twelve new ones are the ten rows and the expanded EP's two tracks, each with the 2 px ring 2 px out. The collapsed releases' hidden tracks take none.
    - **Accessibility tree:** singles are buttons named "Play …" or "Stop …", pressed only while running. The EPs and album are "Show/Hide … tracks" with `expanded` false or true. The expanded EP's two tracks follow it, "Stop UKG 333 snippet" pressed.
    - **CLS:** with a layout-shift observer over a cold load and a scroll to the bottom, `/system` shifts 0.0012 at 360 px and 0.0081 at 1280 px. Every source is in the Tokens section's type samples, where VT323 swaps in (DS-7 found the same). Nothing in the discography or its covers shifts. Lighthouse itself wasn't run.
    - **Hover, forced:** an idle single and a collapsed EP go from transparent to `rgb(14, 17, 32)`, and a lit single stays raised, each with a 0 s transition.
    - **Reduced motion:** 0 animations, against 9 without it.
    - **`/`:** none of its 11 files holds a ReleaseRow class or the long title.
    - **Canvas:** the boxes were compared with the declared values on `Main.dc.html` at 390 px (EP expanded, and KaiZen playing in its playing mode) and `HomeDesktop.dc.html` at 1440 px. Heights, cover and ring sizes, type sizes, the colours of every state and the expanded row's surface match. The rest is listed below. A 390 px screenshot is `ds20-390.png` in the session scratchpad.
    - **Not checked:** the board markup rebuilt beside ours, headed Brave, Safari, a real phone, Lighthouse, and the row sticking under a real filter (DS-22).
  - **Canvas drift, for Checkpoint 7:**
    - **Padding and gap are the space tokens shared with `TrackRow`:** 12 and 12 px on a phone (the board's 10 and 14), 16 and 16 px from 768 px (14 and 18).
    - **The desktop meta is 18 px,** the readout-s floor, where `HomeDesktop` draws 19 px.
    - **The tags are 12 px label type** with 4 px padding and a 4 px radius, against the boards' 10 px, 6 px and 3 px.
    - **The meta's line gap is 4 px** at every width (the phone board's is 3).
    - **On `/system` the rows bleed 12 px past the 16 px page padding** on a phone. The board bleeds 10 px past 20 px. `site` sets the page's own padding.
    - **A collapsed EP or album with a track playing shows no mark.** The boards don't draw that case, so the sparkle appears only once it's opened.
  - **Depends on:** DS-19
  - **Files:** `src/design-system/components/ReleaseRow/*`, `src/app/system/sections/DiscographySection.tsx`. Also `tests/release-row.test.ts`, `src/design-system/index.ts` and the spec edit above
  - **Size:** M

- [x] **DS-21: `ReleaseFilter`**
  - **Below 768 px:**
    - "Show" plus a trigger reading "All releases 8 ▾", with `aria-haspopup="listbox"` and `aria-expanded`
    - it opens a `listbox` of 48 px `option`s with counts, the selected one ticked in amber
    - Arrow keys move through the options, Enter picks one, and Escape closes the list
    - picking filters and closes the list, and focus returns to the trigger
    - the "Discography · 30 SEC SNIPPETS" heading sits above the box
  - **From 768 px:**
    - a `role="group"` row of buttons with counts, the selected one filled amber (`aria-pressed`)
    - the heading sits inside the box
  - Both shapes render, and CSS shows one. The box is contained (`.dg-glass`, border, 12 px radius, floating shadow, inset 10 px on a phone) and sticks at `top: var(--dg-sticky-filter)`. The options come from `releaseFilterOptions`, and `defaultOpen` shows the open state on `/system`.
  - **Acceptance:**
    - the keyboard pattern works, and so do mouse and touch
    - a type with no releases is left out (shown with a fixture that has no albums)
    - targets are 44 px or more (the canvas's desktop buttons are 40 px)
    - from 768 to 1023 px the desktop row keeps a fixed height and doesn't wrap, so the offsets below it hold
  - **Verify:**
    - a keyboard-only pass in the built-in browser
    - a check at 768 px
    - **Canvas:** `PhoneFilter.dc.html` (open) and `Main.dc.html` (closed) at 390 px. The filter row on `HomeDesktop.dc.html` at 1440 px
  - **Done 4 Nov 2026.** `ReleaseFilter` is a client component taking `options` (from `releaseFilterOptions`), `selected`, `onSelect?` and `defaultOpen?`. It returns the heading and the box as siblings, with no wrapper, so the box's sticky parent is the discography itself. The box is `.dg-glass` with a 1 px `--dg-line` border, `--dg-radius-l` and `--dg-shadow-float`, sticky at `var(--dg-sticky-filter)`, `var(--dg-filter-h)` tall (border-box), with a `--dg-sticky-gap` margin below, on `calc(var(--dg-z-bar) - 1)`, so it sits under the header and over the release rows. **Below 768 px** the "Discography" heading and "30 SEC SNIPPETS" sit above the box, and the box holds "Show" and a trigger reading "All releases 8 ▾". The trigger is a button with `aria-haspopup="listbox"`, `aria-expanded`, `aria-controls` and `aria-labelledby` ("Show" plus the value), as the board marks it. It opens a `listbox` of 48 px options, the selected one on `--dg-accent-wash` in amber with the tick. **From 768 px** the heading moves inside the box, and a `role="group"` row of 44 px `aria-pressed` buttons takes the dropdown's place, the selected one filled amber with its count in `--dg-on-accent`. `listbox.ts` holds `filterLabel()` ("All releases" in the dropdown, "All" on the buttons) and `moveActive()`, so the tests can import them. `/system` › Discography has a Release filter block of four live benches (`FilterBench.tsx`, a client component that holds the selection and says how many releases it leaves): closed, open with Singles ticked, EPs selected, and the fixture without its album. `tests/release-filter-ui.test.ts` (26 tests) checks the labels, the keys, the client state, the trigger's and list's roles and attributes, the keys handled and focus returned, the group of pressed buttons, `aria-hidden` glyphs and no live region, the sibling return, the box's stickiness and look, its layer, which shape shows at each width, the 44 and 48 px targets, the one-line row, the list's surface and shadow, the selected looks, the open trigger's amber border, the rings, hover only inside `hover: hover`, no transition, and contrast on the glass, the list and the wash. Decisions:
    - **The list keeps focus and points at the active option** with `aria-activedescendant`. Up or Down on the trigger opens it at the selected option, the arrows stop at the ends, Home and End jump, Enter or Space picks, Escape closes, and both return focus to the trigger. Tab closes it and moves on. A tap or click outside the box closes it without moving focus. The spec now says so.
    - **The active option takes the 2 px `--dg-focus` ring inset, on keyboard focus only.** That's DS-21's proposal, for Checkpoint 7, since the boards draw no keyboard state. A mouse or a tap that opens the list shows no ring.
    - **The phone box is the 60 px token, by spec-wins.** The board's 8 px padding sits outside its 44 px trigger, so it draws 62 px, and its release row sticks at 144 px against our 142. The trigger is centred in the token height.
    - **"All" shows its count on the desktop buttons too, by spec-wins** ("buttons with counts"). The spec now says so.
    - **The row scrolls sideways where it doesn't fit,** as plan.md's risk row planned, keeping the box at 70 px. The group carries 4 px of padding inside the scroller, so the focus rings aren't clipped.
    - **Tracking is the boards' 0.06em** on the trigger, options and buttons. The spec's 0.12em is for `Button` text, and the type tokens leave tracking to each use.
    - **The heading's words are fixed in the component** ("Discography", "30 SEC SNIPPETS", "Show"), as the boards set them. Snippets are 30 s (SPEC.md, confirmed assumption 1).
    - `ReleaseFilter` is exported from `index.ts`.
  - **Checks.** These ran in headless Brave over the protocol (`phase-7/tools/ds21-interact.mjs` and `ds21-wide.mjs` in the session notes), against `npm run build` served locally:
    - **Keyboard, at 390 px:** focus the trigger, then Enter opens the list with focus on it and All active. Down twice makes EPs active, and End then Down holds at Remixes & edits. Home then Up holds at All. Enter picks EPs: the list closes, focus is back on the trigger, it reads "EPs 1", and the bench shows 1 of 8. Down on the trigger reopens it at EPs, and Escape closes it with nothing changed. Up opens it, Up moves, and Space picks Singles (4 of 8). Tab from the list closes it and moves on.
    - **Mouse:** a click on the trigger opens it, a click on Remixes & edits picks it and returns focus, and a click outside closes it.
    - **Touch** (emulated): a tap on the trigger opens it, and a tap on All releases picks it.
    - **The open list,** at 390 px on a fresh load: 356 × 250 on `rgb(23, 27, 48)`, 5 px below the box, as on the board. Five 48 px options, Singles selected on the wash with the tick, and the trigger's border amber. Without the album, the options are All releases 7, Singles 4, EPs 1, and Remixes & edits 2, so Albums is left out.
    - **768, 1024 and 1280 px:** the box is 70 px tall, the heading is inside it, the dropdown is hidden, and the five buttons are 44 px in one row. At 1024 px they fit. In `/system`'s column (640 px at 768, 552 at 1280) they scroll sideways, 590 px of buttons in a 348 or 260 px scroller, and the box keeps its height. A click on Remixes & edits presses it and filters the bench. The pressed button is `rgb(255, 178, 63)` with its count `rgb(7, 8, 13)`.
    - **360 px:** the box is 358 × 60 with the 44 px trigger, the heading 12 px above it, and the buttons hidden. No console problems at any width.
    - Screenshots at 390 and 1440 px are `ds21-390.png` and `ds21-1440.png` in the session scratchpad.
    - **Not checked:** headed Brave, Safari, a real phone and a real screen reader. Sticking under the header mid-scroll is DS-22's.
  - **Canvas drift, for Checkpoint 7:**
    - **The phone box is 60 px, against the board's 62 px** drawn, so the stuck release row sits 2 px higher (142 against 144 px).
    - **The desktop buttons are 44 px, against 40,** set in 14 px, not 13. "All" has a count.
    - **For Reno: the desktop row needs about 860 px with its heading.** On a real screen from 768 up to about 1000 px, and in `/system`'s column, the last buttons sit beyond a sideways scroll with no visual cue. Two ways out, either a spec change: drop "30 SEC SNIPPETS" inside the box, which saves about 160 px, or keep the dropdown until the row fits, with a container query on the box rather than a second breakpoint.
    - The gaps and paddings are space tokens: 8 px (the boards' 6 and 10), and 4 px list padding (6).
    - The keyboard ring on the active option has no canvas reference.
  - **Depends on:** DS-14
  - **Files:** `src/design-system/components/ReleaseFilter/*`, `src/app/system/sections/DiscographySection.tsx`. Also `src/app/system/sections/FilterBench.tsx`, `tests/release-filter-ui.test.ts`, `src/app/system/system.module.css`, `src/design-system/index.ts` and the spec edits above
  - **Size:** M

- [x] **DS-22: The sticky stack, assembled on `/system`**
  - `SiteHeader`, `ReleaseFilter` and the release list composed in a phone-width `SystemFrame` and a desktop-width one. The list has the [bracketed] eight-track album and the EP expanded, so the hand-off can be seen. Each layer's `top` comes from the token sums. Whatever breaks gets fixed in the components' CSS.
  - **Acceptance:**
    - mid-scroll at 360, 768 and 1280 px, the stack has no gap or overlap: the header, then the filter 6–8 px below it, then the expanded release row
    - the expanded row leaves with its last track, and the next expanded release takes its place
    - nested tracks scroll under the release row, on the translucent surface
    - with every release collapsed, only the header and filter stick
  - **Verify:**
    - scroll each frame in the built-in browser, with screenshots mid-scroll and at the hand-off
    - **Canvas:** `PhoneSticky.dc.html` at 390 px (the filter and the [Album] row stuck). Scroll `HomeDesktop.dc.html` at 1440 px and compare
  - **Done 4 Nov 2026.** `/system` has a Sticky stack section of four live frames, 640 px tall and full-bleed, so each width shows its own layout:
    - at the top, with the album and the EP open
    - mid-scroll, with the album stuck under the filter
    - the hand-off, the album leaving with its last track
    - everything collapsed

    `StickyStack.tsx`, a client component, puts the page together as `site` will: the floating `SiteHeader`, a stand-in for the hero, then a discography section holding `ReleaseFilter` and the `ReleaseRow`s straight inside it, then a stand-in for the footer. It holds what `site` will hold: the filter, which releases are open, and what's playing. A tapped track counts up in 250 ms steps for 30 s, then reads as played, so the stack can be scrolled, filtered, opened and played on a phone. Each frame measures its own start from the laid-out page, so no offset is written as a number. The layers' offsets were already right from the tokens, so no component's offsets changed. One thing broke, and is fixed:
    - **Focus landed under the stack.** Shift+Tab up the list scrolled each focused row in at the top of the frame, beneath the header, filter or stuck release: nine rows at 390 px. That fails WCAG 2.4.11 and the spec's visible-focus rule. Two new tokens: `--dg-release-h` (72 px, 80 px from 768 px), which `ReleaseRow` now uses, and `--dg-sticky-clear` (the stuck release's top + its height + a gap). `SystemFrame`'s scroller pads its top by `--dg-sticky-clear`, and the spec now says the page's own scroll container must too, so **`site` inherits it on the root**. Afterwards Shift+Tab never hid focus, at 390 or 1280 px.

    `tests/sticky-stack.test.ts` (6 tests) checks the token sums, the release's 142 and 166 px tops, the clear token and the release height, the frame's scroll padding, and that the filter and rows sit straight in the discography and the header in the page's column. `tests/release-row.test.ts` now reads the height from `--dg-release-h`.
  - **Checks.** These ran in headless Brave over the protocol (`phase-7/tools/ds22-stack.mjs`, `ds22-shots.mjs`, `ds22-live.mjs` and `page-check.mjs` in the session notes), against `npm run build` served locally:
    - **The sweep:** at 360, 768, 1280, 390 and 1440 px, the first frame was scrolled from top to bottom in 20 px steps. The header sticks at 10 px below 768 px and 12 px from it. The filter sticks 6 px (8 px) below it, at 76 px (88 px). An expanded release sticks 6 px (8 px) below the filter, at 142 px (166 px). The gaps never vary, and nothing overlaps.
    - **The hand-off:** what's stuck runs nothing → [Album title] → nothing → Can't You See → nothing at every width. So the album leaves with its last track, the singles between scroll by with only the header and filter stuck, and the EP takes the album's place.
    - **Under the release row:** up to three of the album's tracks are under its stuck row at once. In the album-stuck frame, with the frame on screen, the row is the topmost element at its middle, track 5 is the next row below it, and track 3 shows through the 6 px gap above it, on its translucent surface. At the hand-off, the row slides up under the filter (106–178 px against the filter's 76–136 at 390 px).
    - **Collapsed:** in the fourth frame, mid-list, only the header and filter stick.
    - **Live, at 390 and 1280 px:** a tap on Welcome to Vapor_City reads "PLAYING 00:01" after a second, a second tap stops it, the album collapses and reopens, and on a phone the filter's EPs leaves only the EP.
    - **Page-wide:** no horizontal scroll at the five widths, and no console problems. Tab makes 181 stops on `/system`. Each frame adds its scroller, the header's two links, the filter's trigger (or the five buttons from 768 px) and its rows, all with the ring. 0 animations under reduced motion, against 13 without it (the four new frames' drifts). `/` loads none of the stack's classes or words.
    - **Screenshots** of the album-stuck and hand-off frames at 390 and 1440 px are `ds22-*-frame1.png` and `ds22-*-frame2.png` in the session scratchpad.
    - **Not checked:** a real phone (Checkpoint 7), Safari and WebKit, headed Brave, and a performance trace of the stack scrolling at 4× CPU. DS-8 and DS-18 found no long frames with two glass boxes over the drift.
  - **Canvas drift, for Checkpoint 7:**
    - **The stuck release sits at 142 px on a phone,** against `PhoneSticky.dc.html`'s 144, because the filter box is the 60 px token, not the board's drawn 62 (DS-21).
    - **On desktop it sits at 166 px,** against `HomeDesktop.dc.html`'s 162, because the filter buttons are 44 px, not 40, which makes the box 70 px. The header and filter sit exactly where the boards put them, at 10 and 76 px, then 12 and 88 px.
    - **The frames' stand-in hero and footer are captions,** not the real components (DS-23, and `site`).
  - **Depends on:** DS-18, DS-20, DS-21
  - **Files:** `src/app/system/sections/StickyStackSection.tsx`, `src/design-system/tokens.css` (offset fixes), and the module CSS of `SiteHeader`, `ReleaseFilter` and `ReleaseRow` if they need fixes. Also `src/app/system/sections/StickyStack.tsx`, `src/app/system/SystemFrame.module.css`, `src/app/system/system.module.css`, `src/app/system/page.tsx`, `tests/sticky-stack.test.ts`, `tests/release-row.test.ts` and the spec edits above
  - **Size:** M

### Checkpoint 7: Reno scrolls the sticky stack on a phone
- [x] Pushed to the preview (🔒 push). If CF-4 isn't done yet, I serve it from the laptop on the local network instead. **CF-4 isn't done, so nothing was pushed.** The build was served from the laptop at `192.168.10.100:8098` (`python3 -m http.server`, bound to the LAN address), and Reno scrolled `/system` › Sticky stack on his phone.
- [x] Reno has scrolled the stack on a real phone. **He approved it as is on 4 Nov 2026,** with these calls:
  - the loading look (DS-19, DS-20) and the keyboard ring on the filter list's active option (DS-21). The spec no longer calls them proposals
  - the desktop filter row scrolling sideways where it doesn't fit, kept as plan.md planned, so neither DS-21 alternative is taken
  - the focus scroll padding, `--dg-sticky-clear` (DS-22)
  - the chevron's hairline ring, and no mark on a collapsed EP or album while one of its tracks plays (DS-20)
- [x] Changes are either done or recorded in the spec. Drift from the canvas is listed under each task's **Canvas drift** line, and Reno accepted it as it stands. What carries forward:
  - **`site` inherits:** `scroll-padding-top: var(--dg-sticky-clear)` on its root, and the phone page's padding (the discography sits one header inset from the screen's edges, as on `/system`).
  - **DS-24 inherits:** the bar needs a matching `scroll-padding-bottom`, so forward Tab doesn't hide focus behind it.

---

## Phase 8: Hero and player

- [x] **DS-23: `ReleaseHero`**
  - A label row with the sparkle in amber: "New single", "New EP · 2 tracks" or "New album · N tracks".
  - The cover at 350 px on a phone and 440–480 px on desktop, with the large radius, a hairline border and the cover glow, and nothing over it.
  - The Aero title with `.dg-tape`, at the hero size.
  - **A single** gets the "Play snippet" primary button and "Stream it on" chips.
  - **An EP or album** gets:
    - "Play lead track", with the lead title as a readout beside it
    - "On this EP" or "On this album", with `TrackRow` `list` rows and LEAD on the lead track
    - "Stream the EP" or "Stream the album" chips

    An album shows its first five tracks and a "Show all N tracks" disclosure.
  - From 768 px it's two columns, with the cover on the left. The playing state follows G7.
  - **Acceptance:**
    - single, EP and album render at 360 and 1280 px
    - the playing state is shown
    - "Show all" toggles `aria-expanded` and reveals every track
    - the cover keeps its aspect ratio (CLS 0)
    - the title wraps without overflow at 360 px
    - there's no text or filter on the cover
  - **Verify:**
    - the `/system` states at 360, 768 and 1280 px
    - Lighthouse CLS
    - **Canvas:** the single hero on `Main.dc.html` at 390 px and `HomeDesktop.dc.html` at 1440 px. `PhoneHeroEP.dc.html` and `PhoneHeroAlbum.dc.html` at 390 px. `DesktopHeroes.dc.html` at 1440 px
  - **Done 4 Nov 2026.** `ReleaseHero` takes `release`, `playingTrackId?`, `playState?`, `elapsed?`, `onPlay?(trackId)` and `defaultShowAll?`. The release's own `leadTrackId` and `links` are the hero's lead and stream links, so the spec's separate `leadTrackId` and `streamLinks` props are gone (DS-14 put links on the release). It renders a `<section>` named by its label: the label with the 12 px sparkle in amber, the cover frame holding the image alone (`next/image` at 480 × 480, eager, alt "{title} cover art"), and the `<h1>` title in Aero with `.dg-tape`. A single then has the primary "Play snippet" and the "Stream it on" chips. An EP or album has "Play lead track" with the lead's title beside it in readout-s capitals, "On this EP" or "On this album" over `list` `TrackRow`s with LEAD, and "Stream the EP" or "Stream the album" chips. The hero itself holds no state. `HeroTracklist.tsx`, a client component, holds "Show all": an album's tracks past five stay in the page, `hidden` while it's closed, under a `<button aria-expanded aria-controls>` that reads "Show all 8 tracks" or "Show fewer tracks". `view.ts` holds `releaseHeroView()`, `showAllLabel()` and `HERO_TRACK_LIMIT`, so the tests can import them. `Button` gains `pressed?`, rendered as `aria-pressed`, for G7's pressed "Stop snippet". From 768 px the hero is a grid, the cover on the left: a single's column centred beside it (`HomeDesktop.dc.html`), an EP's or album's from its top (`DesktopHeroes.dc.html`). The columns are the boards' 480 + 576 and 440 + 616 px at their 1120 px container, and share the space evenly below it. `/system` has a Hero section with eight heroes at the boards' widths (20 px from the edges on a phone, the 1120 px container from 768 px): single idle and playing, the EP idle, with its lead playing and with UKG 333 played, the album with five and Show all, open with track 7 loading, and a long title. `tests/release-hero.test.ts` (32 tests) checks the labels and counts, the words per type, the main button in every state, the lead note, the fallback lead, the tracks' numbers, LEAD, states and elapsed, the five-track limit, the toggle's words, no state in the hero, the section's name, the heading, the sparkle, the cover's frame, size, loading and alt, the Button and its `aria-pressed`, the chips, the hidden tracks and the toggle's attributes, no live region, the cover's look and that nothing sits over it, the title's type and wrapping, the label's amber star, the grid at each width, the one-line actions, the note's type, and the toggle's size, outline, width, chevron, focus, hover and contrast. `tests/button.test.ts` gains a `pressed` test. Four mutations each failed the right test: loading not turning the button to Stop, the extra tracks never hidden, the actions row wrapping, and a hairline toggle. Decisions:
    - **The lead's note stays on the button's line and truncates.** The first build let it wrap. At 768 px "Stop snippet" is 31 px narrower than "Play lead track", so playing the lead lifted the note onto the button's row and the hero lost 30 px, moving everything below it. Now the row is 48 px in every state, and the tracklist names the lead in full.
    - **"Show fewer tracks" is DS-23's proposal, for Checkpoint 8.** The canvas draws only the closed toggle. It reads like the chips' "Less", with the chevron flipped.
    - **The toggle stays under the list, where the boards put it,** so the tracks it opens sit above it: Shift+Tab reaches them, and Tab goes on to the chips. Focus stays on the toggle either way.
    - **The toggle is outlined in `--dg-outline`, by spec-wins.** The boards draw a `--dg-line` hairline, which can't be a control's only boundary.
    - **The main button is a toggle in every state,** exposed as pressed false before it plays, as `TrackRow` is.
    - **The words are fixed in the component:** "New single" on desktop too, where `HomeDesktop.dc.html` draws "New single · out now".
    - **A track past the first five plays without a mark while Show all is closed,** as a collapsed EP's do (DS-20).
    - **On `/system` the album's lead is its third track,** as both album boards draw it. The fixture's own lead stays the first.
    - `ReleaseHero` is exported from `index.ts`. The spec's `ReleaseHero` and `Button` rows and its hero rules now say all this.
  - **Checks.** These ran in headless Brave over the protocol (`phase-8/tools/page-check.mjs`, `ds23-probe.js`, `ds23-interact.mjs`, `cls.mjs`, `hover.mjs` and `shot.mjs` in the session notes), against `npm run build` served locally:
    - **360, 390, 768, 1280 and 1440 px:** at 390 the hero is 350 px wide with a 350 px cover, as on the phone boards, and at 360 both are 320. At 768 px, in `/system`'s 640 px column, the cover and column are 300.8 px each. At 1280 and 1440 px the single's cover is 480 with its column at 544 px, and the EP's and album's 440 at 504, as on the desktop boards. Every cover loads, square, with the 12 px radius and the glow. The title is 30 px on a phone, 41.5 at 768, 69.1 at 1280 and 72 at 1440, and never overflows: the long title takes 3 lines at 360 and 5 at 1440. Every element sits inside its hero, with no horizontal scroll and no console problems.
    - **The playing state holds its height:** each EP and album hero is the same height idle, with the lead playing and with a track played, at all five widths, and the button's row is 48 px.
    - **Keyboard, at 390 and 1280 px:** focus "Show all 8 tracks", then Enter opens it ("Show fewer tracks", 8 rows), focus stays on it with the 2 px `rgb(244, 228, 9)` ring, and Tab goes on to Spotify. Space closes it (5 rows). Tab makes 252 stops on `/system`. The 71 new ones are the heroes' buttons, rows, toggles and chips.
    - **Mouse and touch** (emulated): a click opens and closes it with no ring, and a tap opens it.
    - **Accessibility tree:** each hero is a region named by its label ("NEW EP · 2 TRACKS", Brave's capitals again), holding the cover's image, the heading, the main button (pressed only while the lead runs), the rows, and the chips' group. The hidden tracks aren't in it.
    - **Hover, forced:** the toggle's border and text go from `rgb(138, 133, 120)` and `rgb(189, 182, 166)` to `rgb(255, 178, 63)`, with a 0 s transition.
    - **CLS:** with the layout-shift observer over a cold load and a scroll to the bottom, `/system` shifts 0.0012 at 360 px and 0.0081 at 1280 px, the same as before: every source is in the Tokens section's type samples. No hero shifts. Lighthouse itself wasn't run.
    - **Reduced motion:** 0 animations, against 13 without it. **`/`:** none of its 11 files holds "Show all", "On this EP" or "Stream the album".
    - **Canvas:** the boxes were compared with the boards' declared values: the single hero on `Main.dc.html` at 390 px and `HomeDesktop.dc.html` at 1440 px, `PhoneHeroEP.dc.html` and `PhoneHeroAlbum.dc.html` at 390 px, and `DesktopHeroes.dc.html` at 1440 px. The widths, cover sizes and places, radius, glow, button height, row heights and chips match. The rest is listed below. Screenshots are `ds23-390-*.png` and `ds23-1440-*.png` in the session scratchpad.
    - **Not checked:** the board markup rebuilt beside ours, headed Brave, Safari, a real phone and a real screen reader. The heroes on `/system` don't play when tapped. DS-24 puts the hero in the live stack.
  - **Canvas drift, for Checkpoint 8:**
    - **The gaps are the space tokens:** 8 px from the label to the cover (the boards' 10), 16 px between the title, the button and the chips on a phone (18), and 24 px before the tracklist and the chips (24 and 22). On desktop, a single's column has 24 px gaps (20) and an EP's or album's 16 (18). The button and its note are 12 px apart at every width (14 on desktop).
    - **The EP and album titles are 72 px at 1440,** where `DesktopHeroes.dc.html` draws 64 (plan.md's known case), and the line-height is 1.05 at every width (desktop 1.02).
    - **The lead's note is 18 px on desktop** (readout-s), where the board draws 20, and it truncates rather than wraps. In `/system`'s column at 768 px, "CAN'T YOU SEE" loses 5 px.
    - **"Show all" is outlined in `--dg-outline`,** not the board's hairline, with a 4 px gap to its chevron (6).
    - **The desktop single's label reads "New single",** not "New single · out now".
    - **Below the 1120 px container the two columns share the space evenly,** so at 768 px the cover is 301 px. The boards wrap to one column below about 950 px. The spec says two columns from 768 px.
    - The button's padding is `Button`'s (DS-11), and the chips are 44 px in 14 px type, with "More" as a chip (DS-16), as before.
  - **Depends on:** DS-9, DS-11, DS-16, DS-19, and G7 answered
  - **Files:** `src/design-system/components/ReleaseHero/*`, `src/app/system/sections/HeroSection.tsx`. Also `src/design-system/components/Button/Button.tsx`, `tests/release-hero.test.ts`, `tests/button.test.ts`, `src/app/system/system.module.css`, `src/design-system/index.ts`, `src/app/system/page.tsx` and the spec edits above
  - **Size:** M

- [x] **DS-24: `NowPlayingBar`**
  - Fixed to the bottom, with `ProgressTape` along its top edge and scanlines over the bar but beneath the cover thumbnail. It holds the cover, the title (type per G1), `VhsReadout`, a `hardware` stop button, and `StreamLinks` (`bar`).
  - **Ended** (per G5):
    - the readout reads END
    - stop gives way to Replay and Close
    - the heading turns to "Hear the full track" with the sparkle
    - the five buttons fill amber
  - **Layout:** below 768 px it's two rows, with the cover, title, readout and stop first, then the heading with "More", the five buttons and the extras. From 768 px it's one row.
  - It respects `env(safe-area-inset-bottom)`. It reserves its own height with an in-flow spacer that tracks the bar's size, so an open "More" row counts. A polite live region announces "Playing {title}" and "Snippet ended", never the ticking time.
  - **Acceptance:**
    - in a `SystemFrame` per state, the last content scrolls fully clear of the bar at every width
    - at 360 px it shows two rows, and every target is 44 px or more
    - the ended state stays up, with the stream links emphasised
    - stop, replay, close and "More" are all reachable by keyboard
    - the scanlines never cover the thumbnail
  - **Verify:**
    - the loading, playing, ended and "More" states at 360, 768 and 1280 px
    - a phone-sized emulation with a bottom safe-area inset
    - **Canvas:** `PhonePlaying.dc.html`, `PhoneEnded.dc.html` and `PhoneMore.dc.html` at 390 px. The bar on `HomeDesktop.dc.html` at 1440 px
  - **Done 4 Nov 2026.** `NowPlayingBar` is a client component taking `track` (title and cover), `state` (`loading`, `playing` or `ended`), `elapsed`, `duration`, `onStop?`, `onReplay?`, `onClose?`, `streamLinks` and `defaultMoreOpen?`. It renders an in-flow spacer, then a `<section aria-label="Now playing">` fixed to the bottom on `--dg-z-bar`: `ProgressTape` along its top, a `.dg-scanlines` layer from 3 px down beneath the content, the 48 px cover (56 from 768 px), the title in title-s, `VhsReadout`, one hardware button for Stop and Replay, Close once ended, `StreamLinks` `bar` (emphasised once ended), and a visually hidden polite live region. A `ResizeObserver` sets `--dg-bar-h` on the bar's nearest scroll container to the bar's height: once as it mounts and again on every change of size. The spacer is that tall, and `SystemFrame`'s scroller pads its bottom by it. `--dg-bar-h` is a new token, 0 px until a bar sets it. `view.ts` holds `nowPlayingView()` and `NOW_PLAYING_STATES`, so the tests can import them. `/system` has a Now playing section of five frames, each starting at its own bottom: loading, playing at 12 of 30, ended, More open at 18, and a long title. The Sticky stack's frames are now the whole page, with the real `ReleaseHero` (Welcome to Vapor_City, as on `Main.dc.html`) in place of DS-22's caption, and the bar showing while anything plays: it counts to 30 s, ends, and stays up with Replay and Close, so Reno can play the page on his phone. `tests/now-playing-bar.test.ts` (22 tests) checks the states, the tape's ratio and its NaN and 0 guards, the controls per state, the heading and emphasis, what's announced (never the time), the client component and its observer, the section, tape, scanlines and live region, the readout, the one Stop/Replay button, the chips, the cover, the spacer, the measure at mount, the fixed position and layer, the safe-area padding, the surface, hairline and shadow, the scanlines' place, the rows at each width, the cover's sizes, the title's type, no Aero, the title's contrast, the token, and the frame's padding. Three mutations each failed the right test: no `scroll-padding-bottom`, Close in every state, and the time in the announcement. Decisions:
    - **The bar reserves its height by measuring itself,** as planned. The measured height goes on the scroll container, not just the spacer, so `scroll-padding-bottom` can use it. That carries Checkpoint 7's forward-Tab rule, and `site` sets it on its root. It's measured once in the effect as well as in the observer: the observer's first callback comes after a parent's effect has scrolled, so a frame starting at its bottom would stop short of the spacer.
    - **Stop and Replay are one button, relabelled,** so focus stays on it when the snippet ends. A removed Stop would drop focus to the page.
    - **Close is an outlined hardware button,** as Checkpoint 5 carried forward, where the board draws it borderless.
    - **Loading is DS-24's proposal, for Checkpoint 8:** "LOAD 00:00 / 00:30" muted with the dotted circle, the tape at 0, and Stop, which cancels. Nothing is announced until it plays.
    - **From 768 px the links wrap under the track. That's DS-24's proposal, for Checkpoint 8.** The task and spec said one row from 768 px, and `HomeDesktop.dc.html` draws one at 1440 in 13 px type. At the spec's 14 px with 44 px targets, the heading and five links need 818 px, and the track 320, so the row needs about 1170 px, where the bar's 1200 px container gives 1136. So it's two rows at every desktop width, 144 px tall against the board's 88. For Reno, two ways to one row: let the bar's content run the full width of the screen, which fits from about 1240 px but no longer lines up with the page's container, or set the desktop bar's links in 13 px, as drawn, which needs a new type size. The spec describes the wrap.
    - **The scanlines sit beneath all the bar's content,** not only the cover. The board lays them over everything but the cover's own box.
    - **The live region sits inside the bar,** so it appears with it. `site` mounts the bar on a tap, in `loading`, so the change to "Playing …" is announced.
    - `NowPlayingBar`, `NowPlayingTrack` and `NowPlayingState` are exported from `index.ts`. The spec's row, tokens and bar rules now say all this.
  - **Checks.** These ran in headless Brave over the protocol (`phase-8/tools/page-check.mjs`, `ds24-probe.js`, `ds24-live.mjs`, `frame-shot.mjs` and `hover.mjs` in the session notes, and phase 7's `ds22-stack.mjs`), against `npm run build` served locally:
    - **The frames, at 360, 390, 768, 1280 and 1440 px:** each bar is the frame's full width with its bottom on the frame's bottom. Its spacer and the frame's `scroll-padding-bottom` both equal its height. Scrolled to the end, "The end of the page" sits 32 px clear of the bar in every state at every width. Below 768 px it's two rows, 180 px tall (256 with More open), with the five buttons 62.4 × 58 at 360 and 68.4 × 58 at 390. From 768 px it's two rows too, 170 px at 768 and 144 from 1280 (196 with More open). Nothing in the bar is under 44 px, and nothing overflows it. Ended, the readout reads "END 00:30 / 00:30", the controls are Replay and Close, the heading is "Hear the full track", and the five buttons compute to `rgb(255, 178, 63)`. No horizontal scroll, and no console problems.
    - **Live, at 390 and 1280 px, in the Sticky stack's first frame:** Enter on the hero's "Play snippet" brings the bar up reading "PLAY 00:01 / 00:30", the live region reads "Playing Welcome to Vapor_City", and the hero's button reads "Stop snippet". The cover's centre hits the cover, not the scanlines. Forward Tab from the hero to the bar makes 24 page stops (28 at 1280), and none lands behind the bar. Then it reaches Stop and the five links. On an album track, Space on More opens it ("Less", focus kept), and the bar and spacer grow to 256 px (196). With focus on Stop, the snippet ends after 30 s: the bar reads END, the live region "Snippet ended", and focus is on "Replay snippet" with the ring. Enter replays, and focus is on "Stop snippet". Stop removes the bar, and the frame's padding goes back to 0.
    - **Safe area:** with a 34 px bottom inset emulated (`Emulation.setSafeAreaInsetsOverride`), the bar's bottom padding is 50 px at 390 (16 + 34) and 46 at 1280 (12 + 34).
    - **Accessibility tree:** each bar is a region named "Now playing", holding the control buttons and the links' group ("STREAM FULL TRACK", Brave's capitals). The cover isn't exposed.
    - **Hover, forced:** Stop fills with `rgb(23, 27, 48)` (the bar's own surface) and its border turns `rgb(242, 235, 218)`, with a 0 s transition, as `Button` specifies.
    - **The stack still holds:** phase 7's sweep gives the same tops (10, 76 and 142 px on a phone, 12, 88 and 166 from 768) and the same hand-off order, with the real hero above. A layer arriving can sit half a pixel off now, since the hero's title lines are 31.5 px, but once stuck each layer sits on its token.
    - **Keyboard and motion, page-wide:** Tab makes 317 stops on `/system`. The 65 new ones are the five frames' scrollers and bar controls, and the four stack frames' hero buttons and chips. 0 animations under reduced motion, against 18 without it. **`/`:** none of its 10 files holds "Hear the full track", "Now playing" or "Snippet ended".
    - **Canvas:** the bar's boxes were compared with the declared values on `Main.dc.html`'s playing, ended and More modes (the `PhonePlaying`, `PhoneEnded` and `PhoneMore` views) at 390 px, and `HomeDesktop.dc.html`'s bar at 1440 px. Screenshots are `ds24-1440-playing.png` and `ds24-390-ended.png` in the session scratchpad.
    - **Not checked:** a real phone and its real safe area (Checkpoint 8), Safari and WebKit, headed Brave, a real screen reader hearing the live region, real audio and its `timeupdate` cadence, and a performance trace of the bar over the drifting grid.
  - **Canvas drift, for Checkpoint 8:**
    - **The desktop bar is two rows,** 144 px against the board's 88 (the proposal above).
    - **The phone bar is 12 px shorter than the board's:** 194 px with More closed against 206, since its bottom padding is 16 px plus the safe area, where the board has 28 px with none. Without extras there's no More, so it's 180.
    - **The gaps are the space tokens:** 12 px between the cover, text and controls at every width (14 on desktop), 12 px between the rows (16 on desktop), 2 px between the title and readout, 12 px vertical padding on desktop (14), and 32 px at the sides from 768 px, where the board's `clamp()` gives 40 at 1440.
    - **Close is outlined** (Checkpoint 5), and the tape's glow past the tip is 8 × ratio px (DS-13), as carried forward.
    - **The scanlines are beneath all the bar's content,** and none lie over the cover, where the board lays them over its whole content box.
    - The stream links' own drift is DS-16's (44 px buttons in 14 px type on desktop, the 44 px More target).
  - **Depends on:** DS-11, DS-12, DS-13, DS-16, and G5 answered
  - **Files:** `src/design-system/components/NowPlayingBar/*`, `src/app/system/sections/PlayerSection.tsx`. Also `tests/now-playing-bar.test.ts`, `src/design-system/tokens.css` (`--dg-bar-h`), `src/app/system/SystemFrame.module.css`, `src/app/system/sections/StickyStack.tsx` (the real hero and a live bar), `src/app/system/system.module.css`, `src/design-system/index.ts`, `src/app/system/page.tsx` and the spec edits above
  - **Size:** M

### Checkpoint 8: Reno reviews every component
- [x] Pushed to the preview (🔒 push), with the URL shared. **CF-4 isn't done, so nothing was pushed.** The build (`d9f8f36`) was served from the laptop at `192.168.10.100:8098` (`python3 -m http.server`, bound to the LAN address), and the server was stopped after review.
- [x] The list of remaining drift from the canvas is shared with it: `checkpoint-8-drift-2026-11-04.md` in the session notes, with the drift under each task's **Canvas drift** line.
- [x] Reno has checked `/system`, from the LAN build meant for his phone. **He approved it on 4 Nov 2026,** with these calls:
  - the desktop now-playing bar keeps two rows, the links under the track, over a full-width bar or 13 px links (DS-24)
  - the bar's loading look (DS-24), "Show fewer tracks" (DS-23), and the hero's playing state per G7 (DS-23). The spec no longer calls them proposals
  - the hero's lead note truncating rather than wrapping (DS-23)
- [x] Changes are either done or recorded in the spec. Drift from the canvas is listed under DS-23's and DS-24's **Canvas drift** lines, and Reno accepted it as it stands. What carries forward:
  - **`site` inherits:** `scroll-padding-bottom: var(--dg-bar-h)` on its root, beside `scroll-padding-top`, with `NowPlayingBar` placed at the end of the page. It also decides where focus goes when Stop or Close removes the bar.
  - **Before public launch:** Amazon Music's stand-in, as before.

---

## Phase 9: Hardening

- [x] **DS-25: Acceptance pass against SPEC-design-system.md and the canvas**
  - Go through every acceptance box in the spec, and every reference board one last time, fixing what fails. Record the measured numbers: font KB, `/system` Lighthouse, JS on `/`.
  - **Acceptance:**
    - every box in SPEC-design-system.md's acceptance criteria is ticked, each with its evidence noted
    - every reference board in plan.md has been compared, with no unlisted drift
  - **Verify:**
    - `npm run ci`
    - built-in browser checks at three widths, by keyboard, with reduced motion
    - Lighthouse via DevTools on the preview URL
    - **Canvas:** every board in plan.md's reference table, at its own width
  - **Done 4 Nov 2026.** All eight acceptance boxes in the spec are ticked, each with its evidence. The checks ran against `npm run build` served locally, in headless Brave 1.98 (Chromium 156), and in headed Brave through the DevTools MCP for Lighthouse and the traces. The probes are in the session notes (`phase-9/tools/`).
  - **Three fixes, one commit each:**
    - **The desktop filter row left a focused button out of view** (`693d753`). Chromium scrolls a focused element into view only when none of it shows. So at 768 px, a Tab to "Remixes & edits", which showed 1 px at the row's edge, left the row where it was. The row now scrolls a focused button whole into view, with 4 px for the ring, in both Tab directions. The spec says so.
    - **The token test checked a stale list** (`76dcb26`). It was missing `--dg-release-h`, `--dg-sticky-clear` and `--dg-bar-h`, so deleting any of them would have passed. It now reads the token names from the spec itself.
    - **Three `/system` captions still said "proposal"** for looks approved at Checkpoints 7 and 8 (`c4afa76`).
  - **Measured numbers:**
    - **Fonts:** 43,260 bytes (42.2 KiB), against the 90 KB budget. Two preloads, all `swap`.
    - **JS on `/`:** six scripts, 570,131 bytes raw, 174,230 gzipped (`gzip -9`). It's all Next's and React's runtime: `/` is still the placeholder and imports no design-system component. `/`'s CSS is 8,318 bytes (2,604 gzipped): tokens, textures, fonts and `Screen`.
    - **`/system` Lighthouse,** run locally through the DevTools MCP in Brave, **not on the edge.** On mobile: accessibility 97, best practices 100, SEO 54. On desktop: 100, 100, 54. The MCP's Lighthouse leaves out performance, so a trace stands in: at 390 px with 4× CPU, Slow 4G and a cold cache, `/system` has LCP 2,055 ms and CLS 0.0013, and `/` has LCP 1,566 ms and CLS 0.
    - `python3 -m http.server` doesn't compress or cache, which counts against both pages, so **the edge numbers are re-checked after CF-4.**
  - **What Lighthouse flags, and why it's left alone:**
    - **SEO 54** is the `noindex` the spec requires, plus the bench's missing meta description.
    - **"Label in name"** flags the row buttons. Their names, "Play {title} snippet" (or "Show {title} tracks"), are the spec's. They hold the visible title, but not the row's meta text ("SINGLE 0:30").
    - **"Target size"** flags one album track part-hidden under the stuck album row mid-scroll, which is how the sticky stack works.
    - **CLS 0.0013** comes from VT323 swapping in, as DS-7 found. VT323 isn't preloaded because the spec allows two preloads.
  - **Keyboard and focus:** Tab made 317 stops at 360 px and 348 at 1280 px, and reached every focusable element. Every stop shows the 2 px `--dg-focus` ring, and nothing covers a focused element.
    - The one cut left: when forward Tab scrolls a row up from below a `SystemFrame`'s bottom, the browser stops with the row's own edge at the frame's edge. That cuts the ring's lower 4 px, because `scroll-padding-bottom` is `var(--dg-bar-h)`, which is 0 with no bar.
    - The ring still shows on three sides. The same will happen at `site`'s root. Adding the ring's 4 px to `scroll-padding-bottom` would fix it, but that changes a value the spec gives, so it's a call for Checkpoint 9.
  - **The canvas:**
    - **Nothing has changed since its comparison.** The canvas's live version (`1793749386-a258`) dates from 3 Nov, 23:43 UTC, before DS-12, so Checkpoints 5–8 were reviewed against today's boards. Every component change since landed before Checkpoint 8 was approved, apart from the filter fix, which changes behaviour only.
    - **The accepted drift lists re-measure the same at each board's width,** 390 and 1440 px:
      - the header at 10 and 76 px, then 12 and 88 px, and the stuck release at 142 and 166 px
      - hero covers of 350, 480 and 440 px, with titles at 30 and 72 px and a line-height of 1.05
      - bars of 180, 194 and 256 px, then 144 px
      - chips, filter buttons and the trigger at 44 px, and the options at 48 px
    - The screenshots are in the session notes (`phase-9/shots/`). No drift turned up that isn't already listed.
    - **`HomePhoneFull.dc.html`'s page rhythm and footer block can't be compared until `site` lays out the page.** `/system`'s frames only stand captions in for the footer.
  - **Not checked:** a real phone, Safari and WebKit, hover (the headless runs have no real pointer), a screen reader, and the edge.
  - **Depends on:** DS-22, DS-23, DS-24
  - **Files:** whatever fails, plus `SPEC-design-system.md` (tick the boxes). In the event, `src/design-system/components/ReleaseFilter/ReleaseFilter.tsx` and `listbox.ts`, `tests/release-filter-ui.test.ts`, `tests/tokens.test.ts`, and the three `/system` section files with stale captions
  - **Size:** S–M

### Checkpoint 9: design-system complete
- [x] SPEC-design-system.md's acceptance criteria are all met, with evidence. **Reno approved it on 4 Nov 2026,** from DS-25's results and measured numbers, with these calls:
  - **The focus ring's 4 px goes into `scroll-padding-bottom`**, now `calc(var(--dg-bar-h) + var(--dg-space-1))` (`124201b`). After the change, Tab cut no ring at 360 or 1280 px, against 36 before. With the bar up, every ring cleared the bar's top edge, at 390 and 1440 px.
  - **The row buttons keep the spec's names** ("Play {title} snippet"), which Lighthouse's label-in-name check flags.

  What carries forward:
  - **`site` inherits:** `scroll-padding-bottom: calc(var(--dg-bar-h) + var(--dg-space-1))` on its root, replacing Checkpoint 8's `var(--dg-bar-h)`, beside `scroll-padding-top: var(--dg-sticky-clear)`.
  - **CF-4:** re-run Lighthouse and the traces on the preview URL. DS-25's numbers are from a local server with no compression or caching.
  - **Before public launch:** Amazon Music's stand-in, and the Aero licence (SPEC.md open question 1), as before.
- [x] Next step: write `SPEC-media-pipeline.md` for review. **Reno approved it as drafted on 4 Nov 2026.** Its seven open questions are still open

---

## Phase 10: media-pipeline, to `--dry-run`

Plan: [plan.md, media-pipeline](plan.md#implementation-plan-media-pipeline). Spec: [SPEC-media-pipeline.md](../SPEC-media-pipeline.md). Every task is test-first. Tests that need `afconvert`, `sips` or `cwebp` skip where `process.platform !== "darwin"`, and each Done note says whether they ran.

- [x] **MP-1: Catalogue types, validation and URL helpers**
  - **Done 14 Nov 2026.** 36 tests in `tests/catalogue.test.ts`, and all 486 pass. `npm run ci` passes.
    - **Beyond the spec:** unknown fields are refused, so a misspelt hand edit such as `featurd` fails instead of being ignored. The r2.dev check runs over every string in the file.
    - **Runtime lists:** the ids are `as const` lists (`PLATFORM_IDS`, `RELEASE_TYPES`, `TRACK_KINDS`, `COVER_FORMATS`) with the spec's types taken from them, because validation needs them at runtime.
    - **Drift check:** a type-level equality check means drift fails `npm run typecheck`. Adding a fourth track kind was tried, the check failed, and the change was reverted.
    - **Not yet run through `next build`:** `index.ts` imports `songs.json` with `with { type: "json" }`, which Node needs. Nothing on the site imports the catalogue yet, so `next build` hasn't compiled it. MP-11 is the first to do that.
  - `src/catalogue/types.ts`, `validate.ts` (`parseCatalogue()`), `media.ts` (`MEDIA_ORIGIN`, `snippetUrl`, `coverUrl`, `coverSrcSet`) and `index.ts`, as the spec writes them. `songs.json` starts as `{ "releases": [] }`, so nothing reads it yet.
  - **Acceptance:**
    - `parseCatalogue()` throws, naming the field, for each rule in the spec's Validation section:
      - ids
      - single and EP track counts
      - `leadTrackId`
      - at most one `featured`
      - real ISO dates, newest first
      - key patterns
      - duration 30 s ± 0.05
      - link hosts, `https`, one per platform
      - tracking parameters
      - `r2.dev`

      Each rule gets one passing and one failing case.
    - the URL helpers build the spec's example URLs exactly
    - a test checks the catalogue's platform, release-type and track-kind ids equal `src/design-system/types.ts`'s
  - **Verify:** `npm test`, `npm run typecheck`
  - **Depends on:** none
  - **Files:** `src/catalogue/*`, `tests/catalogue.test.ts`
  - **Size:** M

- [x] **MP-2: Ids, keys and link cleaning**
  - **Done 14 Nov 2026.** 16 tests in `tests/media-ids-keys.test.ts`, and all 502 pass. `npm run ci` passes.
    - **YouTube video links keep only `v`**, beyond the `si`/`utm_*` rule, because that's how the `/system` fixture hand-cleaned KaiZen's and Can't You See's links (`list` and `index` tie a video to the playlist it was shared from). `music.youtube.com/playlist?list=…` keeps its `list`.
    - **The query is filtered as written, not re-encoded,** so SoundCloud's `in=artist/sets/x` keeps its slashes.
    - **Each cover file is hashed with its slot and length,** so bytes can't shift between files and give the same hash.
    - **Generated keys pass MP-1's validation**, checked in the same test file. `KEBAB` is now exported from `src/catalogue/validate.ts` so both use one pattern.
  - `scripts/media/ids.ts`: kebab-case ASCII from a title, with `-ep` and `-album` release ids. `keys.ts`: the 8-hex SHA-256 prefix, and snippet and cover keys, the cover hash taken over its eight files in a fixed order. `links.ts`: strips `si` and `utm_*`, and maps each `--<platform>` flag to a platform id.
  - **Acceptance:**
    - "Welcome to Vapor_City" gives `welcome-to-vapor-city` and "Can't You See" gives `cant-you-see`, with the EP id `cant-you-see-ep`
    - the same bytes give the same key, and any changed byte or reordered cover file gives a different one
    - the stored `songs/index.ts` links come out clean, matching the `/system` fixture's hand-cleaned ones
  - **Verify:** `npm test`
  - **Depends on:** none (the key patterns match MP-1's validation)
  - **Files:** `scripts/media/ids.ts`, `scripts/media/keys.ts`, `scripts/media/links.ts`, `tests/media-ids-keys.test.ts`
  - **Size:** S

- [x] **MP-3: WAV read and write, the cut and the fades**
  - **Done 14 Nov 2026.** 21 tests in `tests/media-wav-fade.test.ts`, and all 523 pass. `npm run ci` passes.
    - **Two WAV layouts:** `afconvert -d LEF32` writes WAVE_FORMAT_EXTENSIBLE with the float subformat and a `FLLR` padding chunk, not plain format 3. The reader takes both, and a test builds the Apple layout byte for byte.
    - **Checked on a real file:** an old `ukg_333` snippet decoded by `afconvert` read back as 659,559 frames at 44.1 kHz, matching `afinfo`, and `afinfo` reads what `writeWav` writes.
    - **Kept separate for MP-3b:** `cut()` and `applyFades()` are two steps, so the loudness gain can go between them. `SNIPPET_LENGTH` is now exported from `src/catalogue/validate.ts`, so the cut and the validation share one 30 s.
  - `scripts/media/wav.ts` reads and writes 32-bit float WAV, mono or stereo. `fade.ts` cuts `[start, start + 30)` and bakes a raised-cosine fade-in and fade-out. `--start` parses seconds or `m:ss.s`. Peak level comes out in dBFS.
  - **Acceptance:**
    - a write then read round trip is lossless
    - the cut is exactly 30 s of frames at 44.1 and 48 kHz. A master shorter than start + 30 s is refused with the shortfall in the message
    - the fade gain is 0 at the first sample and at the last, 1 between the fades, and follows the raised cosine at the half-way points. The 0.15 s and 2 s defaults and the overrides apply
  - **Verify:** `npm test` on generated buffers
  - **Depends on:** none
  - **Files:** `scripts/media/wav.ts`, `scripts/media/fade.ts`, `tests/media-wav-fade.test.ts`
  - **Size:** M

- [x] **MP-3b: Loudness meter and match**
  - **Done 14 Nov 2026.** 16 tests in `tests/media-loudness.test.ts`, and all 539 pass. `npm run ci` passes. The file adds about 4 s to `npm test`.
    - **Gating case corrected:** the plan first gave EBU 3341's gating case as three 10 s parts. It's 10 s at −36, 60 s at −23 and 10 s at −36 dBFS. With equal thirds, the −36 parts sit only 8.6 LU under the average, so the −10 LU gate rightly keeps them. EBU's case 4, with −72 at each end, is tested too.
    - **Coefficients checked:** the 48 kHz K-weighting matches BS.1770-4's published values to 1e-8.
    - **Mono masters:** counted as played through both speakers (+3 dB against one channel), so a mono master is matched like a stereo one.
    - **True peak:** uses 4× oversampling with a 32-tap Blackman-windowed sinc. It isn't BS.1770's own Annex 2 filter, but the quarter-sample-rate test reads 0 dBTP where the sample peak reads −3.01.
    - **Not checked against another meter:** none is installed (no ffmpeg). The EBU signals are the proof.
    - **The old 15 s snippets as measured,** for scale only, since the masters get measured in MP-10:
      - Can't You See −26.4 LUFS
      - Vapor_City −16.5
      - Bring That Change −15.8
      - KaiZen −14.7
      - Forever −12.7, with a true peak of +0.2 dBTP
      - UKG 333 −10.9
  - `scripts/media/loudness.ts` measures integrated loudness to ITU-R BS.1770-4: K-weighting with the coefficients worked out for the file's sample rate, 400 ms blocks with 75% overlap, an absolute gate at −70 LUFS and a relative gate at −10 LU. It also measures the 4× oversampled true peak, and works out the gain to −14 LUFS, capped so the true peak stays at or below −1 dBTP. It's applied to the 30 s cut before the fades, as the spec's Snippet table says.
  - **Acceptance,** on signals generated as EBU Tech 3341 describes them:
    - a 20 s, 1 kHz stereo sine at −23 dBFS measures −23.0 ± 0.1 LUFS at 44.1 and 48 kHz, and at −33 dBFS measures −33.0 ± 0.1
    - 10 s at −36, 60 s at −23 and 10 s at −36 dBFS measures −23.0 ± 0.1, and so does the same with 10 s at −72 dBFS at each end, which proves both gates
    - a full-scale sine at a quarter of the sample rate, offset 45°, has a sample peak near −3 dBFS but a true peak of 0 ± 0.5 dBTP
    - a loud cut is turned down to −14. A quiet cut is raised only as far as −1 dBTP, and the result reports the shortfall in LU
    - silence gives no gain and is reported, rather than raised without limit
  - **Verify:** `npm test` on generated buffers
  - **Depends on:** MP-3 (its WAV buffers)
  - **Files:** `scripts/media/loudness.ts`, `tests/media-loudness.test.ts`
  - **Size:** M

- [x] **MP-4: MP4 box walk and timestamp zeroing**
  - **Done 14 Nov 2026.** 13 tests in `tests/media-mp4.test.ts`, and all 552 pass. `npm run ci` passes.
    - **Checked on real `afconvert` output,** encoding an old snippet's decode twice, 1.2 s apart, with the spec's arguments:
      - **Box order:** `ftyp moov free mdat`.
      - **Audio start:** the first audio is at byte 8,192.
      - **Bit rate:** 164 kbps.
      - **Repeatability:** the two raw encodes differ in exactly 6 bytes and are byte-identical once zeroed.
      - **Still plays:** the zeroed file still decodes with `afconvert`.
    - **The old layout is refused:** the old site's `ukg_333/audio.m4a` (`ftyp free mdat moov`) is refused with "mdat comes before moov".
    - **Every track is zeroed,** not just the first. If `mvhd`, `tkhd` or `mdhd` is missing, the file is refused rather than staged with times still in it.
  - `scripts/media/mp4.ts` walks the top-level boxes and reports their order, finds the first `mdat` byte, and zeroes the creation and modification times in `mvhd`, `tkhd` and `mdhd` (versions 0 and 1).
  - **Acceptance:**
    - on a hand-built byte fixture: the order is reported, `moov` before `mdat` passes and the reverse is refused, and the six timestamp fields are zero while every other byte is unchanged
    - a truncated or malformed box is refused, not read past
  - **Verify:** `npm test`
  - **Depends on:** none
  - **Files:** `scripts/media/mp4.ts`, `tests/media-mp4.test.ts`
  - **Size:** S

- [x] **MP-5: The snippet encode, on the Mac**
  - **Done 14 Nov 2026.** 7 tests in `tests/media-snippet.mac.test.ts`, which ran on the Mac and passed. All 559 pass, none skipped. `npm run ci` passes. The file adds about 4 s to `npm test` on the Mac.
    - **Measured:**
      - AAC-LC at 165,211 bps, 30.000 s
      - 629,177 bytes, with the first audio at byte 8,192
      - the cut measured −10.86 LUFS, so a −3.14 dB gain was applied. Decoded back, it's −14.09 LUFS and −9.66 dBTP
      - two runs gave byte-identical files and the same key
    - **Edge checks:** the first and last 1 ms read under −60 dBFS. Each fade is within 1 dB of −6 dB half-way through.
    - **Spec changed:** the acceptance criterion was the first and last 10 ms, which a 0.15 s raised-cosine fade can't meet. It's 39 dB down at 10 ms, so the trial read −52 dBFS there. Both this task and SPEC-media-pipeline.md now check 1 ms plus each fade's half-way point.
    - **Test signal:** the generated master is two tones over a low-passed noise bed. A pure tone encoded at 120 kbps and flat white noise at 171 kbps, either side of the target, while real music (MP-4) took 164 kbps. The bed's falling spectrum is what brings it in line.
    - **Other cases:** a 96 kHz master comes out at 48 kHz, and a master too short for the cut is refused before anything is encoded.
  - `scripts/media/encode.ts` wraps `afconvert` (any master to float WAV, then float WAV to AAC with the spec's arguments) and `afinfo`, through `execFile` with argument arrays. `snippet.ts` chains decode → cut (MP-3) → loudness match (MP-3b) → fades (MP-3) → encode → zero timestamps (MP-4) → hash, and resamples to 48 kHz only when the master isn't 44.1 or 48 kHz.
  - **Acceptance,** on a generated 40 s tone with noise in it through the real tools (Mac only). A pure tone encodes at about 120 kbps, too simple for the encoder to spend bits on:
    - AAC-LC at 150–170 kbps by `afinfo`, 30 s ± 0.05 s
    - `moov` before `mdat`, with the first audio frame inside the first 16 KB
    - decoded back, the first and last 1 ms are below −60 dBFS, and each fade is 6 ± 1 dB down at its half-way point (the spec's 10 ms check can't pass with a 0.15 s fade: see its acceptance criteria)
    - decoded back, the snippet measures −14 ± 0.5 LUFS with its true peak at or below −0.5 dBTP
    - two runs give byte-identical files and the same key
  - **Verify:** `npm test` on the Mac, with the Done note recording the measured bit rate, duration, first-frame offset, size, loudness and true peak
  - **Depends on:** MP-2, MP-3, MP-3b, MP-4
  - **Files:** `scripts/media/encode.ts`, `scripts/media/snippet.ts`, `tests/media-snippet.mac.test.ts`
  - **Size:** M

- [x] **MP-6: Covers, on the Mac**
  - **Done 14 Nov 2026.** 9 tests in `tests/media-covers.mac.test.ts`, which ran on the Mac and passed, and 14 in `tests/media-png.test.ts`, which run anywhere. All 582 pass, none skipped. `npm run ci` passes, with lint clean.
    - **Alpha is flattened in Node,** in the new `scripts/media/png.ts`, because `sips` has no flatten. Its JavaScript canvas was tried first and shifts colours: pure (200, 50, 30) came back as (184, 63, 43). Instead, `sips` writes an sRGB PNG, Node composites it onto black and writes a plain RGB PNG, and that drops every source chunk, EXIF and GPS included. The background is black, `--dg-black`. None of the five current covers has any transparent pixel, which settles the spec's open check, but `add-song` reports the count.
    - **AVIF colour is tagged "unspecified":** `sips` writes primaries 2 and transfer 2 whatever the input, even with an sRGB profile embedded. Browsers draw that as sRGB, and `sips` reports the files as sRGB IEC61966-2.1, which the test checks. Patching the bytes wasn't worth the risk.
    - **`sips` adds a small Exif item** to the smaller AVIFs, holding only the colour space and pixel size. The test allows only those tags and never a GPS pointer, and checks the parser does find GPS when it's there.
    - **WebP quality is 75**, cwebp's default, because the spec only fixes AVIF's. `--cover-quality` sets AVIF.
    - **The five real covers built in 0.9–2.0 s each:**

      | Cover | 192 | 384 | 768 | 1080 | WebP 1080 |
      |---|---|---|---|---|---|
      | Vapor_City | 3.7 | 9.4 | 23.9 | 39.2 KB | 63.9 KB |
      | Bring That Change | 5.2 | 13.7 | 30.8 | 47.0 KB | 64.7 KB |
      | KaiZen, cropped to 1457 | 5.3 | 15.1 | 42.6 | 73.3 KB | 118.4 KB |
      | Forever | 8.1 | 20.8 | 50.9 | 83.3 KB | 117.4 KB |
      | Can't You See | 5.2 | 11.7 | 42.9 | 128.7 KB | 194.2 KB |

      Can't You See's 1080 is close to the spec's 133 KB estimate at quality 50.
    - **Looked at by eye** (a 360 px JPEG of each 1080 AVIF; Quick Look wasn't used):
      - **KaiZen:** the crop loses nothing visible.
      - **Bring That Change:** the SVG's 1600² frame cuts the sign's last letters. That's the SVG's own clip, which is why I-6 asks for the original art.
  - `scripts/media/covers.ts` checks the source is square and at least 1080 px with `sips` (`--crop` centre-crops), writes a full-size sRGB PNG with alpha flattened, then AVIF at 192, 384, 768 and 1080 through `sips` (quality 50, or `--cover-quality`) and WebP through `cwebp`, and hashes the eight files. It checks `cwebp` exists first, and stops with `brew install webp` if it doesn't.
  - **Acceptance,** on a generated 1200² test pattern (Mac only):
    - eight square files at the four widths, sRGB, with no EXIF or GPS
    - byte-identical on a second run
    - a 1200 × 1180 source is refused without `--crop` and accepted with it, and a 1000² source is refused
  - **Verify:** `npm test` on the Mac. Also one real cover, Vapor_City's PNG, staged and opened in Quick Look, with the sizes against the spec's table at quality 50
  - **Depends on:** MP-2
  - **Files:** `scripts/media/covers.ts`, `tests/media-covers.mac.test.ts`
  - **Size:** M

- [x] **MP-7: Arguments and the catalogue merge**
  - **Done 14 Nov 2026.** 27 tests in `tests/media-args-merge.test.ts`, plus one more in `tests/catalogue.test.ts`. All 610 pass. `npm run ci` passes.
    - **Two checks before any work:** `planMerge()` runs before anything is built and catches every clash that needs the catalogue. `parseAddSongArgs()` catches everything that doesn't. `applyMerge()` runs the plan again after the build, so the two can't drift.
    - **Spec contradiction resolved: a one-track EP.** The spec's commands add an EP's tracks one run at a time, but its validation said an EP has two or more tracks, so the first run could never write a valid `songs.json`.
      - **The fix:** `parseCatalogue()` takes `allowShortReleases`, which only `add-song` passes.
      - **The site stays strict:** an unfinished EP fails `next build` until its second track joins.
      - **Recorded in the spec:** the Validation section now says so.
    - **`--kind` stays unset unless given,** so `--replace` keeps a remix a remix. A new track defaults to `original`.
    - **Release-level flags on an existing release are refused:** `--date`, `--type`, `--release-title` and `--release-id` only set up a new release, so on an existing one they say "edit songs.json to change it" rather than being ignored. `--cover` on an existing release needs `--replace`.
    - **Shared rules:** `isRealDate()` and `linkProblem()` are now exported from `src/catalogue/validate.ts`, so the flags and the catalogue use one set of rules. A bad link is refused as, for example, `--spotify: music.apple.com isn't a spotify host`.
    - **Links:** each one sets or replaces its platform and keeps the others, written in the fixed platform order.
  - `scripts/media/args.ts` parses every flag in the spec's table, refusing unknown flags and missing required ones before any work. `merge.ts` adds the result to a catalogue:
    - a new single
    - a new EP or album
    - joining an existing release with `--release`
    - `--replace`
    - `--lead`
    - `--featured`, which clears any other flag

    It keeps the releases newest first and returns the new `songs.json` text (2-space indent, trailing newline).
  - **Acceptance:**
    - each merge case gives the expected catalogue, and the result passes `parseCatalogue()`
    - an existing id without `--replace`, `--release` with an unknown id, a missing `--date` or `--cover` for a new release, and a link on the wrong host are each refused with what to fix
    - the same merge twice gives byte-identical text
  - **Verify:** `npm test`
  - **Depends on:** MP-1, MP-2
  - **Files:** `scripts/media/args.ts`, `scripts/media/merge.ts`, `tests/media-args-merge.test.ts`
  - **Size:** M

- [x] **MP-8: `add-song --dry-run`, end to end**
  - **Done 14 Nov 2026.** 15 tests in `tests/media-add-song.test.ts`. Of those, 14 run anywhere with fake tools, and 1 is a real dry run that ran on the Mac. All 625 pass, and `npm run ci` passes with lint clean.
    - **Tools are passed in:** `runAddSong(argv, deps)` takes its tools as arguments, so the fakes check that every bad flag, missing file, catalogue clash and missing `--dry-run` stops it with exit code 1 before anything is built or staged. A failing build step leaves `songs.json` alone. The script's own entry is also spawned with `--bogus` and exits 1.
    - **A real `npm run add-song -- … --dry-run` in the repo** used MP-5's 40 s test master and Vapor_City's real cover:
      - it staged the `.m4a` and 8 covers under `.media/` in 1.8 s
      - it printed the loudness (−9.60 LUFS, −5.40 dBTP, −4.40 dB applied) and the `songs.json` diff, with the `si` parameter stripped from the link
      - `songs.json`'s SHA-1 was the same before and after
      - the snippet key matched MP-5's trial of the same master, `05247a88`, so the result is the same through both code paths
      - the test files were removed from `.media/` afterwards
    - **Refused as expected:**
      - the old 15 s `ukg_333/audio.m4a` as a master ("15.04 s short. The whole master is shorter than 30 s")
      - a run without `--dry-run` ("come with MP-9")
    - **Not played:** `afplay` wasn't run, so no audio played on Reno's Mac. Listening is Checkpoint 10.
    - **Added:** `scripts/media/diff.ts`, a small line diff for the report.
  - `scripts/add-song.ts` wires MP-5 to MP-7 into one run that stages every file under `.media/<key>`. It prints the keys, sizes, the snippet's measured loudness, true peak and applied gain, and the `songs.json` diff, then stops. The upload step is MP-9's. Also adds the `add-song` script to `package.json` and `.media/` to `.gitignore`.
  - **Acceptance:**
    - a dry run on the generated tone and test pattern stages one `.m4a` and eight covers, and leaves `songs.json` byte-identical
    - a bad argument or input stops it before anything is built, with exit code 1
    - a real run without `--dry-run` refuses, saying uploads come with MP-9
  - **Verify:** `npm test`, then a real dry run on the Mac with `afplay` on the staged snippet
  - **Depends on:** MP-5, MP-6, MP-7
  - **Files:** `scripts/add-song.ts`, `package.json`, `.gitignore`, `tests/media-add-song.test.ts`
  - **Size:** M

### Checkpoint 10: Reno hears a dry run
- [x] Reno runs `npm run add-song -- --dry-run` on one real master and its cover (I-1), and listens with `afplay`
- [x] The covers look right at every width in Quick Look
- [x] The fade lengths and cover quality hold, or change in the spec before Phase 11
  - **Done 17 Nov 2026.**
    - **The dry run:**
      - **Source:** Bring That Change's mastered WAV (`~/Music/FINISHED GATSBY SONGS/bring that change/`, 5:32, 24-bit, 48 kHz), cut from 3:56, with its original 1600² PNG cover in place of the repo's SVG.
      - **Snippet:** 168 kbps and 30.000 s.
      - **Loudness:** the cut measured −10.0 LUFS at +0.89 dBTP, so −4.0 dB was applied. Decoded back it's −14.1 LUFS.
      - **Cover:** the 1080 AVIF is 45.5 KB.
      - **Date:** `2023-09-19` is a placeholder from the file's date. The real date is I-3.
    - **Reno's verdict:** the cut, level and covers were right. He changed the fade-in from 0.15 s to **2 s**, which is now the default in `scripts/media/fade.ts` and the spec's Snippet table and open question 1.
    - **The 2 s version, measured in 100 ms windows:** −63 dBFS at 0.1 s, −41 at 0.5 s, −28 at 1 s and −21 at 1.5 s, against about −22.5 after the fade. It's staged as `snippets/bring-that-change.8923339a.m4a`.
    - **Corrected:** I'd called the cut-off sign text ("HLOKOMEL…") an SVG clip. The original PNG is framed the same way, so that's the artwork as designed.

---

## Phase 11: media-pipeline, live

- [x] **MP-9: Upload, verify, write, and `check-media`** 🔒 *(first real upload)*
  - **Done 17 Nov 2026.** 14 tests in `tests/media-upload.test.ts` run against a fake in-memory bucket, and all 639 pass. `npm run ci` passes. The code is commit `b45366d`.
    - **Failure tests:** a missing Wrangler login, an upload failing on the fifth file, a key that answers 404, a wrong size and a wrong cache-control each exit 1 and leave `songs.json` byte-identical. A login failure stops before anything is built.
    - **Dry runs:** the MP-8 tests now pass a bucket that fails if touched, which proves a dry run never reaches R2.
    - **The first real upload:** Bring That Change, with Reno's OK, as a single with release date 2023-09-19:
      - cut from 3:56 of the mastered WAV, with the 2 s fade-in, at −10.0 LUFS less 4.0 dB
      - covers from the original 1600² PNG
      - 9 files uploaded, checked and written in 24 s, with the same keys as the dry run: `snippets/bring-that-change.8923339a.m4a` and `covers/bring-that-change.4e00da2f.*`
    - **Checks after the upload:**
      - `npm run check-media` showed 9 of 9 keys live
      - `scripts/check-edge.sh media snippets/bring-that-change.8923339a.m4a` passed all 10 checks: 200, a cache HIT, immutable, `audio/mp4`, 206 on a range, CORS both ways, HSTS, an https redirect, and r2.dev off
    - **Links:** the four from the old site, cleaned. YouTube is a `www.youtube.com` video, not a YouTube Music link, which I-4 still needs.
  - `scripts/media/upload.ts` checks `npx wrangler whoami`, runs `wrangler r2 object put` per file with its `Content-Type` and immutable `Cache-Control`, and sends a `HEAD` per key to `media.thesamegatsby.com`, expecting `200`, the type, the cache-control and the staged size. `add-song` runs build → upload → verify → write, and writes `songs.json` only when every check passes. `scripts/check-media.ts` HEADs every key in the catalogue, and `npm run check-media` runs it.
  - **Acceptance:**
    - with fake uploaders and checkers that fail at each step, `songs.json` stays byte-identical, and the exit code is 1
    - the first real run, one release with Reno's OK, uploads every file and passes its checks. `check-media` passes, and `scripts/check-edge.sh media <its snippet key>` passes
  - **Verify:** `npm test`, the real run, `npm run check-media`, `scripts/check-edge.sh media <key>`
  - **Depends on:** MP-8, CF-3
  - **Files:** `scripts/media/upload.ts`, `scripts/add-song.ts`, `scripts/check-media.ts`, `package.json`, `tests/media-upload.test.ts`, and `src/catalogue/songs.json` from the run
  - **Size:** M

- [x] **MP-10: Re-cut the five releases** 🔒 👤
  - **Done 17 Nov 2026.** Reno heard all six snippets on a local review page (`.media/review.html`, served from `.claude/launch.json`'s `media-review`) and approved the batch: "Upload all four".
    - **Uploaded, with every key the same as its dry run:**
      - **Can't You See EP:** Can't You See, which created the EP, then UKG 333, which joined it.
      - **Forever, KaiZen and Vapor_City:** with KaiZen cropped to 1457².
      - **Bring That Change:** its links were replaced by hand with the release links.
      - **In total:** 37 new files.
    - **Checks after the upload:**
      - `npm run check-media` showed 46 of 46 keys live
      - `scripts/check-edge.sh media` passed on `welcome-to-vapor-city.a8e7310c` and `ukg-333.1cec8625`
      - `songs.json` passes strict validation, with the EP at two tracks
      - all 639 tests pass, and `npm run ci` passes
    - **Loudness after the match:** four snippets sit at −14 LUFS. Vapor_City is 1.3 LU under, because its peaks capped the raise. Forever is 1.1 LU under, because its master peaks at +0.7 dBTP, so it was turned down further.
    - **Report wording fixed:** a shortfall now reads "raising it further would push its peaks past −1 dBTP" or "it was turned down further to keep its peaks under −1 dBTP", whichever applies.
    - **Still open:** the missing links below. They're hand edits to `songs.json` when Reno sends them, followed by `npm test`.
  - The five releases and six tracks from the spec's table, with Reno's inputs I-1 to I-6. Each one goes through `--dry-run` first, and Reno listens to every snippet and checks every cover. The uploads go in batches he approves.
  - **Acceptance:**
    - `songs.json` holds every release, track, date and platform link Reno has given, and passes validation
    - `npm run check-media` passes on every key
    - Reno has heard every snippet
  - **Verify:** `npm test`, `npm run check-media`, and Reno listening
  - **Depends on:** MP-9, and Reno's inputs I-1 to I-6
  - **Files:** `src/catalogue/songs.json`
  - **Size:** S of code. Most of the time goes on Reno's inputs and listening
  - **Inputs collected 17 Nov 2026:**
    - **Masters and covers (I-1, I-6):** all in `~/Music/FINISHED GATSBY SONGS/`.
      - **Can't You See EP:** `Can't you see.wav` and `UKG 333.wav`, with `Cant you see.png` at 2048².
      - **KaiZen:** `give me that kaizen original mix/give me that kaizen original mix.wav` only, with `Kaizen final.png` at 1469 × 1457, so `--crop`.
      - **Vapor_City:** `Vapor City Final.wav`, with `Vapor City Cover High Res.png` at 2560².
      - **Forever:** `You who could be Forever.wav`, with its cover at 2500².
    - **Start times (I-2):**
      - Bring That Change 3:56
      - Can't You See 5:00
      - UKG 333 0:24
      - KaiZen 2:00
      - Vapor_City 2:22
      - Forever 1:00
    - **Dates (I-3),** where Apple, Spotify and Deezer agree:
      - Vapor_City 2025-10-11
      - KaiZen 2025-03-20
      - Forever 2024-06-06
      - Can't You See EP 2024-02-21
      - Bring That Change 2023-09-19
    - **KaiZen (I-5):** a single of the original mix. Its links go to each platform's two-mix release.
    - **Links (I-4):** each points to the release on that platform. Every one returned 200 on 17 Nov. Bring That Change's entry still holds the old track and video links, and gets these by hand.
      - Spotify and Apple Music (US store), all five
      - YouTube Music album playlists, read from each "Provided to YouTube" video, all five
      - SoundCloud, all five
      - Bandcamp: KaiZen, Forever, Can't You See and Bring That Change
      - Deezer: Vapor_City, KaiZen and Forever
    - **Missing links, which Reno will provide later:**
      - [ ] Amazon Music, for all five releases
      - [ ] Tidal, for all five releases
      - [ ] Bandcamp, for Welcome to Vapor_City (not found on thesamegatsby.bandcamp.com)
      - [ ] Deezer, for Can't You See EP and Bring That Change (not found on Deezer's catalogue)

- [x] **MP-11: Retire `songs/index.ts` and `public/music/`**
  - **Done 17 Nov 2026.** 2 tests in `tests/old-site-retired.test.ts`, and all 641 pass. `npm run ci` passes.
    - **`out/` went from 30,420 KB to 6,804 KB** (`du -sk`), 23.6 MB smaller and 11 fewer files. It's more than `public/music/`'s 21 MB on disk because `du` rounds each file to a block.
    - **The catalogue now goes through `next build`:** the `with { type: "json" }` import compiles, and `out/index.html` lists the five releases newest first, Welcome to Vapor_City to Bring That Change.
    - **The link-cleaning test keeps the old links inline** (`OLD_SITE_LINKS` in `tests/media-ids-keys.test.ts`), so MP-2's check still runs against the links as the old site stored them.
    - **Two `/music/` strings stay in `tests/catalogue.test.ts`:** one is a bad snippet key the validator must refuse, the other an Amazon URL path. Neither points at the folder. The new test checks `src/` and `scripts/`.
    - **The preview lists the releases:** after the push of `01d4d40`, the `redesign` preview's homepage lists all five, and `/music/vapor_city/audio.m4a` there returns 404.
  - The placeholder `src/app/page.tsx` lists the catalogue's releases from `src/catalogue`. Its comment, which still says production is served from `main`, is replaced. `songs/index.ts` and `public/music/` are deleted.
  - **Acceptance:**
    - nothing in `src/`, `scripts/` or `tests/` references `songs/` or `/music/`
    - `out/` is about 21 MB smaller, with the before and after recorded
    - `npm run ci` passes, and the `redesign` preview lists the releases after the push
  - **Verify:** `npm run ci`, `du -sh out` before and after, `grep -r "/music/"`
  - **Depends on:** MP-10
  - **Files:** `src/app/page.tsx`, `songs/index.ts`, `public/music/`
  - **Size:** S

### Checkpoint 11: media-pipeline complete
- [x] Every acceptance box in SPEC-media-pipeline.md is ticked, with its evidence
  - **Done 17 Nov 2026.** Each box, in the spec's order:
    - **The snippet:** `tests/media-snippet.mac.test.ts` checks every limit on a generated master, including each fade 6 ± 1 dB down at its half-way point. The six live snippets, decoded from `.media/snippets/` (each file's hash matches its key):

      | Snippet | kbps | First audio byte | First / last 1 ms, dBFS | LUFS | dBTP |
      |---|---|---|---|---|---|
      | Welcome to Vapor_City | 166.1 | 8,192 | −110.5 / −102.0 | −15.52 | −1.02 |
      | Give me that KaiZen | 158.2 | 8,192 | −103.6 / −106.8 | −14.15 | −1.04 |
      | You who could be Forever | 163.7 | 8,192 | −102.6 / −113.5 | −15.28 | −0.92 |
      | Can't You See | 163.7 | 8,192 | −103.4 / −101.0 | −14.22 | −3.36 |
      | UKG 333 | 161.2 | 8,192 | −123.0 / silent | −14.04 | −3.44 |
      | Bring That Change | 167.7 | 8,192 | −102.9 / −108.9 | −14.14 | −2.80 |

      All are AAC-LC and 30.000 s. Vapor_City and Forever sit 1.31 and 1.09 LU under by the shortfall `add-song` printed, and land within 0.5 of that. The fade's half-way point isn't measured on the music, because the level under the fade isn't steady enough to compare against.
    - **Two runs are identical:** the snippet and cover integration tests build twice and compare bytes. Every real upload also came out with the key its dry run gave.
    - **Covers:** all 40 staged files are square at their slot width (`sips`). The AVIFs are sRGB, and the test suite's own Exif and WebP chunk parsers find no GPS pointer and nothing beyond colour space and size in any of them. Refusals are covered in `tests/media-covers.mac.test.ts`: not square without `--crop`, under 1080 px, quality outside 0–100.
    - **Failures leave `songs.json` alone:** `tests/media-add-song.test.ts` (bad args, clashes, build failures) and `tests/media-upload.test.ts` (not logged in, a failed put, a 404, a wrong size, a wrong cache-control).
    - **Live:** `npm run check-media` passes 46 of 46 keys today. `scripts/check-edge.sh` passed its media checks on Bring That Change, Vapor_City and UKG 333 at MP-9 and MP-10.
    - **`songs.json`:** five releases and six tracks, all cut from the masters, passing strict validation in `tests/catalogue.test.ts`. The links Reno hasn't sent yet are listed under MP-10.
    - **Old site retired:** MP-11.
    - **Linux:** Workers Builds passed on `01d4d40` on 17 Nov, running all of `npm run ci` with the macOS-only tests skipped.
    - **CI:** `npm run ci` passes, and all 641 tests pass.
- [x] Next step: write `SPEC-audio-engine.md` for review. Written and approved on 17 Nov 2026

---

## Phase 12: audio-engine, playing

Spec: [SPEC-audio-engine.md](../SPEC-audio-engine.md). Every file under `src/audio/` is `.ts`, so the test runner can import it.

- [x] **AE-1: The state**
  - **Done 17 Nov 2026.** 31 tests in `tests/audio-state.test.ts`, and all 672 pass. `npm run ci` passes. Nothing imports it yet, so there's nothing to see in a browser until AE-5.
    - **Two event names the spec's table describes but doesn't name:** `interrupted`, for a pause the engine didn't ask for, and `timeout`, for 10 s in loading. AE-3 raises both.
    - **Every event that doesn't apply is tested against every state it skips**, and returns the same object, so AE-3's `getSnapshot` can hand React an unchanged value.
    - **To watch in AE-3:** as the spec writes it, `ended` counts only while playing. If the element ever ends while buffering (loading), the state waits for the 10 s timeout and shows a failed end. The fake element can't show whether real browsers do that, so `/bench` checks it in AE-5.
  - `src/audio/state.ts`: the `Playback` and `EngineEvent` types, and `next(state, event)`, as the spec's state table writes it.
  - **Acceptance:**
    - every row of the state table has a test, from each state it applies in
    - an event that doesn't apply leaves the state unchanged (the same object), for example `timeupdate` while `ended`
    - `elapsed` is held between 0 and the duration, and `ended` sets it to the duration
    - `stop()` while loading gives `null`, while playing gives `ended` with the bar open
    - an error, or the load timeout, gives `ended` with `failed: true`
  - **Verify:** `npm test`, `npm run typecheck`
  - **Depends on:** none
  - **Files:** `src/audio/state.ts`, `tests/audio-state.test.ts`
  - **Size:** S

- [x] **AE-2: Engine tracks from the catalogue**
  - **Done 17 Nov 2026.** 7 tests in `tests/audio-tracks.test.ts`, and all 679 pass. `npm run ci` passes. Nothing imports it yet, so there's nothing to see in a browser until AE-5.
    - **`EngineTrack` lives in `tracks.ts`, not `engine.ts`** as the spec's sketch has it, since this is where it's built. AE-3 re-exports it.
    - **Artwork is a plain `Artwork` type with `MediaImage`'s shape**, not the DOM type itself, so the tracks are plain data a server component can pass as props. A test round-trips them through JSON.
    - **The EP's album title is "Can't You See"**, the release's own title in `songs.json`, which has no "EP" in it.
    - **The artwork URLs are live:** they're three of the eight cover files per release that `check-media` passed at Checkpoint 11.
  - `src/audio/tracks.ts`: `tracksFrom(catalogue)` gives an `EngineTrack` per track: its id, `snippetUrl()`, title, the release title as the album, the cover's WebP at 192, 384 and 768 as Media Session artwork, and the catalogue's duration.
  - **Acceptance:**
    - the committed catalogue gives six tracks with unique ids, every URL on `https://media.thesamegatsby.com/`
    - UKG 333 takes the Can't You See EP's cover and title as its album
    - artwork lists three sizes, each with `sizes` and `type: "image/webp"`
  - **Verify:** `npm test`
  - **Depends on:** none
  - **Files:** `src/audio/tracks.ts`, `tests/audio-tracks.test.ts`
  - **Size:** S

- [x] **AE-3: The engine over one element**
  - **Done 17 Nov 2026.** 35 tests in `tests/audio-engine.test.ts`, against a fake element and fake timers, and all 714 pass. `npm run ci` passes. Three deliberate breaks each failed the tests: dropping the end-of-file pause guard, the generation check, and the pause on timeout. Nothing imports it yet, so there's nothing to see in a browser until AE-5.
    - **How stale events are handled, which is simpler than the spec's sketch:**
      - **Queued element events:** by the HTML spec's load algorithm, an element drops a replaced file's queued events itself when its source changes, so the engine doesn't filter them.
      - **Settled `play()` promises:** a generation counter, bumped by every play, replay and stop, means a `play()` promise that settles after a later tap is ignored, whatever it rejects with. A current `play()` rejecting with anything but `AbortError` fails the snippet (for example `NotAllowedError`).
      - **The engine's own pauses** land on a state where `interrupted` changes nothing (loading, ended or null), so no counter is needed.
      - `/bench` checks the load-algorithm behaviour on real browsers in AE-5.
    - **A real element fires `pause` just before `ended`.** The engine ignores a pause while `ended` is true. Without that, every snippet would end as a stop at about 29.9 s rather than at 30. The fake runs out the way a real element does, with a last `timeupdate` just short of the end.
    - **The load timeout pauses the element**, so a file that turns up after 10 s can't sound under an ended bar.
    - **`warm()` only acts on a fresh element** (no tap yet and no source), so it never undoes an `intent()`.
    - **`replay()` after a failure calls `load()`**, so the file is fetched again rather than replaying a broken one.
    - **The browser environment is resolved on first use**, so importing the module never touches `window`. AE-4's test checks it in Node.
  - `src/audio/engine.ts`: `createAudioEngine(tracks, env)` makes one element on first use and turns its events (`playing`, `waiting`, `timeupdate`, `ended`, `pause`, `error`) into AE-1's events. Also `play`, `stop`, `replay`, `close`, `intent`, `warm`, `subscribe` and `getSnapshot`. No Media Session yet.
  - **Acceptance**, against a fake element:
    - `play()` sets `src` and calls the element's `play()` before it returns, with nothing awaited
    - events from an earlier `play()` are dropped, so fast taps across six tracks end on the last one, and a superseded `play()` rejecting with `AbortError` is ignored
    - a `pause` the engine didn't ask for ends the snippet. Its own `stop()` doesn't count twice
    - 10 s in `loading` gives `failed`, on a fake clock
    - `intent()` sets `preload="auto"` and the source only while nothing is loading or playing. `warm()` sets `preload="metadata"` under the same rule
    - `play()` on an unknown id throws, naming it
    - `subscribe` listeners run once per change, and `getSnapshot` returns the same object until something changes
  - **Verify:** `npm test`
  - **Depends on:** AE-1, AE-2
  - **Files:** `src/audio/engine.ts`, `tests/audio-engine.test.ts`
  - **Size:** M

- [x] **AE-4: The hook and the public index**
  - **Done 17 Nov 2026.** 4 tests in `tests/audio-index.test.ts`, and all 718 pass. `npm run ci` passes.
    - **The hook is checked through React's own server renderer** (`react-dom/server`, already installed with Next), which renders `null` and needs the server snapshot to exist at all.
    - **Node has no `window` or `Audio`, and the first test asserts that**, so the import and default-engine checks would catch any browser access at import.
    - **`next build` doesn't compile `src/audio/` yet,** because nothing in the app imports it. `npm run typecheck` does cover it. The build first compiles it in AE-5.
  - `src/audio/use-audio-engine.ts`: `useAudioEngine(engine)` through `useSyncExternalStore`, with `null` as the server snapshot. `src/audio/index.ts` exports the engine, the hook, `tracksFrom` and the types.
  - **Acceptance:**
    - importing `src/audio/index.ts` in Node, with no `window` or `document`, doesn't throw and makes no element
    - the server snapshot is `null`
    - `npm run build` passes
  - **Verify:** `npm test`, `npm run ci`
  - **Depends on:** AE-3
  - **Files:** `src/audio/use-audio-engine.ts`, `src/audio/index.ts`, `tests/audio-index.test.ts`
  - **Size:** S

- [x] **AE-5: `/bench`, and the first numbers on the preview** 🔒 *(push)*
  - **Done 17 Nov 2026.** 8 tests in `tests/audio-view.test.ts`, and all 726 pass. `npm run ci` passes. The code is commit `8d1feea`, pushed with Reno's OK, and Workers Builds passed on it.
    - **Tap to `playing` on the preview,** under "Fast 4G" with a 4× CPU slowdown, through the Chrome DevTools MCP in Brave (Chromium 156). Every snippet was a cache `HIT` at Cloudflare's Johannesburg edge first. Each run had a fresh isolated browser context, so no browser cache and no connection carried over. Each tap was a `pointerdown`, 100 ms, then the click the time is taken from:

      | Case | Track | Runs, ms | Median | Worst |
      |---|---|---|---|---|
      | Warmed lead, tapped at 5.1–5.2 s | Welcome to Vapor_City | 182, 14, 19, 10, 16 | **16** | 182 |
      | Another track, `intent()` on `pointerdown`, tapped at 5.1–5.2 s | Give me that KaiZen | 112, 113, 113, 114, 112 | **113** | 114 |
      | Tapped after a long idle | You who could be Forever | 151, 144, 162, 134, 130 | **144** | 162 |

    - **The long-idle taps landed 58–188 s after load, not 30 s**, because each run's script waited on the one before. That's a stricter case than the spec's, since the connection sat idle longer.
    - **The 182 ms lead run was the first of the session.** The other four warmed runs were 10–19 ms. It's likely a cold DNS lookup on the Mac, which isolated contexts share, but that's a guess.
    - **Two more warmed lead taps at 12 s and 28 s took 17 and 20 ms.** They're not in the table.
    - **The engine adds 1,266 B minified and gzipped** (`src/audio/` without `tracks.ts`, which runs on the server, bundled with esbuild). `/bench`'s whole chunk, page included, is 2,730 B gzipped. `/` loads neither: its chunks don't contain the engine.
    - **Checked locally in the browser pane, muted:** tap, Stop, Replay, Close and fast tapping across all six moved through the states as the spec writes them, with no console errors. A snippet left to run ended at 30.00 s and read played, so the real element's pause before `ended` is handled. The AE-1 worry (an `ended` while buffering) didn't show.
    - **The preconnect has no `crossorigin` in the built HTML**, and the warm-up's request shows in the resource timing.
    - **`rowState()` and `barState()` in `src/audio/view.ts` are the spec's mapping table,** so `site` can reuse them.
  - `src/app/bench/page.tsx`, a server component with `robots: noindex`, builds the tracks with `tracksFrom(catalogue)` and passes them to a client component. That component lists the six tracks as plain buttons, wired to the engine as the spec's mapping table says, with the hero's lead track warmed after load, and `intent()` on `pointerdown` and focus. It shows the engine's state and the time from each tap to `playing`. It mutes by default, with an unmute checkbox. The head carries the media preconnect, with no `crossorigin`.
  - **Acceptance:**
    - in the browser pane, locally, muted: tap, stop, replay, close and fast tapping move through the states as the spec writes them, with no console errors
    - `/` doesn't load `/bench`'s or the engine's code
    - on the preview, after a push with Reno's OK, under "Fast 4G" and 4× CPU with each snippet a cache `HIT`: five taps for each of the spec's three cases, median and worst recorded here
    - the JS `/bench` loads for `src/audio/` is measured, minified and gzipped
  - **Verify:** `npm run ci`, the browser pane, the Chrome DevTools MCP against the preview
  - **Depends on:** AE-4
  - **Files:** `src/app/bench/page.tsx`, `src/app/bench/Bench.tsx`, `src/app/bench/bench.module.css`
  - **Size:** M

### Checkpoint 12: the first numbers
- [x] The three tap-to-`playing` cases are recorded under AE-5
- [x] Any case over 300 ms has a fix Reno has agreed to, written into the spec before Phase 13. None was over: the worst single run was 182 ms

## Phase 13: audio-engine, the lock screen and done

- [x] **AE-6: Media Session**
  - **Done 17 Nov 2026.** 12 tests in `tests/audio-media-session.test.ts`, against a fake session, and all 738 pass. `npm run ci` passes. Two deliberate breaks each failed them: dropping the `null` seek and skip handlers, and dropping the guard around a refused action.
    - **In the browser pane on `/bench`, muted:** a tap on UKG 333 set the title, "Déjà Gatsby", the album "Can't You See" and the EP's cover at 192, 384 and 768 (WebP), with the state `playing`. Stop turned it to `paused`. The lock screen's own buttons can't be pressed from the page, so they're tested against the fake, and Reno's iPhone checks them in AE-8. Chrome's media hub wasn't looked at.
    - **Beyond the spec's list, the engine sets `playbackState`:** `playing` while loading or playing, `paused` once ended (so the lock screen's play replays), and `none` with the metadata cleared when a load is cancelled.
    - **The actions are bound on the first tap,** not when the page loads, so the lock screen's buttons only appear for a page that has played something.
    - **The engine's client code is now 1,708 B** minified and gzipped, up from 1,266, against the 3 KB limit. `/` still loads none of it.
    - **The fake element moved to `tests/support/fake-audio.ts`**, shared by the engine and session tests. The test glob only picks up `*.test.ts`, so it doesn't run on its own.
  - `src/audio/media-session.ts`, called from the engine where `navigator.mediaSession` exists. On each `play()` it sets the metadata (title, "Déjà Gatsby", album, artwork), the `play`, `pause` and `stop` handlers, `null` for the seek and skip actions, and the position state.
  - **Acceptance**, against a fake `mediaSession`:
    - each `play()` sets the track's metadata, and position state with the catalogue's duration
    - `pause` and `stop` stop, and `play` replays
    - `seekto`, `seekbackward`, `seekforward`, `previoustrack` and `nexttrack` are set to `null`
    - with no `mediaSession`, nothing throws. A handler the browser refuses (it throws on an unknown action) is skipped, not fatal
  - **Verify:** `npm test`, then `/bench` in Chrome's media controls
  - **Depends on:** AE-5
  - **Files:** `src/audio/media-session.ts`, `src/audio/engine.ts`, `tests/audio-media-session.test.ts`
  - **Size:** S

- [x] **AE-7: Remove Howler**
  - **Done 17 Nov 2026.** 2 tests in `tests/removed-libraries.test.ts`, and all 740 pass. `npm run ci` passes. `npm uninstall howler @types/howler` took 17 lines out of `package.json` and the lockfile, and `npm ls howler @types/howler` is empty.
    - **The test covers every library SPEC.md's assumption 3 removed** (Chakra, Emotion, Framer Motion, Howler, react-icons), in `package.json` and the lockfile's root, so none can come back unnoticed.
    - **Flagged, not fixed:** `npm audit` reports 7 moderate vulnerabilities in `@typescript-eslint/*`, which eslint-config-next brings in. They're dev-only and unrelated to this task.
  - Remove `howler` and `@types/howler` from `package.json` and the lockfile, and SPEC-design-system.md's note that Howler stays until `audio-engine` replaces it.
  - **Acceptance:**
    - nothing in the repo imports Howler, and `npm ls howler` finds nothing
    - `npm run ci` passes
  - **Verify:** `npm run ci`, `grep -ri howler src scripts tests`
  - **Depends on:** none
  - **Files:** `package.json`, `package-lock.json`, `SPEC-design-system.md`
  - **Size:** XS

- [ ] **AE-8: Final numbers, and Reno's iPhone** 🔒 👤
  - **Measured 18 Nov 2026; open for the deployed warm-up change and Reno's iPhone.**
    - **Method:** headless Brave through CDP at 390 × 844, 3x, Fast 4G and 4× CPU, muted, with real pointer events, and **a fresh browser process per run**, so no DNS, connection or cache carries over. This is colder than AE-5's runs, which shared one browser. Every snippet was a cache `HIT`.

      | Case | Preview at `ed32600`, ms | Median | Worst | Local build with the warm-up change, live media, ms | Median | Worst |
      |---|---|---|---|---|---|---|
      | Warmed lead, tapped at 5 s | 173, 161, 260, 163, 184 | **173** | 260 | 65, 63, 70, 78, 161 | **70** | 161 |
      | KaiZen, `intent()` on `pointerdown`, at 5 s | 285, 264, 262, 264, 266 | **264** | 285 | 265, 285, 271, 287, 276 | **276** | 287 |
      | Forever, tapped at 30 s | 290, 381, 300, 281, 287 | **290** | 381 | 393, 276, 275, 306, 281 | **281** | 393 |

    - **Every median is under 300 ms, but the 30 s case is close, and single runs reached 381 and 393 ms.**
    - **One unexplained miss:** in an earlier batch of five 30 s runs started together in one browser, one tap recorded no `playing` within 15 s. It didn't recur in 30 sequential runs.
    - **Failure paths on the preview:** a blocked file and an offline tap reached the ended bar in 0.1 s, and a stalled connection in 10.1 s.
    - **The engine's client code is 1,752 B** minified and gzipped, against the 3 KB limit.
    - **Re-measured on the preview at `5288d6d`, with the warm-up change, the same way:**

      | Case | Runs, ms | Median | Worst |
      |---|---|---|---|
      | Warmed lead, at 5 s | 125, 76, 69, 78, 82 | **78** | 125 |
      | KaiZen, `intent()` on `pointerdown`, at 5 s | 282, 290, 272, 310, 291 | **290** | 310 |
      | Forever, at 30 s | 281, 279, 278, 306, 292 | **281** | 306 |

      Every median is under 300 ms, so the spec's criterion is ticked. The last two cases have little margin. **What's left of AE-8 is Reno's iPhone.**
  - Push with Reno's OK. Re-measure the three cases on the preview, on the homepage now that SITE-5 has deleted `/bench`, with a timing script the DevTools MCP injects, and the JS size. Reno opens the homepage on the preview on his iPhone, unmutes, and checks the spec's phone list.
  - **Acceptance:**
    - every case's median is under 300 ms, or Checkpoint 12's agreed fix is in and its numbers are recorded
    - `src/audio/` adds under 3 KB, minified and gzipped
    - on Reno's iPhone: sound on the first tap with the silent switch on; the lock screen shows the title, Déjà Gatsby and the cover, with no skip or seek; its pause stops the snippet; a call ends it
  - **Verify:** the Chrome DevTools MCP against the preview, Reno's iPhone
  - **Depends on:** AE-6, AE-7
  - **Files:** this file, for the numbers
  - **Size:** S

### Checkpoint 13: audio-engine complete
- [ ] Every success criterion in SPEC-audio-engine.md is ticked, with its evidence
- [x] Next step: write `SPEC-site.md` for review. Written 17 Nov 2026, and built in its own session at Reno's request (Phase 14)

---

## Phase 14: site

Spec: [SPEC-site.md](../SPEC-site.md). Built in its own session at Reno's request, without a spec review stop, so its **(new)** decisions wait for his review after he tests.

- [x] **SITE-1: The catalogue as view props, and the image loader**
  - **Done 17 Nov 2026.** 27 tests in `tests/site-releases.test.ts`, `tests/image-loader.test.ts` and `tests/site-tokens.test.ts`, and all 767 pass. `npm run ci` passes.
    - **The mapping passes only the view fields** (a test checks the keys), so no snippet key, date or byte count reaches the client's props.
    - **The hero pick reads the dates**, not the list order, so a reordered `songs.json` can't move it. A featured release wins. An empty catalogue throws.
    - **A cover with no 768 px WebP fails the build**, naming the release, rather than showing a broken image.
    - **The loader only rewrites `https://media.thesamegatsby.com/covers/<stem>.<width>.<webp|avif>`.** A lookalike host or any other media file passes through with `?w=`, like `/system`'s fixtures. Above 1080 it gives the 1080.
    - **`tokenValue()` takes each token's first value**, the phone one, ignores comments, and throws naming the token on an unknown name, a broken link or a loop.
    - **`/system` still loads every image:** in the browser pane, all 102 `<img>`s there (fixture covers, the wordmark and stars) loaded with none broken, and no console errors. Their `srcset`s now carry `?w=`.
  - `src/app/home/releases.ts`: catalogue releases as `design-system` `Release`s (cover at 1080 WebP, changed from 768 in SITE-3, snippet durations, links), the hero pick, and the socials. `src/app/image-loader.ts`, wired in `next.config.ts`, and `src/app/tokens.ts`, which reads a token's value from `tokens.css` at build.
  - **Acceptance:** the five releases map with real cover URLs and 30 s tracks; the hero is the featured release or else the newest; the loader picks 192/384/768/1080 and passes other URLs through with `?w=`; a token reads through `var()` chains to its value
  - **Verify:** `npm test`, `npm run ci`, `/system` still loads its fixture covers
  - **Size:** S

- [x] **SITE-2: `onIntent` on the play controls**
  - **Done 17 Nov 2026.** `npm run ci` passes, all 767 tests. No new tests: the change is in `.tsx`, which the runner can't import, and it holds no logic beyond passing the id. SITE-3 checks in the browser that each control raises its own track's id.
    - **Differs from the spec: `Button` gains `onIntent` too**, since the hero's main button is a `Button`. `TrackRow` and `Button` take `onIntent()` with no argument, like their `onToggle` and `onClick`, because neither knows a track id; `ReleaseRow`, `ReleaseHero` and `HeroTracklist` pass the id. SPEC-site.md is updated to say so.
    - **The EP or album row raises nothing:** it opens the tracks, it doesn't play.
    - **`/system` is unchanged:** it passes no `onIntent`, so React attaches no handler. In the browser pane it rendered its 212 buttons, a focus and a `pointerdown` on a play control did nothing, and there were no console errors.
  - `TrackRow`, `ReleaseRow` and `ReleaseHero` raise an optional `onIntent(trackId)` on `pointerdown` and focus of each play control.
  - **Acceptance:** optional, so `/system` is unchanged; each play control raises it with its own track id
  - **Verify:** `npm run ci`, `/system` in the browser pane
  - **Size:** S

- [x] **SITE-3: The homepage**
  - **Done 17 Nov 2026.** 11 tests in `tests/site-playing.test.ts`, and all 778 pass. `npm run ci` passes.
    - **In the browser pane, muted** (every `play()` was checked to run on a muted element): the hero's main button, each single's row, both of the EP's tracks, the bar's Stop, Replay and Close, and fast tapping across all six ended on Bring That Change. A stream link in the bar, with its navigation cancelled, turned a playing snippet into the ended bar. The hero's button read "Stop snippet", pressed, while its lead played, and went back when UKG 333 started.
    - **Intent:** a `pointerdown` on each of the six play controls in the discography set the element's source to that control's own track, and so did a `pointerdown` on the hero's main button and a `focusin` on a row. The pane's document never had focus, so `element.focus()` fired no event there; SITE-6 checks focus with the keyboard.
    - **The warm-up** fetched Welcome to Vapor_City's snippet after load, before any tap, and the head has `<link rel="preconnect" href="https://media.thesamegatsby.com">`, with no `crossorigin`.
    - **Layout:** at 360 px the hero and footer sit 20 px in and the discography 10 px, with no horizontal scroll. At 1280 px the header, hero, discography and footer are all 1120 px wide from x = 80, the discography is 64 px under the hero and the footer 72 px under the discography. At 768 the filter shows All 5, Singles 4 and EPs 1, and each filter lists the right rows.
    - **Covers:** at 360 px (2x) the hero loaded the 1080 and the rows the 192. At 768 and 1280 px (1x) the hero loaded the 768 and the rows the 192.
    - **Two changes to the spec, made in it:**
      - **The cover handed to the components is the 1080 WebP, not the 768.** With the 768, the hero asks the loader for 768 and gets its own `src` back, and `next/image` warns in dev that the loader ignores width. Which file loads is unchanged: the loader picks it.
      - **`experimental.cssChunking: { type: "graph", requestCost: 4000 }` in `next.config.ts`.** Once `/` used the same components as `/system`, Turbopack's default chunking merged `/system`'s own CSS (`system.module.css`, 10 KB) into the chunk `/` loads. With `graph` at a 4 KB request cost, `/` loads three CSS files and none holds a `/system` rule; at the default 20 KB it merged everything into one 33 KB file. Grepping the 11 files `out/index.html` loads finds no `/system` or `/bench` code.
    - **Differs from the canvas:** the footer's wordmark from 768 px is 36 px, `display-l`'s value there (G1 set it for the header and footer), where `HomeDesktop.dc.html` draws 28 px. The "©" year is the build's.
    - **The discography is 36 px under the hero on a phone**, as the spec and `Main.dc.html` give it, not the 48 px `/system`'s sticky-stack frame uses.
  - `src/app/page.tsx` (server: data, preconnect, year) and `src/app/home/Home.tsx` (client: engine, filter, open releases, the bar, warm-up, intent, stop on external links), with `home.module.css` and the footer.
  - **Acceptance:** SPEC-site.md's layout at 360, 768 and 1280 px; every play control works through the engine; a stream link stops the snippet; no console errors
  - **Verify:** `npm run ci`, the browser pane, muted
  - **Size:** M

- [x] **SITE-4: Metadata, the share image and the icons**
  - **Done 17 Nov 2026.** 3 tests added (`tests/site-marks.test.ts`, `tests/site-headers.test.ts`, and `icon.svg` in `tests/sparkle-star.test.ts`), plus `favicon.ico` in `tests/old-site-retired.test.ts`. Each failed first, and all 780 pass. `npm run ci` passes, and the build lists `/apple-icon`, `/icon.svg` and `/opengraph-image` as static.
    - **`out/index.html`'s head** has the title, the description, `theme-color` `#07080D` (read from `--dg-bg`), the canonical `https://www.thesamegatsby.com`, Open Graph `website` with the image at 1200 × 630 and its alt, a `summary_large_image` card, `<link rel="icon">` to `/icon.svg` and `<link rel="apple-touch-icon">` at 180 × 180.
    - **Opened from `out/`:** `opengraph-image` is a 1200 × 630 PNG (66 KB), the wordmark 880 px wide with the sparkle at its top right, on a radial from `--dg-surface` (the night sky) to `--dg-bg`. `apple-icon` is a 180 × 180 PNG, a 112 px star on `--dg-bg`. `icon.svg` is `sparkle-star.svg`, byte for byte, which a test holds.
    - **Found and fixed: the two PNGs had no Content-Type.** `next/og` writes them as `out/opengraph-image` and `out/apple-icon`, with no extension, and `wrangler dev` served them with no type under `_headers`' `nosniff`, which crawlers and iOS can refuse. `public/_headers` now names both `image/png`, `wrangler dev` sends it, and `tests/site-headers.test.ts` holds it. SPEC-site.md and SPEC-cloudflare-infra.md's `_headers` table say so.
    - **The image routes say `dynamic = "force-static"`:** `output: export` refuses to build them otherwise.
    - **The marks go into `next/og` as SVG data URIs** (`src/app/marks.ts`), so no font is loaded; colours come from `token()`, so no hex is in TSX.
    - **`/` still loads no `/system` code:** its 3 CSS and 8 JS files hold none of `stackHero`, `framePage`, `FIXTURE`, `system-fixtures` or `/bench`; `/system`'s own CSS file is loaded only by `/system`.
  - `layout.tsx`'s metadata and viewport, `opengraph-image.tsx`, `icon.svg`, `apple-icon.tsx`. Delete `public/favicon.ico`.
  - **Acceptance:** `out/` has the share image (1200 × 630), the icons and the tags; no hex in TSX
  - **Verify:** `npm run ci`, opening the files from `out/`
  - **Size:** S

- [x] **SITE-5: Retire `/bench` and the old site's images**
  - **Done 17 Nov 2026.** 1 test added to `tests/old-site-retired.test.ts`, which failed before the deletion, and all 777 pass. `npm run ci` passes.
    - **`out/` went from 6,988 KB to 2,576 KB** (`du -sk`), and has no `bench` route, `background.webp` or `profile_pic.jpg`. The build lists `/`, `/_not-found` and `/system`.
    - **`/bench`'s `summarise()` test went with it**, from `tests/audio-view.test.ts`, which keeps its `rowState()` and `barState()` tests. `src/audio/view.ts` stays.
    - **`/` still loads three CSS files with no `/system` rule** after the deletion.
    - **`favicon.ico` goes in SITE-4,** with the icons that replace it, so the test checks it there.
  - Delete `src/app/bench/`, `public/background.webp` and `public/profile_pic.jpg`. `src/audio/view.ts` stays, since the homepage uses it.
  - **Acceptance:** `out/` has none of them; `npm run ci` passes
  - **Size:** XS

- [x] **SITE-6: The whole site, tested in dev**
  - **Tested 17 Nov 2026, and finished on the preview on 18 Nov.** Six of SPEC-site.md's seven success criteria are ticked with their evidence. The performance one stays open (below). 4 tests added, each failing first, and all 784 pass. `npm run ci` passes.
    - **Browser pane, muted** (`HTMLMediaElement.prototype.play` wrapped before any key press; every `play()` ran on a muted element):
      - **Keyboard only, at 360, 768 and 1280 px:** Tab reaches every control in order (header socials, hero button, stream links, More, filter, each row, footer links, the bar), each with the 2 px `--dg-focus` ring. Enter and Space play a row, Space on the bar's button stops and replays the right track, Enter on Close closes the bar, Enter on a stream link stops the snippet (navigation cancelled). The filter opens with Down, picks EPs with Down and Enter, and returns focus to its trigger; the EP opens with Enter and UKG 333 plays with Space.
      - **The bar stays up after a full 30 s:** Welcome to Vapor_City, left to run, read END 00:30 / 00:30 with Replay and Close.
      - **No console errors** at any width, on `/` or `/system`, and none in the dev server's log. `/system` still loads all 102 images.
    - **Reduced motion,** in Brave through the DevTools MCP: no CSS or Web Animation runs at load or while a snippet plays.
    - **Three faults found and fixed:**
      - **Focus hid under the bar.** With the bar up, Tab put the footer's Instagram link at y 640 to 684, wholly under the bar (top 586): SITE-3 never gave the root the `scroll-padding-top` and `-bottom` SPEC-design-system.md asks of `site`. `home.module.css` now sets both on `html:has(.page)`, so `/system`'s page keeps its own. Every page control then landed clear of the bar and the stack at all three widths. `tests/sticky-stack.test.ts` holds it.
      - **The footer's email drew the browser's ring,** not `--dg-focus`. It now draws the components' rule.
      - **Every phone loaded the hero's 1080.** With only `width`, `next/image` wrote "768 1x, 1080 2x", so a 1.75x or 2x phone took the 1080 for a 372 px box the 768 fills, and first load at Lighthouse's 1.75x was 363 kB. `ReleaseHero`'s cover now sets `sizes` (`(min-width: 768px) 480px, calc(100vw - 40px)`), and `images.imageSizes`/`deviceSizes` are the four built widths, so each `w` descriptor is the file's real width. **Decision 1 changed:** SPEC-site.md's Covers section first, then the code. `tests/release-hero.test.ts` and `tests/image-loader.test.ts` hold it. `/system`'s heroes take the same `sizes`.
    - **First load,** against `wrangler dev` on :8788 (another session's Python media server holds :8787), cold, in a fresh isolated Brave context at 412 × 823, 1.75x, Slow 4G, 4x CPU, before any tap: **site files 223.0 kB** (HTML, 3 CSS, 8 JS, 4 fonts, the icon, compressed) and **covers 99.5 kB** (the hero's 768 and five 192s): **322.6 kB, 315.0 KiB.** Under emulation Brave's preload scanner also fetched the 1080 (103 kB), because it read the real window, not the emulated one: three test pages showed it with a fixed `372px` too, and an un-emulated window fetched the hero once. A real phone doesn't do that, so the count leaves it out.
    - **Lighthouse performance: estimated 95, not run.** The MCP's Lighthouse leaves out performance, as DS-25 found. From the same trace: FCP 1,435 ms, Speed Index about 1,660 ms (from the trace's screenshots), LCP 2,910 ms (the hero, slowed by the stray 1080 sharing the link), TBT 73 ms, CLS 0. Lighthouse's v12 mobile curves and weights give 95, or 85 if Speed Index scored nothing. DevTools throttling isn't Lighthouse's simulated throttling, so this is an estimate.
    - **`out/`:** `opengraph-image` (1200 × 630 PNG), `apple-icon` (180 × 180 PNG), `icon.svg`, and the tags in SITE-4's note; no `bench`, `background.webp`, `profile_pic.jpg` or `favicon.ico` anywhere. `/` loads 3 CSS and 8 JS files, none with `/system` or `/bench` code.
  - **Left for Reno:**
    - **The performance criterion: passed on the preview at `5288d6d`, 18 Nov.** Lighthouse 13.5, run from the copy already in the npx cache: **a median of 91 from five runs** (93, 87, 89, 91, 91), up from 86 to 88, and 94 under real network throttling. LCP's median is 3.3 s. Accessibility and best practices are 100. Two of the five default runs were under 90, so the score sits close to the line. First load is **333 kB** on phones, a 768 px 2x tablet and a 1x desktop. **A 2x desktop is 374 kB.**
    - **Phone hero capped at the 768, Reno's call on 18 Nov.** `ReleaseHero` now uses a `<picture>`, and `phoneCover()` keeps the 1080 out of the phone `srcset` and `src`. 6 tests added, and all 790 pass. `npm run ci` passes. In headless Brave, cold, against `wrangler dev`, before any tap: **323 kB** (site 223.4, covers 99.6) at 390 and 430 px 3x, 412 px 2.625x and 1.75x, and 360 px 2x, with no 1080 fetched. A 1x desktop also loads 323 kB. **A 2x desktop and a 768 px 2x tablet load the 1080: 364 kB.** The tablet's cover is only 332 px wide there, so its `sizes="480px"` overstates the box. `/system`'s 12 heroes load and fill their frames.
    - **Not settled:** the DevTools MCP's phone emulation still fetched the 1080 alongside the 768 at 3x. The direct headless run didn't, and the cause isn't established. Neither is a real phone, and **Safari wasn't tested**: AE-8's iPhone check covers it.
    - **Close and focus: fixed 18 Nov.** By keyboard, focus returns to the row that played, with its ring. By pointer, focus and scroll stay put. `focusAfterClose()` is tested, and both paths were run in headless Brave.
    - **Tablet cover: fixed 18 Nov.** `sizes` now says `min(44vw, 480px)`, so a 768 px 2x tablet takes the 768: 323 kB, down from 364.
    - **Hero cover priority: added 18 Nov**, as `fetchPriority="high"` through a `priority` prop only the homepage sets. **Inlined CSS was tried and rejected:** first paint went from 1.50 s to 0.84 s, but LCP went from 1.74 s to 2.72 s.
    - **The warm-up now stops at the file's index** (18 Nov). On the deployed site it reads 68 kB unthrottled, 36 kB on Fast 4G and 250 kB under Slow 4G emulation, down from 129, 99 and 318. That's still above the 8 to 16 kB the spec first estimated, so Reno should decide whether it stays. A Lighthouse reading of 634 kB was its reporting of the file's full length: that request read 33 kB.
  - The browser checks, first-load size and Lighthouse from SPEC-site.md's testing strategy.
  - **Acceptance:** every success criterion in SPEC-site.md is ticked with its evidence
  - **Size:** M

### Checkpoint 14: Reno tests the site in dev
- [ ] Reno runs `npm run dev` and tries the whole page, then accepts or changes SPEC-site.md's **(new)** decisions
- [ ] AE-8, on the homepage, after a push he asks for
- [ ] **Reno must test on his iPhone** at `https://preview-thesamegatsby.renodavids8.workers.dev`: tap a track and hear it, then lock the phone and check the title, cover, play and pause on the lock screen. A desktop browser doesn't count, because Safari on iOS was never tested

---

## Phase 15: release-kit

Spec: [SPEC-release-kit.md](../SPEC-release-kit.md). Built on 18 Nov 2026 at Reno's request to finish everything possible, so its artwork composition, marked **(new)**, waits for his review.

- [x] **RK-1: The kit's data, layout and page**
  - **Done 18 Nov 2026.** 22 tests in `tests/release-kit.test.ts`, and all 822 pass. `npm run ci` passes.
    - **In headless Brave against the built site:** all six tracks exported a post at 1080 × 1350 and a story at 1080 × 1920. The Download button saved `deja-gatsby-welcome-to-vapor-city-story.png`. No console errors.
    - **A picked file:** a 320 × 200 JPEG replaced the cover, centre-cropped, with the under-1080 note. "Use the release cover" restored the exact earlier image. A text file was refused. The page sent no non-GET request.
    - **`/` loads none of it:** no file `/` loads contains the kit's code.
    - **The module is `artwork.ts`, not `layout.ts`:** Next treats any `layout.ts` in a route folder as that route's layout.
    - **Not tested:** Safari, or posting the PNGs to Instagram or TikTok.

### Checkpoint 15: Reno reviews the kit
- [ ] Reno tries `/kit` and accepts or changes the artwork's composition

---

## Phase 16: claude-design-system

Spec: [SPEC-claude-design-system.md](../SPEC-claude-design-system.md).

- [x] **CDS-1: The Design System's files**
  - **Done 18 Nov 2026.** `npm run export-design-system` writes `.design-system/project/`, which git ignores. 10 tests in `tests/design-system-export.test.ts`, and all 832 pass. `npm run ci` passes. The cover was rendered and looks right.
    - **Left out:** Aero's font file, until its licence is confirmed, and six `color-mix()` colours the artifact's format refuses.
- [ ] **CDS-2: Publish it** 🔒 👤
  - Needs Reno's OK. Making a post in Aero also needs the licence and the font file.

---

## Phase 17: black and white

Spec: [SPEC-design-system.md](../SPEC-design-system.md) › Colour modes. Reno's call, 13 Dec 2026, replacing SPEC.md's assumption 2.

- [x] **BW-1: Black and white, with a dark and a light mode**
  - **Done 13 Dec 2026, on `draft/black-white`; Reno approved it in the browser pane.** Every UI colour is black, white or a neutral grey; covers keep their colour. A header toggle switches modes, the first visit follows the device, and the choice is saved. A lit row inverts. `/kit` is always dark. The Design System export ships both modes.
    - **Tests:** 898 pass. Every contrast pair is checked in both modes, plus the inverse pairs and outline at 3:1. New `tests/theme-toggle.test.ts` runs the head script against a stand-in page. `npm run ci` passes.
    - **Checked in the browser pane:** light at 360 px with the toggle at 44 × 44 and no sideways scroll; `/kit` dark with light saved; `/system` with both modes' values and no console errors; the grid at 4.8 s at 1280 px.
    - **Not checked:** Reno's iPhone, Safari, and the white favicon star on a light browser tab bar.
- [x] **BW-2: The backdrop grid drifts 25% faster**: 4 s, or 4.8 s from 768 px

---

## Deferred until `site` is built

- [ ] **CF-5: Launch**, as phase 4 of the infra spec: add the `www` route, fast-forward `redesign` → `preview` → `main`, add the apex placeholder and the Redirect Rule, then run `scripts/check-edge.sh site`
  - **Decided 13 Dec 2026 (Reno):** launch now. Only `www` gets a domain. DEV and UAT are the laptop, and iPhone checks use `preview-thesamegatsby.renodavids8.workers.dev`. Aero launches unpaid as his accepted risk. The Amazon stand-in stays until a release has an Amazon link. The 18 Nov plan for `preview.thesamegatsby.com` behind Cloudflare Access was dropped before anything was deployed.
  - **Checked 13 Dec 2026:** `npm run dev` played Welcome to Vapor_City from `media.thesamegatsby.com` with a clean console. The `preview` branch is pushed, and `preview-thesamegatsby.renodavids8.workers.dev` played the same snippet in the browser pane, and Reno confirmed the link works.
  - **Open: Reno must test on his iPhone** (Checkpoint 14), on the preview link, before `main` is pushed.
- [ ] **Pay for Aero** 👤: USD 25 to the author, ask about web use, save the reply as `src/design-system/fonts/aero-licence.md`, then close SPEC.md's open question 1
