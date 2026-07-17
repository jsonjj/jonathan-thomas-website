# Human Portfolio Content Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Keep the approved portfolio UI while replacing its advertising-style copy with short, personal, repository-grounded content.

**Architecture:** Modify the existing four static HTML pages and shared CSS without changing routes or JavaScript behavior. Add one local Wayline screenshot copied from Jonathan's existing project repository. Extend the Node test suite before changing production files.

**Tech Stack:** Semantic HTML5, modern CSS, vanilla JavaScript, Node.js built-in test runner, GitHub Pages.

## Global Constraints

- Keep the approved color, typography, layout, dark mode, navigation, and motion system.
- Use first person and ordinary language.
- No paragraph introduced by this revision may exceed two sentences.
- State achievements as facts without promotional framing.
- Keep the project claims grounded in the two inspected local repositories and supplied resume.
- Preserve every existing route and local asset path.
- Do not push, deploy, or commit before Jonathan previews the revision.

---

### Task 1: Add Human-Voice Regression Tests

**Files:**
- Modify: `tests/site.test.mjs`

**Interfaces:**
- Consumes: `index.html`, `about.html`, `contact.html`, `resume/index.html`, and the new Wayline image path.
- Produces: failing assertions for the approved personal copy and absence of the old advertising copy.

- [ ] **Step 1: Add the failing tests**

Append:

```js
test("homepage uses the approved personal introduction", async () => {
  const html = await read("index.html");
  assert.match(html, /Hi, I'm Jonathan\./);
  assert.match(html, /Things I've built\./);
  assert.match(html, /A few things I'm proud of/);
  assert.doesNotMatch(html, /I build tools that make hard ideas easier to learn\./);
  assert.doesNotMatch(html, /Let’s build something useful\./);
});

test("project descriptions include repository-grounded details", async () => {
  const html = await read("index.html");
  assert.match(html, /published.*v7\.1.*Hugging Face/i);
  assert.match(html, /Three\.js/);
  assert.match(html, /multiplayer/);
  assert.match(html, /preserves? the original answer logic/i);
});

test("humanized supporting pages avoid the old sales pitch", async () => {
  const about = await read("about.html");
  const contact = await read("contact.html");
  const resume = await read("resume/index.html");
  assert.match(about, /A little about me\./);
  assert.match(about, /soccer/i);
  assert.match(contact, /Want to talk\?/);
  assert.match(contact, /Email is the best way to reach me\./);
  for (const html of [about, contact, resume]) {
    assert.doesNotMatch(html, /Let’s build something useful\./);
  }
});

test("real Wayline screenshot is used by the homepage", async () => {
  const html = await read("index.html");
  assert.match(html, /assets\/images\/wayline-route-trial\.webp/);
  await access(path.join(root, "assets/images/wayline-route-trial.webp"));
});
```

- [ ] **Step 2: Run the tests and confirm the revision is red**

Run: `node --test tests/site.test.mjs`

Expected: the four new tests fail because the old copy and abstract diagnostic image are still present.

### Task 2: Humanize the Homepage and Add Real Project Media

**Files:**
- Create: `assets/images/wayline-route-trial.webp`
- Modify: `index.html`
- Modify: `assets/styles.css`

**Interfaces:**
- Consumes: `/Users/jonat/Projects/diagnostic-distractor-slm/unity/Wayline/Artifacts/Task5/route-trial-question-1920x1080.png`.
- Produces: the personal hero, concise repository-grounded project copy, factual achievement list, personal note, and quiet footer.

- [ ] **Step 1: Prepare the real Wayline screenshot**

Convert the existing 1920x1080 PNG to a quality-88 WebP at `assets/images/wayline-route-trial.webp`. Preserve the complete screenshot and do not alter its UI or text.

- [ ] **Step 2: Replace the hero copy**

Use exactly:

```html
<h1 id="hero-title">Hi, I'm Jonathan.</h1>
<p class="hero-summary">I'm a Stanford CS student interested in AI, learning, games, and robotics. I also play soccer and like making things.</p>
```

Rename the actions to `See my projects` and `Resume`.

- [ ] **Step 3: Rewrite the three project summaries**

