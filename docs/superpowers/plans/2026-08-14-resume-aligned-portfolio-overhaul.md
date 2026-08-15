# Resume-Aligned Portfolio Overhaul Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn Jonathan's static portfolio into a concise, recruiter-first case-study site whose facts, project hierarchy, authentic media, and downloadable resume match Resume 17.

**Architecture:** Preserve the four existing static routes, shared stylesheet, and progressive JavaScript. Lock the factual and structural requirements in Node tests before changing production files, then add authentic media, rebuild each page against stable section IDs, and verify the result in a real browser across themes and viewport sizes.

**Tech Stack:** Semantic HTML5, modern CSS, vanilla JavaScript, Node.js built-in test runner, WebP, ImageMagick, Poppler, Playwright/Chromium, GitHub Pages.

## Global Constraints

- Resume 17 at `/Users/jonat/Downloads/Jonathan Thomas - Comprehensive Resume (17).pdf` is the source of truth.
- Keep `/index.html`, `/about.html`, `/resume/`, and `/contact.html` and preserve the existing primary navigation labels.
- Keep the framework-free static architecture, relative links, and compatibility with GitHub Pages and JavaScript-disabled browsing.
- Keep Stanford cardinal as the only accent, cool neutral light and dark themes, eight-pixel radii, and Avenir-based system typography.
- Use the stable IDs `#alpha-work`, `#mcat-mastery`, `#diagnostic-distractor-slm`, `#logic-locker`, `#independent-projects`, `#campus-experience`, and `#personal-coda`.
- Alpha work is MCAT Mastery, Diagnostic Distractor SLM, and Logic Locker, in that order.
- Independent work is Design Your Wellness and Foosball Robot, in that order.
- Label the MCAT comparison as a modeled estimate: approximately 200 hours to the platform's mastery threshold, about 38 percent below the 325-plus-hour provider benchmark.
- Do not use `1.6x`, imply that the MCAT estimate is an observed user result, invent adoption or impact, or restore unsupported science-fair awards.
- Use authentic public or repository media only. Never expose private health, student, patient, account, or authentication data.
- Use no visible em-dash or en-dash characters.
- Preserve skip links, semantic landmarks, heading order, visible focus, Escape-to-close navigation, reduced motion, and progressive enhancement.
- Add no framework, package manager, backend, CMS, analytics, contact form, runtime dependency, route, or deployment workflow.
- Do not push or deploy. Local commits are review checkpoints only.

---

### Task 1: Replace Stale Tests With Resume 17 Content Contracts

**Files:**
- Modify: `tests/site.test.mjs:1-348`

**Interfaces:**
- Consumes: the four preserved page paths and the Resume 17 SHA-256 digest.
- Produces: stable section, copy, media, PDF, metadata, accessibility, and link contracts for every later task.

- [ ] **Step 1: Add binary hashing and a section extraction helper**

Add the import and helper below beside the existing imports and constants:

```js
import { createHash } from "node:crypto";

const resume17Sha256 = "a041d8b2d1d8d63c9f3cf7f17d8c26313ec635ae7120774370de0b2bc05e6339";
const region = (html, startId, endId) => {
  const start = html.indexOf(`id="${startId}"`);
  const end = endId ? html.indexOf(`id="${endId}"`, start) : html.length;
  assert.ok(start > -1, `missing #${startId}`);
  assert.ok(end > start, `#${endId} must follow #${startId}`);
  return html.slice(start, end);
};
```

- [ ] **Step 2: Replace the obsolete homepage grouping tests**

Replace the tests that expect `#internship-work`, `#earlier-builds`, Design Your Wellness under Alpha, Logic Locker under earlier builds, `1.6x`, the achievements section, and generic artwork with these contracts:

```js
test("homepage hero uses the approved recruiter-first positioning", async () => {
  const html = await read("index.html");
  assert.match(html, /I build adaptive learning products\./);
  assert.match(html, /Stanford CS student working across full-stack systems, applied machine learning, and interactive education\./);
  assert.match(html, /href="#alpha-work">View Alpha work<\/a>/);
  assert.match(html, /href="assets\/Jonathan_Thomas_Resume\.pdf"[^>]*>Resume PDF<\/a>/);
  assert.doesNotMatch(html, /hero-systems\.webp/);
});

test("homepage Alpha section has approved context and project order", async () => {
  const html = await read("index.html");
  const alpha = region(html, "alpha-work", "independent-projects");
  assert.match(alpha, /Artificial Intelligence Engineering Intern/);
  assert.match(alpha, /Summer 2026/);
  assert.match(alpha, /Selective eight-week program for Stanford, MIT, and UT Austin students building education products with AI\./);
  const names = ["MCAT Mastery", "Diagnostic Distractor SLM", "Logic Locker"];
  const positions = names.map((name) => alpha.indexOf(name));
  assert.ok(positions.every((position) => position > -1));
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
  assert.doesNotMatch(alpha, /Design Your Wellness|Foosball Robot/);
});

test("homepage Alpha projects expose verified ownership and evidence", async () => {
  const html = await read("index.html");
  const mcat = region(html, "mcat-mastery", "diagnostic-distractor-slm");
  for (const fact of [/led a three-person team/i, /serverless AWS/i, /Bayesian engine/i, /modeled/i, /approximately 200-hour/i, /mastery threshold/i, /38%/i, /estimated/i, /325\+ hour/i]) assert.match(mcat, fact);

  const diagnostic = region(html, "diagnostic-distractor-slm", "logic-locker");
  for (const fact of [/independently developed/i, /Qwen3-4B/i, /QLoRA/i, /Unsloth/i, /0%/i, /60\.4%/i, /frozen 140-question holdout/i, /v7\.1 adapter/i, /Unity/i]) assert.match(diagnostic, fact);

  const logic = region(html, "logic-locker", "independent-projects");
  for (const fact of [/independently designed and built/i, /React/i, /TypeScript/i, /Three\.js/i, /seven hand-authored sectors/i, /retrieval practice/i, /skill interleaving/i, /spaced audits/i, /prerequisite rerouting/i, /OpenAI/i, /Firebase/i, /2-6 players/i]) assert.match(logic, fact);
});

test("homepage presents the correct independent projects", async () => {
  const html = await read("index.html");
  const projects = region(html, "independent-projects", "campus-experience");
  assert.ok(projects.indexOf("Design Your Wellness") < projects.indexOf("Foosball Robot"));
  for (const fact of [/independently designed, built, and launched/i, /Life Design Wellness/i, /App Store/i, /seven/i]) assert.match(projects, fact);
  for (const fact of [/autonomous Raspberry Pi/i, /camera/i, /tracked the ball/i, /actuated motors/i, /human-versus-computer/i]) assert.match(projects, fact);
  assert.doesNotMatch(projects, /Logic Locker/);
});

test("homepage keeps campus experience concise and removes duplicate proof", async () => {
  const html = await read("index.html");
  const experience = region(html, "campus-experience", "personal-coda");
  for (const fact of [/Stanford Computer Forum/i, /Student Ambassador/i, /2025-present/i, /nearly 30 recruiting events/i, /Stanford Student Robotics/i, /Combat Robotics/i, /Spring 2026/i]) assert.match(experience, fact);
  assert.doesNotMatch(experience, /Alpha AI Engineering/);
  assert.doesNotMatch(html, /achievements-section|A few things I'm proud of|science-fair awards|science-fair recognition/i);
  const coda = region(html, "personal-coda");
  for (const fact of [/building/i, /soccer/i, /learning with other people/i, /Email Jonathan/i]) assert.match(coda, fact);
});
```

