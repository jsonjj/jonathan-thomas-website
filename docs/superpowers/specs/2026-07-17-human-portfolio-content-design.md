# Human Portfolio Content Revision

## Goal

Keep the approved visual theme and layout while making the website sound like Jonathan, a student showing what he has worked on, rather than a company advertising services.

## Voice

- Use first person and ordinary language.
- Lead with who Jonathan is, not a value proposition.
- Keep paragraphs to one or two short sentences.
- State achievements as facts without promotional framing.
- Avoid mission-statement language, sales questions, and calls to collaborate.
- Preserve technical specificity where it helps someone understand the work.
- Let soccer and creativity appear as normal personal details, not personal-brand themes.

## Homepage

### Hero

Headline:

> Hi, I'm Jonathan.

Supporting copy:

> I'm a Stanford CS student interested in AI, learning, games, and robotics. I also play soccer and like making things.

Actions:

- See my projects
- Resume

The current abstract hero visual and visual theme remain.

### Projects

Rename the section from "Selected projects" to "Things I've built."

Each project gets no more than two short explanatory sentences plus factual technology metadata and a repository link.

Diagnostic Distractor SLM should explain that Jonathan fine-tuned and evaluated Qwen3-4B to produce misconception-linked math distractors, published the v7.1 adapter on Hugging Face, and used the verified workflow in the Wayline Unity prototype. Replace the abstract project graphic with a real Wayline Route Trial screenshot from the local repository.

Logic Locker should explain that it began as seven hand-authored detective lessons and grew into a React and Three.js learning game with a 3D campaign, multiplayer, progression, and guarded AI prompt personalization that preserves the original answer logic. Do not repeat the older README claim that the project contains no AI.

Foosball Robot remains concise and limited to the claims in the supplied resume because its repository could not be accessed in this environment.

### Experience and Achievements

Keep the Experience heading. Shorten each description to one plain sentence.

Add a compact factual area titled "A few things I'm proud of" containing:

- Stanford GPA: 3.99.
- Published Qwen3-4B Diagnostic Distractor LoRA v7.1 on Hugging Face.
- Placed 17/33 teams in the Stanford Local Programming Contest.
- Long-term participation and science-fair recognition through the 49ers STEM Leadership Institute and Greene Scholars Program.

This area should use the existing editorial layout language, not badges, metric cards, or a sales-style statistics row.

### Personal Section and Footer

Replace "Building across disciplines" with a short personal note about enjoying creative projects and soccer.

Remove the large "Let's build something useful" footer message. The footer becomes a quiet row containing Jonathan's name, email, GitHub, LinkedIn, resume, and copyright.

## About Page

Change the page heading to "A little about me."

Use three short sections:

1. Jonathan has liked making things since building with Lego as a kid.
2. Coding became another creative medium for games, learning tools, and experiments.
3. Outside of school and coding, Jonathan plays soccer and values the communities that helped him grow.

No paragraph may exceed two sentences. Remove the large footer pitch.

## Contact Page

Change the heading to "Want to talk?"

Supporting copy:

> Email is the best way to reach me.

Keep the direct email action and existing social links. Do not use recruiting or partnership language.

## Resume Page

Keep the resume factual and complete. Remove the large footer pitch, but do not reduce resume detail or remove supplied achievements.

## Architecture and Behavior

The static HTML, shared CSS, JavaScript behavior, route structure, responsive layouts, dark mode, and accessibility behavior remain unchanged. Only copy, one project image, the homepage achievement block, and footer composition change.

## Verification

- Confirm the new hero and section headings appear.
- Confirm the old advertising phrases are absent.
- Confirm the real Wayline image is local and resolves on GitHub Pages.
- Confirm project claims against the two inspected local repositories and supplied resume.
- Confirm all local links and existing responsive behavior still pass automated tests.
- Confirm visible site copy contains no em-dash or en-dash characters.
- Confirm no new paragraph exceeds two sentences.
