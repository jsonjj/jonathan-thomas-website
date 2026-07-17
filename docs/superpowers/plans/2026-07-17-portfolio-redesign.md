# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild Jonathan Thomas's static portfolio into the approved project-first editorial experience while preserving its GitHub Pages routes.

**Architecture:** Keep the site framework-free. Four HTML documents provide accessible content, one shared CSS file provides the complete token and layout system, and one small progressive-enhancement script provides navigation and reveal behavior. Static raster assets live under `assets/`, and system typography avoids an external dependency, so GitHub Pages serves the entire experience without a build step.

**Tech Stack:** Semantic HTML5, modern CSS, vanilla JavaScript, Node.js built-in test runner, GitHub Pages.

## Global Constraints

- Preserve `index.html`, `about.html`, `contact.html`, and `resume/index.html` routes.
- Preserve Home, About, Resume, and Contact as the primary navigation labels.
- Use a cold neutral palette with Stanford cardinal as the only accent family.
- Use an 8px radius for images, controls, and surfaced containers.
- Use real project imagery when locally available and editorial visuals otherwise. Never fabricate screenshots or metrics.
- Keep the core site fully usable without JavaScript.
- Respect `prefers-color-scheme` and `prefers-reduced-motion`.
- Keep visible site copy free of em-dash and en-dash characters.
- Do not add a framework, runtime dependency, backend form, CMS, analytics system, parallax, scroll hijacking, custom cursor, or marquee.
- Verify facts against the supplied July 2026 resume.

---

### Task 1: Add Structural Regression Tests

**Files:**
- Create: `tests/site.test.mjs`

**Interfaces:**
- Consumes: the four HTML pages, `assets/styles.css`, and `assets/site.js`.
- Produces: a `node --test` suite that asserts page structure, content facts, navigation, assets, and prohibited design patterns.

- [ ] **Step 1: Write the failing test suite**

Create `tests/site.test.mjs` with Node's built-in `node:test`, `node:assert/strict`, and `node:fs/promises`. Include tests that assert:

```js
import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFile(path.join(root, file), "utf8");
const pages = ["index.html", "about.html", "contact.html", "resume/index.html"];

test("all pages expose the preserved primary navigation", async () => {
  for (const page of pages) {
    const html = await read(page);
    for (const label of ["Home", "About", "Resume", "Contact"]) {
      assert.match(html, new RegExp(`>${label}<`));
    }
  }
});

test("homepage leads with current positioning and projects", async () => {
  const html = await read("index.html");
  assert.match(html, /I build tools that make hard ideas easier to learn\./);
  assert.match(html, /Diagnostic Distractor SLM/);
  assert.match(html, /Logic Locker Learning/);
  assert.match(html, /Foosball Robot/);
  assert.match(html, /id="projects"/);
});

test("resume contains current supplied facts", async () => {
  const html = await read("resume/index.html");
  assert.match(html, /GPA: 3\.99/);
  assert.match(html, /CS107/);
  assert.match(html, /Artificial Intelligence Engineering Intern/);
  assert.match(html, /Stanford Student Robotics/);
  assert.match(html, /17\/33 teams/);
});

test("site copy does not contain prohibited dash characters", async () => {
  for (const page of pages) {
    const html = await read(page);
    assert.doesNotMatch(html, /[—–]/);
  }
});

test("static assets required by the design exist", async () => {
  for (const file of [
    "assets/images/hero-systems.webp",
    "assets/images/project-distractor.webp",
    "assets/images/project-logic-locker.webp",
    "assets/images/project-foosball.webp",
    "assets/images/about-building.webp",
  ]) {
    await access(path.join(root, file));
  }
});

test("CSS defines the approved tokens and responsive behavior", async () => {
  const css = await read("assets/styles.css");
  assert.match(css, /--canvas:\s*#f2f4f7/i);
  assert.match(css, /--accent:\s*#8c1515/i);
  assert.match(css, /@media\s*\(prefers-color-scheme:\s*dark\)/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(css, /@media\s*\(max-width:\s*767px\)/);
});

test("JavaScript is progressive and avoids a global scroll listener", async () => {
  const js = await read("assets/site.js");
  assert.match(js, /IntersectionObserver/);
  assert.match(js, /aria-expanded/);
  assert.doesNotMatch(js, /addEventListener\(["']scroll["']/);
});
```

- [ ] **Step 2: Run the suite and verify the old site fails**

Run: `node --test tests/site.test.mjs`

Expected: failures for the new homepage copy, current resume facts, new assets, approved CSS tokens, and progressive-enhancement behavior.

- [ ] **Step 3: Keep the failing suite as the implementation contract**

Do not weaken the assertions to accommodate the old site. Each later task makes a subset pass.

### Task 2: Build the Shared Visual Foundation and Assets

