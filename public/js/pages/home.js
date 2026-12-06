import { articleGrid, element, icon, image, link, picture, sectionHeading, statement } from "../content.js";

// Show opening section and background image
function renderHero(content) {
  const section = document.querySelector("#home-hero");
  const container = element("div", "container home-hero-content");
  const bottom = element("div", "home-hero-bottom");
  bottom.append(element("p", "", content.text), element("p", "home-hero-note", content.note));
  container.append(element("h1", "", content.title), bottom);
  section.append(picture(content.image, "hero-image", true), container);
}

// Creates introduction and interactive image gallery
function renderIntro(content) {
  const section = document.querySelector("#home-intro");
  const copy = element("div", "container home-intro-copy");
  copy.append(element("h2", "eyebrow", content.label), statement(content), link(content.action, "button"));

  const gallery = element("div", "gallery");
  gallery.setAttribute("role", "region");
  gallery.setAttribute("aria-roledescription", "carousel");
  gallery.setAttribute("aria-label", content.galleryLabel);
  const galleryWindow = element("div", "gallery-window");
  const track = element("ul", "list-plain gallery-track");
  for (const source of content.images) {
    const item = element("li", "gallery-slide");
    item.append(picture(source));
    track.append(item);
  }

  const first = track.firstElementChild.cloneNode(true);
  const last = track.lastElementChild.cloneNode(true);
  for (const item of [first, last]) {
    item.setAttribute("aria-hidden", "true");
    item.querySelector("img").alt = "";
  }
  track.prepend(last);
  track.append(first);
  galleryWindow.append(track);

  const previous = element("button", "gallery-arrow gallery-previous", "\u2190");
  previous.type = "button";
  previous.setAttribute("aria-label", "Previous image");
  const next = element("button", "gallery-arrow gallery-next", "\u2192");
  next.type = "button";
  next.setAttribute("aria-label", "Next image");
  gallery.append(galleryWindow, previous, next);
  section.append(copy, gallery);

  let activeImage = 1;
  let moving = false;
  const moveGallery = (animate = false) => {
    const slide = track.firstElementChild;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const offset = activeImage * (slide.getBoundingClientRect().width + gap);
    const center = (galleryWindow.clientWidth - slide.getBoundingClientRect().width) / 2;
    track.style.transition = animate ? "transform 600ms ease" : "none";
    track.style.transform = `translateX(${center - offset}px)`;
  };
  const changeImage = direction => {
    if (moving) return;
    activeImage += direction;
    moving = true;
    moveGallery(true);
  };

  previous.addEventListener("click", () => changeImage(-1));
  next.addEventListener("click", () => changeImage(1));
  track.addEventListener("transitionend", () => {
    if (activeImage === 0) activeImage = content.images.length;
    else if (activeImage === content.images.length + 1) activeImage = 1;
    moveGallery();
    moving = false;
  });
  window.addEventListener("resize", () => {
    moveGallery();
    moving = false;
  });
  requestAnimationFrame(() => moveGallery());
}

// Show the three sustainability goals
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

  // Bring the whole card into view when keyboard focus reaches a partially visible card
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

// Present local priorities as links
function renderPriorities(content, site) {
  const section = document.querySelector("#home-priorities");
  const container = element("div", "container priority-layout");
  const column = element("div", "priority-image");
  column.append(picture(content.image), element("h2", "eyebrow", content.title));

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

// Show all home-page sections.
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
