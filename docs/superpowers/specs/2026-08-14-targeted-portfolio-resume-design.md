# Targeted Portfolio and Resume Evolution

## Summary

Update Jonathan Thomas's existing static portfolio without replacing its visual identity or deployment architecture. The revised site will make Jonathan's strongest current work understandable within one minute, show that MCAT Mastery, Design Your Wellness, and Diagnostic Distractor SLM were all built during his Summer 2026 Alpha AI Engineering internship, and replace promotional or outdated material with concise, verifiable evidence.

The work also includes a deterministic one-page resume mockup as a PNG. The mockup is a formatting and editing recommendation, not a silent replacement for the supplied comprehensive PDF.

## Audience and Success Criteria

The primary audience is technical recruiters and engineering managers evaluating Jonathan for software, AI, and product-engineering internships. Professors, collaborators, and peers are secondary audiences.

The update succeeds when a first-time visitor can answer these questions in under one minute:

1. Who is Jonathan?
2. What did he build at Alpha AI Engineering?
3. Which products are shipped or publicly inspectable?
4. What technical range does he have?
5. How can someone view his resume or contact him?

The finished site must preserve the existing Home, About, Resume, and Contact routes, remain framework-free, and continue to work on GitHub Pages with JavaScript disabled.

## Source of Truth and Claim Policy

The supplied source resume is `/Users/jonat/Downloads/Jonathan Thomas - Comprehensive Resume (12).pdf`. Public product pages and repositories may clarify implementation details, but they must not be used to invent business impact, user counts, or performance claims.

All displayed claims follow these rules:

- The three lead products are explicitly labeled as Alpha AI Engineering internship work. They are not presented a second time as independent projects.
- MCAT Mastery's performance claim stays within the supplied wording: "guides students to full exam mastery up to 1.6x faster than leading prep resources." The site preserves the user's qualifier "up to" and does not add an evaluation method, convert the figure to a percentage, or imply an unsupported controlled study. A future revision may define the baseline and method after Jonathan supplies the supporting artifact.
- Design Your Wellness may state that it is published on the Apple App Store and used by clinic patients because those facts appear in the supplied resume. No patient details, medical outcomes, or screenshots containing personal health data may appear.
- Diagnostic Distractor SLM may use the documented 140-question holdout and 60.4% judged numeric-consistency result only when the repository's evaluation artifacts support the exact wording. Otherwise, the site will describe the published adapter and evaluation workflow without the number.
- On the homepage, Alpha AI Engineering's employer row briefly contextualizes the internship and points to the product section instead of duplicating all three descriptions. On the web resume and resume mockup, the three product contributions are nested beneath the single Alpha internship entry.
- Old links or unverified claims are removed rather than replaced with guessed content.

## Design Direction

This is a targeted evolution of the approved dark/cardinal editorial technology aesthetic.

Preserve:

- Avenir-based typography and system fallbacks.
- Stanford cardinal as the restrained accent color.
- Existing light and dark color-scheme support.
- Eight-pixel corner radii, visible focus states, reduced-motion support, and uncropped project media.
- The current navigation labels, routes, hero artwork, About artwork, and quiet footer pattern.

Change:

- Make content hierarchy and real product evidence carry more visual weight than abstract project art.
- Use one lead internship section containing three distinct product stories.
- Reduce repeated cards, duplicated descriptions, and generic promotional language.
- Use a single-column mobile reading order and readable, horizontally scrollable portrait screenshots when Wellness media is available.

Design dials remain moderate: visual variance 6, motion 4, and information density 4. Motion is limited to brief opacity and transform transitions and becomes instant under `prefers-reduced-motion`.

## Homepage

### Hero

Use a direct introduction rather than a service-style pitch.

Headline:

> Hi, I'm Jonathan.

Supporting copy:

> I'm a Stanford CS student building adaptive learning tools, small language models, and mobile products.

Primary action: `See internship work`, linking to `#internship-work`.

Secondary action: `View resume`, linking to `resume/index.html` through the site's existing relative-path convention.

Retain the current abstract hero artwork because the approved direction is evolutionary rather than a full rebrand. It remains editorial artwork and is never presented as a product screenshot.

### Selected Internship Work

Add a section with `id="internship-work"` and the heading `Selected internship work`.

Context line:

> I built these three products during my Summer 2026 internship at Alpha AI Engineering.

Order the work by strength of public proof:

1. **Design Your Wellness** - Lead with the Apple App Store launch. Explain that Jonathan designed and built a React Native wellness companion with Life Design Wellness for weight, meals, sleep, activity, blood pressure, medication, and wellness-progress tracking. Link to the public App Store listing.
2. **Diagnostic Distractor SLM** - Explain that Jonathan fine-tuned and evaluated Qwen3-4B with QLoRA and Unsloth to generate misconception-linked middle-school math distractors, published the v7.1 adapter, and integrated the verified workflow into an original Unity prototype. Show the real local Wayline Route Trial screenshot. Provide separate GitHub and Hugging Face actions.
3. **MCAT Mastery** - Explain that Jonathan designed and built the full-stack React and TypeScript product on serverless AWS and implemented a Bayesian engine that rebuilds each student's daily plan from performance. Preserve the supplied claim that it guides students to full exam mastery up to 1.6x faster than leading prep resources, without adding a study design or baseline definition. Link to the live product.

Each item includes a short problem/build/outcome narrative, a compact technology line, and direct evidence links. The interface does not repeat mechanical `Problem`, `Build`, and `Outcome` labels on every card.

### Media Rules

- Use `assets/images/wayline-route-trial.webp` for Diagnostic Distractor SLM.
- Capture only a public, logged-out, or fabricated-data state for MCAT Mastery. If no safe state is available, use a text-led composition instead of a fake interface.
- Use an official Design Your Wellness image only when it contains no personal data and is safe to rehost. If that cannot be confirmed from public assets, use a text-led App Store composition instead of downloading patient-facing imagery.
- Retire the abstract `project-distractor.webp`, `project-logic-locker.webp`, and `project-foosball.webp` images from evidence-bearing project placements.
- Every meaningful image has specific alternative text and explicit dimensions. Decorative artwork has empty alternative text.

### Earlier Builds

Add a compact `Earlier builds` section for breadth without competing with the internship work.

- **Logic Locker Learning** - Describe the React and Three.js logic-learning game in one concise paragraph and link to its public repository.
- **Foosball Robot** - Describe the Raspberry Pi and motor-controlled prototype in one concise paragraph and link to its public repository. Keep it text-led until Jonathan has a genuine robot or table photograph.

Do not include One Night, Clue Game, or other unfinished student exercises on the homepage.

### Experience and Highlights

Keep a compact experience sequence for:

- Alpha AI Engineering, with a link back to `#internship-work`.
- Stanford Computer Forum.
- Stanford Student Robotics, Combat Robotics.

Replace the contest placement and long award inventory with a short `Selected highlights` treatment containing:

- Stanford GPA: 3.99.
- Design Your Wellness published on the App Store.
- Qwen3-4B adapter published on Hugging Face.
- Long-term participation in the 49ers STEM Leadership Institute and Greene Scholars Program, compressed into one factual line.

## About Page

Preserve the concise personal narrative and current supporting artwork. Update the interests so they match the current work: full-stack products, mobile health, small language models, interactive learning, robotics, and soccer.

The About page remains personal and first-person. It must not restate every resume bullet or use a recruiting pitch.

## Contact Page

Keep email as the primary action. Retain GitHub and LinkedIn. Show one resume action, not separate view and download controls that lead to the same document.

No form, backend, availability badge, or partnership language is added.

## Web Resume Page

The web resume becomes a curated, one-page-style reading experience rather than a transcription of every historical activity.

Include:

1. **Education** - Stanford University, B.S. Computer Science, expected June 2029, GPA 3.99, and CS106B, CS103, and CS107.
2. **Experience** - Alpha AI Engineering with the three product contributions nested beneath the internship; Stanford Computer Forum.
3. **Independent projects** - Logic Locker Learning and Foosball Robot, kept concise and visually subordinate to Alpha work.
4. **Leadership** - Stanford Student Robotics, Combat Robotics; a concise 49ers STEM Leadership Institute and Greene Scholars line.
5. **Additional experience** - The Bay Clubs Company and U.S. Soccer refereeing, each compressed to one line.
6. **Skills** - Categories named Languages, Frameworks, Cloud/Data, and ML/Tools. Do not use subjective `Proficient` and `Familiar` labels.
7. **Languages** - Spanish, with the Seal of Biliteracy stated compactly.

The skills may include only technologies supported by the supplied resume and public project evidence:

- Languages: C, C++, Java, JavaScript, TypeScript, Python, HTML/CSS, SQL, and Shell.
- Frameworks: React, React Native, Expo, and Unity 6.
- Cloud/Data: AWS Lambda, Supabase, and PostgreSQL.
- ML/Tools: Qwen3-4B, QLoRA, Unsloth, Hugging Face, and Git.