**Files:**
- Create: `assets/images/hero-systems.webp`
- Create: `assets/images/project-distractor.webp`
- Create: `assets/images/project-logic-locker.webp`
- Create: `assets/images/project-foosball.webp`
- Create: `assets/images/about-building.webp`
- Modify: `assets/styles.css`
- Modify: `assets/site.js`

**Interfaces:**
- Consumes: approved visual tokens and the DOM hooks `.site-header`, `[data-menu-button]`, `[data-site-nav]`, and `[data-reveal]`.
- Produces: reusable CSS classes for all pages and progressive JS behavior that does not hide content when unavailable.

- [ ] **Step 1: Prepare truthful visual assets**

Generate one hero editorial image and four related visual variations. Keep them abstract and graphic, without words, numbers, logos, fake application UI, or photorealistic claims about Jonathan's projects. Export WebP files at useful intrinsic dimensions and keep all files local.

- [ ] **Step 2: Replace the legacy CSS with semantic tokens**

Start `assets/styles.css` with:

```css
:root {
  color-scheme: light dark;
  --canvas: #f2f4f7;
  --surface: #fbfcfd;
  --text: #15171a;
  --muted: #5e6673;
  --line: #cfd5de;
  --accent: #8c1515;
  --accent-text: #ffffff;
  --radius: 8px;
  --content: 1240px;
  --display: "Avenir Next", "Helvetica Neue", "Segoe UI", sans-serif;
  --mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
}

@media (prefers-color-scheme: dark) {
  :root {
    --canvas: #111318;
    --surface: #181b21;
    --text: #f2f4f7;
    --muted: #a9b0bb;
    --line: #303641;
    --accent: #d65151;
    --accent-text: #111318;
  }
}
```

Add the full layout system: reset, typography, shared container, header, navigation, buttons, hero, project compositions, experience layout, footer, page headers, About layout, Contact layout, resume layout, focus states, reveal states, dark mode, reduced motion, and explicit mobile rules below 768px.

- [ ] **Step 3: Replace legacy JavaScript with progressive enhancement**

Implement these functions in `assets/site.js`:

```js
function initNavigation() {
  const button = document.querySelector("[data-menu-button]");
  const nav = document.querySelector("[data-site-nav]");
  if (!button || !nav) return;

  const close = () => {
    button.setAttribute("aria-expanded", "false");
    nav.removeAttribute("data-open");
  };

  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
    nav.toggleAttribute("data-open", !open);
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) close();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
}

function initReveals() {
  const items = [...document.querySelectorAll("[data-reveal]")];
  if (!("IntersectionObserver" in window) || items.length === 0) return;

  document.documentElement.dataset.enhanced = "true";
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.setAttribute("data-visible", "true");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.16 });

  items.forEach((item) => observer.observe(item));
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initReveals();
});
```

- [ ] **Step 4: Run the foundation tests**

Run: `node --test tests/site.test.mjs`

Expected: asset, token, dark-mode, reduced-motion, breakpoint, IntersectionObserver, and no-scroll-listener assertions pass. Page-content assertions still fail.

### Task 3: Rebuild the Homepage

**Files:**
- Modify: `index.html`

**Interfaces:**
- Consumes: shared layout classes, image assets, project URLs from the supplied resume, and the navigation hooks from Task 2.
- Produces: the main recruiting and portfolio surface, including the `#projects` anchor used by the primary hero action.

- [ ] **Step 1: Replace the current centered card with semantic sections**

Use this document order:

```html
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <a class="site-name" href="index.html">Jonathan Thomas</a>
    <button class="menu-button" type="button" data-menu-button
      aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="site-nav" id="site-nav" data-site-nav aria-label="Primary">
      <a aria-current="page" href="index.html">Home</a>
      <a href="about.html">About</a>
      <a href="resume/index.html">Resume</a>
      <a href="contact.html">Contact</a>
    </nav>
  </header>
  <main id="main">
    <section class="hero" aria-labelledby="hero-title">
      <h1 id="hero-title">I build tools that make hard ideas easier to learn.</h1>
      <p>Stanford CS student working across learning technology, AI, and interactive systems.</p>
      <a class="button button-primary" href="#projects">View projects</a>
      <a class="button button-secondary" href="resume/index.html">View resume</a>
      <img src="assets/images/hero-systems.webp" width="1400" height="1050"
        alt="Abstract composition connecting logic, learning, and mechanical systems">
    </section>
    <section class="projects-section" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Selected projects</h2>
      <article class="project project-lead" data-reveal>
        <h3>Diagnostic Distractor SLM</h3>
      </article>
      <article class="project project-secondary" data-reveal>
        <h3>Logic Locker Learning</h3>
      </article>
      <article class="project project-compact" data-reveal>
        <h3>Foosball Robot</h3>
      </article>
    </section>
    <section class="experience-section" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
    </section>
    <section class="home-about" aria-labelledby="about-title">
      <h2 id="about-title">Building across disciplines</h2>
    </section>
  </main>
  <footer class="site-footer">
    <p>Interested in working together?</p>
    <a href="mailto:j2ampn@stanford.edu">Email Jonathan</a>
  </footer>
  <script src="assets/site.js"></script>
</body>
```

