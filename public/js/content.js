/* Fetch only public content and check that the response contains a JSON object. */
export async function loadContent(name) {
  const response = await fetch(`data/${name}.json`);
  if (!response.ok) {
    throw new Error(`Could not load ${name} (HTTP ${response.status}).`);
  }

  const data = await response.json();
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error(`Invalid content in ${name}.json.`);
  }
  return data;
}

// Use DOM nodes so text from JSON stays plain text.
export function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function link(item, className) {
  const node = element("a", className, item.label);
  node.href = item.href;
  return node;
}

export function image(source, eager = false) {
  if (!source?.src || typeof source.alt !== "string") {
    throw new Error("An image is missing its path or alternative text.");
  }
  const node = element("img");
  node.src = source.src;
  node.alt = source.alt;
  node.loading = eager ? "eager" : "lazy";
  return node;
}

export function picture(source, className, eager = false) {
  const node = element("picture", className);
  if (source.mobile) {
    const mobile = element("source");
    mobile.media = "(max-width: 42rem)";
    mobile.srcset = source.mobile;
    node.append(mobile);
  }
  node.append(image(source, eager));
  return node;
}

export function icon(source) {
  return image({ src: source, alt: "" }, true);
}

export function arrowLink(item, source) {
  if (!source) return link(item);
  const node = link(item, "icon-button arrow-link");
  node.setAttribute("aria-label", item.label);
  node.replaceChildren(icon(source));
  return node;
}

export function statement(content) {
  const node = element("p", "statement", content.lead);
  node.append(" ", element("span", "muted", content.text));
  return node;
}

export function sectionHeading(content, id, level = "h2") {
  const node = element("div", "section-heading");
  const heading = element(level, "", content.title);
  heading.id = id;
  if (content.label) node.append(element("p", "eyebrow", content.label));
  node.append(heading, element("p", "muted small", content.text));
  if (content.action) node.append(link(content.action, "button"));
  return node;
}

export function articleCard(post, level = "h3") {
  const card = element("article", "article-card");
  const media = element("div", "article-image");
  const heading = element(level);
  media.append(picture(post.image), element("span", "tag", post.tag));
  if (post.id) card.id = post.id;
  heading.append(post.href ? link({ label: post.title, href: post.href }) : post.title);
  card.append(media, heading, element("p", "muted", post.text));
  return card;
}

export function articleGrid(posts, className = "", level = "h3") {
  const grid = element("div", `article-grid ${className}`);
  for (const post of posts) grid.append(articleCard(post, level));
  return grid;
}

/* Keep this form display-only until the relevant submission work is ready. */
export function formFields(fields, options) {
  const fieldset = element("fieldset", "form-fields");
  const legend = element("legend", options.hideLabels ? "small" : "sr-only", options.legend);
  fieldset.disabled = true;
  fieldset.append(legend);

  for (const field of fields) {
    const label = element("label", "field");
    const control = element(field.type === "textarea" ? "textarea" : "input");
    const labelText = element("span", options.hideLabels ? "sr-only" : "", field.label);
    if (control.tagName === "INPUT") control.type = field.type || "text";
    control.name = field.name;
    control.placeholder = field.placeholder;
    if (field.autocomplete) control.autocomplete = field.autocomplete;
    label.append(labelText, control);
    fieldset.append(label);
  }

  const button = element("button", "button", options.button);
  button.type = "button";
  if (options.mobileButton) {
    button.replaceChildren(
      element("span", "button-desktop-label", options.button),
      element("span", "button-mobile-label", options.mobileButton)
    );
  }
  fieldset.append(button);
  return fieldset;
}