Remove from the web resume:

- Santa Clara High School.
- One Night and Clue Game.
- Harvard CS50.
- Stanford Local Programming Contest placement.
- NYLF Engineering.
- Stanford CNI-X.
- Amazon Open Innovation unless a concrete deliverable is later documented.
- Logic For All.
- The full childhood-award inventory.
- SYMSYS1 and MATH21.
- Ruby.
- Duplicate project entries for the three Alpha products.

The page offers one clear action labeled `Download comprehensive PDF`. Replace `assets/Jonathan_Thomas_Resume.pdf` with the supplied version 12 without altering its contents.

## Resume Recommendation Image

Create a deterministic PNG mockup, not an AI-rendered document, because names, dates, metrics, and typography must be exact.

Output:

- Path: `/Users/jonat/Documents/Codex/2026-08-14/this/outputs/Jonathan_Thomas_Resume_Recommended_Layout.png`
- Canvas: 1275 by 1650 pixels.
- Margins: 82 pixels horizontal and 68 pixels vertical.
- Typeface: Arial Regular from `/System/Library/Fonts/Supplemental/Arial.ttf` and Arial Bold from `/System/Library/Fonts/Supplemental/Arial Bold.ttf`.
- Name: 37 pixels, bold.
- Contact line: 18 pixels.
- Section headings: 19 pixels, uppercase, `#173B57`.
- Entry headings: 19 pixels.
- Body: 18 pixels with 23-pixel line height.
- Layout: single column with restrained rules and visible whitespace at the bottom.
- Exclusions: icons, portrait, skill bars, rating labels, sidebars, text boxes, italics, and decorative graphics.

Render a local HTML and CSS source with Chromium at a 1275 by 1650 viewport, device scale factor 1, default zoom, and animations disabled. Capture the page element rather than relying on an AI image generator. The source may live under the Codex task's `work/` directory but is not added to the portfolio repository.

The rendered content and order are fixed as follows:

```text
JONATHAN THOMAS
j2ampn@stanford.edu | linkedin.com/in/jonathan-thomas-485b0820a | github.com/jsonjj | jsonjj.github.io/jonathan-thomas-website

EDUCATION
STANFORD UNIVERSITY | B.S. Computer Science                                  Expected June 2029
GPA: 3.99 | Relevant coursework: CS106B, CS103, CS107

EXPERIENCE
ALPHA AI ENGINEERING | Artificial Intelligence Engineering Intern              Summer 2026
• MCAT Mastery: Designed, built, and launched a React and TypeScript platform on serverless AWS. Implemented a Bayesian engine that rebuilds each student's daily plan from performance and guides students to full exam mastery up to 1.6x faster than leading prep resources.
• Design Your Wellness: Designed, built, and launched a React Native patient wellness app with Life Design Wellness. Published the app on the Apple App Store for clinic patients to track seven areas including sleep, activity, blood pressure, medications, and wellness progress.
• Diagnostic Distractor SLM: Fine-tuned and evaluated Qwen3-4B with QLoRA and Unsloth to generate misconception-linked middle-school math distractors. Published the v7.1 adapter on Hugging Face and integrated the verified workflow into an original Unity prototype.

STANFORD COMPUTER FORUM | Student Ambassador                                  2025-present
• Coordinate campus recruiting-event logistics with technology companies and support professional engagement between students and employers.

PROJECTS
LOGIC LOCKER LEARNING | React, Three.js, TypeScript, Firebase                          2026
• Built a logic-learning game with seven hand-authored detective lessons, a 3D campaign, multiplayer, progression, and guarded AI prompt rewrites that preserve the original answer logic.

FOOSBALL ROBOT | Raspberry Pi, motors, JavaScript                                      2023
• Built a motor-controlled system that moves one side of a foosball table for player-versus-computer matches.

LEADERSHIP & ADDITIONAL EXPERIENCE
STANFORD STUDENT ROBOTICS | Combat Robotics                                  Spring 2026
• Design, prototype, model, and test battle robots with a small team for intercollegiate competitions.

49ERS STEM LEADERSHIP INSTITUTE & GREENE SCHOLARS                              2015-2025
• Completed long-term STEM, research, and science-fair programs, including 300+ annual learning hours through the 49ers institute and multiple Greene Scholars science-fair awards.

THE BAY CLUBS COMPANY | Summer Camp Counselor                                Summer 2025
U.S. SOCCER REFEREE FEDERATION | Soccer Referee                                 2022-2025

TECHNICAL SKILLS
Languages: C, C++, Java, JavaScript, TypeScript, Python, HTML/CSS, SQL, Shell
Frameworks: React, React Native, Expo, Unity 6
Cloud/Data: AWS Lambda, Supabase, PostgreSQL
ML/Tools: Qwen3-4B, QLoRA, Unsloth, Hugging Face, Git
Spoken language: Spanish (Seal of Biliteracy)
```

