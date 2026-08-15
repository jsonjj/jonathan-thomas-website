# Resume-Aligned Portfolio Overhaul

## Summary

Evolve Jonathan Thomas's existing static portfolio into a recruiter-first case-study site that matches the accuracy, hierarchy, and credibility of his final resume. Preserve the current GitHub Pages architecture, route structure, cardinal accent, accessibility fundamentals, and fast loading behavior. Replace generic artwork, duplicated sections, and stale claims with real project evidence and concise, verified writing.

The source of truth is `/Users/jonat/Downloads/Jonathan Thomas - Comprehensive Resume (17).pdf` plus public project repositories and product pages. Public sources may clarify implementation details and provide screenshots, but they must not be used to invent impact, users, results, or ownership.

## Audience and Success Criteria

The primary audience is technical recruiters and engineering managers evaluating Jonathan for software engineering, applied AI, product engineering, and educational technology internships. Professors, collaborators, and peers are secondary audiences.

Within one minute, a visitor should understand:

1. Jonathan is a Stanford computer science student.
2. His strongest experience is an eight-week Alpha AI Engineering internship.
3. He led a three-person team for MCAT Mastery.
4. He independently developed Diagnostic Distractor SLM and Logic Locker.
5. He independently shipped Design Your Wellness outside the Alpha internship.
6. His work is backed by inspectable products, repositories, evaluation results, and public releases.
7. His resume, GitHub, LinkedIn, and email are immediately accessible.

The finished site must remain useful with JavaScript disabled, render without horizontal overflow at 320 pixels, preserve all current public routes, and keep the homepage concise enough for a recruiter to scan.

## Existing-Site Audit

### Preserve

- Static HTML, CSS, and progressive JavaScript architecture.
- Existing Home, About, Resume, and Contact routes.
- GitHub Pages compatibility and relative links.
- Stanford cardinal as the only accent color.
- Cool neutral light and dark themes.
- Avenir-based typography with strong system fallbacks unless a legally redistributable local font is added.
- Eight-pixel radius system.
- Visible keyboard focus, skip links, semantic landmarks, reduced-motion support, and accessible navigation.
- Canonical URLs, social metadata, Person JSON-LD, sitemap, robots file, and local favicon.
- Hairline separators, restrained monospace metadata, and direct first-person writing.

### Correct

- Alpha internship work is MCAT Mastery, Diagnostic Distractor SLM, and Logic Locker.
- Design Your Wellness is an independent project, not Alpha internship work.
- MCAT Mastery was led by Jonathan with a three-person team.
- Diagnostic Distractor SLM and Logic Locker were independently developed by Jonathan.
- Replace the stale `up to 1.6x faster` claim with the modeled approximately 200-hour path to the platform's mastery threshold, about 38 percent below the 325-plus-hour provider benchmark.
- Add the Diagnostic frozen 140-question holdout and 60.4 percent judged numeric-consistency result.
- Add Computer Forum's nearly 30 recruiting events.
- Describe the Foosball Robot as autonomous, camera-tracked, and motor-actuated.
- Use `U.S. Soccer Federation`, `Certified Soccer Referee`, and `2022-present` on the web resume.
- Include Three.js and Firebase in technical skills.
- Replace the bundled version-12 PDF with resume version 17.

### Retire

- Generic abstract hero and About artwork.
- Text-only fake evidence cards where real product media is available.
- The repeated homepage achievements section.
- The duplicate Alpha explanation in the later Experience section.
- The stale content tests that enforce the wrong Alpha grouping and old MCAT claim.
- Generic repeated link labels such as `View repository` when a project-specific label is clearer.
- Unverified website-only claims, including science-fair awards not present in the final resume.

## Design Read

Reading this as a developer portfolio for technical hiring managers, with a confident editorial-technology language, real product evidence, and restrained motion.

