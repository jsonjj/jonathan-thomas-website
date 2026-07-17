# Jonathan Thomas Portfolio Redesign

## Summary

Redesign the existing personal website into a broad portfolio with a clear internship-recruiting emphasis. The finished site should make Jonathan's strongest current work immediately visible, communicate his interests in AI, learning technology, logic, and robotics, and feel intentionally designed rather than assembled from a generic portfolio template.

The redesign will preserve the existing static architecture and routes while replacing the current visual language, updating outdated resume content, and giving the homepage enough depth to serve as the primary introduction.

## Audience and Primary Job

The site serves three audiences:

1. Technical recruiters and engineering managers evaluating Jonathan for internships.
2. Collaborators, professors, and peers who want a broad view of his work and interests.
3. People following a direct project, GitHub, LinkedIn, or resume link.

The primary job is to help a recruiter understand Jonathan's focus, strongest projects, and relevant experience within one minute. The secondary job is to present a fuller personal identity without turning the site into a long-form autobiography.

## Current-State Audit

### What works

- The site is lightweight and deployable as static HTML, CSS, and JavaScript.
- Home, About, Resume, and Contact routes already exist.
- GitHub, LinkedIn, email, and resume download paths are centralized or easy to preserve.
- The existing dark presentation provides a starting point for a technical identity.

### What needs to change

- The homepage contains only a name, school affiliation, and links. It does not show projects, experience, interests, or personality.
- The resume page is out of sync with the supplied resume. It shows older projects and an outdated GPA.
- The About page is unfinished and too long for its current structure.
- The design relies on a centered glass-like card, blue-gray glow, repeated rounded containers, decorative dots, and pills. These patterns make the site feel generic.
- The project hierarchy is weak. Recent work in AI and learning technology should lead, while older experiments should provide supporting breadth.
- The navigation wraps on small screens instead of becoming a deliberate mobile control.
- The back-to-top control and scroll listener add unnecessary interface weight to short pages.

## Design Direction

Reading this as: a personal computer science portfolio for recruiters and peers, with a confident, curious, builder-focused language, leaning toward a project-first editorial technology aesthetic.

Redesign mode: full visual overhaul with route, navigation-label, link, and factual-content preservation.

Design dials:

- `DESIGN_VARIANCE: 7` - asymmetric enough to feel authored, while remaining easy for recruiters to scan.
- `MOTION_INTENSITY: 4` - restrained sequencing and interaction feedback, without cinematic scroll behavior.
- `VISUAL_DENSITY: 4` - enough information to demonstrate substance, with generous spacing around major work.

## Visual System

### Palette

The site uses a cold neutral foundation and Stanford cardinal as the only accent family.

Light mode:

- Canvas: `#F2F4F7`
- Surface: `#FBFCFD`
- Primary text: `#15171A`
- Secondary text: `#5E6673`
- Lines: `#CFD5DE`
- Accent: `#8C1515`

Dark mode:

- Canvas: `#111318`
- Surface: `#181B21`
- Primary text: `#F2F4F7`
- Secondary text: `#A9B0BB`
- Lines: `#303641`
- Accent: `#D65151`

The browser's color-scheme preference selects the mode. Individual sections do not invert theme. Gradients, if used inside the original hero artwork, remain subtle and neutral. The UI does not use glow effects or gradient text.

### Typography

- Display and body: Avenir Next with modern system-sans fallbacks.
- Technical metadata: the platform's native monospace stack.
- Headlines rely on weight, width, and tight spacing instead of extreme size.
- Body copy stays conversational and specific.
- Utility type is reserved for technology labels, dates, and compact metadata. It is not used as decorative section numbering.

### Shape and Material

- Global corner radius: `8px` for images, controls, and surfaced containers.
- Buttons use the same radius and include a visible active press state.
- Project groupings rely on layout, spacing, and selective borders before card elevation.
- Shadows are rare, soft, and tinted to the current canvas.
- Decorative status dots, glass panels, large pills, and repeated boxed sections are removed.

### Signature Element

