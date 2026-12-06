import { arrowLink, element, link, picture, statement } from "../content.js";

// SHow the page introduction.
function renderHero(content) {
  const section = document.querySelector("#goals-hero");
  const container = element("div", "container hero-content");
  const actions = element("div", "hero-actions");
  actions.append(link(content.primary, "button"), link(content.secondary, "button button--secondary"));
  container.append(element("h1", "", content.title), element("p", "", content.text), actions);
  section.append(picture(content.image, "hero-image", true), container);
}

// Summarize goals with statistics
function renderOverview(content) {
  const section = document.querySelector("#goals-intro");
  const container = element("div", "container goals-overview");
  const copy = element("div", "goals-overview-copy");
  const source = element("p", "small");
  source.id = "our-sources";
  source.append(link(content.source));
  copy.append(element("h2", "eyebrow", content.label), statement(content), source);

  const stats = element("ul", "list-plain stat-grid");
  for (const stat of content.stats) {
    const item = element("li", "stat");
    item.append(element("span", "stat-number", stat.number), element("span", "muted", stat.label));
    stats.append(item);
  }
  container.append(copy, stats);
  section.append(container);
}

function goalColumn(title, content) {
  const column = element("div", "goal-column");
  column.append(picture(content.image), element("h3", "", title), element("p", "small muted", content.text));
  if (content.sources?.length) {
    const sources = element("p", "small");
    for (const [index, source] of content.sources.entries()) {
      if (index > 0) sources.append(", ");
      sources.append(link(source));
    }
    column.append(sources);
  }
  return column;
}

function renderGoal(goal, labels, site) {
  const article = element("article", "goal-detail");
  article.id = goal.id;
  const header = element("div", "goal-header");
  const copy = element("div", "goal-header-copy");
  const source = element("p", "small");
  source.append(link(goal.source));
  copy.append(element("p", "eyebrow", goal.label), element("h2", "", goal.title), element("p", "muted", goal.text), source);
  const readMore = { label: goal.readMore, href: goal.source.href };
  header.append(copy);
  if (site.icons?.arrow) header.append(arrowLink(readMore, site.icons.arrow));

  const columns = element("div", "goal-columns");
  columns.append(goalColumn(labels.issueLabel, goal.issue), goalColumn(labels.localLabel, goal.local));

  const actions = element("div", "goal-actions");
  const list = element("ul", "small");
  for (const action of goal.actions) list.append(element("li", "", action));
  const tags = element("ul", "list-plain goal-tags");
  for (const tag of goal.tags) tags.append(element("li", "tag", tag));
  actions.append(element("h3", "", labels.actionsLabel), list, link(readMore, "small"), tags);
  article.append(header, columns, actions);
  return article;
}

export function render(content, site) {
  renderHero(content.hero);
  renderOverview(content.intro);
  const list = document.querySelector("#our-goals");
  for (const goal of content.items) list.append(renderGoal(goal, content, site));
}
