import { element, formFields, icon, link, loadContent, picture } from "./content.js";
import { enableNewsletterForm } from "./subscribe.js";

const page = document.body.dataset.page;

function brand(site, source) {
  const node = link({ label: site.siteName, href: site.home }, "brand");
  node.prepend(icon(source));
  return node;
}

function linkList(links, className, currentPage) {
  const list = element("ul", `list-plain ${className}`);
  for (const item of links) {
    const row = element("li");
    const anchor = link(item);
    if (item.href === currentPage) anchor.setAttribute("aria-current", "page");
    row.append(anchor);
    list.append(row);
  }
  return list;
}

// Navigation bar and mobile menu
function renderNavigation(site) {
  const header = document.querySelector("#site-header");
  const nav = element("nav", "navbar");
  nav.setAttribute("aria-label", site.navLabel);
  const panel = element("div", "nav-panel");
  panel.id = "nav-panel";

  const menu = element("button", "icon-button menu-toggle");
  menu.type = "button";
  menu.setAttribute("aria-label", site.menuLabel);
  menu.setAttribute("aria-controls", panel.id);
  menu.setAttribute("aria-expanded", "false");
  menu.append(icon(site.icons.menu));

  const filename = page === "home" ? site.home : `${page}.html`;
  panel.append(linkList(site.navigation, "nav-links", filename), link(site.explore, "button"));
  const logo = header.classList.contains("site-header--over-hero") ? site.icons.brandLight : site.icons.brandDark;
  nav.append(brand(site, logo), menu, panel);
  header.append(nav);

  // Keep the expanded state and keyboard focus in sync on mobile.
  function setMenu(open) {
    menu.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("is-open", open);
  }

  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
  panel.addEventListener("click", event => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!nav.contains(event.target)) setMenu(false);
  });
  const mobile = matchMedia("(max-width: 52rem)");
  mobile.addEventListener("change", () => setMenu(false));
}

// Footer
function renderFooter(site) {
  const footer = document.querySelector("#site-footer");
  const content = site.footer;
  const inner = element("div", "container footer-inner");
  const top = element("div", "footer-top");
  const about = element("div", "footer-about");
  about.append(brand(site, site.icons.brandLight), element("p", "", content.description));

  const nav = element("nav", "footer-groups");
  nav.setAttribute("aria-label", site.footerNavLabel);
  const groups = [{ title: content.exploreLabel, links: site.navigation }, ...content.groups];
  for (const group of groups) {
    const column = element("div");
    column.append(element("h2", "", group.title), linkList(group.links, ""));
    nav.append(column);
  }

  const bottom = element("div", "footer-bottom");
  const legal = element("ul", "list-plain footer-legal");
  for (const label of content.legal) legal.append(element("li", "", label));
  bottom.append(element("p", "", content.copyright), legal);

  const wordmark = element("div", "footer-wordmark", site.siteName);
  wordmark.setAttribute("aria-hidden", "true");
  top.append(about, nav);
  inner.append(top, bottom, wordmark);
  footer.append(inner);
  footer.hidden = false;
}

// Newsletter form
function renderNewsletter(site) {
  const section = document.querySelector("#newsletter");
  if (!section) return;

  const content = site.newsletter;
  const container = element("div", "container");
  const panel = element("div", "newsletter-panel");
  const copy = element("div", "newsletter-copy");
  const heading = element("h2", "", content.title);
  heading.id = "newsletter-title";
  const description = element("p", "small", content.description);
  copy.append(heading, description);

  const form = element("form");
  const fields = formFields(content.fields, { ...content, hideLabels: true });
  const privacy = element("p", "newsletter-note", `${content.privacy} ${site.footer.legal[0]}.`);
  const status = element("p", "newsletter-note");
  status.id = "newsletter-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  form.setAttribute("aria-labelledby", heading.id);
  form.setAttribute("aria-describedby", status.id);
  form.append(fields, privacy, status);

  panel.append(copy, form);
  container.append(panel);
  section.setAttribute("aria-labelledby", heading.id);
  section.append(picture(content.image, "newsletter-image"), container);
  enableNewsletterForm(form, () => {
    form.hidden = true;
    heading.textContent = content.thankYouTitle;
    description.textContent = content.thankYouMessage;
    heading.tabIndex = -1;
    heading.focus();
  });
}

// Load page data and show content
async function start() {
  const messages = [];
  const siteRequest = loadContent("global");
  const pageRequest = loadContent(page);
  const [siteResult, pageResult] = await Promise.allSettled([siteRequest, pageRequest]);
  let site;

  try {
    if (siteResult.status === "rejected") throw siteResult.reason;
    site = siteResult.value;
    if (!site.siteName || !Array.isArray(site.navigation) || !site.footer || !site.icons) {
      throw new Error("Missing shared site content.");
    }
    renderNavigation(site);
    renderFooter(site);
    renderNewsletter(site);
    const skipLink = document.querySelector("#skip-link");
    skipLink.textContent = site.skipLink;
    skipLink.hidden = false;
  } catch (error) {
    console.warn(error);
    messages.push("Some shared content could not be loaded.");
  }

  try {
    if (pageResult.status === "rejected") throw pageResult.reason;
    const content = pageResult.value;
    if (typeof content.title !== "string" || !content.title.trim()) {
      throw new Error("Missing page title.");
    }
    document.title = content.title;
    const { render } = await import(`./pages/${page}.js`);
    render(content, site || {});
    if (!document.querySelector("main h1")?.textContent.trim()) {
      throw new Error("Missing page heading.");
    }
  } catch (error) {
    console.warn(error);
    messages.push("Some page content could not be loaded. Please try refreshing the page.");
  }

  if (messages.length) {
    document.body.classList.add("has-content-error");
    const status = document.querySelector("#page-status");
    document.querySelector("main").prepend(status);
    status.textContent = messages.join(" ");
    status.hidden = false;
  }

  // Deep links can point to cards that only exist after the Fetch requests finish.
  if (location.hash.length > 1) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
}

start();