- `DESIGN_VARIANCE: 7` - asymmetric enough to feel personal without slowing scanning.
- `MOTION_INTENSITY: 5` - brief entrance and hover feedback only.
- `VISUAL_DENSITY: 4` - enough evidence for technical evaluation with generous reading space.
- Redesign mode: targeted evolution. Preserve the recognizable system while replacing weak compositions and inaccurate content.

## Visual System

### Color

- Keep the existing cool off-white light canvas and charcoal dark canvas.
- Keep Stanford cardinal as the single accent.
- Improve dark-theme accent contrast to at least WCAG AA for normal text.
- Use no neon effects, outer glows, or unrelated gradients.
- Apply one page-level theme at a time. Sections may vary only within the same neutral family.

### Typography

- Keep a strong sans-serif display hierarchy and readable sans-serif body text.
- Use monospace only for dates, technology metadata, and compact evidence labels.
- Keep hero copy to a two-line maximum at desktop.
- Use direct language and concrete verbs. Avoid slogans that overstate impact.

### Shape and Material

- Maintain eight-pixel radii for media, buttons, and bordered surfaces.
- Use cards only where a contained media artifact needs one.
- Prefer whitespace and sparse separators for text hierarchy.
- Use tinted shadows only on media that needs physical separation from the background.

## Site Architecture

Preserve these public pages and paths:

- `/index.html`
- `/about.html`
- `/resume/`
- `/contact.html`

Preserve the canonical origin `https://jsonjj.github.io/jonathan-thomas-website/` and existing navigation labels.

The site remains framework-free. No runtime dependency or build step is added. Shared styles remain in `assets/styles.css`, progressive interactions remain in `assets/site.js`, and tests use Node's built-in test runner plus browser QA scripts outside the deployed site.

## Homepage

### Navigation

- Keep one-line desktop navigation and the existing accessible mobile menu.
- Keep the header under 80 pixels tall.
- Preserve current route labels and `aria-current` behavior.
- Keep the site name visible as `Jonathan Thomas`.

### Hero

Use an asymmetric two-column composition that fits within the initial desktop viewport.

Primary headline:

> I build adaptive learning products.

Supporting copy:

> Stanford CS student working across full-stack systems, applied machine learning, and interactive education.

Primary action: `View Alpha work`, linking to `#alpha-work`.

Secondary action: `Resume PDF`, linking to the current PDF.

The right side uses real project media, not abstract shapes or a simulated interface. Prefer a restrained montage made from two or three authentic screenshots from MCAT Mastery, Diagnostic Distractor SLM, and Logic Locker. If an authenticated product cannot be captured safely, use a public logged-out state, repository media, or omit that image rather than fabricating one.

### Alpha AI Engineering

Use `id="alpha-work"` and place the role context before the three projects.

Context:

- Alpha AI Engineering.
- Artificial Intelligence Engineering Intern.
- Summer 2026.
- Selective eight-week program for Stanford, MIT, and UT Austin students building education products with AI.

Present the projects in final-resume order and give each a distinct composition.

#### MCAT Mastery

- Jonathan led a three-person team.
- The product is an adaptive React and TypeScript MCAT platform on serverless AWS.
- A Bayesian engine rebuilds each student's daily plan.
- The modeled approximately 200-hour path to the platform's mastery threshold is about 38 percent below the 325-plus-hour provider benchmark.
- Label the comparison as modeled and estimated, not as a measured user outcome.
- Link to the public product or repository only when the destination is stable and safe.

#### Diagnostic Distractor SLM

- Jonathan independently fine-tuned and evaluated Qwen3-4B using QLoRA and Unsloth.
- The system generates misconception-linked middle-school math distractors.
- Judged numeric consistency improved from approximately 0 percent to 60.4 percent on a frozen 140-question holdout.
- The v7.1 adapter is published on Hugging Face.
- The workflow was integrated into an original Unity learning-game prototype.
- Show the real Wayline Route Trial screenshot prominently.
- Link separately to the repository and Hugging Face adapter with project-specific labels.

