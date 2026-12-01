import { articleGrid, element, icon, image, link, picture, sectionHeading, statement } from "../content.js";

function renderHero(content) {
  const section = document.querySelector("#home-hero");
  const container = element("div", "container home-hero-content");
  const bottom = element("div", "home-hero-bottom");
  bottom.append(element("p", "", content.text), element("p", "home-hero-note", content.note));
  container.append(element("h1", "", content.title), bottom);
  section.append(picture(content.image, "hero-image", true), container);
}

function renderIntro(content) {
  const section = document.querySelector("#home-intro");
  const copy = element("div", "container home-intro-copy");
  copy.append(element("h2", "eyebrow", content.label), statement(content), link(content.action, "button"));

  const gallery = element("ul", "list-plain intro-gallery");
  gallery.tabIndex = 0;
  gallery.setAttribute("aria-label", content.galleryLabel);
  for (const source of content.images) {
    const item = element("li");
    item.append(picture(source));
    gallery.append(item);
  }
  section.append(copy, gallery);

  // Start with the middle photograph and leave both side images scrollable.
  requestAnimationFrame(() => {
    gallery.scrollLeft = (gallery.scrollWidth - gallery.clientWidth) / 2;
  });
}

function renderGoals(content, site) {
  const section = document.querySelector("#home-goals");
  const container = element("div", "container");
  const heading = element("div", "home-goals-header");
  const title = element("h2", "", content.title[0]);
  title.append(element("br"), content.title[1]);
  heading.append(element("p", "eyebrow", content.label), title);

  const grid = element("div", "home-goal-grid");
  for (const goal of content.items) {
    const card = link({ label: goal.title, href: goal.href }, "home-goal-card");
    const artwork = image(goal.image);
    card.replaceChildren(artwork, element("h3", "", goal.title));
    if (site.icons?.arrow) {
      const marker = element("span", "icon-button arrow-link");
      marker.append(icon(site.icons.arrow));
      card.append(marker);
    }
    grid.append(card);
  }

  // Bring the whole card into view when keyboard focus reaches a partially visible card.
  grid.addEventListener("focusin", event => {
    if (event.target.matches(":focus-visible") && grid.scrollWidth > grid.clientWidth) {
      event.target.scrollIntoView({ block: "nearest", inline: "start" });
    }
  });

  const footer = element("div", "home-goal-footer");
  footer.append(element("p", "small", content.text));
  if (site.explore) footer.append(link(site.explore, "button"));
  container.append(heading, grid, footer);
  section.append(container);
}

function renderPriorities(content, site) {
  const section = document.querySelector("#home-priorities");
  const container = element("div", "container priority-layout");
  const column = element("div", "priority-image");
  column.append(element("h2", "eyebrow", content.title), picture(content.image));

  const list = element("ul", "list-plain priority-list");
  for (const priority of content.items) {
    const item = element("li");
    const anchor = link(priority);
    if (site.icons?.arrow) {
      const marker = element("span", "icon-button arrow-link");
      marker.append(icon(site.icons.arrow));
      anchor.append(marker);
    }
    item.append(anchor);
    list.append(item);
  }
  container.append(column, list);
  section.append(container);
}

function renderGuide(content) {
  const section = document.querySelector("#home-guide");
  const container = element("div", "container guide-layout");
  const intro = element("div", "guide-intro");
  intro.append(element("h2", "", content.title), element("p", "muted", content.text), link(content.action, "button"));
  const steps = element("ol", "list-plain guide-steps");
  for (const step of content.steps) {
    const item = element("li", "guide-step");
    const marker = element("span", "guide-icon");
    marker.append(icon(step.icon));
    const copy = element("div", "guide-step-copy");
    const number = element("p", "eyebrow muted", step.number);
    number.setAttribute("aria-hidden", "true");
    copy.append(number, element("h3", "", step.title), element("p", "muted small", step.text));
    item.append(marker, copy);
    steps.append(item);
  }
  container.append(intro, steps);
  section.append(container);
}

export function render(content, site) {
  renderHero(content.hero);
  renderIntro(content.intro);
  renderGoals(content.goals, site);
  renderPriorities(content.priorities, site);
  const blog = document.querySelector("#home-blog");
  const previews = element("div", "container");
  previews.append(sectionHeading(content.blog, "home-blog-title"), articleGrid(content.blog.items, "home-blog-grid"));
  blog.append(previews);
  renderGuide(content.guide);
}