Use:

```html
<p>Most math wrong answers get treated as noise. I fine-tuned and evaluated Qwen3-4B to generate distractors tied to specific misconceptions, published the v7.1 adapter on Hugging Face, and used the workflow in a Unity prototype called Wayline.</p>

<p>Logic Locker started as seven hand-authored detective lessons. It has grown into a React and Three.js learning game with a 3D campaign, multiplayer, progression, and guarded AI rewrites that keep the original answer logic unchanged.</p>

<p>I built a Raspberry Pi-controlled system that moves one side of a foosball table. Motors let a person play against the computer.</p>
```

- [ ] **Step 4: Add factual achievements**

Add an `achievements-section` after Experience with these four plain rows:

```html
<span>Stanford University</span><strong>3.99 GPA</strong>
<span>Qwen3-4B Diagnostic Distractor LoRA</span><strong>Published v7.1 on Hugging Face</strong>
<span>Stanford Local Programming Contest</span><strong>Placed 17/33 teams</strong>
<span>Greene Scholars and 49ers STEM Leadership Institute</span><strong>Long-term STEM enrichment with multiple science-fair awards</strong>
```

- [ ] **Step 5: Replace the personal note and footer**

Use:

```html
<h2>A little more about me</h2>
<p>I like projects where I can experiment and be creative. When I am away from my computer, I am usually playing or watching soccer.</p>
```

Replace the oversized footer CTA with a quiet footer row containing name, email, GitHub, LinkedIn, resume, and copyright.

- [ ] **Step 6: Add only the CSS required for the factual achievement list and compact footer**

Reuse existing tokens and dividers. Do not add cards, badges, statistics tiles, shadows, or new colors.

### Task 3: Humanize About, Contact, and Resume Footer

**Files:**
- Modify: `about.html`
- Modify: `contact.html`
- Modify: `resume/index.html`

**Interfaces:**
- Consumes: the existing shared page and footer styles from Task 2.
- Produces: short personal supporting pages with no sales-oriented footer.

- [ ] **Step 1: Rewrite About**

Use this exact core copy:

```html
<h1>A little about me.</h1>
<p>I am a Stanford student, a builder, and a soccer fan.</p>

<h2>I have always liked making things.</h2>
<p>I spent a lot of time building with Lego as a kid. I still like starting with loose pieces and figuring out what they can become.</p>

<h2>Coding became another creative outlet.</h2>
<p>It lets me turn an idea into something people can try, whether that is a logic game, a learning tool, or an experiment with AI.</p>

<h2>Soccer keeps me balanced.</h2>
<p>I have played, refereed, and helped younger kids enjoy the game. The STEM communities I grew up in also taught me how much it matters to learn alongside other people.</p>
```

- [ ] **Step 2: Rewrite Contact**

Set the H1 to `Want to talk?` and the supporting paragraph to `Email is the best way to reach me.` Keep the direct email button and document/social links.

- [ ] **Step 3: Use the compact footer on all supporting pages**

Remove every `footer-main` sales CTA from About and Resume. Use the same quiet name, email, GitHub, LinkedIn, resume, and copyright structure as the homepage. Contact may keep its shorter footer because its main content already contains every contact link.

### Task 4: Verify the Local Preview Revision

**Files:**
- Modify only if verification exposes an issue.

**Interfaces:**
- Consumes: the completed local revision.
- Produces: a verified worktree ready for Jonathan's local preview, with no push or deployment.

- [ ] **Step 1: Run automated checks**

Run:

```bash
node --test tests/site.test.mjs
node --check assets/site.js
git diff --check
```

Expected: all tests pass, JavaScript syntax is valid, and the diff check emits no output.

- [ ] **Step 2: Run copy and asset checks**

Scan visible HTML for prohibited dash characters, placeholder links, the old hero sentence, and the old footer slogan. Confirm `assets/images/wayline-route-trial.webp` is a valid image and every local path resolves.

- [ ] **Step 3: Hand off a local preview without pushing**

Provide:

```bash
open /Users/jonat/Desktop/jonathan-thomas-website/index.html
```

Do not run `git push` or any deployment command.
