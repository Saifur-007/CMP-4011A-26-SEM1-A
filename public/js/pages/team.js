import { element, link, picture, sectionHeading, statement } from "../content.js";

// Project introduction and team profiles.
export function render(content) {
  const hero = document.querySelector("#team-hero");
  const heroCopy = element("div", "container hero-content");
  const actions = element("div", "hero-actions");
  actions.append(link(content.hero.action, "button"));
  heroCopy.append(element("h1", "", content.hero.title), element("p", "", content.hero.text), actions);
  hero.append(picture(content.hero.image, "hero-image", true), heroCopy);

  const introduction = document.querySelector("#about-project");
  introduction.append(element("h2", "sr-only", content.intro.label), statement(content.intro));

  // The same profiles form a grid on desktop and a scrollable row on mobile.
  const section = document.querySelector("#our-team");
  const container = element("div", "container");
  const grid = element("ul", "list-plain team-grid");
  grid.tabIndex = 0;
  grid.setAttribute("aria-labelledby", "team-title");
  for (const profile of content.members.profiles) {
    const card = element("li", "profile-card");
    card.append(
      picture(profile.image),
      element("h3", "", profile.name),
      element("p", "small muted", profile.role),
      element("p", "small", profile.description)
    );
    grid.append(card);
  }
  container.append(sectionHeading(content.members, "team-title"), grid);
  section.append(container);
}