- [ ] **Step 3: Replace the obsolete web-resume tests**

Use these contracts for hierarchy, grouping, verified facts, skills, and the primary action:

```js
test("web resume mirrors Resume 17 hierarchy and grouping", async () => {
  const html = await read("resume/index.html");
  const ids = ["education", "experience", "projects", "activities", "additional", "skills"];
  const positions = ids.map((id) => html.indexOf(`id="${id}"`));
  assert.ok(positions.every((position) => position > -1));
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);

  const alpha = region(html, "alpha-experience", "forum-experience");
  for (const name of ["MCAT Mastery", "Diagnostic Distractor SLM", "Logic Locker"]) assert.match(alpha, new RegExp(name));
  assert.doesNotMatch(alpha, /Design Your Wellness|Foosball Robot/);

  const projects = region(html, "projects", "activities");
  assert.match(projects, /Design Your Wellness/);
  assert.match(projects, /Foosball Robot/);
  assert.doesNotMatch(projects, /Logic Locker/);

  const activities = region(html, "activities", "additional");
  for (const name of ["Stanford Student Robotics", "49ers STEM Leadership Institute", "Greene Scholars Program"]) assert.match(activities, new RegExp(name));
});

test("web resume exposes verified current facts", async () => {
  const html = await read("resume/index.html");
  for (const fact of [
    /led a three-person team/i,
    /approximately 200-hour/i,
    /38%/i,
    /frozen 140-question holdout/i,
    /60\.4%/i,
    /seven hand-authored sectors/i,
    /OpenAI personalization/i,
    /Firebase multiplayer/i,
    /nearly 30 recruiting events/i,
    /camera feed/i,
    /actuated motors/i,
    /U\.S\. Soccer Federation/i,
    /Certified Soccer Referee/i,
    /2022-present/i,
    /Frameworks<\/h3><p>[^<]*Three\.js/,
    /Cloud\/Data<\/h3><p>[^<]*Firebase/,
    /Download resume PDF/,
  ]) assert.match(html, fact);
});

test("site rejects stale MCAT and unsupported claims", async () => {
  for (const page of ["index.html", "resume/index.html"]) {
    const html = await read(page);
    assert.doesNotMatch(html, /1\.6x/i);
    assert.doesNotMatch(html, /science-fair (?:awards|recognition)/i);
  }
});
```

- [ ] **Step 4: Add authentic-media, destination-label, supporting-page, metadata, and PDF tests**

