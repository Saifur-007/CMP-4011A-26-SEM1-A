import { element, formFields, icon } from "../content.js";

// Contact form and contact information.
export function render(content) {
  const section = document.querySelector("#contact");
  const layout = element("div", "contact-layout");
  const left = element("div");
  const header = element("div", "contact-heading");
  header.append(element("h1", "", content.heading), element("p", "muted", content.intro));

  const form = element("form", "contact-form");
  const status = element("p", "muted small", content.form.status);
  status.id = "contact-form-status";
  form.setAttribute("aria-label", content.form.label);
  form.setAttribute("aria-describedby", status.id);
  form.append(formFields(content.form.fields, { legend: content.form.label, button: content.form.button }), status);
  left.append(header, form);

  const details = element("div", "contact-methods");
  for (const method of content.methods) {
    const row = element("div");
    const marker = element("span", "icon-button");
    marker.append(icon(method.icon));
    row.append(marker, element("h2", "", method.label), element("address", "muted", method.value));
    details.append(row);
  }
  layout.append(left, details);
  section.append(layout);
}
