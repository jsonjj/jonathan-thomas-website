import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFile(path.join(root, file), "utf8");
const pages = ["index.html", "about.html", "contact.html", "resume/index.html"];
const resume28Sha256 = "c37ed137dd2396b5ba0512df1392624d82131b3d1bc1d837c56c52857f3b988b";
const oldSocialPreviewSha256 = "9749dd7bc1193b58eef879a8332a4136da2873913547fb05da855f157e3b9b7d";
const socialImageAlt = "Jonathan Thomas. I build adaptive learning products. Stanford CS student working across full-stack systems, applied AI, and interactive education.";
const descriptionsByPage = new Map([
  ["index.html", "Stanford CS student Jonathan Thomas builds and ships adaptive learning products across full-stack systems, applied AI, and interactive education."],
  ["about.html", "Learn how Jonathan Thomas approaches making, coding, collaborative STEM communities, and soccer."],
  ["resume/index.html", "Jonathan Thomas's Stanford education, Alpha AI Engineering work, independent products, activities, and technical skills."],
  ["contact.html", "Email Jonathan Thomas or find his GitHub, LinkedIn, and current resume PDF."],
]);
const canonicalByPage = new Map([
  ["index.html", "https://jsonjj.github.io/jonathan-thomas-website/"],
  ["about.html", "https://jsonjj.github.io/jonathan-thomas-website/about.html"],
  ["contact.html", "https://jsonjj.github.io/jonathan-thomas-website/contact.html"],
  ["resume/index.html", "https://jsonjj.github.io/jonathan-thomas-website/resume/"],
]);
const pdfHrefByPage = new Map([
  ["index.html", "assets/Jonathan_Thomas_Resume.pdf"],
  ["about.html", "assets/Jonathan_Thomas_Resume.pdf"],
  ["contact.html", "assets/Jonathan_Thomas_Resume.pdf"],
  ["resume/index.html", "../assets/Jonathan_Thomas_Resume.pdf"],
]);

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const region = (html, startId, endId) => {
  const start = html.indexOf(`id="${startId}"`);
  const end = endId ? html.indexOf(`id="${endId}"`, start) : html.length;
  assert.ok(start > -1, `missing #${startId}`);
  assert.ok(end > start, `#${endId} must follow #${startId}`);
  return html.slice(start, end);
};

const betweenText = (html, startText, endText) => {
  const start = html.indexOf(startText);
  const end = endText ? html.indexOf(endText, start + startText.length) : html.length;
  assert.ok(start > -1, `missing ${startText}`);
  assert.ok(end > start, `${endText} must follow ${startText}`);
  return html.slice(start, end);
};

const mainContent = (html) => {
  const start = html.indexOf("<main");
  const end = html.indexOf("</main>", start);
  assert.ok(start > -1 && end > start, "missing main content");
  return html.slice(start, end + "</main>".length);
};

const classContent = (html, className, closeTag) => {
  const start = html.indexOf(`class="${className}"`);
  const end = html.indexOf(`</${closeTag}>`, start);
  assert.ok(start > -1, `missing .${className}`);
  assert.ok(end > start, `missing closing ${closeTag} for .${className}`);
  return html.slice(start, end + closeTag.length + 3);
};

const metaContent = (html, attribute, key) => {
  const selector = new RegExp(`\\b${attribute}="${escapeRegex(key)}"`);
  const tags = [...html.matchAll(/<meta\b[^>]*>/g)].map((match) => match[0]);
  const matches = tags.filter((tag) => selector.test(tag));
  assert.equal(matches.length, 1, `expected exactly one meta ${attribute}="${key}"`);
  const content = matches[0].match(/\bcontent="([^"]*)"/)?.[1];
  assert.notEqual(content, undefined, `meta ${attribute}="${key}" is missing content`);
  return content;
};

const anchorPattern = (href, label) => new RegExp(
  `<a\\b(?=[^>]*\\shref="${escapeRegex(href)}")[^>]*>\\s*${escapeRegex(label)}\\s*<\\/a>`,
  "g",
);

const assertUniqueAnchor = (html, href, label) => {
  const matches = html.match(anchorPattern(href, label)) || [];
  assert.equal(matches.length, 1, `expected one ${label} anchor to ${href}`);
};