```js
test("authentic project media replaces generic artwork", async () => {
  const expected = [
    "assets/images/mcat-mastery.webp",
    "assets/images/wayline-route-trial.webp",
    "assets/images/logic-locker.webp",
    "assets/images/design-your-wellness.webp",
  ];
  for (const file of expected) await access(path.join(root, file));

  const home = await read("index.html");
  for (const file of expected) {
    const name = path.basename(file);
    const tag = home.match(new RegExp(`<img\\b[^>]*${name.replace(".", "\\.")}[^>]*>`))?.[0];
    assert.ok(tag, `${name} must be used on the homepage`);
    assert.match(tag, /alt="[^"]+"/);
    assert.match(tag, /width="\d+"/);
    assert.match(tag, /height="\d+"/);
  }
  assert.doesNotMatch(home, /hero-systems\.webp|project-(?:distractor|logic-locker|foosball)\.webp/);
  assert.doesNotMatch(await read("about.html"), /about-building\.webp/);
});

test("project links use destination-specific labels", async () => {
  const html = await read("index.html");
  for (const label of [
    "Diagnostic Distractor SLM code",
    "Qwen3-4B v7.1 adapter",
    "Logic Locker code",
    "Design Your Wellness on the App Store",
    "Foosball Robot code",
  ]) assert.match(html, new RegExp(`>${label}<`));
  assert.doesNotMatch(html, />View (?:repository|model)</);
});

test("About and Contact use distinct concise intents", async () => {
  const about = await read("about.html");
  for (const fact of [/making things/i, /coding/i, /creative outlet/i, /STEM communities/i, /soccer/i, />View my work</, />Email Jonathan</]) assert.match(about, fact);
  assert.doesNotMatch(about, /about-building\.webp|interest-list/);

  const contact = await read("contact.html");
  for (const fact of [/mailto:j2ampn@stanford\.edu/, />GitHub</, />LinkedIn</, />Resume PDF</]) assert.match(contact, fact);
  assert.doesNotMatch(contact, /<form\b|available for|open to work/i);
});

test("homepage metadata reflects current positioning", async () => {
  const html = await read("index.html");
  const description = html.match(/<meta name="description" content="([^"]+)">/)?.[1] ?? "";
  for (const phrase of ["adaptive learning", "applied AI", "full-stack", "shipped products"]) assert.match(description, new RegExp(phrase, "i"));
  const preview = await readFile(path.join(root, "assets/images/social-preview.png"));
  assert.notEqual(createHash("sha256").update(preview).digest("hex"), "9749dd7bc1193b58eef879a8332a4136da2873913547fb05da855f157e3b9b7d");
  assert.match(html, /<meta property="og:image:alt" content="Jonathan Thomas\. I build adaptive learning products\./);
});

test("bundled PDF is Resume 17", async () => {
  const bytes = await readFile(path.join(root, "assets/Jonathan_Thomas_Resume.pdf"));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), resume17Sha256);
});
```

- [ ] **Step 5: Preserve platform tests and remove obsolete selector assertions**

Keep the tests for primary navigation, metadata presence, skip links, canonical URLs, JSON-LD, local link resolution, `noopener`, sitemap/robots, prohibited dash characters, responsive/reduced-motion CSS, IntersectionObserver, `aria-expanded`, and no global scroll listener. Remove checks for `.hero-art`, `.project-evidence-image`, `.about-visual`, `#internship-work`, `#earlier-builds`, `.achievement-list`, `.interest-list`, and the old decorative images.

- [ ] **Step 6: Run the full suite and verify the new contracts fail for the intended reasons**

Run:

```bash
node --test tests/site.test.mjs
```

Expected: exit 1. The preservation tests remain green, while the new hero, grouping, facts, PDF hash, media, link-label, About, and metadata tests fail against the current site.

- [ ] **Step 7: Commit the red contracts**

```bash
git add tests/site.test.mjs
git commit -m "test: lock portfolio to resume 17 facts"
```

---

### Task 2: Acquire and Optimize Authentic Project Media

**Files:**
- Create: `assets/images/mcat-mastery.webp`
- Create: `assets/images/logic-locker.webp`
- Create: `assets/images/design-your-wellness.webp`
- Preserve: `assets/images/wayline-route-trial.webp`

**Interfaces:**
- Consumes: public/repository screenshots with no private data.
- Produces: four explicit-dimension WebP assets consumed by `index.html` and `assets/styles.css`.

- [ ] **Step 1: Create a temporary asset workspace outside the deployed site**

```bash
mkdir -p /Users/jonat/Documents/Codex/2026-08-14/this/work/portfolio-media
```

- [ ] **Step 2: Convert the verified MCAT screenshot**

```bash
cwebp -quiet -q 82 -m 6 \
  /Users/jonat/Documents/Codex/2026-08-14/this/work/github-audit/mcat-prep/tests/browser/evidence/v3-les-130923/happy-start-desktop.png \
  -o assets/images/mcat-mastery.webp
```

- [ ] **Step 3: Download and convert the public App Store dashboard screenshot**

```bash
curl -fsSL \
  'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f6/90/48/f690488d-9d82-3a42-d7b0-c786238b0f56/01-today-dashboard.png/1290x2796bb.png' \
  -o /Users/jonat/Documents/Codex/2026-08-14/this/work/portfolio-media/design-your-wellness.png
cwebp -quiet -q 84 -m 6 -resize 720 0 \
  /Users/jonat/Documents/Codex/2026-08-14/this/work/portfolio-media/design-your-wellness.png \
  -o assets/images/design-your-wellness.webp
```

- [ ] **Step 4: Capture the public Logic Locker landing state and convert it**

Run the application without Firebase credentials and mount its real `WorldPage` in a temporary Vite harness wrapped by `BrowserRouter`, `RunProvider`, and `InventoryProvider`. Capture only the generated demo state at 1440 by 900; do not create an account, connect Firebase, or commit the harness:

Create temporary `/Users/jonat/Documents/Codex/2026-08-14/this/work/github-audit/logic-locker-learning/portfolio-capture.html`:

```html
<!doctype html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Logic Locker capture</title></head>
<body><div id="root"></div><script type="module" src="/src/portfolio-capture.tsx"></script></body>
</html>
```

Create temporary `/Users/jonat/Documents/Codex/2026-08-14/this/work/github-audit/logic-locker-learning/src/portfolio-capture.tsx`:

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './styles/global.css'
import './styles/animations.css'
import './styles/game.css'
import './styles/lockdown-theme.css'
import './styles/game3d.css'
import { AuthProvider } from './context/AuthContext'
import { RunProvider } from './game3d/state/RunContext'
import { InventoryProvider } from './game3d/state/InventoryContext'
import WorldPage from './pages/WorldPage'

sessionStorage.setItem('ll-mission-intro-seen', '1')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <RunProvider>
          <InventoryProvider><WorldPage /></InventoryProvider>
        </RunProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
