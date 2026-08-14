import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFile(path.join(root, file), "utf8");
const pages = ["index.html", "about.html", "contact.html", "resume/index.html"];
const canonicalByPage = new Map([
  ["index.html", "https://jsonjj.github.io/jonathan-thomas-website/"],
  ["about.html", "https://jsonjj.github.io/jonathan-thomas-website/about.html"],
  ["contact.html", "https://jsonjj.github.io/jonathan-thomas-website/contact.html"],
  ["resume/index.html", "https://jsonjj.github.io/jonathan-thomas-website/resume/"],
]);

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

test("web resume keeps the strongest facts and nests Alpha products once", async () => {
  const html = await read("resume/index.html");
  for (const required of [
    "GPA: 3.99",
    "CS106B",
    "CS103",
    "CS107",
    "Alpha AI Engineering",
    "MCAT Mastery",
    "Design Your Wellness",
    "Diagnostic Distractor SLM",
    "Stanford Computer Forum",
    "Logic Locker Learning",
    "Foosball Robot",
    "Stanford Student Robotics",
    "The Bay Clubs Company",
    "U.S. Soccer Referee Federation",
  ]) {
    assert.match(html, new RegExp(required));
  }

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
  ]) {
    assert.doesNotMatch(html, new RegExp(removed));
  }

  const alphaStart = html.indexOf('id="alpha-experience"');
  const alphaEnd = html.indexOf('id="forum-experience"');
  assert.ok(alphaStart > -1 && alphaEnd > alphaStart);
  const alpha = html.slice(alphaStart, alphaEnd);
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

  const heroStart = html.indexOf('class="container page-hero resume-hero"');
  const heroEnd = html.indexOf('class="container resume-shell"');
  const hero = html.slice(heroStart, heroEnd);
  assert.equal((hero.match(/Jonathan_Thomas_Resume\.pdf/g) || []).length, 1);
  assert.match(hero, /Download comprehensive PDF/);
});

test("site copy does not contain prohibited dash characters or placeholder links", async () => {
  for (const page of pages) {
    const html = await read(page);
    assert.doesNotMatch(html, /[—–]/, `${page} contains a prohibited dash`);
    assert.doesNotMatch(html, /href="#"/, `${page} contains a placeholder href`);
  }
});

test("static assets required by the design exist", async () => {
  for (const file of [
    "assets/images/hero-systems.webp",
    "assets/images/about-building.webp",
    "assets/images/wayline-route-trial.webp",
  ]) {
    await access(path.join(root, file));
  }
});

test("CSS defines the approved tokens and responsive behavior", async () => {
  const css = await read("assets/styles.css");
  assert.match(css, /--canvas:\s*#f2f4f7/i);
  assert.match(css, /--accent:\s*#8c1515/i);
  assert.match(css, /--display:[^;]*Avenir Next/i);
  assert.match(css, /--mono:[^;]*ui-monospace/i);
  assert.match(css, /@media\s*\(prefers-color-scheme:\s*dark\)/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(css, /@media\s*\(max-width:\s*767px\)/);
  assert.match(
    css,
    /\.about-visual\s*\{[^}]*margin:\s*0;/s,
    "the About figure must reset the browser's default inline margins",
  );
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

test("homepage uses the current personal introduction and section names", async () => {
  const html = await read("index.html");
  assert.match(html, /Hi, I'm Jonathan\./);
  assert.match(html, /Selected internship work/);
  assert.match(html, /Earlier builds/);
  assert.match(html, /A few things I'm proud of/);
  assert.doesNotMatch(html, /Things I've built\./);
  assert.doesNotMatch(html, /I build tools that make hard ideas easier to learn\./);
  assert.doesNotMatch(html, /Let’s build something useful\./);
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

test("content images render without cropping", async () => {
  const css = await read("assets/styles.css");
  assert.doesNotMatch(css, /object-fit:\s*cover/);
  assert.match(css, /\.hero-art img\s*\{[^}]*height:\s*auto;/s);
  assert.match(css, /\.project-evidence-image img\s*\{[^}]*height:\s*auto;/s);
  assert.match(css, /\.about-visual img\s*\{[^}]*height:\s*auto;/s);
});

test("supporting pages reflect current interests and avoid duplicate resume actions", async () => {
  const about = await read("about.html");
  for (const interest of [
    "Full-stack products",
    "Mobile health",
    "Small language models",
    "Interactive learning",
    "Robotics",
    "Soccer",
  ]) {
    assert.match(about, new RegExp(">" + interest + "<"));
  }

  const contact = await read("contact.html");
  const contactLinksStart = contact.indexOf('class="contact-links"');
  const contactLinksEnd = contact.indexOf("</nav>", contactLinksStart);
  const contactLinks = contact.slice(contactLinksStart, contactLinksEnd);
  assert.equal((contactLinks.match(/Jonathan_Thomas_Resume\.pdf/g) || []).length, 1);
  assert.doesNotMatch(contactLinks, /Download resume/);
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
    assert.match(html, /<meta property="og:image:alt" content="Jonathan Thomas, Stanford computer science student">/);
    assert.match(html, /<meta name="twitter:card" content="summary_large_image">/);
    assert.match(html, /<meta name="twitter:image" content="https:\/\/jsonjj\.github\.io\/jonathan-thomas-website\/assets\/images\/social-preview\.png">/);
    assert.match(html, /<meta name="twitter:image:alt" content="Jonathan Thomas, Stanford computer science student">/);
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

test("decorative art is silent while project evidence has useful alternative text", async () => {
  const home = await read("index.html");
  const about = await read("about.html");
  const hero = home.match(/<img\b[^>]*hero-systems\.webp[^>]*>/)?.[0];
  const wayline = home.match(/<img\b[^>]*wayline-route-trial\.webp[^>]*>/)?.[0];
  const aboutArt = about.match(/<img\b[^>]*about-building\.webp[^>]*>/)?.[0];

  assert.ok(hero);
  assert.ok(wayline);
  assert.ok(aboutArt);
  assert.match(hero, /alt=""/);
  assert.match(aboutArt, /alt=""/);
  assert.match(wayline, /alt="[^"]+"/);
  assert.doesNotMatch(home, /aria-label="Areas of focus"/);

  for (const tag of [hero, wayline, aboutArt]) {
    assert.match(tag, /width="\d+"/);
    assert.match(tag, /height="\d+"/);
  }
});

test("the Alpha employer link labels its destination", async () => {
  const html = await read("resume/index.html");
  const alphaStart = html.indexOf('id="alpha-experience"');
  const alphaEnd = html.indexOf('id="forum-experience"');
  const alpha = html.slice(alphaStart, alphaEnd);

  assert.match(alpha, /<h3>Artificial Intelligence Engineering Intern<\/h3>/);
  assert.match(
    alpha,
    /<strong><a href="https:\/\/alphaaiengineering\.com\/"[^>]*>Alpha AI Engineering<\/a><\/strong>/,
  );
});