The homepage is remembered for an asymmetric wall of real project imagery. One lead project receives a wide editorial composition, while supporting projects use different proportions and text placement. Every project exposes a clear problem, build, and outcome without turning those labels into a repeated card template.

## Information Architecture

The existing routes and primary navigation labels remain:

- `index.html` - Home
- `about.html` - About
- `resume/index.html` - Resume
- `contact.html` - Contact

Existing URL paths and resume download behavior remain stable.

## Homepage Design

### Navigation

The desktop navigation is a single 64-72px line with Jonathan's name on the left and Home, About, Resume, and Contact on the right. The current-page state is shown with typography and a restrained underline, not a filled pill.

Below 768px, the navigation becomes a compact accessible menu. The menu button exposes its expanded state, supports keyboard use, closes after navigation, and does not prevent access when JavaScript is unavailable.

### Hero

The hero uses an asymmetric two-column layout on desktop and a single-column layout on mobile.

Headline:

> I build tools that make hard ideas easier to learn.

Supporting line:

> Stanford CS student working across learning technology, AI, and interactive systems.

Actions:

- Primary: View projects
- Secondary: View resume

The text stack contains no extra badges, status strips, or social-proof fragments. The full hero and both actions fit within the initial desktop viewport.

The visual side uses one original abstract raster composition informed by logic diagrams, mechanical structure, and connected learning. It contains no generated text, fake interface, fabricated metric, or simulated project screenshot.

### Selected Projects

The homepage leads with three projects from the supplied resume:

1. Diagnostic Distractor SLM
2. Logic Locker Learning
3. Foosball Robot

Diagnostic Distractor SLM receives the largest placement because it best connects Jonathan's current AI work, educational focus, model training, and Unity prototyping. Logic Locker demonstrates product and frontend depth. Foosball Robot adds physical-computing range.

Each project includes:

- Project name and year.
- A concise statement of the problem or learning goal.
- Jonathan's contribution and the resulting working system.
- A short technology line.
- A direct repository or project link.
- Real project imagery sourced from the public project repository when available.

Clue Game and One Night appear in a compact supporting-project area or on the Resume page. Their presentation is honest about scope and completion.

### Experience

The homepage highlights:

- Alpha AI Engineering
- Stanford Computer Forum
- Stanford Student Robotics, Combat Robotics

This section uses a compact timeline-like composition without generic step numbers or a row of equal cards. Employment and involvement are visually distinguished through role, organization, date, and one concise contribution statement.

### Personal Introduction

A short section connects Jonathan's interests in logic, education, robotics, and community. It replaces the unfinished homepage absence without copying the full About narrative. The section links to About for readers who want more context.

### Footer

The footer provides one clear contact invitation followed by email, GitHub, LinkedIn, and resume links. CTA labels remain consistent across the site. It does not include decorative build numbers, location weather, status dots, or filler text.

## About Page

The About page replaces the unfinished essay with a concise personal narrative in three parts:

1. Early curiosity and building through Lego and problem-solving.
2. The shift from physical building to code, AI, logic, and interactive systems.
3. The motivation to make technical learning more accessible and to work across communities.

The rewrite retains Jonathan's perspective and background without overstating impact or presenting a generic mission statement. The page includes one supporting visual and a short set of current interests, not a biography card grid.

## Resume Page

The website resume is synchronized with the supplied July 2026 content.

Required factual updates include:

- Stanford GPA: 3.99.
- Coursework includes CS107.
- Diagnostic Distractor SLM and Logic Locker Learning are added as the leading projects.
- Alpha AI Engineering is described as an Artificial Intelligence Engineering Internship for Summer 2026.
- Stanford Student Robotics and the Stanford Local Programming Contest are represented.
- Current technical skills include C and Firebase at the proficiency levels stated in the supplied resume.

The page remains a readable web resume with direct PDF viewing and download. Desktop presentation may use a sticky section index. Mobile presentation uses normal document flow and a compact section navigator. Content is not hidden behind a one-section-at-a-time interface.

## Contact Page

The Contact page is intentionally simple. It includes:

- `j2ampn@stanford.edu`
- LinkedIn
- GitHub
- Resume download

There is no contact form because the current site has no backend and a form would create failure states without adding value. Email remains the primary action.