```

```bash
npm ci --prefix /Users/jonat/Documents/Codex/2026-08-14/this/work/github-audit/logic-locker-learning
npm --prefix /Users/jonat/Documents/Codex/2026-08-14/this/work/github-audit/logic-locker-learning run dev -- --host 127.0.0.1
```

Use Playwright to open `/portfolio-capture.html`, wait for `canvas`, set a 1440 by 900 viewport, and save `/Users/jonat/Documents/Codex/2026-08-14/this/work/portfolio-media/logic-locker.png`:

```bash
/Users/jonat/Documents/Codex/2026-08-14/this/work/.venv-webtest/bin/python - <<'PY'
from playwright.sync_api import sync_playwright

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
    page.goto("http://127.0.0.1:5173/portfolio-capture.html", wait_until="networkidle")
    page.wait_for_selector("canvas")
    page.wait_for_timeout(2500)
    page.screenshot(path="/Users/jonat/Documents/Codex/2026-08-14/this/work/portfolio-media/logic-locker.png")
    browser.close()
PY
```

Remove the two temporary harness files with `apply_patch` after capture, then convert the screenshot:

```bash
cwebp -quiet -q 82 -m 6 \
  /Users/jonat/Documents/Codex/2026-08-14/this/work/portfolio-media/logic-locker.png \
  -o assets/images/logic-locker.webp
```

- [ ] **Step 5: Inspect all four images and record their real dimensions**

```bash
magick identify \
  assets/images/mcat-mastery.webp \
  assets/images/wayline-route-trial.webp \
  assets/images/logic-locker.webp \
  assets/images/design-your-wellness.webp
```

Expected: MCAT is 1440 by 1000, Diagnostic is 1600 by 900, Logic Locker is 1440 by 900, and Design Your Wellness is 720 by 1558. Inspect every source at original detail and confirm there are no names, email addresses, account identifiers, patient details, student records, or authenticated controls before committing it.

- [ ] **Step 6: Run the focused asset contract**

```bash
node --test --test-name-pattern="authentic project media" tests/site.test.mjs
```

Expected: file-existence assertions pass; HTML-use assertions remain red until Task 3.

- [ ] **Step 7: Commit the authentic media**

```bash
git add assets/images/mcat-mastery.webp assets/images/logic-locker.webp assets/images/design-your-wellness.webp
git commit -m "feat: add authentic portfolio media"
```

---

### Task 3: Rebuild the Homepage Around Alpha Work

**Files:**
- Modify: `index.html:6-258`

**Interfaces:**
- Consumes: stable IDs from Task 1 and authentic media from Task 2.
- Produces: the final homepage hierarchy and locked class names consumed by Task 6 CSS.

- [ ] **Step 1: Update positioning metadata and structured data without changing the canonical URL**

Use this description consistently for `description`, `og:description`, and `twitter:description`:

```html
Stanford CS student Jonathan Thomas builds shipped adaptive learning products across full-stack systems, applied AI, and interactive education.
```

Keep the canonical URL, Person JSON-LD identity, Stanford affiliation, GitHub, and LinkedIn unchanged.

- [ ] **Step 2: Replace the hero with the approved four-element stack and authentic montage**

Use this structure with explicit source dimensions:

```html
<section class="container hero" aria-labelledby="hero-title">
  <div class="hero-copy" data-reveal>
    <p class="hero-kicker">Jonathan Thomas / Stanford Computer Science</p>
    <h1 id="hero-title">I build adaptive learning products.</h1>
    <p class="hero-summary">Stanford CS student working across full-stack systems, applied machine learning, and interactive education.</p>
    <div class="actions">
      <a class="button button-primary" href="#alpha-work">View Alpha work</a>
      <a class="button button-secondary" href="assets/Jonathan_Thomas_Resume.pdf" target="_blank" rel="noopener">Resume PDF</a>
    </div>
  </div>
  <div class="hero-media" aria-label="Selected learning products" data-reveal>
    <figure class="hero-media-item hero-media-item-primary">
      <img src="assets/images/mcat-mastery.webp" width="1440" height="1000" fetchpriority="high" alt="MCAT Mastery starting-check screen with curriculum navigation and a multiple-choice vector question">
    </figure>
    <figure class="hero-media-item hero-media-item-secondary">
      <img src="assets/images/wayline-route-trial.webp" width="1600" height="900" alt="Wayline Route Trial math learning game">
    </figure>
  </div>
</section>
```

- [ ] **Step 3: Build `#alpha-work` with three distinct compositions**

The section header must state:

```html
<section class="section alpha-section" id="alpha-work" aria-labelledby="alpha-title">
  <div class="container">
    <header class="alpha-intro" data-reveal>
      <div>
        <p class="section-kicker">Alpha AI Engineering / Summer 2026</p>
        <h2 id="alpha-title">Artificial Intelligence Engineering Intern</h2>
      </div>
      <p>Selective eight-week program for Stanford, MIT, and UT Austin students building education products with AI.</p>
    </header>
```

Within it, create these articles in order:

```html
<article class="internship-project internship-project--lead" id="mcat-mastery" data-reveal>
  <div class="project-media"><img src="assets/images/mcat-mastery.webp" width="1440" height="1000" loading="lazy" alt="MCAT Mastery starting-check screen with curriculum navigation and a multiple-choice vector question"></div>
  <div class="project-copy">
    <p class="project-meta">Team lead / 3-person team</p>
    <h3>MCAT Mastery</h3>
    <p>Led a three-person team to design, build, and launch an adaptive React and TypeScript MCAT platform on serverless AWS. A Bayesian engine rebuilds each student's daily plan from performance.</p>
    <p>The modeled approximately 200-hour path to the platform's mastery threshold is about 38% fewer estimated study hours than the 325+ hour benchmark from major prep providers.</p>
    <p class="tech-list">React / TypeScript / AWS Lambda / PostgreSQL</p>
    <a class="text-link" href="https://d240yranf1s25h.cloudfront.net/" target="_blank" rel="noopener">Open MCAT Mastery</a>
  </div>
</article>

<article class="internship-project internship-project--media-led" id="diagnostic-distractor-slm" data-reveal>
  <div class="project-media"><img src="assets/images/wayline-route-trial.webp" width="1600" height="900" loading="lazy" alt="Wayline Route Trial Unity prototype using misconception-linked math distractors"></div>
  <div class="project-copy">
    <p class="project-meta">Independent development / Model evaluation</p>
    <h3>Diagnostic Distractor SLM</h3>
    <p>Independently developed and evaluated Qwen3-4B with QLoRA and Unsloth to generate misconception-linked middle-school math distractors. Judged numeric consistency improved from approximately 0% to 60.4% on a frozen 140-question holdout.</p>
    <p>Published the v7.1 adapter on Hugging Face and integrated the verified workflow into an original Unity learning-game prototype.</p>
    <div class="project-actions"><a class="text-link" href="https://github.com/jsonjj/diagnostic-distractor-slm" target="_blank" rel="noopener">Diagnostic Distractor SLM code</a><a class="text-link" href="https://huggingface.co/j2ampn/qwen3-4b-distractor-lora-v7" target="_blank" rel="noopener">Qwen3-4B v7.1 adapter</a></div>
  </div>
</article>

<article class="internship-project internship-project--offset" id="logic-locker" data-reveal>
  <div class="project-copy">
    <p class="project-meta">Independent development / 7 sectors</p>
    <h3>Logic Locker</h3>
    <p>Independently designed and built a React, TypeScript, and Three.js 3D prison-break game that teaches middle-school deductive reasoning across seven hand-authored sectors.</p>
    <p>The adaptive mastery loop combines retrieval practice, skill interleaving, spaced audits, and prerequisite rerouting, with OpenAI personalization and Firebase multiplayer for 2-6 players.</p>
    <p class="tech-list">React / TypeScript / Three.js / Firebase</p>
    <a class="text-link" href="https://github.com/jsonjj/logic-locker-learning" target="_blank" rel="noopener">Logic Locker code</a>
  </div>
  <div class="project-media"><img src="assets/images/logic-locker.webp" width="1440" height="900" loading="lazy" alt="Logic Locker 3D prison hub with the player, sector doors, and mission controls"></div>
</article>
```

- [ ] **Step 4: Add the two independent projects**

Use an asymmetric two-item layout under `id="independent-projects"`. Design Your Wellness is the lead item with its App Store screenshot; Foosball is a compact text-led robotics item.

```html
<section class="section independent-section" id="independent-projects" aria-labelledby="independent-title">
  <div class="container">
    <div class="section-heading"><h2 id="independent-title">Independent projects</h2></div>
    <div class="independent-projects">
      <article class="independent-project independent-project--lead" data-reveal>
        <div class="project-media project-media-phone"><img src="assets/images/design-your-wellness.webp" width="720" height="1558" loading="lazy" alt="Design Your Wellness Today dashboard showing daily wellness tracking categories"></div>
        <div class="project-copy"><p class="project-meta">2026 / Independent product</p><h3>Design Your Wellness</h3><p>Independently designed, built, and launched a React Native app with Life Design Wellness. Published on the App Store for patients to track seven wellness areas: weight, meals, sleep, activity, blood pressure, medications, and progress.</p><p class="tech-list">React Native / Expo / TypeScript / Supabase</p><a class="text-link" href="https://apps.apple.com/us/app/design-your-wellness/id6796545460" target="_blank" rel="noopener">Design Your Wellness on the App Store</a></div>
      </article>
      <article class="independent-project independent-project--compact" data-reveal>
        <p class="project-meta">2023 / Robotics</p><h3>Foosball Robot</h3><p>Built an autonomous Raspberry Pi-controlled opponent that tracked the ball through a camera feed and actuated motors to move players during human-versus-computer matches.</p><p class="tech-list">JavaScript / HTML / Shell / Raspberry Pi 4</p><a class="text-link" href="https://github.com/JayTeeSF/foosball_learner" target="_blank" rel="noopener">Foosball Robot code</a>
      </article>
    </div>
  </div>
</section>
```

- [ ] **Step 5: Replace duplicate homepage proof with compact campus experience and a personal coda**

Use only Computer Forum and Student Robotics under `#campus-experience`. Remove the Alpha experience row and the complete achievements section.

```html
<section class="section experience-section" id="campus-experience" aria-labelledby="experience-title">
  <div class="container"><div class="section-heading"><h2 id="experience-title">Campus experience</h2></div>
    <div class="experience-list">
      <article class="experience-row" data-reveal><p class="role-meta">2025-present</p><div><h3>Stanford Computer Forum</h3><p class="experience-org">Student Ambassador</p><p>Coordinated logistics for nearly 30 recruiting events with technology-company representatives, connecting Stanford students with employers.</p></div></article>
      <article class="experience-row" data-reveal><p class="role-meta">Spring 2026</p><div><h3>Stanford Student Robotics</h3><p class="experience-org">Combat Robotics</p><p>Designed, prototyped, modeled, and tested battle robots with a small team for intercollegiate competitions.</p></div></article>
    </div>
  </div>
</section>

<section class="section personal-coda" id="personal-coda" aria-labelledby="personal-title">
  <div class="container home-about-grid" data-reveal><h2 id="personal-title">Building is how I learn.</h2><div class="home-about-copy"><p>I like turning unfamiliar problems into things people can try. Soccer and learning with other people keep that work grounded and collaborative.</p><div class="actions"><a class="text-link" href="about.html">More about me</a><a class="text-link" href="mailto:j2ampn@stanford.edu">Email Jonathan</a></div></div></div>
</section>
```