#### Logic Locker

- Jonathan independently designed and built the product.
- It is a React, TypeScript, and Three.js 3D prison-break game teaching middle-school deductive reasoning across seven hand-authored sectors.
- The adaptive mastery loop uses retrieval practice, skill interleaving, spaced audits, and prerequisite rerouting.
- It includes OpenAI personalization and Firebase multiplayer for two to six players.
- Use a real game screenshot from the public project or repository.
- Link to the repository with a project-specific label.

The three cases must not use three identical cards. MCAT receives the lead composition, Diagnostic uses a media-led composition, and Logic Locker uses a compact full-width or offset composition.

### Independent Projects

Use the heading `Independent projects`.

#### Design Your Wellness

- Present as the lead independent project.
- Jonathan independently designed, built, and launched the React Native app with Life Design Wellness.
- The product is published on the Apple App Store.
- Describe the seven tracked wellness areas without making medical-outcome claims.
- Use public App Store screenshots that contain no personal health information.
- Link to the App Store with a specific label.

#### Foosball Robot

- Present as a compact robotics project.
- Describe the autonomous Raspberry Pi system, camera-based ball tracking, and motor actuation during human-versus-computer play.
- Use the real foosball photo already present in the public repository.
- Keep the existing repository link only if its ownership and destination remain intentional.

### Experience and Activities

Keep this section compact and remove the duplicate Alpha row.

- Stanford Computer Forum, Student Ambassador, 2025-present: coordinated logistics for nearly 30 recruiting events with technology-company representatives.
- Stanford Student Robotics, Combat Robotics, Spring 2026: designed, prototyped, modeled, and tested battle robots with a small team.

Bay Clubs, U.S. Soccer, 49ers STEM Leadership Institute, and Greene Scholars remain on the web resume rather than lengthening the homepage.

### Personal Coda and Contact

End the homepage with one short personal paragraph connecting building, soccer, and collaborative learning. Use one contact intent labeled `Email Jonathan`. Footer links remain Email, GitHub, LinkedIn, and Resume PDF.

## About Page

- Keep the page personal rather than repeating the resume.
- Replace the generic abstract artwork with real project or robotics photography when it adds context.
- Use a concise narrative about making things, coding as a creative outlet, collaborative STEM communities, and soccer.
- Remove the long interest-pill treatment if it repeats topics already visible on the homepage.
- End with links to work and email, each with a distinct intent.

## Resume Page

Mirror resume version 17's hierarchy and facts:

1. Education.
2. Experience: Alpha AI Engineering and Stanford Computer Forum.
3. Projects: Design Your Wellness and Foosball Robot.
4. Activities and Programs: Stanford Student Robotics, 49ers STEM Leadership Institute, and Greene Scholars Program.
5. Additional Experience: The Bay Clubs Company and U.S. Soccer Federation.
6. Technical Skills.

Nest MCAT Mastery, Diagnostic Distractor SLM, and Logic Locker beneath Alpha. Do not place Design Your Wellness beneath Alpha.

Use one primary action labeled `Download resume PDF`. Replace `assets/Jonathan_Thomas_Resume.pdf` byte-for-byte with resume version 17.

## Contact Page

- Keep email as the primary contact method.
- Retain GitHub, LinkedIn, and Resume PDF.
- Use concise, professional copy.
- Do not add a contact form, backend, availability badge, or unsupported status claim.

## Media and Asset Rules

- Prefer authentic product and robotics imagery over illustrations.
- Preserve original aspect ratios and explicit image dimensions.
- Never crop content screenshots in a way that hides important interface context.
- Use WebP for site media and retain the source resolution needed for sharp high-density displays.
- Lazy-load below-fold media.
- Meaningful images receive specific alternative text. Decorative images use empty alternative text.
- No private data, authenticated account details, or patient information may appear.
- Do not build fake product screenshots from styled HTML or CSS.