## Assets

- Real screenshots or photographs are sourced from Jonathan's public project repositories where they exist.
- One original hero raster is generated specifically for the design and used as editorial artwork, not evidence of a project.
- A supporting About visual may reuse a real project or robotics image when suitable.
- Missing project imagery is represented with a clearly editorial, non-interface visual rather than a fabricated screenshot.
- All raster assets are compressed, dimensioned, and provided with meaningful alternative text.

## Motion and Interaction

Motion communicates hierarchy and feedback only:

- Hero copy and visual enter in a short staged sequence on initial load.
- Major project media reveal once as they enter the viewport.
- Links, buttons, and project media provide restrained hover and active feedback.
- Mobile navigation uses a short opacity and transform transition.

The site does not use parallax, scroll hijacking, infinite marquees, custom cursors, or continuous pointer tracking. All motion is limited to transform and opacity and is disabled or made instant when reduced motion is preferred.

## Responsive Behavior

- Desktop, 1024px and wider: asymmetric 12-column compositions with a maximum content width near 1240px.
- Tablet, 768-1023px: simplified grids with project imagery retained at useful sizes.
- Mobile, below 768px: strict single-column flow, 20px side padding, full-width project media, and a compact menu.
- The hero uses stable dynamic viewport sizing, never a fixed `100vh` height.
- Buttons keep labels on one line and meet a minimum comfortable touch target.

## Accessibility

- Semantic landmarks, heading order, and link purposes remain clear.
- All interactive controls have visible keyboard focus.
- Text and controls meet WCAG AA contrast in both color modes.
- The mobile menu communicates its expanded state and supports Escape.
- Decorative imagery has empty alternative text. Meaningful project imagery has concise descriptive text.
- Reduced-motion and color-scheme preferences are respected.
- The site remains navigable and readable if JavaScript fails.

## Technical Architecture

The implementation remains framework-free:

- HTML owns document structure and page-specific content.
- A shared CSS file owns tokens, system typography, layout primitives, responsiveness, focus states, and motion preferences.
- A small shared JavaScript file owns external-link constants, active navigation, the mobile menu, and optional reveal enhancements.
- External links remain real `href` values in markup wherever possible so they work before JavaScript loads.
- No runtime dependency or build system is introduced unless required to prepare static assets during development.

This approach matches the project's current deployment model and avoids adding framework complexity to a small portfolio.

## Failure Handling

- The core page is visible without JavaScript.
- Navigation links, mail links, social links, project links, and resume links are present in HTML rather than injected after load.
- If reveal enhancement is unavailable, elements remain visible.
- If a remote project link is unavailable, the portfolio still presents an accurate local description and image without blocking the page.
- Missing optional media does not collapse the layout because dimensions and neutral fallbacks are defined.

## Verification

Before completion, verify:

- Every visible fact against the supplied resume.
- Every internal route from each directory depth.
- Every GitHub, LinkedIn, company, email, PDF view, and PDF download link.
- HTML structure and heading order.
- Keyboard navigation, focus visibility, and mobile-menu behavior.
- Reduced-motion behavior.
- Light and dark modes.
- Layouts at approximately 375px, 768px, 1024px, and 1440px widths.
- No horizontal overflow.
- No browser console errors.
- No em-dash characters in visible site copy.
- No generic AI design tells described in the approved direction.

## Success Criteria

The redesign is successful when:

- A recruiter can identify Jonathan's focus and strongest projects from the first viewport and first project section.
- The visual language feels specific to a student building AI, learning, logic, and robotics projects.
- The supplied resume and website agree on current facts.
- The interface remains fast, responsive, accessible, and credible on both mobile and desktop.
- The page avoids generic centered-card, glow, glass, three-equal-card, and decorative-label patterns.

## Non-Goals

- Adding a CMS, blog, analytics platform, or backend contact form.
- Changing existing route slugs or primary navigation labels.
- Inventing project outcomes, metrics, employers, awards, or testimonials.
- Rebuilding the site in React or another framework solely for visual work.
- Creating fake product screenshots or fabricated project demonstrations.