- [ ] **Step 6: Run homepage and platform contracts**

```bash
node --test tests/site.test.mjs
```

Expected: homepage content, grouping, link-label, and metadata tests pass. Resume, PDF, About, and CSS/visual contracts may remain red.

- [ ] **Step 7: Commit the homepage**

```bash
git add index.html
git commit -m "feat: lead portfolio with verified Alpha work"
```

---

### Task 4: Synchronize the Web Resume and Bundled PDF

**Files:**
- Modify: `resume/index.html:6-194`
- Replace: `assets/Jonathan_Thomas_Resume.pdf`

**Interfaces:**
- Consumes: Resume 17 text and digest from Task 1.
- Produces: a web resume with the same hierarchy and an exact Resume 17 download.

- [ ] **Step 1: Update the hero action and table of contents**

Use `Download resume PDF` for the single hero action. The table of contents must link, in order, to `#education`, `#experience`, `#projects`, `#activities`, `#additional`, and `#skills`.

- [ ] **Step 2: Rewrite Alpha and Computer Forum under Experience**

Keep the Alpha role overview as its first bullet:

```html
<li>Selected for an intensive eight-week program for Stanford, MIT, and UT Austin students building education products with AI. Led a three-person team to design and launch MCAT Mastery while independently developing Diagnostic Distractor SLM and Logic Locker.</li>
```

Follow it with the three Resume 17 project bullets in MCAT, Diagnostic, Logic order. Preserve the ownership, modeled MCAT language, 60.4% frozen-holdout result, seven sectors, mastery-loop methods, OpenAI personalization, and Firebase multiplayer. The Computer Forum entry must say `nearly 30 recruiting events`.

- [ ] **Step 3: Put Design Your Wellness and Foosball Robot under Projects**

Use the Resume 17 project names and descriptions. Design Your Wellness must say it was independently designed, built, and launched and list the seven tracked areas. Foosball must say the autonomous Raspberry Pi system tracked the ball through a camera feed and actuated motors during human-versus-computer matches.

- [ ] **Step 4: Split Activities and Programs into three entries**

Rename `#leadership` to `#activities` and use separate entries for Stanford Student Robotics, 49ers STEM Leadership Institute, and Greene Scholars Program. Preserve `300+ hours annually` for the 49ers institute and `100 hours` per year for Greene Scholars, but do not claim awards.

- [ ] **Step 5: Correct Additional Experience and Technical Skills**

Use:

```html
<h3>The Bay Clubs Company, LLC</h3>
<p>Summer Camp Counselor</p>

<div class="resume-date">2022-present</div>
<h3>U.S. Soccer Federation</h3>
<p>Certified Soccer Referee</p>
```

Add `Three.js` to Frameworks and `Firebase` to Cloud/Data. Keep the relevant-course full names with course codes.

- [ ] **Step 6: Replace the PDF byte-for-byte and verify its digest**

```bash
cp '/Users/jonat/Downloads/Jonathan Thomas - Comprehensive Resume (17).pdf' assets/Jonathan_Thomas_Resume.pdf
sha256sum '/Users/jonat/Downloads/Jonathan Thomas - Comprehensive Resume (17).pdf' assets/Jonathan_Thomas_Resume.pdf
```

Expected: both files report `a041d8b2d1d8d63c9f3cf7f17d8c26313ec635ae7120774370de0b2bc05e6339`.

- [ ] **Step 7: Run the resume and PDF contracts**

```bash
node --test --test-name-pattern="web resume|bundled PDF|site rejects stale" tests/site.test.mjs
```

Expected: all matched tests pass.

- [ ] **Step 8: Commit the synchronized resume**

```bash
git add resume/index.html assets/Jonathan_Thomas_Resume.pdf
git commit -m "feat: synchronize web resume with resume 17"
```

---

### Task 5: Refresh About, Contact, and Sharing Metadata

**Files:**
- Modify: `about.html:6-100`
- Modify: `contact.html:6-70`
- Modify: `index.html:6-42`
- Modify: `resume/index.html:6-25`
- Modify: `assets/images/social-preview.svg`
- Replace: `assets/images/social-preview.png`

**Interfaces:**
- Consumes: final positioning and preserved canonical origin.
- Produces: concise supporting pages and a current 1200 by 630 sharing card.

- [ ] **Step 1: Replace About artwork and interest pills with a personal text-led composition**

Keep `A little about me.` as the H1, then use these three narrative blocks:

```html
<section class="story-block" data-reveal><h2>I have always liked making things.</h2><p>Lego gave me an early version of that feeling: start with loose pieces, test an idea, and keep rebuilding until it works.</p></section>
<section class="story-block" data-reveal><h2>Coding became another creative outlet.</h2><p>It lets me turn an idea into something another person can try, from adaptive study tools to mobile products, machine-learning experiments, and robots.</p></section>
<section class="story-block" data-reveal><h2>I learned to build with other people.</h2><p>The STEM communities I grew up in taught me to ask better questions and share what I know. Soccer keeps me balanced, competitive, and connected to a team.</p><div class="actions"><a class="button button-secondary" href="index.html#alpha-work">View my work</a><a class="text-link" href="mailto:j2ampn@stanford.edu">Email Jonathan</a></div></section>
```

Remove `about-building.webp`, `.about-visual`, and `.interest-list` from the markup.

- [ ] **Step 2: Tighten Contact without adding a form or availability claim**

Use:

```html
<h1 id="contact-title">Let's connect.</h1>
<p>Email is the best way to reach me about engineering, education technology, or collaborating on a project.</p>
<a class="button button-primary" href="mailto:j2ampn@stanford.edu">Email Jonathan</a>
```

Retain the existing GitHub, LinkedIn, and Resume PDF links exactly once.

