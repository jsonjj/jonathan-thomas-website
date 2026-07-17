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

test("homepage leads with current positioning and projects", async () => {
  const html = await read("index.html");
  assert.match(html, /id="hero-title"/);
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
  assert.match(css, /--display:[^;]*Avenir Next/i);
  assert.match(css, /--mono:[^;]*ui-monospace/i);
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
  assert.match(html, /keep the original answer logic unchanged/i);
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
  assert.doesNotMatch(css, /\.project:hover\s+\.project-media img/);
  assert.match(css, /\.hero-art img\s*\{[^}]*height:\s*auto;/s);
  assert.match(css, /\.project-media img\s*\{[^}]*height:\s*auto;/s);
  assert.match(css, /\.about-visual img\s*\{[^}]*height:\s*auto;/s);
});
