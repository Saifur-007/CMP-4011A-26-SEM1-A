export function enableNewsletterForm(form, onSubscribed) {
  const fields = form.querySelector(".form-fields");
  if (fields) fields.disabled = false;
  const button = form.querySelector("button");
  if (button) button.type = "submit";
  const email = form.querySelector('input[type="email"]');
  const status = form.querySelector("#newsletter-status");
  if (email) email.required = true;
  if (status) status.hidden = true;

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!status || !button) return;

    const formData = new FormData(form);
    const subscriber = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      comments: formData.get("comments"),
      email: formData.get("email")
    };

    button.disabled = true;
    status.textContent = "Sending your details...";
    status.hidden = false;

    try {
      const response = await fetch("/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(subscriber)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      form.reset();
      onSubscribed();
    } catch (error) {
      status.textContent = error.message || "Your details could not be sent. Please try again.";
    } finally {
      button.disabled = false;
    }
  });
}
