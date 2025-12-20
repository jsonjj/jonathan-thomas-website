// Centralized links so you only update them in one place.
const LINKS = {
  githubProfile: "https://github.com/jsonjj",
  linkedinProfile: "https://www.linkedin.com/in/jonathan-thomas-485b0820a/",
  projects: {
    clue: "https://github.com/jsonjj/-Users-jonat-Games-jj_clue-.git-",
    foosball: "https://github.com/JayTeeSF/foosball_learner",
    oneNight: "https://github.com/JayTeeSF/one_night",
    styleMatrix: "https://github.com/jsonjj/styleMatrixLiterarySynthesizer",
    paas: "https://github.com/jsonjj/Predictive-Analytics-for-Academic-Success-PAAS-/tree/main"
  },
  employment: {
    alpha: "https://alphaaiengineering.com/",
    scf: "https://forum.stanford.edu/",
    bayclubs: "https://www.bayclubs.com/",
    ussoccer: "https://www.ussoccer.com/refereeing"
  },
  experience: {
    nylf: "https://www.envisionexperience.com/explore-our-programs/national-youth-leadership-forum-engineering-and-technology",
    cnix: "https://med.stanford.edu/psychiatry/special-initiatives/CNIX.html",
    logic: "http://intrologic.stanford.edu/studentcamps/logicinstitute.html",
    leadership49ers: "https://www.linkedin.com/company/49ers-stem-leadership-institute/",
    greene: "https://www.linkedin.com/company/greene-scholars/",
    cs50: "https://pll.harvard.edu/course/cs50-introduction-computer-science"
  }
};

function setHref(id, url){
  const el = document.getElementById(id);
  if(!el || !url) return;
  el.setAttribute("href", url);
}

function initExternalLinks(){
  // social
  setHref("link-github", LINKS.githubProfile);
  setHref("link-linkedin", LINKS.linkedinProfile);
  setHref("contact-github", LINKS.githubProfile);
  setHref("contact-linkedin", LINKS.linkedinProfile);

  // projects
  setHref("proj-clue", LINKS.projects.clue);
  setHref("proj-foosball", LINKS.projects.foosball);
  setHref("proj-oneNight", LINKS.projects.oneNight);
  setHref("proj-styleMatrix", LINKS.projects.styleMatrix);
  setHref("proj-paas", LINKS.projects.paas);

  // employment
  setHref("emp-alpha", LINKS.employment.alpha);
  setHref("emp-scf", LINKS.employment.scf);
  setHref("emp-bayclubs", LINKS.employment.bayclubs);
  setHref("emp-ussoccer", LINKS.employment.ussoccer);

  // experience
  setHref("exp-nylf", LINKS.experience.nylf);
  setHref("exp-cnix", LINKS.experience.cnix);
  setHref("exp-logic", LINKS.experience.logic);
  setHref("exp-49ers", LINKS.experience.leadership49ers);
  setHref("exp-greene", LINKS.experience.greene);
  setHref("exp-cs50", LINKS.experience.cs50);
}

function markActiveNav(){
  const path = window.location.pathname.replace(/\/+$/, "");
  const links = document.querySelectorAll(".nav-links a[data-path]");
  links.forEach(a => {
    const p = a.getAttribute("data-path");
    if(!p) return;
    const match = (p === "/" && (path === "" || path.endsWith("/index.html") || path === "/")) ||
                  (p !== "/" && path.includes(p));
    if(match) a.classList.add("active");
  });
}

function initBackToTop(){
  const wrap = document.querySelector(".back-to-top");
  const btn = document.getElementById("backToTopBtn");
  if(!wrap || !btn) return;

  const update = () => {
    if(window.scrollY > 420) wrap.classList.add("show");
    else wrap.classList.remove("show");
  };
  window.addEventListener("scroll", update, { passive: true });
  update();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/**
 * Resume "one section at a time" mode:
 * - Sections are <div class="resume-pane" data-section="education">...</div>
 * - Nav items are <a href="#education" data-resume-link>Education</a>
 * - Uses URL hash so you can deep-link.
 */
function initResumeOneSection(){
  const panes = Array.from(document.querySelectorAll(".resume-pane[data-section]"));
  const links = Array.from(document.querySelectorAll("[data-resume-link]"));
  if(panes.length === 0 || links.length === 0) return;

  const setActive = (section) => {
    panes.forEach(p => p.classList.toggle("active", p.getAttribute("data-section") === section));
    links.forEach(a => {
      const href = (a.getAttribute("href") || "").replace("#", "");
      a.classList.toggle("active", href === section);
    });
  };

  const resolveSection = () => {
    const hash = (window.location.hash || "").replace("#", "");
    if(hash && panes.some(p => p.getAttribute("data-section") === hash)) return hash;
    return panes[0].getAttribute("data-section");
  };

  links.forEach(a => {
    a.addEventListener("click", (e) => {
      const section = (a.getAttribute("href") || "").replace("#", "");
      if(!section) return;
      e.preventDefault();
      setActive(section);
      history.replaceState(null, "", "#" + section);
      // Optional: snap to top of resume content area for a clean "page" feel
      const topAnchor = document.getElementById("resumeTop");
      if(topAnchor) topAnchor.scrollIntoView({ behavior:"smooth", block:"start" });
    });
  });

  // React to back/forward
  window.addEventListener("hashchange", () => setActive(resolveSection()));

  setActive(resolveSection());
}

document.addEventListener("DOMContentLoaded", () => {
  initExternalLinks();
  markActiveNav();
  initBackToTop();
  initResumeOneSection();
});
