# Targeted Portfolio and Resume Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Evolve Jonathan's existing portfolio so it leads with his three Alpha AI Engineering products, presents a concise web resume, installs the current comprehensive PDF, adds complete sharing/search metadata, and produces an exact resume-layout PNG.

**Architecture:** Keep the current static HTML, shared CSS, and progressive vanilla JavaScript architecture. Implement the content hierarchy directly in the four existing pages, add static SEO files and deterministic image assets, and extend the Node test suite before each production change. Generate the resume mockup from standalone HTML/CSS outside the repository so the deployed site stays dependency-free.

**Tech Stack:** Semantic HTML5, modern CSS, vanilla JavaScript, Node.js built-in test runner, ImageMagick, Chromium through the bundled Playwright runtime, Poppler, GitHub Pages.

## Global Constraints

- Preserve the Home, About, Resume, and Contact routes.
- Preserve the Avenir-based typography, dark/cardinal identity, light and dark modes, eight-pixel radius, focus states, and reduced-motion support.
- Keep the site framework-free and functional without JavaScript.
- Explicitly identify MCAT Mastery, Design Your Wellness, and Diagnostic Distractor SLM as Summer 2026 Alpha AI Engineering internship work.
- Use the supplied MCAT wording, including “up to,” without inventing an evaluation method or converting the claim to a percentage.
- Never display real student, patient, or clinic health data.
- Use only real project evidence. Keep Design Your Wellness and MCAT Mastery text-led and retain the real Wayline screenshot for Diagnostic Distractor SLM.
- Do not present the three Alpha products again as independent projects.
- Replace the stable PDF asset with version 12 without altering its contents.
- Do not push or deploy. Local commits are implementation checkpoints only.

---

### Task 1: Reframe the Homepage Around Alpha Internship Work

**Files:**
- Modify: `tests/site.test.mjs:24-40,90-113`
- Modify: `index.html:29-174`
- Modify: `assets/styles.css:357-500,829-1125`

**Interfaces:**
- Consumes: shared navigation/footer, `assets/images/wayline-route-trial.webp`, and verified public project URLs.
- Produces: `#internship-work`, three Alpha project articles, `#earlier-builds`, updated experience/highlights, and responsive CSS.

- [ ] **Step 1: Replace the four old homepage/content-image tests with these failing hierarchy tests**

Replace the tests named `homepage leads with current positioning and projects`, `homepage uses the approved personal introduction`, `project descriptions include repository-grounded details`, and `content images render without cropping`; do not append duplicate test names.