- [ ] **Step 3: Update page descriptions while preserving canonical URLs**

Use unique, factual descriptions:

```text
Home: Stanford CS student Jonathan Thomas builds shipped adaptive learning products across full-stack systems, applied AI, and interactive education.
About: Learn how Jonathan Thomas approaches making, coding, collaborative STEM communities, and soccer.
Resume: Jonathan Thomas's Stanford education, Alpha AI Engineering work, independent products, activities, and technical skills.
Contact: Email Jonathan Thomas or find his GitHub, LinkedIn, and current resume PDF.
```

Use each page's description for its normal, Open Graph, and Twitter description tags.

- [ ] **Step 4: Redesign the source social card and render the PNG**

Create a 1200 by 630 SVG using only the approved cool neutral canvas, Stanford cardinal accent, off-black type, and eight-pixel corner language. Include `Jonathan Thomas`, `I build adaptive learning products.`, `Stanford CS`, and `Full-stack systems / applied AI / interactive education`; use no abstract circuit illustration, glow, or unsupported claim. Set the Open Graph and Twitter image alt on every page to `Jonathan Thomas. I build adaptive learning products. Stanford CS student working across full-stack systems, applied AI, and interactive education.` Render it with:

```bash
magick -background none assets/images/social-preview.svg assets/images/social-preview.png
magick identify assets/images/social-preview.png
```

Expected: a 1200 by 630 PNG.

- [ ] **Step 5: Run supporting-page, metadata, canonical, and asset tests**

```bash
node --test tests/site.test.mjs
```

Expected: all content and preservation contracts pass except any remaining CSS-specific assertions handled in Task 6.

- [ ] **Step 6: Commit the supporting pages and sharing card**

```bash
git add about.html contact.html index.html resume/index.html assets/images/social-preview.svg assets/images/social-preview.png
git commit -m "feat: refresh supporting pages and sharing metadata"
```

---

### Task 6: Implement the Responsive Visual System

**Files:**
- Modify: `assets/styles.css:1-1187`
- Preserve: `assets/site.js:1-54`

**Interfaces:**
- Consumes: the final class and ID contract from Tasks 3-5.
- Produces: recruiter-scannable layouts at variance 7, motion 5, density 4 in coherent light and dark themes.

- [ ] **Step 1: Recalibrate tokens and dark accent contrast**

Keep the existing light canvas and `#8c1515` light accent. Set the dark accent to `#e06c68`, which clears 4.5:1 against the existing dark elevated surfaces. Preserve the eight-pixel radius and existing display/body/mono stacks.

- [ ] **Step 2: Replace retired homepage selectors with final layout selectors**

Remove selectors used only by `.hero-art`, `.project-evidence`, `.earlier-builds`, `.achievement-list`, `.about-visual`, and `.interest-list`. Add the selectors below with no three-equal-card composition:

```css
.hero { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); align-items: center; min-height: calc(100dvh - 72px); gap: clamp(2rem, 6vw, 6rem); }
.hero-media { display: grid; grid-template-columns: 1fr .58fr; align-items: end; gap: 1rem; }
.hero-media-item, .project-media { margin: 0; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); box-shadow: var(--shadow); }
.hero-media-item-secondary { margin-left: -24%; transform: translateY(12%); }
.hero-media img, .project-media img { display: block; width: 100%; height: auto; }
.alpha-intro { display: grid; grid-template-columns: minmax(0, 1fr) minmax(18rem, .65fr); align-items: end; gap: 2rem; }
.internship-project { display: grid; gap: clamp(2rem, 6vw, 5rem); align-items: center; padding-block: clamp(3rem, 8vw, 7rem); }
.internship-project--lead { grid-template-columns: minmax(0, 1.2fr) minmax(18rem, .8fr); }
.internship-project--media-led { grid-template-columns: minmax(18rem, .82fr) minmax(0, 1.18fr); }
.internship-project--offset { grid-template-columns: minmax(18rem, .72fr) minmax(0, 1.28fr); }
.independent-projects { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(17rem, .5fr); gap: 1.5rem; align-items: stretch; }
.independent-project--lead { display: grid; grid-template-columns: minmax(12rem, .68fr) minmax(0, 1.32fr); gap: 2rem; align-items: center; }
.independent-project--compact { border-top: 1px solid var(--line); padding-top: 1.5rem; align-self: end; }
.project-media-phone { max-width: 20rem; justify-self: center; }
```

- [ ] **Step 3: Tighten vertical rhythm and keep the hero in the initial viewport**

Cap the desktop header at 72 pixels, hero top padding below 96 pixels, and standard sections at `clamp(4.5rem, 9vw, 8rem)`. Keep the hero H1 at a size that remains at most two lines at 1024 and 1440 pixels. Reduce the homepage's overall height by removing duplicate sections and avoiding oversized inter-section gaps.

- [ ] **Step 4: Style About, Contact, and Resume against the same system**

Use a readable text measure of 65 characters, sparse separators rather than card boxes, and existing `.resume-*` semantics. Make About text-led, keep Contact's primary mail action visually dominant, and keep the resume table of contents sticky only on desktop where it does not cover content.

- [ ] **Step 5: Add explicit mobile collapse rules**

Under `@media (max-width: 767px)`, include:

```css
.hero, .alpha-intro, .internship-project, .internship-project--lead, .internship-project--media-led, .internship-project--offset, .independent-projects, .independent-project--lead, .home-about-grid, .resume-entry { grid-template-columns: 1fr; }
.hero { min-height: auto; padding-block: 4rem; }
.hero-media { margin-top: .5rem; }
.hero-media-item-secondary { margin-left: -18%; transform: translateY(8%); }
.section { padding-block: 4rem; }
.internship-project { padding-block: 3.5rem; }
.actions .button { width: 100%; }
.project-actions { align-items: flex-start; }
```