The hero headline is exactly `I build tools that make hard ideas easier to learn.` The supporting line is exactly `Stanford CS student working across learning technology, AI, and interactive systems.`

- [ ] **Step 2: Build the asymmetric selected-work composition**

Create one wide lead-project article for Diagnostic Distractor SLM and two distinct supporting project articles for Logic Locker Learning and Foosball Robot. Include year, contribution, technologies, truthful descriptions from the supplied resume, repository links, local image assets, intrinsic dimensions, and concise alt text.

- [ ] **Step 3: Add experience, personal introduction, and footer**

Highlight Alpha AI Engineering, Stanford Computer Forum, and Stanford Student Robotics. Add a concise personal introduction and direct links to About, email, GitHub, LinkedIn, and the resume PDF.

- [ ] **Step 4: Run homepage tests**

Run: `node --test tests/site.test.mjs`

Expected: homepage positioning, projects, anchor, primary navigation, and prohibited-character checks pass.

### Task 4: Rebuild About and Contact

**Files:**
- Modify: `about.html`
- Modify: `contact.html`

**Interfaces:**
- Consumes: shared header, page-header, content, button, footer, and navigation classes.
- Produces: a concise personal narrative and a no-backend contact surface.

- [ ] **Step 1: Rewrite About around three factual chapters**

Cover early building and Lego, the transition into code and interactive systems, and the motivation to improve learning access and collaboration. Use short paragraphs, one supporting image, and a compact current-interests list. Do not claim outcomes not present in the supplied material.

- [ ] **Step 2: Simplify Contact**

Use a direct `mailto:j2ampn@stanford.edu` primary action plus GitHub, LinkedIn, and resume-download links. Do not add a form.

- [ ] **Step 3: Run page tests**

Run: `node --test tests/site.test.mjs`

Expected: navigation and prohibited-character assertions pass for About and Contact.

### Task 5: Rebuild and Synchronize the Web Resume

**Files:**
- Modify: `resume/index.html`

**Interfaces:**
- Consumes: the supplied resume text, shared resume layout classes, and direct project/employer URLs.
- Produces: a complete web resume with stable anchors for `#education`, `#projects`, `#employment`, `#experience`, and `#skills`.

- [ ] **Step 1: Replace hidden panes with readable document flow**

Render all resume sections in the document at once. Use a sticky desktop contents list and a horizontally scrollable mobile contents row. Preserve direct PDF view and download actions.

- [ ] **Step 2: Synchronize current facts**

Include Stanford GPA 3.99, CS107, the 2026 projects, the Alpha AI Engineering role, Stanford Student Robotics, Stanford Local Programming Contest placement, current employment, and the supplied skill proficiency groups.

- [ ] **Step 3: Keep lower-priority experiences concise**

Retain broad background without allowing the page to become a repeated card wall. Use grouped content and sparse dividers.

- [ ] **Step 4: Run the complete test suite**

Run: `node --test tests/site.test.mjs`

Expected: all tests pass with zero failures.

### Task 6: Verify the Production-Ready Static Site

**Files:**
- Modify only if verification exposes an issue.

**Interfaces:**
- Consumes: the completed website.
- Produces: verification evidence and a GitHub Pages-ready worktree.

- [ ] **Step 1: Run automated checks**

Run:

```bash
node --test tests/site.test.mjs
git diff --check
rg -n '[—–]' index.html about.html contact.html resume/index.html
```

Expected: tests report zero failures, `git diff --check` emits no output, and the dash scan emits no matches.

- [ ] **Step 2: Inspect links and local assets**

Run a bounded local script that collects `href` and `src` values from each page, resolves relative local paths from the page's directory, and reports any missing local file. Expected: zero missing local files.

- [ ] **Step 3: Validate responsive and interactive behavior**

Inspect approximately 375px, 768px, 1024px, and 1440px layouts. Verify mobile navigation, keyboard focus, project links, resume view/download, no horizontal overflow, both color schemes, reduced motion, and no browser console errors.

- [ ] **Step 4: Run the visual pre-flight checklist**

Confirm one accent family, one 8px radius system, no glass panel, no glow, no centered-card hero, no equal three-card project row, no decorative dots, no scroll cue, no repeated eyebrow pattern, no fake screenshot, and no duplicated CTA intent.

- [ ] **Step 5: Review the final diff**

Run: `git status --short && git diff --stat && git diff -- index.html about.html contact.html resume/index.html assets/styles.css assets/site.js tests/site.test.mjs`

Expected: only the approved portfolio files, plan/spec documents, fonts, images, and tests are changed or added.