~~~js
test("homepage leads with three explicitly labeled Alpha internship products", async () => {
  const html = await read("index.html");
  assert.match(
    html,
    /I'm a Stanford CS student building adaptive learning tools, small language models, and mobile products\./,
  );
  assert.match(html, /id="internship-work"/);
  assert.match(
    html,
    /I built these three products during my Summer 2026 internship at Alpha AI Engineering\./,
  );

  const start = html.indexOf('id="internship-work"');
  const end = html.indexOf('id="earlier-builds"');
  assert.ok(start > -1 && end > start, "internship work must precede earlier builds");
  const internship = html.slice(start, end);

  for (const name of [
    "Design Your Wellness",
    "Diagnostic Distractor SLM",
    "MCAT Mastery",
  ]) {
    assert.match(internship, new RegExp(name));
  }

  assert.match(internship, /https:\/\/apps\.apple\.com\/us\/app\/design-your-wellness\/id6796545460/);
  assert.match(internship, /https:\/\/github\.com\/jsonjj\/diagnostic-distractor-slm/);
  assert.match(internship, /https:\/\/huggingface\.co\/j2ampn\/qwen3-4b-distractor-lora-v7/);
  assert.match(internship, /https:\/\/d240yranf1s25h\.cloudfront\.net\//);
  assert.match(internship, /up to 1\.6x faster than leading prep resources/);
});

test("homepage demotes earlier builds and retires abstract project evidence", async () => {
  const html = await read("index.html");
  assert.match(html, /id="earlier-builds"/);
  assert.match(html, /Logic Locker Learning/);
  assert.match(html, /Foosball Robot/);
  assert.match(html, /assets\/images\/wayline-route-trial\.webp/);
  assert.doesNotMatch(html, /project-distractor\.webp/);
  assert.doesNotMatch(html, /project-logic-locker\.webp/);
  assert.doesNotMatch(html, /project-foosball\.webp/);
  assert.doesNotMatch(html, /17\/33/);
  assert.match(html, /href="#internship-work">See the three products/);
});

test("homepage uses the current personal introduction and section names", async () => {
  const html = await read("index.html");
  assert.match(html, /Hi, I'm Jonathan\./);
  assert.match(html, /Selected internship work/);
  assert.match(html, /Earlier builds/);
  assert.match(html, /A few things I'm proud of/);
  assert.doesNotMatch(html, /Things I've built\./);
  assert.doesNotMatch(html, /I build tools that make hard ideas easier to learn\./);
});

test("content images render without cropping", async () => {
  const css = await read("assets/styles.css");
  assert.doesNotMatch(css, /object-fit:\s*cover/);
  assert.match(css, /\.hero-art img\s*\{[^}]*height:\s*auto;/s);
  assert.match(css, /\.project-evidence-image img\s*\{[^}]*height:\s*auto;/s);
  assert.match(css, /\.about-visual img\s*\{[^}]*height:\s*auto;/s);
});
~~~

- [ ] **Step 2: Run the focused tests and verify they fail**

Run:

~~~bash
node --test --test-name-pattern="homepage leads|homepage demotes" tests/site.test.mjs
~~~

Expected: both tests fail because MCAT Mastery, Design Your Wellness, `#internship-work`, the Alpha context, and the new links are absent.

- [ ] **Step 3: Replace the hero copy and actions**

~~~html
<h1 id="hero-title">Hi, I'm Jonathan.</h1>
<p class="hero-summary">I'm a Stanford CS student building adaptive learning tools, small language models, and mobile products.</p>
<div class="actions">
  <a class="button button-primary" href="#internship-work">See internship work</a>
  <a class="button button-secondary" href="resume/index.html">View resume</a>
</div>
~~~

- [ ] **Step 4: Replace the old project section with this internship structure**

~~~html
<section class="section" id="internship-work" aria-labelledby="internship-title">
  <div class="container">
    <header class="section-heading">
      <span class="section-kicker">Alpha AI Engineering</span>
      <h2 id="internship-title">Selected internship work</h2>
      <p>I built these three products during my Summer 2026 internship at Alpha AI Engineering.</p>
    </header>

    <div class="internship-list">
      <article class="internship-project" data-reveal>
        <div class="project-evidence project-evidence-text">
          <span>Shipped product</span>
          <strong>Available on the App Store</strong>
          <small>Seven connected wellness-tracking areas</small>
        </div>
        <div class="project-copy">
          <span class="project-meta">2026 / Mobile health</span>
          <h3>Design Your Wellness</h3>
          <p>I designed and built a mobile wellness companion with Life Design Wellness. The App Store release gives clinic patients one place to track weight, meals, sleep, activity, blood pressure, medications, and wellness progress.</p>
          <p class="tech-list">React Native / Expo / TypeScript / Supabase / PostgreSQL</p>
          <div class="project-actions">
            <a class="text-link" href="https://apps.apple.com/us/app/design-your-wellness/id6796545460" target="_blank" rel="noopener">View on the App Store</a>
          </div>
        </div>
      </article>

      <article class="internship-project" data-reveal>
        <a class="project-evidence project-evidence-image" href="https://github.com/jsonjj/diagnostic-distractor-slm" target="_blank" rel="noopener" aria-label="Open the Diagnostic Distractor SLM repository">
          <img src="assets/images/wayline-route-trial.webp" width="1600" height="900" loading="lazy" alt="Wayline Route Trial showing a math question, answer choices, and confidence controls">
        </a>
        <div class="project-copy">
          <span class="project-meta">2026 / Small language models</span>
          <h3>Diagnostic Distractor SLM</h3>
          <p>I fine-tuned and evaluated Qwen3-4B with QLoRA and Unsloth to generate misconception-linked middle-school math distractors. I published the v7.1 adapter on Hugging Face and connected the verified workflow to an original Unity prototype.</p>
          <p class="tech-list">Python / Unity 6 / Qwen3-4B / QLoRA / Unsloth / Hugging Face</p>
          <div class="project-actions">
            <a class="text-link" href="https://github.com/jsonjj/diagnostic-distractor-slm" target="_blank" rel="noopener">View repository</a>
            <a class="text-link" href="https://huggingface.co/j2ampn/qwen3-4b-distractor-lora-v7" target="_blank" rel="noopener">View model</a>
          </div>
        </div>
      </article>

      <article class="internship-project" data-reveal>
        <div class="project-evidence project-evidence-text">
          <span>Live product</span>
          <strong>Adaptive plan rebuilt daily</strong>
          <small>Bayesian mastery planning</small>
        </div>
        <div class="project-copy">
          <span class="project-meta">2026 / Adaptive learning</span>
          <h3>MCAT Mastery</h3>
          <p>I designed and built the full-stack product in React and TypeScript on serverless AWS. A Bayesian engine rebuilds each student's daily plan from performance and guides students to full exam mastery up to 1.6x faster than leading prep resources.</p>
          <p class="tech-list">React / TypeScript / AWS Lambda / PostgreSQL / Supabase</p>
          <div class="project-actions">
            <a class="text-link" href="https://d240yranf1s25h.cloudfront.net/" target="_blank" rel="noopener">Open live product</a>
          </div>
        </div>
      </article>
    </div>
  </div>
</section>
~~~

- [ ] **Step 5: Add this compact earlier-builds section**

~~~html
<section class="section earlier-builds-section" id="earlier-builds" aria-labelledby="earlier-builds-title">
  <div class="container">
    <header class="section-heading">
      <h2 id="earlier-builds-title">Earlier builds</h2>
      <p>Two earlier projects that show where my interest in interactive learning and physical systems began.</p>
    </header>
    <div class="earlier-builds">
      <article class="earlier-build" data-reveal>
        <span class="project-meta">2026 / Interactive education</span>
        <h3>Logic Locker Learning</h3>
        <p>Logic Locker began with seven hand-authored detective lessons and grew into a React and Three.js learning game with a 3D campaign, multiplayer, progression, and guarded AI rewrites that preserve the original answer logic.</p>
        <a class="text-link" href="https://github.com/jsonjj/logic-locker-learning" target="_blank" rel="noopener">View repository</a>
      </article>
      <article class="earlier-build" data-reveal>
        <span class="project-meta">2023 / Robotics</span>
        <h3>Foosball Robot</h3>
        <p>I built a Raspberry Pi-controlled system that moves one side of a foosball table so a person can play against the computer.</p>
        <a class="text-link" href="https://github.com/JayTeeSF/foosball_learner" target="_blank" rel="noopener">View repository</a>
      </article>
    </div>
  </div>
</section>
~~~

- [ ] **Step 6: Update the Alpha experience row and selected highlights**

Use this Alpha paragraph:

~~~html
<p>The three products above were my internship work across full-stack development, mobile health, and small language models. <a href="#internship-work">See the three products</a>.</p>
~~~

Replace the complete highlight list with:

~~~html
<div class="achievement-row" data-reveal>
  <span>Stanford University</span>
  <strong>3.99 GPA</strong>
</div>
<div class="achievement-row" data-reveal>
  <span>Design Your Wellness</span>
  <strong>Published on the Apple App Store</strong>
</div>
<div class="achievement-row" data-reveal>
  <span>Diagnostic Distractor SLM</span>
  <strong>Qwen3-4B adapter published on Hugging Face</strong>
</div>
<div class="achievement-row" data-reveal>
  <span>Greene Scholars and 49ers STEM Leadership Institute</span>
  <strong>Long-term STEM enrichment and science-fair recognition</strong>
</div>
~~~

- [ ] **Step 7: Replace the old project CSS with the evidence hierarchy**

~~~css
.section-kicker {
  display: block;
  margin-bottom: 16px;
  color: var(--accent);
  font-family: var(--mono);
  font-size: 0.72rem;
  font-weight: 720;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.internship-list { border-top: 1px solid var(--line); }
.internship-project {
  display: grid;
  grid-template-columns: minmax(280px, 0.8fr) minmax(0, 1.2fr);
  align-items: center;
  gap: clamp(36px, 7vw, 100px);
  padding-block: clamp(48px, 7vw, 82px);
  border-bottom: 1px solid var(--line);
}
.project-evidence {
  min-width: 0;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface-strong);
}
.project-evidence-text {
  display: grid;
  min-height: 270px;
  align-content: space-between;
  padding: clamp(28px, 5vw, 52px);
}
.project-evidence-text span,
.project-evidence-text small {
  color: var(--muted);
  font-family: var(--mono);
  font-size: 0.72rem;
}
.project-evidence-text strong {
  max-width: 12ch;
  font-size: clamp(1.8rem, 3.7vw, 3.5rem);
  font-weight: 730;
  letter-spacing: -0.045em;
  line-height: 1.02;
}
.project-evidence-image { display: block; overflow: hidden; }
.project-evidence-image img { width: 100%; height: auto; }
.project-copy h3,
.earlier-build h3 {
  margin: 14px 0 18px;
  font-size: clamp(1.8rem, 3.3vw, 3.2rem);
  font-weight: 730;
  letter-spacing: -0.045em;
}
.project-copy > p:not(.tech-list),
.earlier-build p { max-width: 62ch; color: var(--muted); }
.project-copy .tech-list { margin: 22px 0; color: var(--text); line-height: 1.7; }
.project-actions { display: flex; flex-wrap: wrap; gap: 14px 28px; }
.earlier-builds {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(40px, 8vw, 104px);
  border-top: 1px solid var(--line);
}
.earlier-build { padding-top: 30px; }
.earlier-build h3 { font-size: clamp(1.5rem, 2.5vw, 2.35rem); }
~~~

Add these rules inside the existing breakpoints:

~~~css
@media (max-width: 980px) {
  .internship-project {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 767px) {
  .internship-project,
  .earlier-builds {
    grid-template-columns: 1fr;
  }

  .internship-project {
    gap: 28px;
  }

  .project-evidence-text {
    min-height: 230px;
  }

  .earlier-build + .earlier-build {
    padding-top: 30px;
    border-top: 1px solid var(--line);
  }
}
~~~

- [ ] **Step 8: Run tests and commit**

~~~bash
node --test tests/site.test.mjs
git add tests/site.test.mjs index.html assets/styles.css
git commit -m "feat: center portfolio on Alpha internship work"
~~~

Expected: all tests pass and the checkpoint commit succeeds.

---

### Task 2: Review the Homepage Checkpoint

**Files:**
- Modify only when review exposes a tested homepage defect.

**Interfaces:**
- Consumes: the homepage checkpoint from Task 1.
- Produces: desktop/mobile and light/dark evidence before supporting pages are changed.

- [ ] **Step 1: Serve the repository**

~~~bash
python3 -m http.server 4173 --directory /Users/jonat/Documents/Codex/2026-08-14/this/work/jonathan-thomas-website
~~~

- [ ] **Step 2: Inspect the homepage at four visual states**

Inspect `http://127.0.0.1:4173/index.html` at 1440 by 1000 and 390 by 844 in both light and dark modes. Confirm the internship label is visible before the three products; Wellness and MCAT evidence panels look intentional; Wayline is uncropped; earlier builds are subordinate; text and controls do not overflow; and the console is error-free.

- [ ] **Step 3: Check progressive behavior**

Confirm keyboard focus is visible, the mobile menu closes with Escape, reduced-motion mode displays every reveal item immediately, and disabling JavaScript leaves the primary navigation and every project link usable.

- [ ] **Step 4: Stop the server and continue**

Stop the local HTTP process. Fix any defect with a failing regression test and an additional local commit before starting Task 3.

---

### Task 3: Align About and Contact With the New Positioning

**Files:**
- Modify: `tests/site.test.mjs:114-127`
- Modify: `about.html:28-76`
- Modify: `contact.html:28-42`

**Interfaces:**
- Consumes: existing supporting-page layouts and shared footer.
- Produces: current interest labels and one Contact-page resume action.

- [ ] **Step 1: Add failing supporting-page assertions**

~~~js
test("supporting pages reflect current interests and avoid duplicate resume actions", async () => {
  const about = await read("about.html");
  for (const interest of [
    "Full-stack products",
    "Mobile health",
    "Small language models",
    "Robotics",
  ]) {
    assert.match(about, new RegExp(">" + interest + "<"));
  }

  const contact = await read("contact.html");
  const start = contact.indexOf('class="contact-links"');
  const end = contact.indexOf("</nav>", start);
  const links = contact.slice(start, end);
  assert.equal((links.match(/Jonathan_Thomas_Resume\.pdf/g) || []).length, 1);
  assert.doesNotMatch(links, /Download resume/);
});
~~~

- [ ] **Step 2: Run the focused test and verify it fails**

~~~bash
node --test --test-name-pattern="supporting pages reflect" tests/site.test.mjs
~~~

Expected: About lacks “Full-stack products” and “Mobile health,” and Contact has two PDF links.

- [ ] **Step 3: Update About's four current interests**

~~~html
<li>Full-stack products</li>
<li>Mobile health</li>
<li>Small language models</li>
<li>Robotics</li>
~~~

Keep the existing personal story and soccer paragraph.

- [ ] **Step 4: Replace Contact's link list with one resume action**

~~~html
<nav class="contact-links" aria-label="Other ways to connect">
  <a href="https://github.com/jsonjj" target="_blank" rel="noopener">GitHub</a>
  <a href="https://www.linkedin.com/in/jonathan-thomas-485b0820a/" target="_blank" rel="noopener">LinkedIn</a>
  <a href="assets/Jonathan_Thomas_Resume.pdf" target="_blank" rel="noopener">Resume PDF</a>
</nav>
~~~

- [ ] **Step 5: Run tests and commit**

~~~bash
node --test tests/site.test.mjs
git add tests/site.test.mjs about.html contact.html
git commit -m "refactor: align supporting pages with current work"
~~~

Expected: all tests pass and the checkpoint commit succeeds.

---

### Task 4: Add Canonical, Social, Structured, and Crawl Metadata

**Files:**
- Modify: `tests/site.test.mjs`
- Modify: `index.html:3-11`
- Modify: `about.html:3-11`
- Modify: `contact.html:3-11`
- Modify: `resume/index.html:3-11`
- Create: `assets/favicon.svg`
- Create: `assets/images/social-preview.svg`
- Create: `assets/images/social-preview.png`
- Create: `robots.txt`
- Create: `sitemap.xml`

**Interfaces:**
- Consumes: canonical origin `https://jsonjj.github.io/jonathan-thomas-website/`.
- Produces: per-page canonical/Open Graph/Twitter metadata, homepage Person JSON-LD, favicon, social preview, robots policy, and sitemap.

- [ ] **Step 1: Add failing metadata tests**

~~~js
const canonicalByPage = new Map([
  ["index.html", "https://jsonjj.github.io/jonathan-thomas-website/"],
  ["about.html", "https://jsonjj.github.io/jonathan-thomas-website/about.html"],
  ["contact.html", "https://jsonjj.github.io/jonathan-thomas-website/contact.html"],
  ["resume/index.html", "https://jsonjj.github.io/jonathan-thomas-website/resume/"],
]);

test("all pages expose complete canonical and social metadata", async () => {
  for (const [page, canonical] of canonicalByPage) {
    const html = await read(page);
    assert.match(html, new RegExp('<link rel="canonical" href="' + canonical));
    assert.match(html, /<link rel="icon" href="(?:\.\.\/)?assets\/favicon\.svg" type="image\/svg\+xml">/);
    assert.match(html, /<meta property="og:title" content="[^"]+">/);
    assert.match(html, /<meta property="og:description" content="[^"]+">/);
    assert.match(html, /<meta property="og:type" content="website">/);
    assert.match(html, /<meta property="og:url" content="https:\/\/jsonjj\.github\.io\/jonathan-thomas-website\/[^"]*">/);
    assert.match(html, /<meta property="og:image" content="https:\/\/jsonjj\.github\.io\/jonathan-thomas-website\/assets\/images\/social-preview\.png">/);
    assert.match(html, /<meta name="twitter:card" content="summary_large_image">/);
    assert.match(html, /<meta name="twitter:image" content="https:\/\/jsonjj\.github\.io\/jonathan-thomas-website\/assets\/images\/social-preview\.png">/);
  }
});

test("homepage includes valid Person JSON-LD", async () => {
  const html = await read("index.html");
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(match, "homepage must include JSON-LD");
  const data = JSON.parse(match[1]);
  assert.equal(data["@type"], "Person");
  assert.equal(data.name, "Jonathan Thomas");
  assert.equal(data.affiliation.name, "Stanford University");
  assert.deepEqual(data.sameAs, [
    "https://github.com/jsonjj",
    "https://www.linkedin.com/in/jonathan-thomas-485b0820a/",
  ]);
});

test("robots, sitemap, favicon, and social preview exist", async () => {
  for (const file of [
    "robots.txt",
    "sitemap.xml",
    "assets/favicon.svg",
    "assets/images/social-preview.png",
  ]) {
    await access(path.join(root, file));
  }
  const robots = await read("robots.txt");
  const sitemap = await read("sitemap.xml");
  assert.match(robots, /Sitemap: https:\/\/jsonjj\.github\.io\/jonathan-thomas-website\/sitemap\.xml/);
  for (const canonical of canonicalByPage.values()) {
    assert.ok(sitemap.includes(canonical), canonical + " missing from sitemap");
  }
});

test("all new-tab links use noopener", async () => {
  for (const page of pages) {
    const html = await read(page);
    for (const tag of html.match(/<a\b[^>]*target="_blank"[^>]*>/g) || []) {
      assert.match(tag, /rel="[^"]*noopener[^"]*"/, tag);
    }
  }
});
~~~

- [ ] **Step 2: Run metadata tests and verify they fail**

~~~bash
node --test --test-name-pattern="canonical|JSON-LD|robots|new-tab" tests/site.test.mjs
~~~

Expected: canonical, social, JSON-LD, favicon, sitemap, and robots assertions fail.

- [ ] **Step 3: Add exact homepage metadata**

~~~html
<link rel="canonical" href="https://jsonjj.github.io/jonathan-thomas-website/">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<meta property="og:title" content="Jonathan Thomas | Stanford CS Student and Builder">
<meta property="og:description" content="Adaptive learning tools, small language models, mobile products, and robotics by Stanford CS student Jonathan Thomas.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://jsonjj.github.io/jonathan-thomas-website/">
<meta property="og:image" content="https://jsonjj.github.io/jonathan-thomas-website/assets/images/social-preview.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Jonathan Thomas | Stanford CS Student and Builder">
<meta name="twitter:description" content="Adaptive learning tools, small language models, mobile products, and robotics.">
<meta name="twitter:image" content="https://jsonjj.github.io/jonathan-thomas-website/assets/images/social-preview.png">
~~~

Use the same image, image-dimension, type, and card tags on the other pages. Use these exact page values:

| Page | title, og:title, twitter:title | description, og:description, twitter:description | canonical and og:url | favicon |
|---|---|---|---|---|
| About | About Jonathan Thomas \| Stanford CS Student | Jonathan Thomas's interests in full-stack products, mobile health, small language models, robotics, and soccer. | https://jsonjj.github.io/jonathan-thomas-website/about.html | assets/favicon.svg |
| Contact | Contact Jonathan Thomas | Email Jonathan Thomas or find his GitHub, LinkedIn, and current resume. | https://jsonjj.github.io/jonathan-thomas-website/contact.html | assets/favicon.svg |
| Resume | Resume \| Jonathan Thomas | Jonathan Thomas's Stanford education, Alpha AI Engineering work, projects, leadership, and technical skills. | https://jsonjj.github.io/jonathan-thomas-website/resume/ | ../assets/favicon.svg |

- [ ] **Step 4: Add exact homepage JSON-LD**

~~~html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Jonathan Thomas",
  "url": "https://jsonjj.github.io/jonathan-thomas-website/",
  "email": "mailto:j2ampn@stanford.edu",
  "affiliation": {
    "@type": "CollegeOrUniversity",
    "name": "Stanford University",
    "url": "https://www.stanford.edu/"
  },
  "sameAs": [
    "https://github.com/jsonjj",
    "https://www.linkedin.com/in/jonathan-thomas-485b0820a/"
  ]
}
</script>
~~~

- [ ] **Step 5: Create the favicon and social-preview source**

`assets/favicon.svg`:

~~~svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-labelledby="title">
  <title id="title">Jonathan Thomas</title>
  <rect width="64" height="64" rx="8" fill="#8c1515"/>
  <path d="M38 14v28c0 8-5 12-13 12-5 0-9-2-12-6l7-6c1 2 3 3 5 3 3 0 4-2 4-5V14h9z" fill="#fbfcfd"/>
</svg>
~~~

`assets/images/social-preview.svg`:

~~~svg
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#111318"/>
  <rect x="72" y="72" width="12" height="486" rx="6" fill="#d65151"/>
  <text x="126" y="258" fill="#f2f4f7" font-family="Avenir Next, Helvetica Neue, sans-serif" font-size="82" font-weight="700" letter-spacing="-3">Jonathan Thomas</text>
  <text x="130" y="331" fill="#a9b0bb" font-family="Avenir Next, Helvetica Neue, sans-serif" font-size="34">Stanford computer science student</text>
  <line x1="130" y1="404" x2="650" y2="404" stroke="#303641" stroke-width="2"/>
</svg>
~~~

Render and inspect:

~~~bash
rsvg-convert -w 1200 -h 630 assets/images/social-preview.svg -o assets/images/social-preview.png
identify -format "%wx%h\n" assets/images/social-preview.png
~~~

Expected: `1200x630`.

- [ ] **Step 6: Create crawl files**

`robots.txt`:

~~~text
User-agent: *
Allow: /

Sitemap: https://jsonjj.github.io/jonathan-thomas-website/sitemap.xml
~~~

`sitemap.xml`:

~~~xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://jsonjj.github.io/jonathan-thomas-website/</loc></url>
  <url><loc>https://jsonjj.github.io/jonathan-thomas-website/about.html</loc></url>
  <url><loc>https://jsonjj.github.io/jonathan-thomas-website/resume/</loc></url>
  <url><loc>https://jsonjj.github.io/jonathan-thomas-website/contact.html</loc></url>
</urlset>
~~~

- [ ] **Step 7: Run tests and commit**

~~~bash
node --test tests/site.test.mjs
git diff --check
git add tests/site.test.mjs index.html about.html contact.html resume/index.html assets/favicon.svg assets/images/social-preview.svg assets/images/social-preview.png robots.txt sitemap.xml
git commit -m "feat: add portfolio search and sharing metadata"
~~~

Expected: all tests pass, diff check emits no output, and the checkpoint commit succeeds.

---

### Task 5: Render the Exact Resume Recommendation PNG

**Files:**
- Create outside repository: `/Users/jonat/Documents/Codex/2026-08-14/this/work/resume-layout/index.html`
- Create outside repository: `/Users/jonat/Documents/Codex/2026-08-14/this/work/resume-layout/render.cjs`
- Create output: `/Users/jonat/Documents/Codex/2026-08-14/this/outputs/Jonathan_Thomas_Resume_Recommended_Layout.png`

**Interfaces:**
- Consumes: approved fixed copy, system Arial font files, and bundled Playwright.
- Produces: a deterministic 1275 by 1650 PNG with exact typography and no watermark.

- [ ] **Step 1: Create the standalone HTML source**

Use this complete document:

~~~html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Jonathan Thomas Resume Layout Recommendation</title>
  <style>
    @font-face {
      font-family: "Resume Arial";
      src: url("file:///System/Library/Fonts/Supplemental/Arial.ttf");
      font-style: normal;
      font-weight: 400;
    }
    @font-face {
      font-family: "Resume Arial";
      src: url("file:///System/Library/Fonts/Supplemental/Arial Bold.ttf");
      font-style: normal;
      font-weight: 700;
    }
    * { box-sizing: border-box; }
    html, body { width: 1275px; height: 1650px; margin: 0; }
    body { background: #dfe3e8; font-family: "Resume Arial", Arial, sans-serif; }
    .page {
      width: 1275px;
      height: 1650px;
      overflow: hidden;
      padding: 68px 82px;
      background: #fff;
      color: #17202a;
    }
    .name { margin: 0; font-size: 37px; line-height: 41px; font-weight: 700; letter-spacing: -0.6px; }
    .contact { margin: 5px 0 19px; font-size: 18px; line-height: 23px; }
    .section { margin-top: 18px; }
    .section-title {
      margin: 0 0 8px;
      padding-bottom: 4px;
      border-bottom: 2px solid #173b57;
      color: #173b57;
      font-size: 19px;
      line-height: 23px;
      font-weight: 700;
      letter-spacing: 0.7px;
    }
    .entry + .entry { margin-top: 11px; }
    .entry-head { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 22px; }
    .entry-title, .entry-date { margin: 0; font-size: 19px; line-height: 23px; font-weight: 700; }
    .entry-date { white-space: nowrap; }
    p, li { font-size: 18px; line-height: 23px; }
    p { margin: 0; }
    ul { margin: 3px 0 0; padding-left: 21px; }
    li { padding-left: 2px; }
    .skill-line + .skill-line { margin-top: 1px; }
  </style>
</head>
<body>
  <main class="page">
    <h1 class="name">JONATHAN THOMAS</h1>
    <p class="contact">j2ampn@stanford.edu | linkedin.com/in/jonathan-thomas-485b0820a | github.com/jsonjj | jsonjj.github.io/jonathan-thomas-website</p>

    <section class="section">
      <h2 class="section-title">EDUCATION</h2>
      <article class="entry">
        <div class="entry-head">
          <h3 class="entry-title">STANFORD UNIVERSITY | B.S. Computer Science</h3>
          <p class="entry-date">Expected June 2029</p>
        </div>
        <p>GPA: 3.99 | Relevant coursework: CS106B, CS103, CS107</p>
      </article>
    </section>

    <section class="section">
      <h2 class="section-title">EXPERIENCE</h2>
      <article class="entry">
        <div class="entry-head">
          <h3 class="entry-title">ALPHA AI ENGINEERING | Artificial Intelligence Engineering Intern</h3>
          <p class="entry-date">Summer 2026</p>
        </div>
        <ul>
          <li><strong>MCAT Mastery:</strong> Designed, built, and launched a React and TypeScript platform on serverless AWS. Implemented a Bayesian engine that rebuilds each student's daily plan from performance and guides students to full exam mastery up to 1.6x faster than leading prep resources.</li>
          <li><strong>Design Your Wellness:</strong> Designed, built, and launched a React Native patient wellness app with Life Design Wellness. Published the app on the Apple App Store for clinic patients to track seven areas including sleep, activity, blood pressure, medications, and wellness progress.</li>
          <li><strong>Diagnostic Distractor SLM:</strong> Fine-tuned and evaluated Qwen3-4B with QLoRA and Unsloth to generate misconception-linked middle-school math distractors. Published the v7.1 adapter on Hugging Face and integrated the verified workflow into an original Unity prototype.</li>
        </ul>
      </article>
      <article class="entry">
        <div class="entry-head">
          <h3 class="entry-title">STANFORD COMPUTER FORUM | Student Ambassador</h3>
          <p class="entry-date">2025-present</p>
        </div>
        <ul><li>Coordinate campus recruiting-event logistics with technology companies and support professional engagement between students and employers.</li></ul>
      </article>
    </section>

    <section class="section">
      <h2 class="section-title">PROJECTS</h2>
      <article class="entry">
        <div class="entry-head">
          <h3 class="entry-title">LOGIC LOCKER LEARNING | React, Three.js, TypeScript, Firebase</h3>
          <p class="entry-date">2026</p>
        </div>
        <ul><li>Built a logic-learning game with seven hand-authored detective lessons, a 3D campaign, multiplayer, progression, and guarded AI prompt rewrites that preserve the original answer logic.</li></ul>
      </article>
      <article class="entry">
        <div class="entry-head">
          <h3 class="entry-title">FOOSBALL ROBOT | Raspberry Pi, motors, JavaScript</h3>
          <p class="entry-date">2023</p>
        </div>
        <ul><li>Built a motor-controlled system that moves one side of a foosball table for player-versus-computer matches.</li></ul>
      </article>
    </section>

    <section class="section">
      <h2 class="section-title">LEADERSHIP &amp; ADDITIONAL EXPERIENCE</h2>
      <article class="entry">
        <div class="entry-head">
          <h3 class="entry-title">STANFORD STUDENT ROBOTICS | Combat Robotics</h3>
          <p class="entry-date">Spring 2026</p>
        </div>
        <ul><li>Design, prototype, model, and test battle robots with a small team for intercollegiate competitions.</li></ul>
      </article>
      <article class="entry">
        <div class="entry-head">
          <h3 class="entry-title">49ERS STEM LEADERSHIP INSTITUTE &amp; GREENE SCHOLARS</h3>
          <p class="entry-date">2015-2025</p>
        </div>
        <ul><li>Completed long-term STEM, research, and science-fair programs, including 300+ annual learning hours through the 49ers institute and multiple Greene Scholars science-fair awards.</li></ul>
      </article>
      <article class="entry">
        <div class="entry-head">
          <h3 class="entry-title">THE BAY CLUBS COMPANY | Summer Camp Counselor</h3>
          <p class="entry-date">Summer 2025</p>
        </div>
      </article>
      <article class="entry">
        <div class="entry-head">
          <h3 class="entry-title">U.S. SOCCER REFEREE FEDERATION | Soccer Referee</h3>
          <p class="entry-date">2022-2025</p>
        </div>
      </article>
    </section>

    <section class="section">
      <h2 class="section-title">TECHNICAL SKILLS</h2>
      <p class="skill-line"><strong>Languages:</strong> C, C++, Java, JavaScript, TypeScript, Python, HTML/CSS, SQL, Shell</p>
      <p class="skill-line"><strong>Frameworks:</strong> React, React Native, Expo, Unity 6</p>
      <p class="skill-line"><strong>Cloud/Data:</strong> AWS Lambda, Supabase, PostgreSQL</p>
      <p class="skill-line"><strong>ML/Tools:</strong> Qwen3-4B, QLoRA, Unsloth, Hugging Face, Git</p>
      <p class="skill-line"><strong>Spoken language:</strong> Spanish (Seal of Biliteracy)</p>
    </section>
  </main>
</body>
</html>
~~~

- [ ] **Step 2: Create the deterministic renderer**

~~~js
const path = require("node:path");
const { chromium } = require("playwright");

const source = path.resolve(__dirname, "index.html");
const output = "/Users/jonat/Documents/Codex/2026-08-14/this/outputs/Jonathan_Thomas_Resume_Recommended_Layout.png";

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1275, height: 1650 },
    deviceScaleFactor: 1,
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("file://" + source, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const metrics = await page.locator(".page").evaluate((element) => ({
    width: element.offsetWidth,
    height: element.offsetHeight,
    scrollHeight: element.scrollHeight,
  }));
  if (metrics.width !== 1275 || metrics.height !== 1650 || metrics.scrollHeight !== 1650) {
    throw new Error("Resume page overflow: " + JSON.stringify(metrics));
  }
  await page.locator(".page").screenshot({ path: output, animations: "disabled" });
  console.log(JSON.stringify(metrics));
  await browser.close();
})();
~~~

- [ ] **Step 3: Render and verify dimensions**

~~~bash
mkdir -p /Users/jonat/Documents/Codex/2026-08-14/this/outputs
NODE_PATH=/Users/jonat/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules \
  /Users/jonat/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node \
  /Users/jonat/Documents/Codex/2026-08-14/this/work/resume-layout/render.cjs
identify -format "%wx%h\n" /Users/jonat/Documents/Codex/2026-08-14/this/outputs/Jonathan_Thomas_Resume_Recommended_Layout.png
~~~

Expected: renderer prints `{"width":1275,"height":1650,"scrollHeight":1650}`; ImageMagick prints `1275x1650`.

- [ ] **Step 4: Inspect the PNG at original resolution**

Verify no clipping or overlap; dates stay inside the right margin; body type remains 18px; the “up to 1.6x faster” qualifier is visible; no watermark, icon, sidebar, photo, skill bar, or text box appears; and whitespace remains below the skills. If vertical fit is tight, reduce section gaps from 18px to 16px and entry gaps from 11px to 9px, then re-render. Do not reduce type.

This task has no repository commit because its source and result intentionally live outside the website repository.

---

### Task 6: Run the Website Visual Preflight

**Files:**
- Modify only when a verification failure has a tested fix.

**Interfaces:**
- Consumes: completed homepage, About, Contact, metadata assets, resume PNG, and public links.
- Produces: a visual and interaction preflight before the web-resume replacement.

- [ ] **Step 1: Run the complete local test suite**

~~~bash
node --test tests/site.test.mjs
node --check assets/site.js
git diff --check
~~~

Expected: every test passes, JavaScript syntax is valid, and diff check emits no output.

- [ ] **Step 2: Verify image artifacts**

~~~bash
identify -format "%f %wx%h\n" assets/images/hero-systems.webp assets/images/about-building.webp assets/images/wayline-route-trial.webp assets/images/social-preview.png
identify -format "%f %wx%h\n" /Users/jonat/Documents/Codex/2026-08-14/this/outputs/Jonathan_Thomas_Resume_Recommended_Layout.png
~~~

Expected: all site-image dimensions are reported and the resume PNG is 1275 by 1650.

- [ ] **Step 3: Check every public project destination**

~~~bash
for url in \
  "https://d240yranf1s25h.cloudfront.net/" \
  "https://apps.apple.com/us/app/design-your-wellness/id6796545460" \
  "https://github.com/jsonjj/diagnostic-distractor-slm" \
  "https://huggingface.co/j2ampn/qwen3-4b-distractor-lora-v7" \
  "https://github.com/jsonjj/logic-locker-learning" \
  "https://github.com/JayTeeSF/foosball_learner"; do
  curl -LIsS --max-time 20 "$url" | sed -n '1p'
done
~~~

Expected: each destination returns a successful or redirect HTTP status. Investigate any 4xx/5xx response before changing a canonical user-owned link.

- [ ] **Step 4: Start a bounded local server**

~~~bash
python3 -m http.server 4173 --directory /Users/jonat/Documents/Codex/2026-08-14/this/work/jonathan-thomas-website
~~~

- [ ] **Step 5: Review the updated Home, About, and Contact routes**

Inspect `index.html`, `about.html`, and `contact.html` at 1440 by 1000 and 390 by 844. Confirm no overflow; the Alpha relationship is clear; text-led Wellness and MCAT panels look intentional; Wayline is uncropped; keyboard navigation, Escape, focus, reduced motion, and JavaScript-free navigation work; and the console has no errors.

- [ ] **Step 6: Review light and dark modes**

Inspect the homepage in both color schemes. Confirm readable contrast, cardinal accents, rules, evidence panels, and focus rings.

- [ ] **Step 7: Check the preflight repository state**

~~~bash
git status --short --branch
git log --oneline --decorate -6
git diff origin/main...HEAD --stat
~~~

Expected: only the approved spec, this plan, website changes, metadata/assets, tests, and implementation commits are ahead of `origin/main`. No server artifact, screenshot, font, or resume-layout source is tracked inside the repository.

- [ ] **Step 8: Stop the local server and continue to Task 7**

Stop the HTTP process. Record the test count and link results for the final verification; do not hand off or deploy yet.

---

### Task 7: Curate the Web Resume and Install Version 12

**Files:**
- Modify: `tests/site.test.mjs:35-44`
- Modify: `resume/index.html:28-253`
- Modify: `assets/styles.css:681-798,1091-1108`
- Replace: `assets/Jonathan_Thomas_Resume.pdf`

**Interfaces:**
- Consumes: approved include/remove list and `/Users/jonat/Downloads/Jonathan Thomas - Comprehensive Resume (12).pdf`.
- Produces: concise web resume, Alpha-nested product bullets, categorical skills, compact secondary experience, and one hero PDF action.

- [ ] **Step 1: Replace the old resume assertion with failing curation tests**

~~~js
test("web resume keeps the strongest facts and nests Alpha products once", async () => {
  const html = await read("resume/index.html");
  for (const required of [
    "GPA: 3.99", "CS106B", "CS103", "CS107", "Alpha AI Engineering",
    "MCAT Mastery", "Design Your Wellness", "Diagnostic Distractor SLM",
    "Stanford Computer Forum", "Logic Locker Learning", "Foosball Robot",
    "Stanford Student Robotics", "The Bay Clubs Company",
    "U.S. Soccer Referee Federation",
  ]) {
    assert.match(html, new RegExp(required));
  }
  for (const removed of [
    "Santa Clara High School", "One Night", "Clue Game", "Harvard CS-50",
    "Stanford Local Programming Contest", "NYLF Engineering", "CNI-X",
    "Amazon Open Innovation", "Logic For All", "SYMSYS1", "MATH21",
    "Ruby", "Proficient", "Familiar",
  ]) {
    assert.doesNotMatch(html, new RegExp(removed));
  }

  const start = html.indexOf('id="alpha-experience"');
  const end = html.indexOf('id="forum-experience"');
  assert.ok(start > -1 && end > start);
  const alpha = html.slice(start, end);
  for (const product of ["MCAT Mastery", "Design Your Wellness", "Diagnostic Distractor SLM"]) {
    assert.match(alpha, new RegExp(product));
    assert.equal((html.match(new RegExp(product, "g")) || []).length, 1);
  }
});

test("web resume uses categorical skills and one hero PDF action", async () => {
  const html = await read("resume/index.html");
  for (const category of ["Languages", "Frameworks", "Cloud/Data", "ML/Tools"]) {
    assert.match(html, new RegExp(">" + category + "<"));
  }
  assert.match(html, /Spanish \(Seal of Biliteracy\)/);
  const start = html.indexOf('class="container page-hero resume-hero"');
  const end = html.indexOf('class="container resume-shell"');
  const hero = html.slice(start, end);
  assert.equal((hero.match(/Jonathan_Thomas_Resume\.pdf/g) || []).length, 1);
  assert.match(hero, /Download comprehensive PDF/);
});
~~~

- [ ] **Step 2: Run the focused tests and verify they fail**

~~~bash
node --test --test-name-pattern="web resume" tests/site.test.mjs
~~~

Expected: the tests expose the old inventory, duplicate product presentation, subjective skills, and two PDF hero actions.

- [ ] **Step 3: Replace the resume hero and table of contents**

~~~html
<section class="container page-hero resume-hero">
  <div class="page-title">
    <h1>Resume</h1>
    <p>Computer science, adaptive learning, mobile products, small language models, and robotics.</p>
  </div>
  <div class="actions">
    <a class="button button-primary" href="../assets/Jonathan_Thomas_Resume.pdf" download>Download comprehensive PDF</a>
  </div>
</section>

<nav class="resume-toc" aria-label="Resume sections">
  <strong>On this page</strong>
  <a href="#education">Education</a>
  <a href="#experience">Experience</a>
  <a href="#projects">Projects</a>
  <a href="#leadership">Leadership</a>
  <a href="#additional">Additional experience</a>
  <a href="#skills">Technical skills</a>
</nav>
~~~

- [ ] **Step 4: Replace the web-resume sections with the exact approved hierarchy**

Implement these sections in this order:

1. Education: Stanford only, B.S. Computer Science, expected June 2029, GPA 3.99, CS106B, CS103, and CS107.
2. Experience: one `article#alpha-experience` containing bullets labeled MCAT Mastery, Design Your Wellness, and Diagnostic Distractor SLM; then `article#forum-experience` for Stanford Computer Forum.
3. Independent projects: Logic Locker Learning and Foosball Robot only.
4. Leadership: Stanford Student Robotics, Combat Robotics; then one combined 49ers STEM Leadership Institute and Greene Scholars entry.
5. Additional experience: one compact Bay Clubs row and one compact U.S. Soccer Referee Federation row.
6. Technical skills: the five groups below.

Use these Alpha bullets verbatim:

~~~html
<ul class="resume-bullets">
  <li><strong>MCAT Mastery:</strong> Designed, built, and launched a React and TypeScript platform on serverless AWS. Implemented a Bayesian engine that rebuilds each student's daily plan from performance and guides students to full exam mastery up to 1.6x faster than leading prep resources.</li>
  <li><strong>Design Your Wellness:</strong> Designed, built, and launched a React Native patient wellness app with Life Design Wellness. Published it on the Apple App Store for clinic patients to track seven areas of wellness.</li>
  <li><strong>Diagnostic Distractor SLM:</strong> Fine-tuned and evaluated Qwen3-4B with QLoRA and Unsloth, published the v7.1 adapter on Hugging Face, and integrated the verified workflow into an original Unity prototype.</li>
</ul>
~~~

Use these skill groups verbatim:

~~~html
<div class="skill-groups">
  <section class="skill-group"><h3>Languages</h3><p>C, C++, Java, JavaScript, TypeScript, Python, HTML/CSS, SQL, Shell</p></section>
  <section class="skill-group"><h3>Frameworks</h3><p>React, React Native, Expo, Unity 6</p></section>
  <section class="skill-group"><h3>Cloud/Data</h3><p>AWS Lambda, Supabase, PostgreSQL</p></section>
  <section class="skill-group"><h3>ML/Tools</h3><p>Qwen3-4B, QLoRA, Unsloth, Hugging Face, Git</p></section>
  <section class="skill-group"><h3>Spoken language</h3><p>Spanish (Seal of Biliteracy)</p></section>
</div>
~~~

Use these exact non-Alpha entries inside the matching sections:

~~~html
<article class="resume-entry">
  <div class="resume-date">2025-present</div>
  <div>
    <h3>Stanford University</h3>
    <p><strong>B.S. Computer Science</strong> / Expected June 2029 / GPA: 3.99</p>
    <p>Relevant coursework: CS106B Programming Abstractions, CS103 Mathematical Foundations of Computing, CS107 Computer Organization and Systems.</p>
  </div>
</article>

<article class="resume-entry" id="forum-experience">
  <div class="resume-date">2025-present</div>
  <div>
    <h3><a href="https://forum.stanford.edu/" target="_blank" rel="noopener">Student Ambassador</a></h3>
    <p><strong>Stanford Computer Forum</strong></p>
    <p>Coordinate campus recruiting-event logistics with technology companies and support professional engagement between students and employers.</p>
  </div>
</article>

<article class="resume-entry">
  <div class="resume-date">2026</div>
  <div>
    <h3><a href="https://github.com/jsonjj/logic-locker-learning" target="_blank" rel="noopener">Logic Locker Learning</a></h3>
    <p>Built a React and Three.js logic-learning game with seven hand-authored detective lessons, a 3D campaign, multiplayer, progression, and guarded AI prompt rewrites that preserve answer logic.</p>
  </div>
</article>

<article class="resume-entry">
  <div class="resume-date">2023</div>
  <div>
    <h3><a href="https://github.com/JayTeeSF/foosball_learner" target="_blank" rel="noopener">Foosball Robot</a></h3>
    <p>Built a Raspberry Pi and motor-controlled system that moves one side of a foosball table for player-versus-computer matches.</p>
  </div>
</article>

<article class="resume-entry">
  <div class="resume-date">Spring 2026</div>
  <div>
    <h3><a href="https://stanfordssr.org/" target="_blank" rel="noopener">Stanford Student Robotics, Combat Robotics</a></h3>
    <p>Design, prototype, model, and test battle robots with a small team for intercollegiate competitions.</p>
  </div>
</article>

<article class="resume-entry">
  <div class="resume-date">2015-2025</div>
  <div>
    <h3>49ers STEM Leadership Institute and Greene Scholars Program</h3>
    <p>Completed long-term STEM, research, and science-fair programs, including 300+ annual learning hours through the 49ers institute and multiple Greene Scholars science-fair awards.</p>
  </div>
</article>

<article class="resume-entry resume-entry-compact">
  <div class="resume-date">Summer 2025</div>
  <div>
    <h3>The Bay Clubs Company</h3>
    <p>Summer Camp Counselor / Led children through sports, games, and educational activities in a safe, inclusive environment.</p>
  </div>
</article>

<article class="resume-entry resume-entry-compact">
  <div class="resume-date">2022-2025</div>
  <div>
    <h3>U.S. Soccer Referee Federation</h3>
    <p>Soccer Referee / Managed games, protected player safety, resolved conflicts, and communicated with coaches and athletes.</p>
  </div>
</article>
~~~

Do not add any removed item.

- [ ] **Step 5: Add list and compact-entry styling**

~~~css
.resume-entry-featured { padding-block: 32px; }
.resume-bullets {
  display: grid;
  gap: 14px;
  max-width: 78ch;
  padding-left: 1.2rem;
  margin: 18px 0 0;
  color: var(--muted);
}
.resume-bullets strong { color: var(--text); }
.resume-entry-compact { padding-block: 20px; }
.skill-groups { grid-template-columns: repeat(2, minmax(0, 1fr)); }
~~~

- [ ] **Step 6: Replace and verify the PDF byte-for-byte**

~~~bash
cp "/Users/jonat/Downloads/Jonathan Thomas - Comprehensive Resume (12).pdf" assets/Jonathan_Thomas_Resume.pdf
shasum -a 256 "/Users/jonat/Downloads/Jonathan Thomas - Comprehensive Resume (12).pdf" assets/Jonathan_Thomas_Resume.pdf
pdfinfo assets/Jonathan_Thomas_Resume.pdf | rg "^Pages:"
pdftotext assets/Jonathan_Thomas_Resume.pdf - | rg "GPA: 3.99|MCAT Mastery|Design Your Wellness|Diagnostic Distractor SLM"
~~~

Expected: the hashes match, `Pages: 1`, and all four text checks match.

- [ ] **Step 7: Run tests and commit**

~~~bash
node --test tests/site.test.mjs
git add tests/site.test.mjs resume/index.html assets/styles.css assets/Jonathan_Thomas_Resume.pdf
git commit -m "feat: curate web resume and update PDF"
~~~

Expected: all tests pass and the checkpoint commit succeeds.

---

### Task 8: Run Final Resume and Repository Verification

**Files:**
- Modify only when a verification failure has a tested fix.

**Interfaces:**
- Consumes: all seven completed tasks.
- Produces: final test evidence, PDF identity evidence, resume-page visual evidence, and a clean handoff.

- [ ] **Step 1: Re-run every automated check**

~~~bash
node --test tests/site.test.mjs
node --check assets/site.js
git diff --check
~~~

Expected: every test passes, JavaScript syntax is valid, and diff check emits no output.

- [ ] **Step 2: Verify the final PDF and PNG**

~~~bash
pdfinfo assets/Jonathan_Thomas_Resume.pdf | rg "^(Pages|Page size):"
shasum -a 256 "/Users/jonat/Downloads/Jonathan Thomas - Comprehensive Resume (12).pdf" assets/Jonathan_Thomas_Resume.pdf
identify -format "%f %wx%h\n" /Users/jonat/Documents/Codex/2026-08-14/this/outputs/Jonathan_Thomas_Resume_Recommended_Layout.png
~~~

Expected: the PDF is one page, the two PDF hashes match exactly, and the PNG is 1275 by 1650.

- [ ] **Step 3: Review the finished Resume route**

Serve the repository on port 4173 and inspect `http://127.0.0.1:4173/resume/` at 1440 by 1000 and 390 by 844 in both color schemes. Confirm Alpha contains all three product bullets; the products do not reappear under Independent projects; the table of contents reaches every section; removed material is absent; the single hero PDF action downloads version 12; skills remain readable; keyboard focus, JavaScript-free navigation, and reduced motion work; and the console is error-free.

- [ ] **Step 4: Inspect final Git state and hand off**

~~~bash
git status --short --branch
git log --oneline --decorate -10
git diff origin/main...HEAD --stat
~~~

Expected: the branch is ahead only by the approved spec, this plan, and implementation checkpoints. Stop the server, report test and link evidence, link the PNG from `outputs/`, and do not push or deploy.