At 320 pixels, maintain at least 16-pixel page gutters and allow metadata, technology lists, and link groups to wrap without overflow.

- [ ] **Step 6: Preserve motivated reveal motion and reduced-motion fallback**

Do not change `assets/site.js`. Keep IntersectionObserver reveals limited to opacity and transform. Ensure the reduced-motion query disables reveal transforms and transitions immediately. Do not add a scroll listener, parallax, marquee, perpetual animation, or custom cursor.

- [ ] **Step 7: Run all automated contracts and syntax checks**

```bash
node --test tests/site.test.mjs
node --check assets/site.js
git diff --check
```

Expected: 0 failing tests, JavaScript syntax exit 0, and no whitespace errors.

- [ ] **Step 8: Commit the visual system**

```bash
git add assets/styles.css
git commit -m "feat: refine responsive portfolio visual system"
```

---

### Task 7: Browser QA, Accessibility Pass, and Local Preview

**Files:**
- Modify only if a failing verification exposes a regression: `index.html`, `about.html`, `contact.html`, `resume/index.html`, `assets/styles.css`, `assets/site.js`, `tests/site.test.mjs`
- Create outside deployed site: browser screenshots under `/Users/jonat/Documents/Codex/2026-08-14/this/work/portfolio-final-audit/`

**Interfaces:**
- Consumes: the complete static site.
- Produces: current verification evidence and a local preview for Jonathan, without deployment.

- [ ] **Step 1: Start a local static server**

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

- [ ] **Step 2: Capture the homepage in both themes and key viewports**

Capture full-page screenshots at 1440, 1024, 768, 390, and 320 pixels. At minimum, save light and dark 1440-pixel desktop screenshots plus a 390-pixel mobile screenshot. Verify visually that authentic screenshots are legible, the hero action is visible in the initial desktop viewport, section layouts vary, headings wrap naturally, and no image content is cropped.

- [ ] **Step 3: Run automated browser smoke checks on all routes**

For `/index.html`, `/about.html`, `/resume/`, and `/contact.html`, assert:

```js
document.documentElement.scrollWidth <= window.innerWidth
```

Check console errors, page errors, failed local requests, duplicate IDs, missing image dimensions, broken local anchors, and focus visibility. Run at 320, 390, 768, 1024, and 1440 pixels.

Verify the stable public destinations separately:

```bash
curl -fsSIL --max-time 20 https://alphaaiengineering.com/ >/dev/null
curl -fsSIL --max-time 20 https://d240yranf1s25h.cloudfront.net/ >/dev/null
curl -fsSIL --max-time 20 https://github.com/jsonjj/diagnostic-distractor-slm >/dev/null
curl -fsSIL --max-time 20 https://huggingface.co/j2ampn/qwen3-4b-distractor-lora-v7 >/dev/null
curl -fsSIL --max-time 20 https://github.com/jsonjj/logic-locker-learning >/dev/null
curl -fsSIL --max-time 20 https://apps.apple.com/us/app/design-your-wellness/id6796545460 >/dev/null
curl -fsSIL --max-time 20 https://github.com/JayTeeSF/foosball_learner >/dev/null
```

Expected: every command exits 0. Treat LinkedIn's automated-request block as expected and verify that URL manually in the browser instead.

- [ ] **Step 4: Verify progressive navigation and keyboard behavior**

At 390 pixels, open the menu, confirm `aria-expanded="true"`, press Escape, confirm `aria-expanded="false"`, and verify focus returns to the menu button. Tab through the skip link, navigation, actions, project links, and footer. Disable JavaScript and confirm all four primary navigation links remain visible and usable.

- [ ] **Step 5: Verify light, dark, and reduced-motion behavior**

Emulate `prefers-color-scheme: light`, `prefers-color-scheme: dark`, and `prefers-reduced-motion: reduce`. Confirm one coherent theme applies per page, normal-size text and controls meet WCAG AA contrast, the dark cardinal link color is readable, and reduced-motion content is immediately visible.

- [ ] **Step 6: Run final repository and document checks from a clean command window**

```bash
node --test tests/site.test.mjs
node --check assets/site.js
git diff --check
sha256sum '/Users/jonat/Downloads/Jonathan Thomas - Comprehensive Resume (17).pdf' assets/Jonathan_Thomas_Resume.pdf
pdftotext -layout assets/Jonathan_Thomas_Resume.pdf - | rg 'Logic Locker|60\.4%|nearly 30|U\.S\. SOCCER FEDERATION|Three\.js|Firebase'
git status --short --branch
```

Expected: all tests pass, JavaScript and diff checks exit 0, both PDF hashes equal `a041d8b2d1d8d63c9f3cf7f17d8c26313ec635ae7120774370de0b2bc05e6339`, all six Resume 17 text checks match, and the working tree contains no uncommitted implementation changes.

- [ ] **Step 7: Run the visual pre-flight checklist**

Confirm: one accent; one eight-pixel radius system; no em-dashes; no generic abstract art; no fake screenshot; no three-equal-card section; no repeated achievements; no duplicate CTA intent; destination-specific link labels; hero at most two lines; hero copy at most four elements; one-line desktop navigation under 80 pixels; explicit mobile collapse; no 320-pixel overflow; both themes checked; all visible copy reread; all animations motivated and reduced-motion safe.

- [ ] **Step 8: Open the verified local preview and report changes**

Open `http://127.0.0.1:4173/index.html` in the in-app browser. Do not push or deploy. Provide Jonathan the local preview URL, the final desktop/mobile screenshot paths, a concise change summary, verification counts, and any factual or visual decision that still needs his judgment.