## Motion and Interaction

- Keep the existing IntersectionObserver-based reveal system or an equally small progressive alternative.
- Animate only opacity and transform.
- Use motion to establish reading order and provide interaction feedback.
- Do not add scroll hijacking, parallax, perpetual animation, custom cursors, or a global scroll listener.
- Respect `prefers-reduced-motion` by making all reveals immediate.
- Keep tactile button and link feedback subtle.

## Responsive Behavior

- Desktop uses asymmetric grids and varied project compositions.
- Below 768 pixels, every multi-column section becomes a strict single column.
- Hero media follows the hero copy on mobile.
- Primary mobile actions may be full width.
- Reduce current mobile section padding so the page remains calm without becoming excessively long.
- Navigation, link groups, metadata, and technology lines must wrap without clipping.
- Verify at 320, 390, 768, 1024, and 1440 pixels.

## Accessibility

- Preserve skip links, semantic landmarks, heading order, visible focus, and keyboard navigation.
- Maintain WCAG AA contrast in both color schemes.
- Improve the dark cardinal token where it currently falls below 4.5:1 for normal text.
- Give external links destination-specific accessible text.
- Keep mobile navigation operable with keyboard, Escape, and JavaScript disabled.
- Run automated accessibility checks when tooling is available and complete a manual keyboard pass.

## SEO and Sharing

- Preserve current canonical routes and unique page metadata.
- Update descriptions to reflect adaptive learning, applied AI, full-stack development, and shipped products.
- Keep Person JSON-LD factual and limited to verified identity, affiliation, and profile links.
- Update the social-preview image to match the final visual system and current positioning.
- Keep robots and sitemap files synchronized with all four public routes.
- Do not claim the production sitemap or preview is live until the branch is explicitly deployed.

## Testing Strategy

Follow test-first development for content and behavior changes.

1. Update Node tests to require the correct Alpha project grouping and verify they fail against the current site.
2. Add tests rejecting the stale `1.6x` claim and version-12 content.
3. Add tests requiring the modeled MCAT comparison, Diagnostic holdout result, Computer Forum event count, autonomous Foosball description, current U.S. Soccer entry, Three.js, and Firebase.
4. Add structure tests for project-specific link labels, preserved routes, metadata, alt text, and local assets.
5. Preserve progressive-navigation and no-global-scroll-listener tests.
6. Run rendered-browser smoke tests at desktop and mobile sizes.
7. Verify menu behavior, Escape handling, focus visibility, no horizontal overflow, and both color schemes.
8. Run HTML/link checks, JavaScript syntax checks, `git diff --check`, and the full Node test suite.
9. Compare the bundled resume PDF SHA-256 hash against resume version 17 during final verification.

## Scope Boundaries

- Do not add a framework, package manager, backend, CMS, analytics platform, contact form, or deployment workflow.
- Do not change public route slugs or primary navigation labels.
- Do not publish, push, or deploy without separate authorization.
- Do not invent adoption numbers, user outcomes, awards, rankings, or performance measurements.
- Do not add work that is absent from the final resume or verified public repositories merely to make the site look fuller.

## Acceptance Criteria

- The homepage shows the correct three Alpha projects and the correct two independent projects.
- Every ownership statement matches resume version 17.
- The MCAT comparison is explicitly modeled and estimated.
- The Diagnostic result includes 60.4 percent and the frozen 140-question holdout.
- The current resume PDF is bundled and linked from every page.
- Generic artwork and repeated achievements are removed.
- At least three authentic project or robotics images appear across the site.
- All four routes work with and without JavaScript.
- The site has no horizontal overflow at 320 pixels.
- Light and dark modes maintain readable contrast and coherent hierarchy.
- All automated tests, browser smoke tests, link checks, syntax checks, and diff checks pass.
- A local preview is opened for Jonathan after verification.
