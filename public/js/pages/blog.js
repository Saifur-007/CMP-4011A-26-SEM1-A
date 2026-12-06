import { articleCard, articleGrid, element, icon, link, sectionHeading } from "../content.js";

function renderFeatured(content) {
  const section = document.querySelector("#blog-featured");
  const container = element("div", "container");
  const grid = element("div", "article-grid");
  const cards = content.featured.map(post => ({
    node: articleCard(post, "h2"),
    mobileOrder: post.mobileOrder
  }));
  const mobile = matchMedia("(max-width: 42rem)");

  // Keep the DOM reading order in step with the mobile frame.
  function orderCards() {
    const order = mobile.matches ? [...cards].sort((a, b) => a.mobileOrder - b.mobileOrder) : cards;
    for (const card of order) grid.append(card.node);
  }

  orderCards();
  mobile.addEventListener("change", orderCards);
  container.append(sectionHeading({ title: content.heading, text: content.intro }, "blog-title", "h1"), grid);
  section.append(container);
}

function renderFaq(item, icons) {
  const details = element("details", "faq-item");
  details.id = item.id;
  details.open = item.open;
  const summary = element("summary", "", item.question);
  if (icons?.plus && icons.minus) {
    const marker = element("span", "icon-button");
    const plus = icon(icons.plus);
    const minus = icon(icons.minus);
    plus.classList.add("faq-plus");
    minus.classList.add("faq-minus");
    marker.append(plus, minus);
    summary.append(marker);
  }
  const answer = element("div", "faq-answer");
  answer.append(element("p", "muted", item.answer));
  if (item.link) answer.append(link(item.link, "small"));
  details.append(summary, answer);
  return details;
}

// Creates article lists and FAQ section.
export function render(content, site) {
  renderFeatured(content);
  const more = document.querySelector("#blog-more");
  const posts = element("div", "container");
  const moreHeading = element("h2", "sr-only", content.moreLabel);
  moreHeading.id = "blog-more-title";
  more.setAttribute("aria-labelledby", moreHeading.id);
  posts.append(moreHeading, articleGrid(content.more));
  more.append(posts);

  const section = document.querySelector("#faqs");
  const container = element("div", "container");
  const list = element("div", "faq-list");
  const heading = element("h2", "sr-only", content.faqLabel);
  heading.id = "faq-title";
  section.setAttribute("aria-labelledby", heading.id);
  container.append(heading);
  for (const faq of content.faqs) list.append(renderFaq(faq, site.icons));
  container.append(list);
  section.append(container);
}