The design uses right-aligned date columns only within each entry's single header row. Bullets wrap beneath the left edge of their text, section gaps are 18 pixels, entry gaps are 11 pixels, and no content may cross the 82-pixel page margins. If the fixed copy would overflow, reduce vertical gaps before reducing type; body text must remain 18 pixels. The filename identifies the result as a recommended layout, and no sample watermark or label appears inside the design.

## Search and Sharing Metadata

Use the canonical origin `https://jsonjj.github.io/jonathan-thomas-website/`.

Add to every HTML page:

- A unique title and description.
- A canonical URL.
- Open Graph and Twitter Card metadata.
- A local favicon.

Add `Person` JSON-LD to the homepage with Jonathan's name, Stanford affiliation, GitHub, LinkedIn, and site URL. Do not add unverifiable job titles or schema claims.

Add root-level `robots.txt` and `sitemap.xml` covering Home, About, Resume, and Contact. Create one 1200 by 630 social-preview image that matches the existing dark/cardinal visual system and contains only Jonathan's name and factual role description.

## Architecture and Files

Keep the current static architecture:

- `index.html` owns homepage structure and metadata.
- `about.html`, `contact.html`, and `resume/index.html` own page-specific content and metadata.
- `assets/styles.css` owns shared tokens, layouts, responsive rules, and focus/motion behavior.
- `assets/site.js` remains responsible only for existing navigation and progressive enhancements; no new content depends on JavaScript.
- `assets/images/` contains optimized local media and sharing assets.
- `tests/site.test.mjs` verifies content hierarchy, routes, local assets, links, accessibility conventions, and SEO files.

No framework, package dependency, contact backend, analytics product, CMS, or build system is introduced.

## Responsive and Accessibility Requirements

- Desktop content remains within the existing readable maximum width.
- Below 768 pixels, all primary content follows one column with at least 20 pixels of horizontal padding.
- Portrait app imagery, if included, scrolls horizontally on small screens rather than shrinking below readable size.
- Controls retain comfortable touch targets and visible keyboard focus.
- Heading levels follow document order.
- External links opened in a new tab include `rel="noopener"` or stronger.
- Color contrast remains WCAG AA in light and dark modes.
- The site remains readable and navigable without JavaScript.
- `prefers-reduced-motion: reduce` disables nonessential animation.

## Failure and Fallback Behavior

- If a safe MCAT or Wellness screenshot cannot be obtained, the associated project uses a deliberately text-led composition. No fabricated screenshot is substituted.
- If a public external link fails during final verification, keep it only when it is the user's verified canonical destination and note the transient failure; otherwise remove it.
- If the exact Diagnostic evaluation result cannot be substantiated from repository artifacts, omit the number while retaining the verified publication and workflow facts.
- If the site's preferred font is unavailable, the existing system-sans stack renders the content without layout failure.
- JavaScript failure may remove enhancement motion or menu convenience but may not hide navigation or project links.

## Testing and Acceptance

Implementation follows test-driven development. Content and metadata assertions are added first and observed failing before production files change.

Automated acceptance checks must confirm:

- All three Alpha products appear and are explicitly associated with the internship.
- MCAT, App Store, GitHub, and Hugging Face destinations are correct.
- Removed resume material is absent from `resume/index.html`.
- Skills use the four required categories and the resume page has one PDF action.
- The supplied PDF is installed at the stable existing asset path.
- Every local link and image resolves.
- External new-tab links use safe `rel` values.
- Canonical, Open Graph, Twitter, JSON-LD, sitemap, robots, and favicon assets exist and are internally consistent.
- Existing dark-mode, reduced-motion, navigation, no-crop, and no-JavaScript tests continue to pass.

Manual acceptance checks cover desktop and mobile screenshots of every route, overflow at narrow widths, keyboard navigation, contrast, image legibility, and the rendered resume PNG at full resolution.

## Non-Goals

- Replacing the current design with a new visual brand.
- Publishing or deploying changes without a separate explicit request.
- Rewriting or silently altering the supplied comprehensive PDF.
- Adding a blog, CMS, analytics, contact form, or private project source.
- Inventing screenshots, metrics, users, medical outcomes, or client endorsements.
