# Uncropped Portfolio Images Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make every content image render completely at its intrinsic aspect ratio across all breakpoints.

**Architecture:** Add one CSS regression test, then remove the aspect-ratio, cover, and hover-scale declarations that crop content images. No HTML, JavaScript, or source image file changes are required.

**Tech Stack:** CSS, Node.js built-in test runner, static HTML.

## Global Constraints

- Preserve existing grid widths, borders, backgrounds, and 8px corners.
- Do not crop, stretch, regenerate, or modify source image files.
- Keep all work local until Jonathan previews it.
- Do not push or deploy.

---

### Task 1: Render Every Image at Its Natural Ratio

**Files:**
- Modify: `tests/site.test.mjs`
- Modify: `assets/styles.css`

**Interfaces:**
- Consumes: `.hero-art img`, `.project-media img`, `.about-visual img`, and their responsive overrides.
- Produces: proportional content images with complete visible edges at every breakpoint.

- [ ] **Step 1: Add the failing regression test**

Append:

```js
test("content images render without cropping", async () => {
  const css = await read("assets/styles.css");
  assert.doesNotMatch(css, /object-fit:\s*cover/);
  assert.doesNotMatch(css, /\.project:hover\s+\.project-media img/);
  assert.match(css, /\.hero-art img\s*\{[^}]*height:\s*auto;/s);
  assert.match(css, /\.project-media img\s*\{[^}]*height:\s*auto;/s);
  assert.match(css, /\.about-visual img\s*\{[^}]*height:\s*auto;/s);
});
```

- [ ] **Step 2: Verify the test fails for the cropping rules**

Run: `node --test tests/site.test.mjs`

Expected: the new test fails because `object-fit: cover`, forced aspect ratios, and project hover scaling remain in `assets/styles.css`.

- [ ] **Step 3: Remove the root-cause declarations**

Update the three base rules to use:

```css
.hero-art img,
.project-media img,
.about-visual img {
  width: 100%;
  height: auto;
}
```

Remove content-image `aspect-ratio` declarations from base rules and the 1100px, 767px, and project-variant rules. Remove `object-fit: cover`, the project image transform transition, and the `.project:hover .project-media img` rule.

- [ ] **Step 4: Verify the complete suite passes**

Run:

```bash
node --test tests/site.test.mjs
node --check assets/site.js
git diff --check
```

Expected: all tests pass, JavaScript syntax remains valid, and the diff check emits no output.

- [ ] **Step 5: Hand off local preview and push commands**

Preview with:

```bash
open /Users/jonat/Desktop/jonathan-thomas-website/index.html
```

After Jonathan approves the preview, publish with:

```bash
cd /Users/jonat/Desktop/jonathan-thomas-website
git add -A
git commit -m "Redesign and humanize portfolio website"
git push origin main
```