const imageTag = (html, src) => {
  const matches = html.match(new RegExp(`<img\\b(?=[^>]*\\ssrc="${escapeRegex(src)}")[^>]*>`, "g")) || [];
  assert.equal(matches.length, 1, `expected one image with src ${src}`);
  return matches[0];
};

const assertImage = (html, { src, width, height, alt, lazy = false, priority = false }) => {
  const tag = imageTag(html, src);
  assert.match(tag, new RegExp(`\\swidth="${width}"`));
  assert.match(tag, new RegExp(`\\sheight="${height}"`));
  assert.match(tag, new RegExp(`\\salt="${escapeRegex(alt)}"`));
  if (lazy) assert.match(tag, /\sloading="lazy"/);
  else assert.doesNotMatch(tag, /\sloading=/);
  if (priority) assert.match(tag, /\sfetchpriority="high"/);
  else assert.doesNotMatch(tag, /\sfetchpriority=/);
  return tag;
};

test("all pages expose the preserved primary navigation", async () => {
  for (const page of pages) {
    const html = await read(page);
    for (const label of ["Home", "About", "Resume", "Contact"]) {
      assert.match(html, new RegExp(`>${label}<`), `${page} is missing ${label}`);
    }
  }
});

test("all pages provide basic metadata and a content skip link", async () => {
  for (const page of pages) {
    const html = await read(page);
    assert.match(html, /<meta name="description" content="[^"]+"\s*\/?>/);
    assert.match(html, /class="skip-link" href="#main"/);
    assert.match(html, /<main[^>]*id="main"/);
  }
});

test("all pages link the current bundled resume PDF", async () => {
  for (const [page, href] of pdfHrefByPage) {
    const html = await read(page);
    assert.match(html, anchorPattern(href, "Resume PDF"), `${page} is missing the current PDF anchor`);
  }
});

test("all pages preserve the complete footer link set", async () => {
  for (const [page, pdfHref] of pdfHrefByPage) {
    const html = await read(page);
    const footer = betweenText(html, "<footer", "</footer>");
    assertUniqueAnchor(footer, "mailto:j2ampn@stanford.edu", "Email");
    assertUniqueAnchor(footer, "https://github.com/jsonjj", "GitHub");
    assertUniqueAnchor(footer, "https://www.linkedin.com/in/jonathan-thomas-485b0820a/", "LinkedIn");
    assertUniqueAnchor(footer, pdfHref, "Resume PDF");
  }
});

test("homepage hero uses the approved recruiter-first positioning", async () => {
  const html = await read("index.html");
  const heroStart = html.indexOf('<section class="container hero"');
  const heroEnd = html.indexOf("</section>", heroStart);
  assert.ok(heroStart > -1 && heroEnd > heroStart, "missing homepage hero section");
  const hero = html.slice(heroStart, heroEnd);
  assert.match(hero, /<h1[^>]*>I build adaptive learning products\.<\/h1>/);
  assert.match(hero, /Stanford CS student working across full-stack systems, applied machine learning, and interactive education\./);
  assertUniqueAnchor(hero, "#alpha-work", "View Alpha work");
  assertUniqueAnchor(hero, "assets/Jonathan_Thomas_Resume.pdf", "Resume PDF");
  assert.match(hero, /class="hero-media"[^>]*role="group"[^>]*aria-label="Selected learning products"/);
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

test("homepage Alpha projects expose verified ownership and directional evidence", async () => {
  const html = await read("index.html");
  const mcat = region(html, "mcat-mastery", "diagnostic-distractor-slm");
  for (const fact of [/led a three-person team/i, /serverless AWS/i, /Bayesian engine/i]) assert.match(mcat, fact);
  assert.match(
    mcat,
    /The modeled approximately 200-hour path to the platform's mastery threshold is about 38% fewer estimated study hours than the 325\+ hour benchmark from major prep providers\./i,
  );

  const diagnostic = region(html, "diagnostic-distractor-slm", "logic-locker");
  for (const fact of [/independently developed/i, /Qwen3-4B/i, /QLoRA/i, /Unsloth/i, /v7\.1 adapter/i, /Unity/i]) assert.match(diagnostic, fact);
  assert.match(
    diagnostic,
    /Judged numeric consistency improved from approximately 0% to 60\.4% on a frozen 140-question holdout\./i,
  );

  const logic = region(html, "logic-locker", "independent-projects");
  for (const fact of [/independently designed and built/i, /React/i, /TypeScript/i, /Three\.js/i, /seven hand-authored sectors/i, /retrieval practice/i, /skill interleaving/i, /spaced audits/i, /prerequisite rerouting/i, /OpenAI/i, /Firebase/i, /2-6 players/i]) assert.match(logic, fact);
});

test("homepage scopes and orders the independent projects", async () => {
  const html = await read("index.html");
  const projects = region(html, "independent-projects", "campus-experience");
  const designPosition = projects.indexOf("Design Your Wellness");
  const foosballPosition = projects.indexOf("Foosball Robot");
  assert.ok(designPosition > -1, "Design Your Wellness is missing");
  assert.ok(foosballPosition > -1, "Foosball Robot is missing");
  assert.ok(designPosition < foosballPosition, "Design Your Wellness must precede Foosball Robot");

  const design = projects.slice(designPosition, foosballPosition);
  for (const fact of [/independently designed, built, and launched/i, /Life Design Wellness/i, /App Store/i, /seven wellness areas/i]) assert.match(design, fact);
  for (const area of [/weight/i, /meals/i, /sleep/i, /activity/i, /blood pressure/i, /medications/i, /progress/i]) assert.match(design, area);

  const foosball = projects.slice(foosballPosition);
  for (const fact of [/autonomous Raspberry Pi/i, /camera feed/i, /tracked the ball/i, /actuated motors/i, /human-versus-computer/i]) assert.match(foosball, fact);
  assert.doesNotMatch(projects, /Logic Locker/);
});

test("homepage keeps campus experience concise and removes duplicate proof", async () => {
  const html = await read("index.html");
  const experience = region(html, "campus-experience", "personal-coda");
  for (const fact of [/Stanford Computer Forum/i, /Student Ambassador/i, /2025-present/i, /technology recruiting events/i, /Stanford Student Robotics/i, /Combat Robotics/i, /2026-present/i]) assert.match(experience, fact);
  assert.doesNotMatch(experience, /Alpha AI Engineering/);
  assert.doesNotMatch(html, /achievements-section|A few things I'm proud of/i);
  const coda = region(html, "personal-coda");
  for (const fact of [/building/i, /soccer/i, /learning with other people/i, /Email Jonathan/i]) assert.match(coda, fact);
});

test("web resume mirrors Resume 28 hierarchy and grouping", async () => {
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

test("web resume preserves GPA and full relevant-course names with codes", async () => {
  const html = await read("resume/index.html");
  const education = region(html, "education", "experience");
  for (const identity of [/Stanford University/i, /B\.S\. Computer Science/i, /Expected June 2029/i]) assert.match(education, identity);
  assert.match(education, /GPA:\s*3\.73/);
  for (const course of [
    /Programming Abstractions\s*\(CS106B\)/,
    /Mathematical Foundations of Computing\s*\(CS103\)/,
    /Computer Organization and Systems\s*\(CS107\)/,
  ]) assert.match(education, course);
});

test("web resume scopes verified Alpha results and Computer Forum impact", async () => {
  const html = await read("resume/index.html");
  const alpha = region(html, "alpha-experience", "forum-experience");
  assert.match(alpha, /Selected for an intensive eight-week program for Stanford, MIT, and UT Austin students building education products with AI\./i);
  assert.match(alpha, /Led a three-person team to design and launch MCAT Mastery while independently developing Diagnostic Distractor SLM and Logic Locker\./i);
  const mcat = betweenText(alpha, "MCAT Mastery:", "Diagnostic Distractor SLM:");
  assert.match(
    mcat,
    /MCAT Mastery:[\s\S]*?modeled an approximately 200-hour path to the platform(?:'|’|&rsquo;)s mastery threshold, about 38% fewer estimated study hours than the 325\+ hour benchmark from major prep providers\./i,
  );
  const diagnostic = betweenText(alpha, "Diagnostic Distractor SLM:", "Logic Locker:");
  assert.match(
    diagnostic,
    /Diagnostic Distractor SLM:[\s\S]*?(?:improving|improved) judged numeric consistency from (?:approximately|around) 0% to 60\.4% on a frozen 140-question holdout\./i,
  );
  const logic = betweenText(alpha, "Logic Locker:");
  for (const fact of [/Logic Locker:/i, /seven hand-authored sectors/i, /retrieval practice/i, /skill interleaving/i, /spaced audits/i, /prerequisite rerouting/i, /OpenAI personalization/i, /Firebase multiplayer/i, /2-6 players/i]) assert.match(logic, fact);

  const forum = region(html, "forum-experience", "projects");
  for (const fact of [/Stanford Computer Forum/i, /Student Ambassador/i, /technology recruiting events/i]) assert.match(forum, fact);
});

test("web resume scopes both independent project records", async () => {
  const html = await read("resume/index.html");
  const projects = region(html, "projects", "activities");
  const design = betweenText(projects, "Design Your Wellness", "Foosball Robot");
  for (const fact of [/independently designed, built, and launched/i, /Life Design Wellness/i, /Apple App Store/i, /weight/i, /meals/i, /sleep/i, /activity/i, /blood pressure/i, /medications/i, /wellness progress/i]) assert.match(design, fact);

  const foosball = betweenText(projects, "Foosball Robot");
  assert.match(
    foosball,
    /autonomous Raspberry Pi-controlled foosball opponent[^.]*tracked the ball through a camera feed and actuated motors to move players during human-versus-computer matches/i,
  );
});

test("web resume preserves separate activities and program commitments", async () => {
  const html = await read("resume/index.html");
  const activities = region(html, "activities", "additional");
  const robotics = betweenText(activities, "Stanford Student Robotics", "49ers STEM Leadership Institute");
  for (const fact of [/Combat Robotics/i, /2026-present/i, /designed/i, /prototyped/i, /modeled/i, /tested battle robots/i]) assert.match(robotics, fact);

  const institute = betweenText(activities, "49ers STEM Leadership Institute", "Greene Scholars Program");
  assert.match(institute, /300\+ hours annually/i);

  const scholars = betweenText(activities, "Greene Scholars Program");
  assert.match(scholars, /100 hours[^.]*per year/i);
});

test("web resume preserves additional employment and referee credentials", async () => {
  const html = await read("resume/index.html");
  const additional = region(html, "additional", "skills");
  const bayClubs = betweenText(additional, "Summer 2025", "2022-present");
  assert.match(bayClubs, /Summer 2025/);
  assert.match(bayClubs, /The Bay Clubs Company, LLC/);
  assert.match(bayClubs, /Summer Camp Counselor/);

  const referee = betweenText(additional, "2022-present");
  assert.match(referee, /U\.S\. Soccer Federation/);
  assert.match(referee, /Certified Soccer Referee/);
  assert.match(referee, /2022-present/i);
});

test("web resume keeps categorical skills and Spanish", async () => {
  const html = await read("resume/index.html");
  const skills = region(html, "skills");
  for (const category of ["Languages", "AI/ML &amp; Data", "Platforms &amp; Embedded Systems", "Developer Tools", "Spoken language"]) {
    assert.match(skills, new RegExp(`<h3>\\s*${escapeRegex(category)}\\s*<\\/h3>`, "i"));
  }
  assert.match(skills, /Spanish \(Seal of Biliteracy\)/);
  assert.match(skills, /<h3>\s*Developer Tools\s*<\/h3>\s*<p>[^<]*Valgrind/i);
  assert.match(skills, /<h3>\s*Platforms &amp; Embedded Systems\s*<\/h3>\s*<p>[^<]*Firebase/i);
  const resumeHero = betweenText(html, '<section class="container page-hero resume-hero">', "</section>");
  assertUniqueAnchor(resumeHero, "../assets/Jonathan_Thomas_Resume.pdf", "Download resume PDF");
});

test("web resume keeps retired comprehensive content excluded", async () => {
  const html = await read("resume/index.html");
  for (const removed of [
    "Santa Clara High School",
    "One Night",
    "Clue Game",
    "Harvard CS-50",
    "Stanford Local Programming Contest",
    "NYLF Engineering",
    "CNI-X",
    "Amazon Open Innovation",
    "Logic For All",
    "SYMSYS1",
    "MATH21",
    "Ruby",
    "Proficient",
    "Familiar",
  ]) assert.doesNotMatch(html, new RegExp(escapeRegex(removed)));
});

test("all pages reject stale MCAT and unsupported award claims", async () => {
  for (const page of pages) {
    const html = await read(page);
    assert.doesNotMatch(html, /1\.6x/i, `${page} contains the stale MCAT multiplier`);
    assert.doesNotMatch(html, /science[- ]fair (?:awards?|recognition)/i, `${page} contains an unsupported science-fair claim`);
  }
});

test("authentic project media uses exact sources, dimensions, and loading behavior", async () => {
  const expected = [
    "assets/images/mcat-mastery.webp",
    "assets/images/wayline-route-trial.webp",
    "assets/images/logic-locker.webp",
    "assets/images/design-your-wellness.webp",
  ];
  for (const file of expected) await access(path.join(root, file));

  const home = await read("index.html");
  const alphaStart = home.indexOf('id="alpha-work"');
  assert.ok(alphaStart > -1, "missing #alpha-work");
  const hero = home.slice(0, alphaStart);
  assertImage(hero, {
    src: "assets/images/mcat-mastery.webp",
    width: 1440,
    height: 900,
    alt: "MCAT Mastery public landing page with adaptive daily planning, spaced-repetition recall, CARS practice, and progress tracking",
    priority: true,
  });
  assertImage(hero, {
    src: "assets/images/wayline-route-trial.webp",
    width: 1600,
    height: 900,
    alt: "Wayline Route Trial math learning game",
  });

  assertImage(region(home, "mcat-mastery", "diagnostic-distractor-slm"), {
    src: "assets/images/mcat-mastery.webp",
    width: 1440,
    height: 900,
    alt: "MCAT Mastery public landing page with adaptive daily planning, spaced-repetition recall, CARS practice, and progress tracking",
    lazy: true,
  });
  assertImage(region(home, "diagnostic-distractor-slm", "logic-locker"), {
    src: "assets/images/wayline-route-trial.webp",
    width: 1600,
    height: 900,
    alt: "Wayline Route Trial Unity prototype using misconception-linked math distractors",
    lazy: true,
  });
  assertImage(region(home, "logic-locker", "independent-projects"), {
    src: "assets/images/logic-locker.webp",
    width: 1440,
    height: 900,
    alt: "Logic Locker Sector 1 pre-check asking players to distinguish a fact from a guess over a 3D prison room",
    lazy: true,
  });

  const independent = region(home, "independent-projects", "campus-experience");
  const designStart = independent.indexOf("independent-project--lead");
  const foosballStart = independent.indexOf("independent-project--compact", designStart);
  assert.ok(designStart > -1, "missing the lead independent-project region");
  assert.ok(foosballStart > designStart, "Foosball project region must follow Design Your Wellness");
  assertImage(independent.slice(designStart, foosballStart), {
    src: "assets/images/design-your-wellness.webp",
    width: 720,
    height: 1558,
    alt: "Design Your Wellness Log screen with meal, weight, blood pressure, sleep, and activity options",
    lazy: true,
  });

  assert.doesNotMatch(home, /hero-systems\.webp|project-(?:distractor|logic-locker|foosball)\.webp/);
  assert.doesNotMatch(await read("about.html"), /about-building\.webp/);
});

test("project media CSS renders uncropped responsive images", async () => {
  const css = await read("assets/styles.css");
  assert.match(css, /\.hero-media img\s*,\s*\.project-media img\s*\{[^}]*height:\s*auto\s*;/s);
  assert.doesNotMatch(css, /object-fit:\s*cover/i);
});

test("project links bind destination-specific labels to exact URLs", async () => {
  const html = await read("index.html");
  assertUniqueAnchor(region(html, "mcat-mastery", "diagnostic-distractor-slm"), "https://d240yranf1s25h.cloudfront.net/", "Open MCAT Mastery");

  const diagnostic = region(html, "diagnostic-distractor-slm", "logic-locker");
  assertUniqueAnchor(diagnostic, "https://github.com/jsonjj/diagnostic-distractor-slm", "Diagnostic Distractor SLM code");
  assertUniqueAnchor(diagnostic, "https://huggingface.co/j2ampn/qwen3-4b-distractor-lora-v7", "Qwen3-4B v7.1 adapter");

  assertUniqueAnchor(region(html, "logic-locker", "independent-projects"), "https://github.com/jsonjj/logic-locker-learning", "Logic Locker code");

  const independent = region(html, "independent-projects", "campus-experience");
  assertUniqueAnchor(betweenText(independent, "Design Your Wellness", "Foosball Robot"), "https://apps.apple.com/us/app/design-your-wellness/id6796545460", "Design Your Wellness on the App Store");
  assertUniqueAnchor(betweenText(independent, "Foosball Robot"), "https://github.com/JayTeeSF/foosball_learner", "Foosball Robot code");
  assert.doesNotMatch(html, />View (?:repository|model)</);
});

test("About keeps the approved personal narrative visible in main", async () => {
  const html = await read("about.html");
  const main = mainContent(html);
  for (const exact of [
    "A little about me.",
    "I have always liked making things.",
    "Lego gave me an early version of that feeling: start with loose pieces, test an idea, and keep rebuilding until it works.",
    "Coding became another creative outlet.",
    "It lets me turn an idea into something another person can try, from adaptive study tools to mobile products, machine-learning experiments, and robots.",
    "I learned to build with other people.",
    "The STEM communities I grew up in taught me to ask better questions and share what I know. Soccer keeps me balanced, competitive, and connected to a team.",
  ]) assert.ok(main.includes(exact), `About main is missing: ${exact}`);
  assertUniqueAnchor(main, "index.html#alpha-work", "View my work");
  assertUniqueAnchor(main, "mailto:j2ampn@stanford.edu", "Email Jonathan");
  assert.doesNotMatch(html, /about-building\.webp|interest-list/);
});

test("Contact uses the approved invitation and exactly one destination link", async () => {
  const html = await read("contact.html");
  const main = mainContent(html);
  assert.match(main, /<h1[^>]*>Let's connect\.<\/h1>/);
  assert.match(main, /<p>Email is the best way to reach me about engineering, education technology, or collaborating on a project\.<\/p>/);
  assertUniqueAnchor(main, "mailto:j2ampn@stanford.edu", "Email Jonathan");

  const links = classContent(main, "contact-links", "nav");
  assert.equal((links.match(/<a\b/g) || []).length, 3, "contact-links must contain exactly three anchors");
  assertUniqueAnchor(links, "https://github.com/jsonjj", "GitHub");
  assertUniqueAnchor(links, "https://www.linkedin.com/in/jonathan-thomas-485b0820a/", "LinkedIn");
  assertUniqueAnchor(links, "assets/Jonathan_Thomas_Resume.pdf", "Resume PDF");
  assert.doesNotMatch(main, /<form\b|available for|open to work/i);
});

test("every page uses its exact unique description and sharing alt", async () => {
  const actualDescriptions = [];
  for (const [page, expected] of descriptionsByPage) {
    const html = await read(page);
    const normal = metaContent(html, "name", "description");
    const openGraph = metaContent(html, "property", "og:description");
    const twitter = metaContent(html, "name", "twitter:description");
    assert.equal(normal, expected, `${page} has the wrong description`);
    assert.equal(openGraph, expected, `${page} has the wrong Open Graph description`);
    assert.equal(twitter, expected, `${page} has the wrong Twitter description`);
    assert.equal(metaContent(html, "property", "og:image:alt"), socialImageAlt);
    assert.equal(metaContent(html, "name", "twitter:image:alt"), socialImageAlt);
    actualDescriptions.push(normal);
  }
  assert.equal(new Set(actualDescriptions).size, pages.length, "page descriptions must be unique");
});

test("homepage metadata states the complete current positioning", async () => {
  const html = await read("index.html");
  const description = metaContent(html, "name", "description");
  for (const phrase of ["adaptive learning", "applied AI", "full-stack", "ships", "products"]) {
    assert.match(description, new RegExp(phrase, "i"));
  }
});

test("social preview is a changed 1200 by 630 PNG", async () => {
  const preview = await readFile(path.join(root, "assets/images/social-preview.png"));
  assert.ok(preview.length >= 24, "social preview is too short to be a PNG");
  assert.deepEqual([...preview.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  assert.equal(preview.subarray(12, 16).toString("ascii"), "IHDR");
  assert.equal(preview.readUInt32BE(16), 1200);
  assert.equal(preview.readUInt32BE(20), 630);
  assert.deepEqual([...preview.subarray(-12)], [0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130]);
  assert.notEqual(createHash("sha256").update(preview).digest("hex"), oldSocialPreviewSha256);
});

test("bundled PDF is Resume 28", async () => {
  const bytes = await readFile(path.join(root, "assets/Jonathan_Thomas_Resume.pdf"));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), resume28Sha256);
});

test("site copy does not contain prohibited dash characters or placeholder links", async () => {
  for (const page of pages) {
    const html = await read(page);
    assert.doesNotMatch(html, /[—–]/, `${page} contains a prohibited dash`);
    assert.doesNotMatch(html, /href="#"/, `${page} contains a placeholder href`);
  }
});

test("CSS defines the approved tokens and responsive behavior", async () => {
  const css = await read("assets/styles.css");
  assert.match(css, /--canvas:\s*#f2f4f7/i);
  assert.match(css, /--accent:\s*#8c1515/i);
  assert.match(css, /--display:[^;]*Avenir Next/i);
  assert.match(css, /--mono:[^;]*ui-monospace/i);
  assert.match(css, /@media\s*\(prefers-color-scheme:\s*dark\)/);
  assert.match(css, /@media\s*\(prefers-color-scheme:\s*dark\)[\s\S]*?--accent:\s*#e06c68/i);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(css, /@media\s*\(max-width:\s*767px\)/);
});

test("JavaScript is progressive and avoids a global scroll listener", async () => {
  const js = await read("assets/site.js");
  assert.match(js, /IntersectionObserver/);
  assert.match(js, /aria-expanded/);
  assert.doesNotMatch(js, /addEventListener\(["']scroll["']/);
});

test("all local links and images resolve to files", async () => {
  for (const page of pages) {
    const html = await read(page);
    const directory = path.dirname(path.join(root, page));
    const values = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1]);

    for (const value of values) {
      if (/^(?:https?:|mailto:|#)/.test(value)) continue;
      const clean = value.split("#")[0].split("?")[0];
      if (!clean) continue;
      await access(path.resolve(directory, clean));
    }
  }
});

test("all pages expose complete canonical and social metadata", async () => {
  for (const [page, canonical] of canonicalByPage) {
    const html = await read(page);
    assert.ok(html.includes(`<link rel="canonical" href="${canonical}">`));
    assert.match(html, /<link rel="icon" href="(?:\.\.\/)?assets\/favicon\.svg" type="image\/svg\+xml">/);
    assert.match(html, /<meta property="og:title" content="[^"]+">/);
    assert.match(html, /<meta property="og:description" content="[^"]+">/);
    assert.match(html, /<meta property="og:type" content="website">/);
    assert.match(html, /<meta property="og:url" content="https:\/\/jsonjj\.github\.io\/jonathan-thomas-website\/[^"]*">/);
    assert.match(html, /<meta property="og:image" content="https:\/\/jsonjj\.github\.io\/jonathan-thomas-website\/assets\/images\/social-preview\.png">/);
    assert.match(html, /<meta property="og:image:alt" content="[^"]+">/);
    assert.match(html, /<meta name="twitter:card" content="summary_large_image">/);
    assert.match(html, /<meta name="twitter:image" content="https:\/\/jsonjj\.github\.io\/jonathan-thomas-website\/assets\/images\/social-preview\.png">/);
    assert.match(html, /<meta name="twitter:image:alt" content="[^"]+">/);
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
    assert.ok(sitemap.includes(canonical), `${canonical} missing from sitemap`);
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

test("the Alpha employer link labels its destination", async () => {
  const html = await read("resume/index.html");
  const alpha = region(html, "alpha-experience", "forum-experience");
  assert.match(alpha, /<h3>\s*<a href="https:\/\/alphaaiengineering\.com\/"[^>]*>Alpha AI Engineering<\/a>\s*<\/h3>/);
  assert.match(alpha, /<p><strong>Artificial Intelligence Engineering Intern<\/strong><\/p>/);
  assertUniqueAnchor(alpha, "https://alphaaiengineering.com/", "Alpha AI Engineering");
});

test("current project anchors and teaching role", async () => {
 const home = await read("index.html"), cv = await read("resume/index.html");
 for(const slug of ["course-correct","mcat-domain-pack","cagents","local-ai","who-owns-the-beat","memory-allocator"]){
 assert.ok(home.includes('id="'+slug+'"')); assert.ok(cv.includes('../index.html#'+slug));}
 for(const page of [home,cv]) for(const fact of ["SPANLANG 12SL","20,000+","94.3%","98.6%","60-client"]) assert.ok(page.includes(fact),fact);
 assert.ok(cv.includes("CS109") && cv.includes("Symbolic Systems"));
});
